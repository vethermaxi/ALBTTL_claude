import type { BasketId, ItemData } from '../types/game'

export const ITEMS: ItemData[] = [
  // drafting
  {
    id: 'drafting_rapidograph',
    hobby: 'drafting',
    name: 'рапидограф',
    imagePath: '/assets/items/drafting/drafting_rapidograph.png',
    imageSize: { w: 230, h: 24 },
    hitbox: { x: 0, y: 0, width: 230, height: 24 },
    baseSizeRatio: 0.6021,
  },
  {
    id: 'drafting_square',
    hobby: 'drafting',
    name: 'угольник',
    imagePath: '/assets/items/drafting/drafting_square.png',
    imageSize: { w: 344, h: 193 },
    hitbox: { x: 0, y: 0, width: 344, height: 193 },
    baseSizeRatio: 0.9005,
  },
  {
    id: 'drafting_compass',
    hobby: 'drafting',
    name: 'циркуль',
    imagePath: '/assets/items/drafting/drafting_compass.png',
    imageSize: { w: 281, h: 102 },
    hitbox: { x: 0, y: 0, width: 281, height: 102 },
    baseSizeRatio: 0.7356,
  },
  {
    id: 'drafting_curve',
    hobby: 'drafting',
    name: 'лекало',
    imagePath: '/assets/items/drafting/drafting_curve.png',
    imageSize: { w: 372, h: 110 },
    hitbox: { x: 0, y: 0, width: 372, height: 110 },
    baseSizeRatio: 0.9738,
  },
  {
    id: 'drafting_ruling_pen',
    hobby: 'drafting',
    name: 'рейсфедер',
    imagePath: '/assets/items/drafting/drafting_ruling_pen.png',
    imageSize: { w: 280, h: 41 },
    hitbox: { x: 0, y: 0, width: 280, height: 41 },
    baseSizeRatio: 0.7330,
  },

  // knitting
  {
    id: 'knitting_needles',
    hobby: 'knitting',
    name: 'спицы',
    imagePath: '/assets/items/knitting/knitting_needles.png',
    imageSize: { w: 290, h: 103 },
    hitbox: { x: 0, y: 0, width: 290, height: 103 },
    baseSizeRatio: 0.7592,
  },
  {
    id: 'knitting_yarn',
    hobby: 'knitting',
    name: 'клубок',
    imagePath: '/assets/items/knitting/knitting_yarn.png',
    imageSize: { w: 228, h: 210 },
    hitbox: { x: 0, y: 0, width: 228, height: 210 },
    baseSizeRatio: 0.5969,
  },
  {
    id: 'knitting_hook',
    hobby: 'knitting',
    name: 'крючок',
    imagePath: '/assets/items/knitting/knitting_hook.png',
    imageSize: { w: 283, h: 25 },
    hitbox: { x: 0, y: 0, width: 283, height: 25 },
    baseSizeRatio: 0.7408,
  },
  {
    id: 'knitting_pin',
    hobby: 'knitting',
    name: 'булавка',
    imagePath: '/assets/items/knitting/knitting_pin.png',
    imageSize: { w: 133, h: 24 },
    hitbox: { x: 0, y: 0, width: 133, height: 24 },
    baseSizeRatio: 0.3482,
  },
  {
    id: 'knitting_counter',
    hobby: 'knitting',
    name: 'счётчик рядов',
    imagePath: '/assets/items/knitting/knitting_counter.png',
    imageSize: { w: 61, h: 77 },
    hitbox: { x: 0, y: 0, width: 61, height: 77 },
    baseSizeRatio: 0.2016,
  },

  // clay
  {
    id: 'clay_stack',
    hobby: 'clay',
    name: 'стек',
    imagePath: '/assets/items/clay/clay_stack.png',
    imageSize: { w: 291, h: 27 },
    hitbox: { x: 0, y: 0, width: 291, height: 27 },
    baseSizeRatio: 0.7618,
  },
  {
    id: 'clay_roller',
    hobby: 'clay',
    name: 'скалка',
    imagePath: '/assets/items/clay/clay_roller.png',
    imageSize: { w: 380, h: 66 },
    hitbox: { x: 0, y: 0, width: 380, height: 66 },
    baseSizeRatio: 0.9948,
  },
  {
    id: 'clay_cutter',
    hobby: 'clay',
    name: 'каттер',
    imagePath: '/assets/items/clay/clay_cutter.png',
    imageSize: { w: 113, h: 106 },
    hitbox: { x: 0, y: 0, width: 113, height: 106 },
    baseSizeRatio: 0.2958,
  },
  {
    id: 'clay_texture_mat',
    hobby: 'clay',
    name: 'текстурный мат',
    imagePath: '/assets/items/clay/clay_texture_mat.png',
    imageSize: { w: 215, h: 217 },
    hitbox: { x: 0, y: 0, width: 215, height: 217 },
    baseSizeRatio: 0.5681,
  },
  {
    id: 'clay_wire',
    hobby: 'clay',
    name: 'проволока',
    imagePath: '/assets/items/clay/clay_wire.png',
    imageSize: { w: 269, h: 24 },
    hitbox: { x: 0, y: 0, width: 269, height: 24 },
    baseSizeRatio: 0.7042,
  },

  // diorama
  {
    id: 'diorama_tweezers',
    hobby: 'diorama',
    name: 'пинцет',
    imagePath: '/assets/items/diorama/diorama_tweezers.png',
    imageSize: { w: 176, h: 23 },
    hitbox: { x: 0, y: 0, width: 176, height: 23 },
    baseSizeRatio: 0.4607,
  },
  {
    id: 'diorama_airbrush',
    hobby: 'diorama',
    name: 'аэрограф',
    imagePath: '/assets/items/diorama/diorama_airbrush.png',
    imageSize: { w: 382, h: 174 },
    hitbox: { x: 0, y: 0, width: 382, height: 174 },
    baseSizeRatio: 1.0000,
  },
  {
    id: 'diorama_knife',
    hobby: 'diorama',
    name: 'канцелярский нож',
    imagePath: '/assets/items/diorama/diorama_knife.png',
    imageSize: { w: 219, h: 21 },
    hitbox: { x: 0, y: 0, width: 219, height: 21 },
    baseSizeRatio: 0.5733,
  },
  {
    id: 'diorama_pva_glue',
    hobby: 'diorama',
    name: 'клей ПВА',
    imagePath: '/assets/items/diorama/diorama_pva_glue.png',
    imageSize: { w: 71, h: 150 },
    hitbox: { x: 0, y: 0, width: 71, height: 150 },
    baseSizeRatio: 0.3927,
  },
  {
    id: 'diorama_brush',
    hobby: 'diorama',
    name: 'кисточка',
    imagePath: '/assets/items/diorama/diorama_brush.png',
    imageSize: { w: 273, h: 35 },
    hitbox: { x: 0, y: 0, width: 273, height: 35 },
    baseSizeRatio: 0.7147,
  },
]

export const ITEM_IDS = ITEMS.map(i => i.id)
export const ITEMS_BY_ID: Record<string, ItemData> = Object.fromEntries(ITEMS.map(i => [i.id, i]))
export const BASKET_IDS: BasketId[] = ['basket_1', 'basket_2', 'basket_3', 'basket_4']

export const BASKET_FLOOR_WIDTH = 280 // px, max item width inside basket
export const BASKET_FLOOR_Y = 53     // %, vertical center of basket floor

export const BASKET_HITBOXES: Record<BasketId, { x: number; y: number; w: number; h: number }> = {
  basket_1: { x: 69, y: 144, w: 343, h: 238 },
  basket_2: { x: 69, y: 144, w: 343, h: 238 },
  basket_3: { x: 69, y: 144, w: 343, h: 238 },
  basket_4: { x: 69, y: 144, w: 343, h: 238 },
}
