
'use client';

import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { COLORS, type FaceName } from '@/lib/constants';

const CUBIE_SIZE = 50; // In pixels
const CUBIE_GAP = 3;

type Vector3 = [number, number, number];

interface CubieProps {
  position: Vector3;
  faces: { side: string; color: FaceName }[];
  style: React.CSSProperties;
}

const Cubie: React.FC<CubieProps> = ({ position, faces, style }) => {
  const [x, y, z] = position;
  const positionStyle: React.CSSProperties = {
    transform: `translateX(${x * (CUBIE_SIZE + CUBIE_GAP)}px) translateY(${y * (CUBIE_SIZE + CUBIE_GAP)}px) translateZ(${z * (CUBIE_SIZE + CUBIE_GAP)}px)`,
  };

  return (
    <div className="absolute w-[50px] h-[50px] transform-style-preserve-3d" style={{ ...positionStyle, ...style }}>
      {faces.map(({ side, color }) => {
        let rotation = '';
        switch (side) {
          case 'front':  rotation = `rotateY(0deg)`; break;
          case 'back':   rotation = `rotateY(180deg)`; break;
          case 'right':  rotation = `rotateY(90deg)`; break;
          case 'left':   rotation = `rotateY(-90deg)`; break;
          case 'top':    rotation = `rotateX(90deg)`; break;
          case 'bottom': rotation = `rotateX(-90deg)`; break;
        }

        return (
          <div
            key={side}
            className={cn('absolute w-[50px] h-[50px] border border-black/50', COLORS[color])}
            style={{ transform: `${rotation} translateZ(${CUBIE_SIZE / 2}px)` }}
          />
        );
      })}
    </div>
  );
};

const getCubieFaces = (pos: Vector3): { side: string; color: FaceName }[] => {
  const faces = [];
  if (pos[2] === 1) faces.push({ side: 'front', color: 'F' });
  if (pos[2] === -1) faces.push({ side: 'back', color: 'B' });
  if (pos[0] === 1) faces.push({ side: 'right', color: 'R' });
  if (pos[0] === -1) faces.push({ side: 'left', color: 'L' });
  if (pos[1] === 1) faces.push({ side: 'top', color: 'U' });
  if (pos[1] === -1) faces.push({ side: 'bottom', color: 'D' });
  return faces;
};

const cubiePositions = (() => {
  const positions: Vector3[] = [];
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        if (x === 0 && y === 0 && z === 0) continue;
        positions.push([x, y, z]);
      }
    }
  }
  return positions;
})();


interface AnimatedCubeProps {
    move: string | null;
    className?: string;
}

export const AnimatedCube: React.FC<AnimatedCubeProps> = ({ move, className }) => {
    const [cubeRotation, setCubeRotation] = useState({ x: -25, y: -35 });
    const [isDragging, setIsDragging] = useState(false);
    const dragStartPos = useRef({ x: 0, y: 0 });

    const [animationStyles, setAnimationStyles] = useState<React.CSSProperties[]>(Array(cubiePositions.length).fill({}));
    
    useEffect(() => {
        if (!move) return;

        const baseMove = move.charAt(0);
        const isPrime = move.includes("'");
        const isDouble = move.includes("2");
        const angle = isDouble ? 180 : isPrime ? -90 : 90;
        
        let axis: 'X' | 'Y' | 'Z' | null = null;
        let sliceIndex: number | null = null;
        let sliceValue: number | null = null;

        switch(baseMove) {
            case 'R': axis = 'X'; sliceIndex = 0; sliceValue = 1; break;
            case 'L': axis = 'X'; sliceIndex = 0; sliceValue = -1; break;
            case 'U': axis = 'Y'; sliceIndex = 1; sliceValue = 1; break;
            case 'D': axis = 'Y'; sliceIndex = 1; sliceValue = -1; break;
            case 'F': axis = 'Z'; sliceIndex = 2; sliceValue = 1; break;
            case 'B': axis = 'Z'; sliceIndex = 2; sliceValue = -1; break;
        }

        if (axis === null || sliceIndex === null || sliceValue === null) return;
        
        const rotationDirection = (baseMove === 'L' || baseMove === 'D' || baseMove === 'B') ? -1 : 1;
        const transform = `rotate${axis}(${angle * rotationDirection}deg)`;
        
        const newStyles = cubiePositions.map((pos, i) => {
            if (pos[sliceIndex!] === sliceValue) {
                return { transform: transform, transition: 'transform 0.5s ease-in-out' };
            }
            return { transition: 'transform 0.5s ease-in-out' };
        });

        setAnimationStyles(newStyles);
        
        const timer = setTimeout(() => {
            setAnimationStyles(Array(cubiePositions.length).fill({ transform: 'rotateX(0) rotateY(0) rotateZ(0)', transition: 'transform 0.5s' }));
        }, 1000);

        return () => clearTimeout(timer);

    }, [move]);
    
    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        dragStartPos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = useCallback((e: MouseEvent) => {
        if (!isDragging) return;
        const dx = e.clientX - dragStartPos.current.x;
        const dy = e.clientY - dragStartPos.current.y;
        setCubeRotation(prev => ({
            x: prev.x - dy * 0.25,
            y: prev.y + dx * 0.25,
        }));
        dragStartPos.current = { x: e.clientX, y: e.clientY };
    }, [isDragging]);

    const handleMouseUp = useCallback(() => {
        setIsDragging(false);
    }, []);

    useEffect(() => {
        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        } else {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        }
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, handleMouseMove, handleMouseUp]);


    return (
        <div 
          className={cn("w-full h-full flex items-center justify-center perspective-[1000px] cursor-grab", isDragging && 'cursor-grabbing', className)}
          onMouseDown={handleMouseDown}
        >
            <div 
              className="transform-style-preserve-3d"
              style={{ transform: `rotateX(${cubeRotation.x}deg) rotateY(${cubeRotation.y}deg)` }}
            >
                {cubiePositions.map((pos, i) => (
                    <Cubie 
                        key={i} 
                        position={pos} 
                        faces={getCubieFaces(pos)}
                        style={animationStyles[i]}
                    />
                ))}
            </div>
        </div>
    );
};
