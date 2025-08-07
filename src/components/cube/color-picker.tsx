'use client';

import { COLORS, COLOR_NAMES, LongFaceName, LONG_FACE_NAMES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import type { Dispatch, SetStateAction } from 'react';

interface ColorPickerProps {
  selectedColor: LongFaceName;
  setSelectedColor: Dispatch<SetStateAction<LongFaceName>>;
}

export function ColorPicker({ selectedColor, setSelectedColor }: ColorPickerProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      <h3 className="text-lg font-medium text-center">Select a Color</h3>
      <div className="grid grid-cols-3 gap-4">
        {LONG_FACE_NAMES.map((color) => (
          <div key={color} className="flex flex-col items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedColor(color)}
              className={cn(
                'w-12 h-12 rounded-lg border-2 shadow-md transition-all transform duration-200',
                COLORS[color],
                selectedColor === color
                  ? 'border-primary ring-4 ring-primary/30 scale-110'
                  : 'border-transparent hover:scale-105'
              )}
              aria-label={`Select ${COLOR_NAMES[color]} color`}
            />
            <span className="text-xs font-medium text-muted-foreground">{COLOR_NAMES[color]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
