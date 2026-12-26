import type { EraId } from './eras';
import type { Vec3 } from './geography';
import { groundHeightAt } from './geography';
import { HISTORIC_BUILDINGS } from './historicBuildings';

export type MonumentKind =
  | 'theater'
  | 'temple'
  | 'aqueduct'
  | 'forum'
  | 'insula'
  | 'cathedral'
  | 'hotel'
  | 'houses'
  | 'workshop'
  | 'basilica'
  | 'metalTower'
  | 'opera'
  | 'station'
  | 'funicular'
  | 'bridge'
  | 'skyscraper'
  | 'museum'
  | 'congress'
  | 'stadium'
  | 'amphitheater'
  | 'church'
  | 'market'
  | 'warehouse'
  | 'townhouse'
  | 'factory'
  | 'villa';

export interface MonumentDef {
  id: string;
  name: string;
  kind: MonumentKind;
  eras: EraId[];
  x: number;
  z: number;
  rotationY?: number;
  scale?: number;
  color: string;
  labelOffset?: number;
  labelDx?: number;
  labelDz?: number;
  label?: boolean;
  source?: string;
}

function def(m: MonumentDef): MonumentDef {
  return m;
}

const CORE_MONUMENTS: MonumentDef[] = [
  // ——— Lugdunum ———
  def({
    id: 'theatre-fourviere',
    name: 'Théâtre antique',
    kind: 'theater',
    eras: ['lugdunum'],
    x: -27,
    z: 1,
    rotationY: 0.5,
    scale: 1.15,
    color: '#d8c9a3',
  }),
  def({
    id: 'odeon',
    name: 'Odéon',
    kind: 'theater',
    eras: ['lugdunum'],
    x: -33,
    z: -6,
    rotationY: -0.8,
    scale: 0.7,
    color: '#cfc09a',
    labelDx: -3.5,
    labelDz: -1,
  }),
  def({
    id: 'temple-romain',
    name: 'Temple romain',
    kind: 'temple',
    eras: ['lugdunum'],
    x: -31,
    z: -10,
    rotationY: 0.3,
    color: '#e0d3af',
    labelDx: -1,
    labelDz: -3.5,
  }),
  def({
    id: 'forum',
    name: 'Forum & basilique civile',
    kind: 'forum',
    eras: ['lugdunum'],
    x: -24,
    z: -9,
    rotationY: 0.2,
    scale: 1.1,
    color: '#d5c49c',
    labelDx: 3.5,
    labelDz: -1,
  }),
  def({
    id: 'aqueduc',
    name: 'Aqueduc des monts d’Or',
    kind: 'aqueduct',
    eras: ['lugdunum'],
    x: -46,
    z: 6,
    rotationY: 0.9,
    scale: 1.2,
    color: '#c4b28a',
  }),
  def({
    id: 'insulae',
    name: 'Quartier romain de la plaine',
    kind: 'insula',
    eras: ['lugdunum'],
    x: -2,
    z: -14,
    rotationY: 0.1,
    scale: 1.2,
    color: '#cbb98f',
  }),

  // ——— Renaissance ———
  def({
    id: 'saint-jean',
    name: 'Cathédrale Saint-Jean',
    kind: 'cathedral',
    eras: ['renaissance', 'belle-epoque', 'contemporain'],
    x: -18,
    z: 2,
    rotationY: 0.15,
    scale: 1.05,
    color: '#b9a888',
    labelDx: -3,
  }),
  def({
    id: 'hotel-de-ville',
    name: 'Hôtel de ville',
    kind: 'hotel',
    eras: ['renaissance', 'belle-epoque', 'contemporain'],
    x: 1,
    z: 6,
    rotationY: -0.1,
    scale: 1.2,
    color: '#c2ab84',
    labelDx: 3.5,
    labelDz: 3.5,
  }),
  def({
    id: 'gadagne',
    name: 'Hôtel de Gadagne',
    kind: 'hotel',
    eras: ['renaissance', 'belle-epoque', 'contemporain'],
    x: -20,
    z: 10,
    rotationY: 0.4,
    scale: 0.85,
    color: '#bfa987',
  }),
  def({
    id: 'merciere',
    name: 'Maisons de la rue Mercière',
    kind: 'houses',
    eras: ['renaissance', 'belle-epoque', 'contemporain'],
    x: 3,
    z: -2,
    rotationY: 0.05,
    color: '#c8b28c',
    labelDx: 4.5,
    labelDz: -3.5,
  }),
  def({
    id: 'imprimerie',
    name: 'Imprimerie Gryphe',
    kind: 'workshop',
    eras: ['renaissance'],
    x: -1,
    z: 12,
    rotationY: -0.2,
    scale: 0.9,
    color: '#b39d78',
  }),

  // ——— Belle Époque ———
  def({
    id: 'basilique',
    name: 'Basilique de Fourvière',
    kind: 'basilica',
    eras: ['belle-epoque', 'contemporain'],
    x: -30,
    z: -3,
    rotationY: 0.25,
    scale: 1.25,
    color: '#d9d2c0',
    labelOffset: 4,
    labelDx: -3,
  }),
  def({
    id: 'tour-metallique',
    name: 'Tour métallique',
    kind: 'metalTower',
    eras: ['belle-epoque', 'contemporain'],
    x: -25,
    z: 4,
    scale: 1.1,
    color: '#8a8578',
    labelOffset: 5,
    labelDx: 3,
  }),
  def({
    id: 'opera',
    name: 'Opéra',
    kind: 'opera',
    eras: ['belle-epoque', 'contemporain'],
    x: 0,
    z: 1,
    rotationY: -0.08,
    scale: 1.05,
    color: '#c6b18d',
    labelDx: -4.5,
    labelDz: -2,
  }),
  def({
    id: 'perrache',
    name: 'Gare de Perrache',
    kind: 'station',
    eras: ['belle-epoque', 'contemporain'],
    x: 0,
    z: 28,
    rotationY: 0.06,
    scale: 1.15,
    color: '#bfa982',
  }),
  def({
    id: 'funiculaire',
    name: 'Funiculaire de Fourvière',
    kind: 'funicular',
    eras: ['belle-epoque', 'contemporain'],
    x: -21,
    z: -1,
    rotationY: -0.95,
    color: '#7d6a4f',
    labelDx: -3.5,
    labelDz: 1.5,
  }),
  def({
    id: 'pont-lafayette',
    name: 'Pont Lafayette',
    kind: 'bridge',
    eras: ['belle-epoque', 'contemporain'],
    x: 14,
    z: 2,
    rotationY: 0.35,
    color: '#9a8a6d',
  }),

  // ——— Contemporain ———
  def({
    id: 'incity',
    name: 'Tour Incity',
    kind: 'skyscraper',
    eras: ['contemporain'],
    x: 30,
    z: -4,
    scale: 1.35,
    color: '#9fb4bd',
    labelOffset: 6,
    labelDx: -4,
    labelDz: 1,
  }),
  def({
    id: 'part-dieu',
    name: 'Tour Part-Dieu',
    kind: 'skyscraper',
    eras: ['contemporain'],
    x: 34,
    z: -14,
    scale: 1.05,
    color: '#b0906a',
    labelOffset: 5,
    labelDx: 4,
    labelDz: -3,
  }),
  def({
    id: 'confluences',
    name: 'Musée des Confluences',
    kind: 'museum',
    eras: ['contemporain'],
    x: 2,
    z: 44,
    rotationY: -0.4,
    scale: 1.2,
    color: '#a8b8bc',
    labelOffset: 3,
    labelDx: 4,
    labelDz: 2,
  }),
  def({
    id: 'cite-internationale',
    name: 'Cité internationale',
    kind: 'congress',
    eras: ['contemporain'],
    x: 7,
    z: -32,
    rotationY: 0.5,
    scale: 1.1,
    color: '#b5a88a',
  }),
  def({
    id: 'stade',
    name: 'Stade de Lyon',
    kind: 'stadium',
    eras: ['contemporain'],
    x: 52,
    z: -8,
    scale: 1.3,
    color: '#a9b7c4',
    labelOffset: 3,
  }),
];

export const MONUMENTS: MonumentDef[] = [...CORE_MONUMENTS, ...HISTORIC_BUILDINGS];

export interface PositionedMonument extends MonumentDef {
  position: Vec3;
}

export function positionMonument(m: MonumentDef): PositionedMonument {
  return { ...m, position: [m.x, groundHeightAt(m.x, m.z), m.z] };
}

export const POSITIONED_MONUMENTS: PositionedMonument[] = MONUMENTS.map(positionMonument);
