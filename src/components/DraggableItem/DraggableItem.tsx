import { useRef, useState } from 'react'
import type { ItemData, HobbyType, ItemId } from '../../types/game'

interface DraggableItemProps {
  item: ItemData
  x: number
  y: number
  rotation: number
  isTopOfStack?: boolean
  onDragStart: (itemId: ItemId) => void
  onDragMove: (itemId: ItemId, x: number, y: number) => void
  onDragEnd: (itemId: ItemId, x: number, y: number) => void
}

const HOBBY_COLORS: Record<HobbyType, string> = {
  drafting: '#4A90D9',
  knitting: '#E8A0BF',
  clay: '#C8956C',
  diorama: '#7AC98A',
}

export default function DraggableItem({
  item, x, y, rotation, isTopOfStack = true,
  onDragStart, onDragMove, onDragEnd,
}: DraggableItemProps) {
  const [imgError, setImgError] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const pointerStartRef = useRef<{ px: number; py: number } | null>(null)
  const itemStartRef = useRef<{ x: number; y: number } | null>(null)

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!isTopOfStack) return
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    pointerStartRef.current = { px: e.clientX, py: e.clientY }
    itemStartRef.current = { x, y }
    setIsDragging(true)
    onDragStart(item.id)
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !pointerStartRef.current || !itemStartRef.current) return
    const dx = e.clientX - pointerStartRef.current.px
    const dy = e.clientY - pointerStartRef.current.py
    const newX = itemStartRef.current.x + (dx / window.innerWidth) * 100
    const newY = itemStartRef.current.y + (dy / window.innerHeight) * 100
    onDragMove(item.id, newX, newY)
  }

  const handlePointerUp = (_e: React.PointerEvent) => {
    if (!isDragging) return
    setIsDragging(false)
    pointerStartRef.current = null
    itemStartRef.current = null
    onDragEnd(item.id, x, y)
  }

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
        cursor: isDragging ? 'grabbing' : isTopOfStack ? 'grab' : 'default',
        zIndex: isDragging ? 1000 : 10,
        filter: isDragging ? 'drop-shadow(0 8px 16px rgba(0,0,0,0.3))' : 'none',
        transition: isDragging ? 'none' : 'filter 150ms',
        touchAction: 'none',
      }}
    >
      {imgError ? (
        <div
          style={{
            width: 60,
            height: 60,
            background: HOBBY_COLORS[item.hobby],
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 8,
            color: '#fff',
            fontSize: 11,
            fontWeight: 600,
            textAlign: 'center',
            padding: 4,
          }}
        >
          {item.name}
        </div>
      ) : (
        <img
          src={item.imagePath}
          alt={item.name}
          onError={() => setImgError(true)}
          draggable={false}
        />
      )}
    </div>
  )
}
