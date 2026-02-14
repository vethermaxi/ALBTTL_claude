// Четыре хобби
export type HobbyType = 'drafting' | 'knitting' | 'clay' | 'diorama';

// Уникальные ID предметов
export type ItemId = string;

// Уникальные ID корзин
export type BasketId = 'basket_1' | 'basket_2' | 'basket_3' | 'basket_4';

// Статичные данные предмета (из level-данных)
export interface ItemData {
  id: ItemId;
  hobby: HobbyType;
  name: string;            // русское название
  imagePath: string;       // путь к PNG в public/
  imageSize: { w: number; h: number }; // натуральный размер PNG в px
  hitbox: { x: number; y: number; width: number; height: number }; // px относительно изображения
  baseSizeRatio: number;   // ratio = длина наибольшей стороны / макс. по всем предметам
}

// Позиция предмета на столе (из positions.json)
export interface ItemPosition {
  id: ItemId;
  x: number;       // % от ширины viewport
  y: number;       // % от высоты viewport
  rotation: number; // градусы
}

// Где находится предмет в данный момент
export type ItemLocation =
  | { type: 'table' }
  | { type: 'basket'; basketId: BasketId; stackIndex: number };

// Живое состояние предмета
export interface ItemState {
  id: ItemId;
  location: ItemLocation;
  x: number;        // текущая позиция на столе (% viewport)
  y: number;
  rotation: number;
}

// Предмет внутри корзины с раскладкой
export interface BasketItem {
  itemId: ItemId;
  offsetX: number;   // смещение от центра дна в px
  offsetY: number;
  rotation: number;  // угол поворота внутри корзины
}

// Живое состояние корзины
export interface BasketState {
  id: BasketId;
  assignedHobby: HobbyType | null;
  contents: BasketItem[];  // индекс 0 = дно, последний = верх
}

// Источник перетаскивания
export type DragSource = 'table' | BasketId;

// Результат валидации
export type ValidationState = 'idle' | 'checking' | 'success' | 'fail';

// Полное игровое состояние
export interface GameState {
  items: Record<ItemId, ItemState>;
  baskets: Record<BasketId, BasketState>;
  activeItemId: ItemId | null;
  dragSource: DragSource | null;
  validationState: ValidationState;
  isWin: boolean;
  stats: {
    moves: number;       // успешных перемещений
    rejections: number;  // отклонённых попыток
  };
}
