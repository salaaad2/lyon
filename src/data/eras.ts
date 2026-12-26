export type EraId = 'lugdunum' | 'renaissance' | 'belle-epoque' | 'contemporain';

export interface Era {
  id: EraId;
  name: string;
  period: string;
  tagline: string;
  narrative: string[];
  color: string;
  accent: string;
}

export const ERAS: Era[] = [
  {
    id: 'lugdunum',
    name: 'Lugdunum',
    period: '43 av. J.-C. — IVᵉ siècle',
    tagline: 'La capitale des Gaules',
    narrative: [
      'En 43 av. J.-C., le général romain Munatius Plancus fonde Lugdunum sur la colline de Fourvière, au confluent du Rhône et de la Saône.',
      'La colonie romaine devient la capitale des Gaules : forums, basiliques, temples et deux théâtres y rassemblent une population de plusieurs dizaines de milliers d’habitants.',
      'Des aqueducs acheminent l’eau depuis les monts du Lyonnais. Les empereurs Claude et Caracalla y sont nés.',
    ],
    color: '#c9a959',
    accent: '#8a6d2f',
  },
  {
    id: 'renaissance',
    name: 'Renaissance',
    period: 'XVᵉ — XVIᵉ siècle',
    tagline: 'La cité des merchants et des imprimeurs',
    narrative: [
      'Au Moyen Âge tardif, Lyon renoue avec la prospérité grâce aux foires de change et au commerce de la soie, tissée dans les ateliers de la Presqu’île.',
      'Les banques italiennes — Florentins, Génois, Lucquois — bâtissent des hôtels particuliers aux cours intérieures et aux façades sculptées, notamment dans le Vieux Lyon.',
      'L’imprimerie fait de Lyon l’une des capitales européennes du livre : les presses de Sébastien Gryphe et de la famille de Tournes rayonnent dans toute l’Europe.',
    ],
    color: '#a9714b',
    accent: '#6e4326',
  },
  {
    id: 'belle-epoque',
    name: 'Belle Époque',
    period: '1870 — 1914',
    tagline: 'La soie, la lumière et les ascenseurs',
    narrative: [
      'L’industrie lyonnaise triomphe : la soie fait la richesse des canuts des pentes de la Croix-Rousse, tandis que la chimie et la mécanique transforment la périphérie.',
      'La basilique Notre-Dame de Fourvière s’élève au-dessus de la ville, et la tour métallique de 1894 défie les 100 mètres, inspirée par sa cousine parisienne.',
      'Funiculaires, tramways et grands magasins dessinent une ville moderne qui s’exhibe lors de l’Exposition universelle de 1894.',
    ],
    color: '#7d5ba6',
    accent: '#4e3572',
  },
  {
    id: 'contemporain',
    name: 'Lyon contemporain',
    period: 'XXᵉ — XXIᵉ siècle',
    tagline: 'La métropole en mouvement',
    narrative: [
      'Après-guerre, Lyon se réinvente : le quartier de la Part-Dieu et sa tour de 1977 affirment la vocation tertiaire de la métropole.',
      'Le renouvellement urbain des années 2000 transforme la Confluence, ancien site industriel au confluent, en quartier durable autour du musée des Confluences.',
      'Tour Incity, Cité internationale de Renzo Piano, tramways et vélos en libre-service : Lyon cultive aujourd’hui une identité de métropole européenne, entre patrimoine classé à l’UNESCO et architecture contemporaine.',
    ],
    color: '#3f7d6e',
    accent: '#185347',
  },
];

export function getEra(id: EraId): Era {
  return ERAS.find((e) => e.id === id) ?? ERAS[0];
}
