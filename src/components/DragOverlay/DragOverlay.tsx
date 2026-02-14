import type { ItemData } from '../../types/game'

interface DragOverlayItemProps {
  item: ItemData
}

export default function DragOverlayItem({ item }: DragOverlayItemProps) {
  return (
    <img
      src={item.imagePath}
      alt={item.name}
      draggable={false}
      style={{ opacity: 0.85, pointerEvents: 'none', display: 'block' }}
    />
  )
}
