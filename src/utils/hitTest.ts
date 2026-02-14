import type { BasketId } from '../types/game'
import { BASKET_HITBOXES } from '../data/items'

export function getDropTarget(
  dropX: number,
  dropY: number,
  basketElements: Map<BasketId, DOMRect>,
): BasketId | null {
  for (const [id, basketRect] of basketElements) {
    const hb = BASKET_HITBOXES[id]
    const left = basketRect.left + hb.x
    const top = basketRect.top + hb.y
    const right = left + hb.w
    const bottom = top + hb.h

    if (dropX >= left && dropX <= right && dropY >= top && dropY <= bottom) {
      return id
    }
  }
  return null
}
