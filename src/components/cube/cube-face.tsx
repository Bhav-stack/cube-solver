'use client';

import { COLORS, type FaceName, NOTATION_MAP, LongFaceName } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { CubeState } from '@/lib/constants';

interface CubeFaceProps {
  face: FaceName;
  faceState: ('U'|'D'|'L'|'R'|'F'|'B'|'E')[][];
  onSquareClick: (face: FaceName, row: number, col: number) => void;
  disabled?: boolean;
}

export function CubeFace({ face, faceState, onSquareClick, disabled = false }: CubeFaceProps) {
  return (
    <div className="grid grid-cols-3 gap-1 p-1 bg-black rounded-md shadow-inner" aria-label={`${NOTATION_MAP[face]} face`}>
      {faceState.map((row, rowIndex) =>
        row.map((color, colIndex) => {
          const longColorName = NOTATION_MAP[color] || 'Empty';
          return (
            <button
              key={`${rowIndex}-${colIndex}`}
              type="button"
              disabled={disabled}
              onClick={() => onSquareClick(face, rowIndex, colIndex)}
              className={cn(
                'w-8 h-8 md:w-10 md:h-10 rounded-sm border border-black/20',
                COLORS[longColorName as keyof typeof COLORS],
                'transition-all duration-150',
                !disabled && 'hover:scale-110 hover:z-10 focus:scale-110 focus:z-10 focus:outline-none focus:ring-2 ring-offset-2 ring-accent'
              )}
              aria-label={`Square at row ${rowIndex + 1}, column ${colIndex + 1} is ${color}`}
            />
          )
        })
      )}
    </div>
  );
}
