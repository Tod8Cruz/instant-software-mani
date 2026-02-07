import { fabric } from 'fabric';
import { Product, Slot } from '@/types/product';

const EXPORT_SCALE = 1; // Keep 1x scale for quality (no upscaling)

/**
 * Export canvas to PNG data URL
 * This preserves the exact quality from the original implementation
 */
export async function exportCanvas(
  fabricCanvases: fabric.Canvas[],
  slots: Slot[],
  filmArea: HTMLElement,
  product: Product
): Promise<string> {
  // Create output canvas at original size
  const canvas = document.createElement('canvas');
  canvas.width = product.width * EXPORT_SCALE;
  canvas.height = product.height * EXPORT_SCALE;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to get canvas context');
  }

  // Disable image smoothing for crisp output
  ctx.imageSmoothingEnabled = false;

  // Fill background color
  const bg = filmArea.style.backgroundColor || product.defaultColor || '#000000';
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw each slot's canvas
  slots.forEach((slot, i) => {
    const fc = fabricCanvases[i];
    if (fc) {
      // Convert fabric canvas to HTML canvas element
      const canvasElement = fc.toCanvasElement(EXPORT_SCALE);

      // Draw onto output canvas
      ctx.drawImage(
        canvasElement,
        slot.x * EXPORT_SCALE,
        slot.y * EXPORT_SCALE,
        slot.w * EXPORT_SCALE,
        slot.h * EXPORT_SCALE
      );
    }
  });

  // Export as PNG with maximum quality
  return canvas.toDataURL('image/png', 1.0);
}

/**
 * Generate slots from product configuration
 */
export function generateSlots(product: Product): Slot[] {
  const slots: Slot[] = [];

  if (product.type === 'repeat' && product.slotConfig) {
    const cfg = product.slotConfig;
    const startX = Math.round((product.width - cfg.width) / 2);

    let startY: number;
    if (cfg.isCentered) {
      const totalHeight = (cfg.count * cfg.height) + ((cfg.count - 1) * cfg.manualGap);
      startY = Math.round((product.height - totalHeight) / 2);
    } else {
      startY = Math.round(cfg.marginTop || 0);
    }

    for (let i = 0; i < cfg.count; i++) {
      slots.push({
        x: startX,
        y: Math.round(startY + (i * (cfg.height + cfg.manualGap))),
        w: cfg.width,
        h: cfg.height,
      });
    }
  } else if (product.type === 'custom' && product.slots) {
    return product.slots;
  }

  return slots;
}
