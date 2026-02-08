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
  id: string;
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

export interface DbProduct {
  id: string;
  name: string;
  name_en: string;
  name_ja: string;
  image: string;
  width: number;
  height: number;
  default_color: string;
  type: 'repeat' | 'custom';
  slot_config: SlotConfig | null;
  slots: Slot[] | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export function dbProductToProduct(dbp: DbProduct): Product {
  return {
    id: dbp.id,
    name: dbp.name,
    name_en: dbp.name_en,
    name_ja: dbp.name_ja,
    image: dbp.image,
    width: dbp.width,
    height: dbp.height,
    defaultColor: dbp.default_color,
    type: dbp.type,
    slotConfig: dbp.slot_config ?? undefined,
    slots: dbp.slots ?? undefined,
  };
}
