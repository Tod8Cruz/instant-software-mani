'use client';

import { COLORS } from '@/constants/colors';

interface ColorPickerProps {
  selectedColor: string;
  onColorChange: (color: string) => void;
}

export function ColorPicker({ selectedColor, onColorChange }: ColorPickerProps) {
  return (
    <div className="flex gap-2 mt-2 flex-wrap">
      {COLORS.map((colorOption) => (
        <button
          key={colorOption.code}
          onClick={() => onColorChange(colorOption.code)}
          className={`w-7 h-7 rounded-full border cursor-pointer transition-all ${
            selectedColor === colorOption.code
              ? 'border-[var(--text)] shadow-[0_0_0_2px_var(--bg)_inset]'
              : 'border-black/10'
          }`}
          style={{ backgroundColor: colorOption.code }}
          aria-label={`Color ${colorOption.code}`}
        />
      ))}
    </div>
  );
}
