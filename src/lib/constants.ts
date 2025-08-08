
export const COLORS: Record<string, string> = {
  Up: 'bg-white',      // Up, white
  Down: 'bg-yellow-400', // Down, yellow
  Front: 'bg-green-500',  // Front, green
  Back: 'bg-blue-600',   // Back, blue
  Left: 'bg-orange-500', // Left, orange
  Right: 'bg-red-500',    // Right, red
  Empty: 'bg-gray-200', // Empty placeholder
} as const;

export const COLOR_NAMES: Record<LongFaceName | 'Empty', string> = {
  Up: 'White',
  Down: 'Yellow',
  Front: 'Green',
  Back: 'Blue',
  Left: 'Orange',
  Right: 'Red',
  Empty: 'Empty'
};

export const NOTATION_MAP: Record<FaceName | 'E', LongFaceName | 'Empty'> = {
  U: 'Up',
  D: 'Down',
  F: 'Front',
  B: 'Back',
  L: 'Left',
  R: 'Right',
  E: 'Empty',
};

export const LONG_FACE_NAMES_MAP: Record<FaceName, LongFaceName> = {
  U: 'Up',
  D: 'Down',
  F: 'Front',
  B: 'Back',
  L: 'Left',
  R: 'Right',
};

export const REVERSE_NOTATION_MAP: Record<LongFaceName, FaceName> = {
  Up: 'U',
  Down: 'D',
  Front: 'F',
  Back: 'B',
  Left: 'L',
  Right: 'R',
};


export const FACE_NAMES = ['U', 'L', 'F', 'R', 'B', 'D'] as const;
export type FaceName = typeof FACE_NAMES[number];

export const LONG_FACE_NAMES = ['Up', 'Left', 'Front', 'Right', 'Back', 'Down'] as const;
export type LongFaceName = typeof LONG_FACE_NAMES[number];

type CubeGrid = ('U'|'D'|'L'|'R'|'F'|'B'|'E')[][];
export type CubeState = Record<FaceName, CubeGrid>;

export const SOLVED_CUBE_STATE: CubeState = {
  U: Array(3).fill(null).map(() => Array(3).fill('U')),
  L: Array(3).fill(null).map(() => Array(3).fill('L')),
  F: Array(3).fill(null).map(() => Array(3).fill('F')),
  R: Array(3).fill(null).map(() => Array(3).fill('R')),
  B: Array(3).fill(null).map(() => Array(3).fill('B')),
  D: Array(3).fill(null).map(() => Array(3).fill('D')),
};

export const EMPTY_CUBE_STATE: CubeState = {
  U: Array(3).fill(null).map(() => Array(3).fill('E')),
  L: Array(3).fill(null).map(() => Array(3).fill('E')),
  F: Array(3).fill(null).map(() => Array(3).fill('E')),
  R: Array(3).fill(null).map(() => Array(3).fill('E')),
  B: Array(3).fill(null).map(() => Array(3).fill('E')),
  D: Array(3).fill(null).map(() => Array(3).fill('E')),
};


export const FACE_LAYOUT: { face: FaceName; row: number; col: number }[] = [
  { face: 'U', row: 0, col: 1 },
  { face: 'L', row: 1, col: 0 },
  { face: 'F', row: 1, col: 1 },
  { face: 'R', row: 1, col: 2 },
  { face: 'B', row: 1, col: 3 },
  { face: 'D', row: 2, col: 1 },
];
