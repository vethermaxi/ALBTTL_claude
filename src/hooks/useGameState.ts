import { useCallback, useState } from 'react'
import type { GameState, BasketId, ItemId, ItemState, BasketState, HobbyType } from '../types/game'
import { ITEMS, ITEMS_BY_ID } from '../data/items'
import { getDropTarget } from '../utils/hitTest'
import positionsData from '../data/positions.json'

const positionsById = Object.fromEntries(
  positionsData.items.map((p) => [p.id, p])
)

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v))

function getInitialPosition(itemId: string) {
  const pos = positionsById[itemId]
  return { x: pos?.x ?? 50, y: pos?.y ?? 50, rotation: pos?.rotation ?? 0 }
}

function createInitialState(): GameState {
  const items: Record<string, ItemState> = {}
  for (const item of ITEMS) {
    const pos = getInitialPosition(item.id)
    items[item.id] = {
      id: item.id,
      location: { type: 'table' },
      x: pos.x,
      y: pos.y,
      rotation: pos.rotation,
    }
  }

  const baskets: Record<BasketId, BasketState> = {
    basket_1: { id: 'basket_1', assignedHobby: null, contents: [] },
    basket_2: { id: 'basket_2', assignedHobby: null, contents: [] },
    basket_3: { id: 'basket_3', assignedHobby: null, contents: [] },
    basket_4: { id: 'basket_4', assignedHobby: null, contents: [] },
  }

  return {
    items,
    baskets,
    activeItemId: null,
    dragSource: null,
    validationState: 'idle',
    isWin: false,
    stats: { moves: 0, rejections: 0 },
  }
}

function recomputeAssignedHobby(contents: ItemId[]): HobbyType | null {
  if (contents.length === 0) return null
  return ITEMS_BY_ID[contents[0]]?.hobby ?? null
}

export type ToastType = 'full' | 'conflict'

export function useGameState(getBasketRects: () => Map<BasketId, DOMRect>) {
  const [state, setState] = useState<GameState>(createInitialState)
  const [toast, setToast] = useState<{ basketId: BasketId; type: ToastType } | null>(null)

  const showToast = useCallback((basketId: BasketId, type: ToastType) => {
    setToast({ basketId, type })
    setTimeout(() => setToast(null), 1500)
  }, [])

  const handleDragStart = useCallback((itemId: ItemId) => {
    setState((prev) => ({
      ...prev,
      activeItemId: itemId,
      dragSource: 'table',
    }))
  }, [])

  const handleDragMove = useCallback((itemId: ItemId, x: number, y: number) => {
    setState((prev) => {
      const item = prev.items[itemId]
      if (!item) return prev
      return {
        ...prev,
        items: {
          ...prev.items,
          [itemId]: { ...item, x: clamp(x, 2, 98), y: clamp(y, 2, 98) },
        },
      }
    })
  }, [])

  const handleDragEnd = useCallback((itemId: ItemId, x: number, y: number) => {
    const dropPxX = (x / 100) * window.innerWidth
    const dropPxY = (y / 100) * window.innerHeight
    const basketRects = getBasketRects()
    console.log('[DragEnd] dropPx:', dropPxX, dropPxY, '| basketRects size:', basketRects.size)
    const targetBasket = getDropTarget(dropPxX, dropPxY, basketRects)
    console.log('[DragEnd] targetBasket:', targetBasket)

    if (targetBasket) {
      setState((prev) => {
        const itemData = ITEMS_BY_ID[itemId]
        const basket = prev.baskets[targetBasket]
        const hobby = itemData.hobby

        // Step 2: check capacity
        if (basket.contents.length >= 5) {
          showToast(targetBasket, 'full')
          const initPos = getInitialPosition(itemId)
          return {
            ...prev,
            activeItemId: null,
            dragSource: null,
            items: {
              ...prev.items,
              [itemId]: {
                ...prev.items[itemId],
                x: initPos.x,
                y: initPos.y,
                location: { type: 'table' },
              },
            },
            stats: { ...prev.stats, rejections: prev.stats.rejections + 1 },
          }
        }

        // Step 3: check hobby compatibility
        if (basket.assignedHobby === null) {
          // Case A: empty basket — check for conflict with other baskets
          const hasConflict = Object.values(prev.baskets).some(
            (b) => b.id !== targetBasket && b.assignedHobby === hobby && b.contents.length > 1
          )
          if (hasConflict) {
            showToast(targetBasket, 'conflict')
            const initPos = getInitialPosition(itemId)
            return {
              ...prev,
              activeItemId: null,
              dragSource: null,
              items: {
                ...prev.items,
                [itemId]: {
                  ...prev.items[itemId],
                  x: initPos.x,
                  y: initPos.y,
                  location: { type: 'table' },
                },
              },
              stats: { ...prev.stats, rejections: prev.stats.rejections + 1 },
            }
          }
        } else if (basket.assignedHobby !== hobby) {
          // Case C: wrong hobby
          showToast(targetBasket, 'conflict')
          const initPos = getInitialPosition(itemId)
          return {
            ...prev,
            activeItemId: null,
            dragSource: null,
            items: {
              ...prev.items,
              [itemId]: {
                ...prev.items[itemId],
                x: initPos.x,
                y: initPos.y,
                location: { type: 'table' },
              },
            },
            stats: { ...prev.stats, rejections: prev.stats.rejections + 1 },
          }
        }
        // Case B (assignedHobby === hobby) or Case A without conflict: accept

        // Step 4: accept item
        console.log('Accepted:', itemId, '→', targetBasket, '| contents:', [...basket.contents, itemId])
        const newContents = [...basket.contents, itemId]
        const newBasket: BasketState = {
          ...basket,
          contents: newContents,
          assignedHobby: recomputeAssignedHobby(newContents),
        }

        return {
          ...prev,
          activeItemId: null,
          dragSource: null,
          items: {
            ...prev.items,
            [itemId]: {
              ...prev.items[itemId],
              location: {
                type: 'basket',
                basketId: targetBasket,
                stackIndex: newContents.length - 1,
              },
            },
          },
          baskets: {
            ...prev.baskets,
            [targetBasket]: newBasket,
          },
          stats: { ...prev.stats, moves: prev.stats.moves + 1 },
        }
      })
    } else {
      // Dropped on table
      setState((prev) => {
        const item = prev.items[itemId]
        if (!item) return { ...prev, activeItemId: null, dragSource: null }
        return {
          ...prev,
          activeItemId: null,
          dragSource: null,
          items: {
            ...prev.items,
            [itemId]: { ...item, x: clamp(x, 2, 98), y: clamp(y, 2, 98) },
          },
        }
      })
    }
  }, [getBasketRects, showToast])

  return { state, setState, toast, handleDragStart, handleDragMove, handleDragEnd }
}
