import { forwardRef, useState } from 'react'
import type { BasketId, BasketItem, HobbyType } from '../../types/game'
import { ITEMS_BY_ID, BASKET_FLOOR_WIDTH, BASKET_FLOOR_Y } from '../../data/items'

interface BasketProps {
  id: BasketId
  assignedHobby?: HobbyType | null
  contents?: BasketItem[]
}

const Basket = forwardRef<HTMLDivElement, BasketProps>(({ id, assignedHobby, contents = [] }, ref) => {
  const [imgError, setImgError] = useState(false)
  const index = id.replace('basket_', '')
  const topIndex = contents.length - 1

  return (
    <div
      ref={ref}
      id={id}
      data-assigned-hobby={assignedHobby ?? undefined}
      style={{ position: 'relative', width: 528, height: 594, overflow: 'hidden' }}
    >
      {imgError ? (
        <div
          style={{
            width: '100%',
            height: '100%',
            background: '#999',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 12,
            color: '#fff',
            fontSize: 16,
            fontWeight: 600,
          }}
        >
          Корзина {index}
        </div>
      ) : (
        <img
          src="/assets/basket.png"
          alt={`Корзина ${index}`}
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          onError={() => setImgError(true)}
          draggable={false}
        />
      )}

      {/* Anchor point at center of basket floor */}
      {contents.length > 0 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: `${BASKET_FLOOR_Y}%`,
            width: 0,
            height: 0,
          }}
        >
          {contents.map((c, i) => {
            const itemData = ITEMS_BY_ID[c.itemId]
            if (!itemData) return null
            const isTop = i === topIndex
            const maxDim = itemData.baseSizeRatio * BASKET_FLOOR_WIDTH
            const isPortrait = itemData.imageSize.h > itemData.imageSize.w

            return (
              <img
                key={c.itemId}
                src={itemData.imagePath}
                alt={itemData.name}
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: isPortrait ? 'auto' : maxDim,
                  height: isPortrait ? maxDim : 'auto',
                  transform: `translate(calc(-50% + ${c.offsetX}px), calc(-50% + ${c.offsetY}px)) rotate(${c.rotation}deg)`,
                  zIndex: i + 1,
                  pointerEvents: isTop ? 'auto' : 'none',
                  cursor: isTop ? 'grab' : 'default',
                  filter: isTop ? 'drop-shadow(0 2px 6px rgba(0,0,0,0.25))' : 'none',
                }}
                draggable={false}
              />
            )
          })}
        </div>
      )}

    </div>
  )
})

Basket.displayName = 'Basket'
export default Basket
