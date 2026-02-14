import { forwardRef, useState } from 'react'
import type { BasketId, HobbyType, ItemId } from '../../types/game'
import { ITEMS_BY_ID } from '../../data/items'

interface BasketProps {
  id: BasketId
  assignedHobby?: HobbyType | null
  contents?: ItemId[]
}

const Basket = forwardRef<HTMLDivElement, BasketProps>(({ id, assignedHobby, contents = [] }, ref) => {
  const [imgError, setImgError] = useState(false)
  const index = id.replace('basket_', '')

  return (
    <div
      ref={ref}
      id={id}
      data-assigned-hobby={assignedHobby ?? undefined}
      style={{ position: 'relative', width: 384, height: 432 }}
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

      {/* Stack of items inside basket */}
      {contents.map((itemId, i) => {
        const itemData = ITEMS_BY_ID[itemId]
        if (!itemData) return null
        return (
          <img
            key={itemId}
            src={itemData.imagePath}
            alt={itemData.name}
            style={{
              position: 'absolute',
              left: '50%',
              top: `${45 - i * 8}%`,
              transform: 'translate(-50%, -50%)',
              maxWidth: '60%',
              maxHeight: '40%',
              objectFit: 'contain',
              pointerEvents: 'none',
              zIndex: i + 1,
            }}
            draggable={false}
          />
        )
      })}
    </div>
  )
})

Basket.displayName = 'Basket'
export default Basket
