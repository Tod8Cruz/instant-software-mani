'use client';

import { useLanguage } from '../providers/LanguageProvider';

interface ToolBarProps {
  onFlip: () => void;
  onToggleGrayscale: () => void;
  onRotate: () => void;
  isGrayscale: boolean;
}

export function ToolBar({
  onFlip,
  onToggleGrayscale,
  onRotate,
  isGrayscale,
}: ToolBarProps) {
  const { t } = useLanguage();

  const playPopSound = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;

      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.1);

      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch (e) {
      // Silently fail
    }
  };

  const handleClick = (callback: () => void) => {
    playPopSound();
    callback();
  };

  return (
    <div className="flex gap-2 mt-2">
      <button
        onClick={() => handleClick(onFlip)}
        className="flex-1 bg-[var(--btn-ghost-bg)] border border-[var(--panel-border)] text-[var(--text)] py-2.5 px-0 rounded-md text-[13px] font-semibold cursor-pointer transition-all hover:bg-[var(--panel-border)] flex items-center justify-center"
      >
        {t.flip}
      </button>
      <button
        onClick={() => handleClick(onToggleGrayscale)}
        className={`flex-1 border py-2.5 px-0 rounded-md text-[13px] font-semibold cursor-pointer transition-all flex items-center justify-center ${
          isGrayscale
            ? 'bg-[var(--text)] text-[var(--bg)] border-[var(--text)] shadow-[0_2px_5px_rgba(0,0,0,0.2)]'
            : 'bg-[var(--btn-ghost-bg)] text-[var(--text)] border-[var(--panel-border)] hover:bg-[var(--panel-border)]'
        }`}
      >
        {isGrayscale ? t.grayOn : t.gray}
      </button>
      <button
        onClick={() => handleClick(onRotate)}
        className="flex-1 bg-[var(--btn-ghost-bg)] border border-[var(--panel-border)] text-[var(--text)] py-2.5 px-0 rounded-md text-[13px] font-semibold cursor-pointer transition-all hover:bg-[var(--panel-border)] flex items-center justify-center"
      >
        {t.rotate}
      </button>
    </div>
  );
}
