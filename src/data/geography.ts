export type Vec2 = [number, number];
export type Vec3 = [number, number, number];

export interface Hill {
  name: string;
  center: Vec2;
  height: number;
  radius: number;
  color: string;
}

export const HILLS: Hill[] = [
  { name: 'Fourvière', center: [-30, -2], height: 9, radius: 13, color: '#7a8b5c' },
  { name: 'Croix-Rousse', center: [-2, -32], height: 7, radius: 13, color: '#85966a' },
];

export function groundHeightAt(x: number, z: number): number {
  let h = 0;
  for (const hill of HILLS) {
    const dx = x - hill.center[0];
    const dz = z - hill.center[1];
    const d2 = dx * dx + dz * dz;
    const r2 = hill.radius * hill.radius;
    if (d2 < r2) {
      h = Math.max(h, hill.height * (1 - d2 / r2));
    }
  }
  return h;
}

export interface River {
  name: string;
  points: Vec2[];
  width: number;
  color: string;
}

export const RIVERS: River[] = [
  {
    name: 'Saône',
    width: 4.4,
    color: '#3f8391',
    points: [
      [-14, -52],
      [-13, -40],
      [-15, -28],
      [-13, -16],
      [-14, -4],
      [-11, 8],
      [-9, 20],
      [-5, 32],
      [0, 42],
      [1, 50],
    ],
  },
  {
    name: 'Rhône',
    width: 6.2,
    color: '#2f6f82',
    points: [
      [26, -52],
      [22, -40],
      [19, -28],
      [17, -16],
      [15, -4],
      [13, 8],
      [10, 20],
      [6, 32],
      [0, 42],
      [2, 54],
      [6, 64],
    ],
  },
];

export interface District {
  name: string;
  center: Vec2;
  size: Vec2;
  color: string;
}

export const DISTRICTS: District[] = [
  { name: 'Vieux Lyon', center: [-19, 4], size: [7, 22], color: '#c7b18d' },
  { name: 'Presqu’île', center: [0, -2], size: [14, 44], color: '#d2c29c' },
  { name: 'Croix-Rousse', center: [-2, -30], size: [12, 12], color: '#a8b98a' },
  { name: 'Part-Dieu', center: [30, -10], size: [16, 18], color: '#c2b49a' },
  { name: 'Brotteaux', center: [26, -30], size: [12, 12], color: '#b7c39a' },
  { name: 'Confluence', center: [1, 46], size: [12, 12], color: '#b7c7b0' },
  { name: 'Guillotière', center: [18, 22], size: [12, 14], color: '#d0ba95' },
];

export const MAP_SIZE = { width: 130, depth: 150 };

export const CAMERA_VIEWS = {
  overview: { position: [0, 95, 105] as Vec3, target: [0, 0, 2] as Vec3 },
  oblique: { position: [-70, 55, 75] as Vec3, target: [-6, 0, 0] as Vec3 },
  fourviere: { position: [-58, 32, 38] as Vec3, target: [-26, 6, -2] as Vec3 },
  confluence: { position: [30, 30, 78] as Vec3, target: [0, 0, 38] as Vec3 },
} as const;

export type ViewId = keyof typeof CAMERA_VIEWS;
