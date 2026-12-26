import { useRef, useState, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import type { EraId } from '../data/eras';
import type { MonumentKind, PositionedMonument } from '../data/monuments';
import { MonumentBody } from './monumentShapes';

function calculateLabelPosition(
  element: THREE.Object3D,
  camera: THREE.Camera,
  size: { width: number; height: number },
): number[] {
  const projected = new THREE.Vector3()
    .setFromMatrixPosition(element.matrixWorld)
    .project(camera);

  if (projected.z < -1 || projected.z > 1) return [-1000, -1000];

  const x = (projected.x + 1) * (size.width / 2);
  const y = (1 - projected.y) * (size.height / 2);
  const mobile = size.width < 768;
  const marginX = mobile ? 84 : 110;
  const marginTop = 28;
  const marginBottom = mobile ? 110 : 64;

  return [
    THREE.MathUtils.clamp(x, marginX, size.width - marginX),
    THREE.MathUtils.clamp(y, marginTop, size.height - marginBottom),
  ];
}

const LABEL_HEIGHT: Record<MonumentKind, number> = {
  theater: 2.8,
  temple: 3.6,
  aqueduct: 4.1,
  forum: 3.1,
  insula: 2.7,
  cathedral: 5.4,
  hotel: 4.3,
  houses: 3.0,
  workshop: 3.0,
  basilica: 6.6,
  metalTower: 6.8,
  opera: 4.0,
  station: 3.8,
  funicular: 2.0,
  bridge: 2.0,
  skyscraper: 7.8,
  museum: 4.6,
  congress: 4.2,
  stadium: 2.4,
  amphitheater: 3.0,
  church: 4.0,
  market: 2.8,
  warehouse: 2.5,
  townhouse: 3.6,
  factory: 3.2,
  villa: 2.8,
};

interface MonumentProps {
  monument: PositionedMonument;
  era: EraId;
  showLabels: boolean;
  labelPortal: RefObject<HTMLDivElement>;
}

export function Monument({ monument, era, showLabels, labelPortal }: MonumentProps) {
  const group = useRef<THREE.Group>(null);
  const visible = monument.eras.includes(era);
  const progress = useRef(visible ? 1 : 0);
  const [labelShown, setLabelShown] = useState(visible);

  useFrame((_, delta) => {
    const target = visible ? 1 : 0;
    const p = progress.current;
    const next = p + (target - p) * Math.min(1, delta * 3.4);
    progress.current = Math.abs(next - target) < 0.002 ? target : next;

    if (group.current) {
      const s = Math.max(0.0001, progress.current) * (monument.scale ?? 1);
      group.current.scale.setScalar(s);
      group.current.visible = progress.current > 0.003;
    }

    const shouldShow = progress.current > 0.55;
    if (shouldShow !== labelShown) setLabelShown(shouldShow);
  });

  const labelY =
    (LABEL_HEIGHT[monument.kind] ?? 3) * (monument.scale ?? 1) +
    (monument.labelOffset ?? 0) +
    0.6;

  return (
    <group position={monument.position}>
      <group rotation={[0, monument.rotationY ?? 0, 0]}>
        <group ref={group}>
          <MonumentBody kind={monument.kind} color={monument.color} />
        </group>
      </group>
      {monument.label !== false && (
        <Html
          portal={labelPortal}
          position={[monument.labelDx ?? 0, labelY, monument.labelDz ?? 0]}
          center
          calculatePosition={calculateLabelPosition}
          pointerEvents="none"
          zIndexRange={[5, 0]}
        >
          <div
            className="monument-label"
            style={{ opacity: labelShown && showLabels ? 1 : 0 }}
            aria-hidden={!labelShown || !showLabels}
          >
            {monument.name}
          </div>
        </Html>
      )}
    </group>
  );
}
