# Lyon — À travers le temps

Carte 3D interactive de Lyon construite avec React, TypeScript, Vite, Three.js et React Three Fiber.
Explorez la ville à travers quatre époques — **Lugdunum**, **Renaissance**, **Belle Époque** et **Lyon contemporain** — avec des monuments qui apparaissent et se transforment dans la scène.

## Démarrer

```bash
npm install
npm run dev
```

## Vérifier

```bash
npm run build
```

## Fonctionnalités

- **Scène 3D** : Rhône et Saône, colline de Fourvière, plateau de la Croix-Rousse, quartiers — géographie stylisée partageant une même fonction de hauteur de sol (`groundHeightAt`) pour un relief cohérent.
- **25 monuments** composés de primitives géométriques (théâtre antique, aqueduc, cathédrale Saint-Jean, basilique de Fourvière, tour métallique, tour Incity, musée des Confluences…), chacun visible à une ou plusieurs époques avec transitions animées.
- **Curseur des époques** avec lecture automatique (9 s par époque) et barre de progression.
- **Récit historique** de chaque époque dans un panneau dédié (repliable sur mobile).
- **Commandes de vue** : quatre cadrages prédéfinis avec transitions de caméra douces, rotation/zoom/déplacement libres (OrbitControls), affichage des étiquettes activable.
- **Responsive** : fog désactivé et interface compacte sur petit écran, étiquettes lisibles (fond crème, contraste renforcé, décalages anti-chevauchement).

## Structure

```
src/
  data/           époques, géographie, monuments (données pures)
  components/
    Scene.tsx         Canvas, caméra, lumières, fog adaptatif
    Terrain.tsx       sol déformé, fleuves, quartiers
    Monument.tsx      transitions animées + étiquettes
    monumentShapes.tsx  les 19 formes de monuments
    EraTimeline.tsx   curseur des époques + lecture automatique
    NarrativePanel.tsx  récit de l'époque courante
    ViewControls.tsx  cadrages, étiquettes, aide
    Guide.tsx         guide d'utilisation
```
