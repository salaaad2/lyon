import { useMemo } from 'react';
import * as THREE from 'three';
import { Line } from '@react-three/drei';
import {
  DISTRICTS,
  MAP_SIZE,
  RIVERS,
  groundHeightAt,
  type Vec2,
} from '../data/geography';

function buildGroundGeometry(): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(MAP_SIZE.width, MAP_SIZE.depth, 110, 110);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    pos.setY(i, groundHeightAt(pos.getX(i), pos.getZ(i)) - 0.08);
  }
  geo.computeVertexNormals();
  return geo;
}

function buildPatchGeometry(center: Vec2, size: Vec2, lift: number): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(size[0], size[1], 12, 12);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) + center[0];
    const z = pos.getZ(i) + center[1];
    pos.setY(i, groundHeightAt(x, z) + lift);
    pos.setX(i, x);
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();
  return geo;
}

function riverPoints(points: Vec2[]): [number, number, number][] {
  const curve = new THREE.CatmullRomCurve3(
    points.map(([x, z]) => new THREE.Vector3(x, 0, z)),
  );
  return curve.getPoints(80).map((p) => [p.x, groundHeightAt(p.x, p.z) + 0.3, p.z]);
}

export function Terrain() {
  const ground = useMemo(buildGroundGeometry, []);
  const patches = useMemo(
    () =>
      DISTRICTS.map((d) => ({
        ...d,
        geometry: buildPatchGeometry(d.center, d.size, 0.05),
      })),
    [],
  );
  const rivers = useMemo(
    () => RIVERS.map((r) => ({ ...r, line: riverPoints(r.points) })),
    [],
  );

  return (
    <group>
      <mesh geometry={ground} receiveShadow>
        <meshStandardMaterial color="#b9b08d" roughness={1} metalness={0} />
      </mesh>

      {patches.map((p) => (
        <mesh key={p.name} geometry={p.geometry}>
          <meshStandardMaterial
            color={p.color}
            roughness={1}
            transparent
            opacity={0.55}
            polygonOffset
            polygonOffsetFactor={-1}
          />
        </mesh>
      ))}

      {rivers.map((r) => (
        <group key={r.name}>
          <Line
            points={r.line}
            lineWidth={r.width * 7}
            color={r.color}
            transparent
            opacity={0.95}
          />
          <Line
            points={r.line}
            lineWidth={r.width * 7}
            color="#ffffff"
            transparent
            opacity={0.12}
          />
        </group>
      ))}
    </group>
  );
}
