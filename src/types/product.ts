export interface SlotConfig {
  count: number;
  width: number;
  height: number;
  direction: 'row' | 'col';
  manualGap: number;
  isCentered: boolean;
  marginTop?: number;
}

export interface Slot {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Product {
  name: string;
  name_en: string;
  name_ja: string;
  image: string;
  width: number;
  height: number;
  defaultColor: string;
  type: 'repeat' | 'custom';
  slotConfig?: SlotConfig;
  slots?: Slot[];
}

export type ProductId =
  | 'mini_long_4'
  | 'mini_long_3'
  | 'mini_long_2'
  | 'mini_rect_4'
  | 'mini_rect_3'
  | 'mini_rect_2'
  | 'mini_id_1'
  | 'mini_polaroid_1';

export type ProductMap = Record<ProductId, Product>;
