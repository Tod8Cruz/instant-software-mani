import { fabric } from 'fabric';
import { Product, Slot } from './product';

export interface CanvasExportOptions {
  fabricCanvases: fabric.Canvas[];
  slots: Slot[];
  filmArea: HTMLElement;
  product: Product;
  backgroundColor?: string;
}

export interface ColorOption {
  code: string;
}

export interface FabricCanvasProps {
  slot: Slot;
  index: number;
  onSelectionChange?: (activeObject: fabric.Object | null) => void;
}

export interface CanvasState {
  activeCanvas: fabric.Canvas | null;
  activeObject: fabric.Object | null;
}
