export interface HistoricalSource {
  id: string;
  label: string;
  url: string;
  note: string;
}

export const HISTORICAL_SOURCES: HistoricalSource[] = [
  {
    id: 'lyon-unesco',
    label: 'Ville de Lyon — Site historique UNESCO',
    url: 'https://www.lyon.fr/sortir-et-decouvrir/decouvrir-lyon-et-son-patrimoine/le-site-historique-de-lyon-distingue-par',
    note: 'Fourvière, Vieux Lyon, pentes de la Croix-Rousse, presqu’île et lectures paysagères du site.',
  },
  {
    id: 'lugdunum-theatres',
    label: 'Musée Lugdunum — Théâtres romains',
    url: 'https://lugdunum.grandlyon.com/fr/un-musee-de-sites/theatres-romains',
    note: 'Grand théâtre adossé à la pente et odéon, classés Monuments historiques en 1905.',
  },
  {
    id: 'lugdunum-trois-gaules',
    label: 'Musée Lugdunum — Sanctuaire des Trois Gaules',
    url: 'https://lugdunum.grandlyon.com/fr/content/download/542/3736?version=6',
    note: 'Sanctuaire fédéral et amphithéâtre des Trois Gaules sur les pentes de la Croix-Rousse.',
  },
  {
    id: 'pop-bullioud',
    label: 'POP / Mérimée — Hôtel Bullioud, PA00117911',
    url: 'https://pop.culture.gouv.fr/notice/merimee/PA00117911',
    note: 'Maison du XVIe siècle, 8 rue Juiverie, et galerie de Philibert Delorme.',
  },
  {
    id: 'pop-gadagne',
    label: 'POP / Mérimée — Hôtel de Gadagne, PA00117816',
    url: 'https://pop.culture.gouv.fr/notice/merimee/PA00117816',
    note: 'Ensemble architectural du XVIe siècle, rue Gadagne.',
  },
  {
    id: 'pop-thomassin',
    label: 'POP / Mérimée — Maison Thomassin, PA00117901',
    url: 'https://pop.culture.gouv.fr/notice/merimee/PA00117901',
    note: 'Place du Change et quai Romain-Rolland, galeries et tour d’escalier.',
  },
  {
    id: 'pop-saint-nizier',
    label: 'POP / Mérimée — Église Saint-Nizier, PA00117801',
    url: 'https://pop.culture.gouv.fr/notice/merimee/PA00117801',
    note: 'Collégiale de la presqu’île, reconstruite à partir du XVe siècle.',
  },
  {
    id: 'pop-hotel-dieu',
    label: 'POP / Mérimée — Hôtel-Dieu, PA00117821',
    url: 'https://pop.culture.gouv.fr/notice/merimee/PA00117821',
    note: 'Ensemble hospitalier développé du XVIIe au XIXe siècle, rue de l’Hôpital.',
  },
  {
    id: 'pop-bourse',
    label: 'POP / Mérimée — Palais du Commerce, PA00117979',
    url: 'https://pop.culture.gouv.fr/notice/merimee/PA00117979',
    note: 'Palais de la Bourse édifié de 1855 à 1862, place des Cordeliers et place de la Bourse.',
  },
  {
    id: 'pop-perrache',
    label: 'POP / Mérimée — Gare de Lyon-Perrache, IA69000834',
    url: 'https://pop.culture.gouv.fr/notice/merimee/IA69000834',
    note: 'Gare inaugurée en 1857, agrandissements et relation avec le port Rambaud.',
  },
  {
    id: 'pop-terminus',
    label: 'POP / Mérimée — Hôtel Terminus, IA69001023',
    url: 'https://pop.culture.gouv.fr/notice/merimee/IA69001023',
    note: 'Hôtel de voyageurs associé à la gare de Perrache, début du XXe siècle.',
  },
  {
    id: 'pop-maison-seve',
    label: 'POP / Mérimée — Maison des Sève, PA00117936',
    url: 'https://pop.culture.gouv.fr/notice/merimee/PA00117936',
    note: 'Maison des XVe–XVIe siècles organisée autour de cours et d’une tour d’escalier.',
  },
  {
    id: 'lyon-croix-rousse',
    label: 'Ville de Lyon — Pentes de la Croix-Rousse',
    url: 'https://www.lyon.fr/decouvrir-lyon/balades-lyon/quartier-de-la-soie-pentes-de-la-croix-rousse',
    note: 'Dénivelé, rues en courbes de niveau, escaliers, traboules et immeubles d’ateliers de canuts.',
  },
  {
    id: 'cite-internationale',
    label: 'Cité internationale de Lyon — Présentation',
    url: 'https://www.cite-internationale-lyon.fr/',
    note: 'Quartier conçu par Renzo Piano et Michel Corajoud, équipements culturels et jardin public.',
  },
  {
    id: 'lugdunum-aqueducs',
    label: 'Aqueducs antiques de Lyon — Notice de synthèse',
    url: 'https://fr.wikipedia.org/wiki/Aqueduc_de_l%27Yzeron',
    note: 'Réseau des quatre aqueducs antiques desservant Lugdunum, dont l’Yzeron et le Gier.',
  },
];

export function getSource(id: string): HistoricalSource | undefined {
  return HISTORICAL_SOURCES.find((source) => source.id === id);
}
