'use client';

import { useState } from 'react';
import { useLanguage } from '../providers/LanguageProvider';
import { ColorPicker } from './ColorPicker';
import { ToolBar } from './ToolBar';
import { Modal } from '../shared/Modal';

interface EditorPanelProps {
  onFileUpload: (files: FileList) => void;
  onColorChange: (color: string) => void;
  onDeleteSelected: () => void;
  onClearAll: () => void;
  onFlip: () => void;
  onToggleGrayscale: () => void;
  onRotate: () => void;
  onSubmit: (formData: {
    userName: string;
    platform: string;
    orderId: string;
    productName: string;
  }) => Promise<void>;
  selectedColor: string;
  isGrayscale: boolean;
  showHole: boolean;
  onToggleHole: (show: boolean) => void;
  isSubmitting: boolean;
  statusMessage: string;
  selectedFileName: string | null;
}

export function EditorPanel({
  onFileUpload,
  onColorChange,
  onDeleteSelected,
  onClearAll,
  onFlip,
  onToggleGrayscale,
  onRotate,
  onSubmit,
  selectedColor,
  isGrayscale,
  showHole,
  onToggleHole,
  isSubmitting,
  statusMessage,
  selectedFileName,
}: EditorPanelProps) {
  const { t } = useLanguage();
  const [platform, setPlatform] = useState('자사몰');
  const [userName, setUserName] = useState('');
  const [orderId, setOrderId] = useState('');
  const [showClearModal, setShowClearModal] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileUpload(e.target.files);
      e.target.value = ''; // Reset input
    }
  };

  const handleClearClick = () => {
    setShowClearModal(true);
  };

  const confirmClear = () => {
    onClearAll();
    setShowClearModal(false);
  };

  const handleSubmit = async () => {
    if (!userName.trim() || !orderId.trim()) {
      alert(t.alertInfo);
      return;
    }

    await onSubmit({
      userName,
      platform,
      orderId,
      productName: '', // Will be set by parent
    });
  };

  return (
    <>
      <div className="panel">
        <h3>{t.orderInfo}</h3>

        <label>{t.platform}</label>
        <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
          <option value="자사몰">{t.optMall}</option>
          <option value="에이블리">{t.optAbly}</option>
          <option value="아이디어스">{t.optIdus}</option>
          <option value="네이버">{t.optNaver}</option>
        </select>

        <label>{t.name}</label>
        <input
          type="text"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder={t.plhName}
        />

        <label>{t.orderNo}</label>
        <input
          type="text"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          placeholder={t.plhOrder}
        />

        <hr className="my-6 border-0 border-t-2 border-[#f4f4f4]" />

        <h3>{t.designSet}</h3>

        <label>{t.upload}</label>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
        />

        <div className="flex gap-2 mt-2.5">
          <button
            onClick={onDeleteSelected}
            className="ghost flex-1"
          >
            {t.delSel}
          </button>
          <button
            onClick={handleClearClick}
            className="ghost flex-1"
          >
            {t.clearAll}
          </button>
        </div>
        {selectedFileName && (
          <p className="mt-1 text-xs text-gray-500 truncate">
            &quot;{selectedFileName}&quot; 선택됨
          </p>
        )}

        <label>{t.editTool}</label>
        <ToolBar
          onFlip={onFlip}
          onToggleGrayscale={onToggleGrayscale}
          onRotate={onRotate}
          isGrayscale={isGrayscale}
        />

        <label>{t.frameColor}</label>
        <ColorPicker
          selectedColor={selectedColor}
          onColorChange={onColorChange}
        />

        <div className="toggle-wrapper">
          <label className="switch">
            <input
              type="checkbox"
              checked={showHole}
              onChange={(e) => onToggleHole(e.target.checked)}
            />
            <span className="slider"></span>
          </label>
          <label
            className="toggle-label"
            onClick={() => onToggleHole(!showHole)}
          >
            {t.hole}
          </label>
        </div>

        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="mt-8 py-4 text-base"
        >
          {isSubmitting ? t.submitting : t.submit}
        </button>

        {statusMessage && (
          <div className="status">{statusMessage}</div>
        )}
      </div>

      <Modal
        isOpen={showClearModal}
        onClose={() => setShowClearModal(false)}
        onConfirm={confirmClear}
        message={t.confirmClear}
        confirmText={t.btnOk}
        cancelText={t.btnCancel}
      />
    </>
  );
}
