
'use client';

import { CubeFace } from './cube-face';
import { FACE_LAYOUT, type FaceName, NOTATION_MAP, COLOR_NAMES, LongFaceName, CubeState } from '@/lib/constants';
import type { Dispatch, SetStateAction } from 'react';
import { useToast } from '@/hooks/use-toast';

interface CubeInputProps {
  cubeState: CubeState;
  setCubeState: Dispatch<SetStateAction<CubeState>>;
  selectedColor: FaceName;
  disabled?: boolean;
}

export function CubeInput({ cubeState, setCubeState, selectedColor, disabled = false }: CubeInputProps) {
  const { toast } = useToast();
  
  const handleSquareClick = (face: FaceName, row: number, col: number) => {
    if (disabled) return;

    const colorCounts: Record<FaceName, number> = { U: 0, D: 0, F: 0, B: 0, L: 0, R: 0 };
    for (const f of Object.values(cubeState)) {
      for (const r of f) {
        for (const color of r) {
            if(color !== 'E' && colorCounts[color] !== undefined) {
                colorCounts[color]++;
            }
        }
      }
    }

    const currentSquareColor = cubeState[face][row][col];

    if (colorCounts[selectedColor] >= 9 && selectedColor !== currentSquareColor) {
      toast({
        variant: 'destructive',
        title: 'Color Limit Reached',
        description: `You cannot use the ${COLOR_NAMES[NOTATION_MAP[selectedColor] as LongFaceName]} color more than 9 times.`,
      });
      return;
    }

    setCubeState(prevState => {
      const newFaceState = prevState[face].map(r => [...r]);
      newFaceState[row][col] = selectedColor;
      return {
        ...prevState,
        [face]: newFaceState,
      };
    });
  };

  return (
    <div className="flex justify-center items-center p-4">
      <div className="grid grid-cols-4 grid-rows-3 gap-2" style={{'--gap': '0.5rem'} as React.CSSProperties}>
        {FACE_LAYOUT.map(({ face, row, col }) => (
          <div
            key={face}
            className="flex flex-col items-center justify-center"
            style={{ gridRow: row + 1, gridColumn: col + 1 }}
          >
            <span className="mb-2 text-sm font-bold text-muted-foreground tracking-widest">{NOTATION_MAP[face]}</span>
            <CubeFace
              face={face}
              faceState={cubeState[face]}
              onSquareClick={handleSquareClick}
              disabled={disabled}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
