import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { HILLS, groundHeightAt } from '../data/geography';
import { POSITIONED_MONUMENTS } from '../data/monuments';

interface Tree {
  x: number;
  y: number;
  z: number;
  scale: number;
  rotation: number;
  tint: THREE.Color;
}

function seededRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

function createTrees(): Tree[] {
  const random = seededRandom(731);
  const trees: Tree[] = [];

  for (const hill of HILLS) {
    for (let i = 0; i < 90; i += 1) {
      const angle = random() * Math.PI * 2;
      const radius = Math.sqrt(random()) * hill.radius * 0.9;
      const x = hill.center[0] + Math.cos(angle) * radius;
      const z = hill.center[1] + Math.sin(angle) * radius;
      const y = groundHeightAt(x, z);

      if (y < 1.1) continue;
      if (POSITIONED_MONUMENTS.some((m) => Math.hypot(x - m.x, z - m.z) < 3.8)) continue;

      trees.push({
        x,
        y,
        z,
        scale: 0.65 + random() * 0.65,
        rotation: random() * Math.PI * 2,
        tint: new THREE.Color().setHSL(
          0.25 + random() * 0.045,
          0.28 + random() * 0.18,
          0.27 + random() * 0.1,
        ),
      });
    }
  }

  return trees;
}

export function Vegetation() {
  const { trunks, crowns } = useMemo(() => {
    const trees = createTrees();
    const trunkGeometry = new THREE.CylinderGeometry(0.08, 0.12, 0.65, 5);
    const crownGeometry = new THREE.IcosahedronGeometry(0.62, 1);
    const trunkMaterial = new THREE.MeshStandardMaterial({
      color: '#6d5b3f',
      roughness: 1,
    });
    const crownMaterial = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.95,
      flatShading: true,
    });
    const trunkMesh = new THREE.InstancedMesh(
      trunkGeometry,
      trunkMaterial,
      trees.length,
    );
    const crownMesh = new THREE.InstancedMesh(
      crownGeometry,
      crownMaterial,
      trees.length,
    );
    const dummy = new THREE.Object3D();

    trees.forEach((tree, index) => {
      dummy.rotation.set(0, tree.rotation, 0);
      dummy.scale.setScalar(tree.scale);
      dummy.position.set(tree.x, tree.y + 0.32 * tree.scale, tree.z);
      dummy.updateMatrix();
      trunkMesh.setMatrixAt(index, dummy.matrix);

      dummy.scale.set(tree.scale * 0.9, tree.scale * 1.15, tree.scale * 0.9);
      dummy.position.set(tree.x, tree.y + 0.95 * tree.scale, tree.z);
      dummy.updateMatrix();
      crownMesh.setMatrixAt(index, dummy.matrix);
      crownMesh.setColorAt(index, tree.tint);
    });

    trunkMesh.instanceMatrix.needsUpdate = true;
    crownMesh.instanceMatrix.needsUpdate = true;
    if (crownMesh.instanceColor) crownMesh.instanceColor.needsUpdate = true;
    trunkMesh.castShadow = true;
    crownMesh.castShadow = true;
    crownMesh.receiveShadow = true;
    trunkMesh.frustumCulled = false;
    crownMesh.frustumCulled = false;

    return { trunks: trunkMesh, crowns: crownMesh };
  }, []);

  useEffect(() => {
    return () => {
      trunks.geometry.dispose();
      crowns.geometry.dispose();
      trunks.material.dispose();
      crowns.material.dispose();
    };
  }, [trunks, crowns]);

  return (
    <group name="Vegetation">
      <primitive object={trunks} />
      <primitive object={crowns} />
    </group>
  );
}
