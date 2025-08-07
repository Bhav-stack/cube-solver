
'use client';

import { useMemo } from 'react';
import { COLORS, COLOR_NAMES, LongFaceName, LONG_FACE_NAMES, REVERSE_NOTATION_MAP, FaceName, CubeState } from '@/lib/constants';
import { cn } from '@/lib/utils';
import type { Dispatch, SetStateAction } from 'react';

interface ColorPickerProps {
  selectedColor: LongFaceName;
  setSelectedColor: Dispatch<SetStateAction<LongFaceName>>;
  cubeState: CubeState;
}

export function ColorPicker({ selectedColor, setSelectedColor, cubeState }: ColorPickerProps) {
  const colorCounts = useMemo(() => {
    const counts: Record<FaceName, number> = { U: 0, D: 0, F: 0, B: 0, L: 0, R: 0 };
    for (const face of Object.values(cubeState)) {
      for (const row of face) {
        for (const color of row) {
          if (color !== 'E' && counts[color] !== undefined) {
            counts[color]++;
          }
        }
      }
    }
    return counts;
  }, [cubeState]);

  return (
    <div className="flex flex-col items-center gap-4">
      <h3 className="text-lg font-medium text-center">Select a Color</h3>
      <div className="grid grid-cols-3 gap-4">
        {LONG_FACE_NAMES.map((color) => {
          const shortColor = REVERSE_NOTATION_MAP[color];
          const count = colorCounts[shortColor] || 0;
          const isFull = count >= 9;

          return (
            <div key={color} className="relative flex flex-col items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedColor(color)}
                disabled={isFull && selectedColor !== color}
                className={cn(
                  'w-12 h-12 rounded-lg border-2 shadow-md transition-all transform duration-200',
                  COLORS[color],
                  selectedColor === color
                    ? 'border-primary ring-4 ring-primary/30 scale-110'
                    : 'border-transparent hover:scale-105',
                  isFull && selectedColor !== color ? 'opacity-50 cursor-not-allowed' : ''
                )}
                aria-label={`Select ${COLOR_NAMES[color]} color`}
              />
              <span className="text-xs font-medium text-muted-foreground">{COLOR_NAMES[color]}</span>
              <div className="absolute -top-1 -right-2 bg-primary text-primary-foreground rounded-full text-xs w-5 h-5 flex items-center justify-center font-bold">
                {count}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
