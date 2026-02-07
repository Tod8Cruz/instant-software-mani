'use client';

import { useEffect } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  message: string;
  showCancel?: boolean;
  confirmText?: string;
  cancelText?: string;
}

export function Modal({
  isOpen,
  onClose,
  onConfirm,
  message,
  showCancel = true,
  confirmText = '확인',
  cancelText = '취소',
}: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    }
    onClose();
  };

  return (
    <div
      className={`fixed inset-0 z-[2000] flex items-center justify-center backdrop-blur-sm ${
        isOpen ? 'bg-black/40' : ''
      }`}
      onClick={onClose}
    >
      <div
        className={`bg-[var(--panel-bg)] text-[var(--text)] p-8 rounded-xl w-[300px] text-center shadow-2xl border-2 border-[var(--text)] transition-transform ${
          isOpen ? 'scale-100' : 'scale-90'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-[15px] font-semibold mb-5 leading-relaxed whitespace-pre-wrap">
          {message}
        </div>
        <div className="flex gap-2.5 justify-center">
          {showCancel && (
            <button
              onClick={onClose}
              className="flex-1 py-3 px-0 rounded-md text-sm font-bold cursor-pointer border-2 border-[var(--text)] bg-[var(--bg)] text-[var(--text)] transition-opacity hover:opacity-80"
            >
              {cancelText}
            </button>
          )}
          <button
            onClick={handleConfirm}
            className="flex-1 py-3 px-0 rounded-md text-sm font-bold cursor-pointer border-2 border-[var(--text)] bg-[var(--text)] text-[var(--bg)] transition-opacity hover:opacity-80"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
