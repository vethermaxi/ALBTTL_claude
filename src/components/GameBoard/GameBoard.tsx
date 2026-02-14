import { useCallback, useRef } from 'react'
import type { BasketId } from '../../types/game'
import { ITEMS, BASKET_IDS } from '../../data/items'
import { useGameState } from '../../hooks/useGameState'
import Basket from '../Basket/Basket'
import DraggableItem from '../DraggableItem/DraggableItem'
import styles from './GameBoard.module.css'

export default function GameBoard() {
  const basketRefsMap = useRef(new Map<BasketId, HTMLDivElement>())

  const getBasketRects = useCallback(() => {
    const rects = new Map<BasketId, DOMRect>()
    for (const [id, el] of basketRefsMap.current) {
      rects.set(id, el.getBoundingClientRect())
    }
    return rects
  }, [])

  const { state, handleDragStart, handleDragMove, handleDragEnd } = useGameState(getBasketRects)

  const setBasketRef = useCallback((id: BasketId) => (el: HTMLDivElement | null) => {
    if (el) {
      basketRefsMap.current.set(id, el)
    } else {
      basketRefsMap.current.delete(id)
    }
  }, [])

  return (
    <div className={styles.board}>
      <div className={styles.basketGrid}>
        {BASKET_IDS.map((id) => {
          const bs = state.baskets[id]
          return (
            <Basket
              key={id}
              id={id}
              ref={setBasketRef(id)}
              assignedHobby={bs.assignedHobby}
              contents={bs.contents}
            />
          )
        })}
      </div>

      {ITEMS.map((item) => {
        const itemState = state.items[item.id]
        if (!itemState || itemState.location.type !== 'table') return null
        return (
          <DraggableItem
            key={item.id}
            item={item}
            x={itemState.x}
            y={itemState.y}
            rotation={itemState.rotation}
            isTopOfStack
            onDragStart={handleDragStart}
            onDragMove={handleDragMove}
            onDragEnd={handleDragEnd}
          />
        )
      })}
    </div>
  )
}
