'use client';

import { useState, useRef, useEffect } from 'react';
import { fabric } from 'fabric';
import { useSession, signIn } from 'next-auth/react';
import { Product, Slot } from '@/types/product';
import { FabricCanvas } from './FabricCanvas';
import { EditorPanel } from './EditorPanel';
import { EditorHeader } from './EditorHeader';
import { useLanguage } from '../providers/LanguageProvider';
import { exportCanvas, generateSlots } from '@/lib/canvas/exportCanvas';
import { Modal } from '../shared/Modal';

interface EditorContainerProps {
  product: Product;
  productName: string;
}

export function EditorContainer({ product, productName }: EditorContainerProps) {
  const { t } = useLanguage();
  const { data: session } = useSession();
  const [slots, setSlots] = useState<Slot[]>([]);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [fabricCanvases, setFabricCanvases] = useState<(fabric.Canvas | null)[]>([]);
  const [activeCanvas, setActiveCanvas] = useState<fabric.Canvas | null>(null);
  const [activeObject, setActiveObject] = useState<fabric.Object | null>(null);
  const [frameColor, setFrameColor] = useState(product.defaultColor);
  const [showHole, setShowHole] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const filmAreaRef = useRef<HTMLDivElement>(null);
  const hiddenFileInputRef = useRef<HTMLInputElement>(null);
  const targetCanvasIndexRef = useRef<number | null>(null);

  // Initialize slots on mount
  useEffect(() => {
    const generatedSlots = generateSlots(product);
    setSlots(generatedSlots);
    setFabricCanvases(new Array(generatedSlots.length).fill(null));
  }, [product]);

  // Handle canvas reference
  const handleCanvasRef = (index: number) => (canvas: fabric.Canvas | null) => {
    setFabricCanvases((prev) => {
      const newCanvases = [...prev];
      newCanvases[index] = canvas;
      return newCanvases;
    });
  };

  // Handle selection change
  const handleSelectionChange = (canvas: fabric.Canvas, object: fabric.Object | null) => {
    // Deselect other canvases
    fabricCanvases.forEach((c) => {
      if (c && c !== canvas) {
        c.discardActiveObject();
        c.requestRenderAll();
      }
    });

    setActiveCanvas(canvas);
    setActiveObject(object);
  };

  // Handle canvas empty area click - open file picker for that specific canvas
  const handleCanvasEmptyClick = (index: number) => {
    targetCanvasIndexRef.current = index;
    hiddenFileInputRef.current?.click();
  };

  const handleHiddenFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const targetIndex = targetCanvasIndexRef.current;
    const targetCanvas = targetIndex !== null ? fabricCanvases[targetIndex] : null;

    Array.from(e.target.files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (!ev.target?.result || !targetCanvas) return;
        fabric.Image.fromURL(ev.target.result as string, (img) => {
          const scale = Math.max(
            targetCanvas.width! / img.width!,
            targetCanvas.height! / img.height!
          ) * 1.02;

          (img as any).fileName = file.name;
          img.set({
            scaleX: scale,
            scaleY: scale,
            left: Math.round(targetCanvas.width! / 2),
            top: Math.round(targetCanvas.height! / 2),
            originX: 'center',
            originY: 'center',
          });

          targetCanvas.add(img);
          targetCanvas.setActiveObject(img);
          targetCanvas.requestRenderAll();
        });
      };
      reader.readAsDataURL(file);
    });

    e.target.value = '';
    targetCanvasIndexRef.current = null;
  };

  // Handle file upload
  const handleFileUpload = (files: FileList) => {
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (!e.target?.result) return;

        fabric.Image.fromURL(e.target.result as string, (img) => {
          // Find first empty canvas or use round-robin
          let targetCanvas = fabricCanvases.find((c) => c && c.getObjects().length === 0);
          if (!targetCanvas) {
            const nonEmptyCanvases = fabricCanvases.filter((c) => c !== null) as fabric.Canvas[];
            if (nonEmptyCanvases.length > 0) {
              const index = Math.floor(Math.random() * nonEmptyCanvases.length);
              targetCanvas = nonEmptyCanvases[index];
            }
          }

          if (targetCanvas) {
            (img as any).fileName = file.name;
            const scale = Math.max(
              targetCanvas.width! / img.width!,
              targetCanvas.height! / img.height!
            ) * 1.02;

            img.set({
              scaleX: scale,
              scaleY: scale,
              left: Math.round(targetCanvas.width! / 2),
              top: Math.round(targetCanvas.height! / 2),
              originX: 'center',
              originY: 'center',
            });

            targetCanvas.add(img);
            targetCanvas.setActiveObject(img);
            targetCanvas.requestRenderAll();
          }
        });
      };
      reader.readAsDataURL(file);
    });
  };

  // Delete selected object
  const handleDeleteSelected = () => {
    if (!activeObject || !activeCanvas) {
      alert(t.alertDel);
      return;
    }

    activeCanvas.remove(activeObject);

    // Auto-select the next remaining object
    const remaining = activeCanvas.getObjects();
    if (remaining.length > 0) {
      const next = remaining[remaining.length - 1];
      activeCanvas.setActiveObject(next);
      activeCanvas.requestRenderAll();
      setActiveObject(next);
    } else {
      activeCanvas.requestRenderAll();
      setActiveObject(null);
    }
  };

  // Clear all canvases
  const handleClearAll = () => {
    fabricCanvases.forEach((canvas) => {
      if (canvas) {
        canvas.clear();
        canvas.setBackgroundColor('#fff', canvas.requestRenderAll.bind(canvas));
      }
    });
    setActiveObject(null);
  };

  // Flip X
  const handleFlip = () => {
    if (!activeObject) {
      alert(t.alertSel);
      return;
    }

    activeObject.set('flipX', !activeObject.flipX);
    activeCanvas?.requestRenderAll();
  };

  // Toggle grayscale
  const handleToggleGrayscale = () => {
    if (!activeObject || activeObject.type !== 'image') {
      alert(t.alertSel);
      return;
    }

    const imgObject = activeObject as fabric.Image;
    const isGrayscale = (imgObject as any).isGrayscale;

    if (isGrayscale) {
      imgObject.filters = [];
      (imgObject as any).isGrayscale = false;
    } else {
      imgObject.filters = [new fabric.Image.filters.Grayscale()];
      (imgObject as any).isGrayscale = true;
    }

    imgObject.applyFilters();
    activeCanvas?.requestRenderAll();
  };

  // Rotate 45 degrees
  const handleRotate = () => {
    if (!activeObject) {
      alert(t.alertSel);
      return;
    }

    const currentAngle = activeObject.angle || 0;
    activeObject.set('angle', currentAngle + 45);
    activeCanvas?.requestRenderAll();
  };

  // Handle color change
  const handleColorChange = (color: string) => {
    setFrameColor(color);
    if (filmAreaRef.current) {
      filmAreaRef.current.style.backgroundColor = color;
      filmAreaRef.current.style.border =
        color.toLowerCase() === '#ffffff' ? '1px solid #ddd' : 'none';
    }
  };

  // Submit
  const handleSubmit = async (formData: {
    userName: string;
    platform: string;
    orderId: string;
  }) => {
    // Check login before submit
    if (!session?.user) {
      setShowLoginModal(true);
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(t.imgGen);

    try {
      // Deselect all objects
      fabricCanvases.forEach((c) => c?.discardActiveObject());
      await new Promise((resolve) => setTimeout(resolve, 50));
      fabricCanvases.forEach((c) => c?.requestRenderAll());

      // Export canvas
      const validCanvases = fabricCanvases.filter((c) => c !== null) as fabric.Canvas[];
      if (!filmAreaRef.current) {
        throw new Error('Film area not found');
      }

      const dataURL = await exportCanvas(
        validCanvases,
        slots,
        filmAreaRef.current,
        product
      );

      setStatusMessage(t.sending);

      // Upload
      const response = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userName: formData.userName,
          platform: formData.platform,
          orderId: formData.orderId,
          productName: productName,
          imageBase64: dataURL,
        }),
      });

      const result = await response.json();

      if (!result.ok) {
        throw new Error(result.error || 'Upload failed');
      }

      // Success
      setShowSuccessModal(true);
    } catch (error) {
      console.error('Submit error:', error);
      setStatusMessage(t.statusFail);
      alert(error instanceof Error ? error.message : 'Failed to submit');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSuccessConfirm = () => {
    // Reset everything
    handleClearAll();
    setShowSuccessModal(false);
    setStatusMessage(t.statusReady);
  };

  const isGrayscale = activeObject && (activeObject as any).isGrayscale;
  const selectedFileName: string | null = activeObject ? (activeObject as any).fileName ?? null : null;

  return (
    <>
      <div className="flex flex-col items-center gap-10 w-full max-w-[1000px] md:flex-col md:items-center md:justify-center">
        <EditorHeader productName={productName} />

        <div className="flex flex-col md:flex-row items-start md:items-start justify-center gap-10 w-full">
          {/* Film Area */}
          <div
            ref={filmAreaRef}
            className="relative shadow-[0_20px_50px_rgba(0,0,0,0.15)] flex-shrink-0 transition-shadow"
            style={{
              width: `${product.width}px`,
              height: `${product.height}px`,
              backgroundColor: frameColor,
              border: frameColor.toLowerCase() === '#ffffff' ? '1px solid #ddd' : 'none',
            }}
          >
            {/* Keyring hole indicator */}
            {showHole && (
              <div
                className="absolute top-[34px] left-1/2 -translate-x-1/2 w-[38px] h-[38px] border-2 border-red-500/80 rounded-full pointer-events-none z-[999]"
              />
            )}

            {/* Canvases */}
            {slots.map((slot, index) => (
              <FabricCanvas
                key={index}
                slot={slot}
                index={index}
                onSelectionChange={handleSelectionChange}
                canvasRef={handleCanvasRef(index)}
                onEmptyClick={() => handleCanvasEmptyClick(index)}
              />
            ))}
          </div>

          {/* Editor Panel */}
          <EditorPanel
            onFileUpload={handleFileUpload}
            onColorChange={handleColorChange}
            onDeleteSelected={handleDeleteSelected}
            onClearAll={handleClearAll}
            onFlip={handleFlip}
            onToggleGrayscale={handleToggleGrayscale}
            onRotate={handleRotate}
            onSubmit={handleSubmit}
            selectedColor={frameColor}
            isGrayscale={!!isGrayscale}
            showHole={showHole}
            onToggleHole={setShowHole}
            isSubmitting={isSubmitting}
            statusMessage={statusMessage}
            selectedFileName={selectedFileName}
          />
        </div>
      </div>

      <Modal
        isOpen={showSuccessModal}
        onClose={() => {}}
        onConfirm={handleSuccessConfirm}
        message={t.success}
        showCancel={false}
        confirmText={t.btnOk}
      />

      <input
        ref={hiddenFileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleHiddenFileChange}
      />

      <Modal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onConfirm={() => {
          setShowLoginModal(false);
          signIn('google');
        }}
        message={t.loginToSubmit}
        confirmText={t.login}
        cancelText={t.btnCancel}
      />
    </>
  );
}
