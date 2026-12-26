import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { DISTRICTS, MAP_SIZE, RIVERS, groundHeightAt } from '../data/geography';
import { River } from './River';
import { Vegetation } from './Vegetation';

const LOWLAND_COLOR = new THREE.Color('#b7b18e');
const HILL_COLOR = new THREE.Color('#718363');

function smoothstep(edge0: number, edge1: number, value: number): number {
  const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function buildGroundTexture(): THREE.DataTexture {
  const size = 128;
  const data = new Uint8Array(size * size * 4);
  let seed = 19;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };

  for (let i = 0; i < size * size; i += 1) {
    const value = Math.floor(190 + random() * 65);
    data[i * 4] = value;
    data[i * 4 + 1] = value;
    data[i * 4 + 2] = value;
    data[i * 4 + 3] = 255;
  }

  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(18, 18);
  texture.needsUpdate = true;
  return texture;
}

function buildGroundGeometry(): THREE.BufferGeometry {
  const geometry = new THREE.PlaneGeometry(MAP_SIZE.width, MAP_SIZE.depth, 128, 128);
  geometry.rotateX(-Math.PI / 2);
  const positions = geometry.attributes.position;
  const colors: number[] = [];
  const color = new THREE.Color();
  const districtColors = DISTRICTS.map((district) => new THREE.Color(district.color));

  for (let i = 0; i < positions.count; i += 1) {
    const x = positions.getX(i);
    const z = positions.getZ(i);
    const height = groundHeightAt(x, z);
    positions.setY(i, height - 0.08);

    color.copy(LOWLAND_COLOR).lerp(HILL_COLOR, Math.min(1, height / 9) * 0.88);
    color.offsetHSL(
      0,
      0,
      Math.sin(x * 0.37 + z * 0.21) * 0.018 +
        Math.sin(x * 0.11 - z * 0.29) * 0.012,
    );

    DISTRICTS.forEach((district, index) => {
      const dx = (x - district.center[0]) / (district.size[0] * 0.72);
      const dz = (z - district.center[1]) / (district.size[1] * 0.72);
      const distance = Math.sqrt(dx * dx + dz * dz);
      const influence = 1 - smoothstep(0.55, 1.2, distance);
      if (influence > 0) color.lerp(districtColors[index], influence * 0.32);
    });

    colors.push(color.r, color.g, color.b);
  }

  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

export function Terrain() {
  const ground = useMemo(buildGroundGeometry, []);
  const groundTexture = useMemo(buildGroundTexture, []);

  useEffect(() => {
    return () => {
      ground.dispose();
      groundTexture.dispose();
    };
  }, [ground, groundTexture]);

  return (
    <group>
      <mesh geometry={ground} receiveShadow>
        <meshStandardMaterial
          vertexColors
          roughness={0.93}
          metalness={0.02}
          bumpMap={groundTexture}
          bumpScale={0.14}
        />
      </mesh>
      <Vegetation />
      {RIVERS.map((river, index) => (
        <River key={river.name} river={river} lift={index * 0.035} />
      ))}
    </group>
  );
}
