import type { ItemData } from '../types/game'

export function generateBasketItemLayout(
  item: ItemData
): { offsetX: number; offsetY: number; rotation: number } {
  // Smaller items get more spread, large items stay centered
  const maxOffset = (1 - item.baseSizeRatio) * 20

  const offsetX = (Math.random() * 2 - 1) * maxOffset
  const offsetY = (Math.random() * 2 - 1) * maxOffset * 0.6

  // Elongated items lay horizontally (aspect ratio > 2:1 or < 1:2)
  //const aspect = item.imageSize.w / item.imageSize.h
  //const isLong = aspect > 2 || aspect < 0.5
  //const baseRotation = isLong ? 90 : 0

  // Random spread ±25° from base angle
  const rotation = (Math.random() * 2 - 1) * 25

  return { offsetX, offsetY, rotation }
}
