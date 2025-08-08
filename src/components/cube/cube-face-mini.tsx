
'use client';

import { COLORS, type FaceName, NOTATION_MAP } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface CubeFaceMiniProps {
  face: FaceName;
  isHighlighted: boolean;
}

export function CubeFaceMini({ face, isHighlighted }: CubeFaceMiniProps) {
    const longFaceName = NOTATION_MAP[face] || 'Empty';
    const colorClass = COLORS[longFaceName];

  return (
    <div className={cn(
        "w-8 h-8 rounded-sm grid grid-cols-2 grid-rows-2 gap-px p-0.5 transition-all duration-300",
        colorClass,
        isHighlighted ? 'ring-4 ring-offset-2 ring-offset-muted/30 ring-primary scale-125' : 'ring-0'
        )}>
        {Array(4).fill(0).map((_, i) => (
             <div key={i} className="w-full h-full bg-black/10 rounded-px" />
        ))}
    </div>
  );
}
