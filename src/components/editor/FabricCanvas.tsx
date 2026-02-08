'use client';

import { useEffect, useRef } from 'react';
import { fabric } from 'fabric';
import { Slot } from '@/types/product';

interface FabricCanvasProps {
  slot: Slot;
  index: number;
  onSelectionChange?: (canvas: fabric.Canvas, object: fabric.Object | null) => void;
  canvasRef?: (canvas: fabric.Canvas | null) => void;
  onEmptyClick?: () => void;
}

export function FabricCanvas({
  slot,
  index,
  onSelectionChange,
  canvasRef,
  onEmptyClick,
}: FabricCanvasProps) {
  const canvasElRef = useRef<HTMLCanvasElement>(null);
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null);

  // Keep latest callbacks in refs to avoid stale closures
  const onSelectionChangeRef = useRef(onSelectionChange);
  onSelectionChangeRef.current = onSelectionChange;
  const onEmptyClickRef = useRef(onEmptyClick);
  onEmptyClickRef.current = onEmptyClick;

  useEffect(() => {
    if (!canvasElRef.current) return;

    // Initialize Fabric.js canvas
    const canvas = new fabric.Canvas(canvasElRef.current, {
      width: slot.w,
      height: slot.h,
      backgroundColor: '#fff',
      preserveObjectStacking: true,
      selection: false,
    });

    // Configure object defaults
    fabric.Object.prototype.set({
      transparentCorners: false,
      cornerColor: '#fff',
      cornerStrokeColor: '#111',
      borderColor: '#111',
      cornerSize: 12,
      padding: 5,
      cornerStyle: 'circle',
    });

    // Selection handlers — use refs so callback is always fresh
    canvas.on('selection:created', (e) => {
      if (e.selected && e.selected[0]) {
        e.selected[0].bringToFront();
        onSelectionChangeRef.current?.(canvas, e.selected[0]);
      }
    });

    canvas.on('selection:updated', (e) => {
      if (e.selected && e.selected[0]) {
        e.selected[0].bringToFront();
        onSelectionChangeRef.current?.(canvas, e.selected[0]);
      }
    });

    canvas.on('selection:cleared', () => {
      onSelectionChangeRef.current?.(canvas, null);
    });

    canvas.on('mouse:down', (e) => {
      if (!e.target) {
        onEmptyClickRef.current?.();
      } else if (e.target === canvas.getActiveObject() && canvas.getObjects().length > 1) {
        // Clicking the already-selected object: send it to back and select the one now on top
        canvas.sendToBack(e.target);
        const objects = canvas.getObjects();
        const topObj = objects[objects.length - 1];
        canvas.setActiveObject(topObj);
        canvas.requestRenderAll();
      }
    });

    fabricCanvasRef.current = canvas;
    canvasRef?.(canvas);

    return () => {
      canvas.dispose();
      fabricCanvasRef.current = null;
      canvasRef?.(null);
    };
  }, [slot.w, slot.h, index]);

  return (
    <div
      className="absolute overflow-hidden bg-white cursor-pointer"
      style={{
        left: `${slot.x}px`,
        top: `${slot.y}px`,
        width: `${slot.w}px`,
        height: `${slot.h}px`,
      }}
    >
      <canvas ref={canvasElRef} />
    </div>
  );
}
