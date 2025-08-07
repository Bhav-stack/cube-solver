
export const COLORS = {
  U: 'bg-gray-100',      // Up, white
  D: 'bg-yellow-400', // Down, yellow
  F: 'bg-green-500',  // Front, green
  B: 'bg-blue-600',   // Back, blue
  L: 'bg-orange-500', // Left, orange
  R: 'bg-red-500',    // Right, red
} as const;

export const COLOR_NAMES: Record<keyof typeof COLORS, string> = {
  U: 'White',
  D: 'Yellow',
  F: 'Green',
  B: 'Blue',
  L: 'Orange',
  R: 'Red',
};

export const FACE_NAMES = ['U', 'L', 'F', 'R', 'B', 'D'] as const;
export type FaceName = typeof FACE_NAMES[number];

export const INITIAL_CUBE_STATE: Record<FaceName, FaceName[][]> = {
  U: Array(3).fill(null).map(() => Array(3).fill('U')),
  L: Array(3).fill(null).map(() => Array(3).fill('L')),
  F: Array(3).fill(null).map(() => Array(3).fill('F')),
  R: Array(3).fill(null).map(() => Array(3).fill('R')),
  B: Array(3).fill(null).map(() => Array(3).fill('B')),
  D: Array(3).fill(null).map(() => Array(3).fill('D')),
};

export const FACE_LAYOUT: { face: FaceName; row: number; col: number }[] = [
  { face: 'U', row: 0, col: 1 },
  { face: 'L', row: 1, col: 0 },
  { face: 'F', row: 1, col: 1 },
  { face: 'R', row: 1, col: 2 },
  { face: 'B', row: 1, col: 3 },
  { face: 'D', row: 2, col: 1 },
];
