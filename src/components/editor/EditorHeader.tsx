'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Modal } from '../shared/Modal';
import { useLanguage } from '../providers/LanguageProvider';

interface EditorHeaderProps {
  productName: string;
}

export function EditorHeader({ productName }: EditorHeaderProps) {
  const router = useRouter();
  const { t } = useLanguage();
  const [showModal, setShowModal] = useState(false);

  const handleGoBack = () => {
    setShowModal(true);
  };

  const confirmGoBack = () => {
    router.push('/');
  };

  return (
    <>
      <div className="relative w-full max-w-[1000px] flex items-center justify-center mb-6 min-h-[44px] z-[1001]">
        <button
          onClick={handleGoBack}
          className="absolute left-0 w-11 h-11 rounded-full bg-[var(--panel-bg)] border border-[var(--panel-border)] text-[var(--text)] cursor-pointer flex items-center justify-center transition-[background] shadow-[0_2px_5px_rgba(0,0,0,0.05)] hover:bg-[var(--btn-ghost-bg)]"
          aria-label="Go back"
        >
          <svg
            className="w-4 h-4 fill-none stroke-[var(--text)] stroke-[3px] -translate-x-px"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <div className="text-lg font-extrabold text-[var(--text)] text-center">
          {productName}
        </div>
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={confirmGoBack}
        message={t.confirmBack}
        confirmText={t.btnOk}
        cancelText={t.btnCancel}
      />
    </>
  );
}
