import { useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  groundHeightAt,
  type River as RiverDefinition,
  type Vec2,
} from '../data/geography';

const SEGMENTS = 180;

const vertexShader = `
  uniform float uTime;

  varying vec2 vUv;
  varying vec3 vWorldPosition;
  varying vec3 vWorldNormal;

  void main() {
    vUv = uv;
    float surfaceWave = sin(uv.y * 15.0 - uTime * 0.85 + uv.x * 7.0) * 0.018;
    surfaceWave += sin(uv.y * 38.0 + uTime * 0.55 + uv.x * 13.0) * 0.009;
    vec3 displaced = position + normal * surfaceWave;
    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vWorldPosition = worldPosition.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec3 uDeepColor;
  uniform vec3 uShallowColor;
  uniform vec3 uFoamColor;

  varying vec2 vUv;
  varying vec3 vWorldPosition;
  varying vec3 vWorldNormal;

  void main() {
    float longWave = sin(vUv.y * 15.0 - uTime * 0.85 + sin(vUv.x * 7.0));
    float crossWave = sin(vUv.y * 38.0 + uTime * 0.55 + vUv.x * 13.0);
    float ripple = longWave * 0.65 + crossWave * 0.35;

    vec3 color = mix(uDeepColor, uShallowColor, 0.48 + ripple * 0.12);

    float edge = min(vUv.x, 1.0 - vUv.x);
    float foam = 1.0 - smoothstep(0.015, 0.11, edge);
    float foamWave = 0.5 + 0.5 * sin(vUv.y * 28.0 - uTime * 1.1);
    color = mix(color, uFoamColor, foam * (0.16 + foamWave * 0.16));

    vec3 normal = normalize(vWorldNormal);
    vec3 viewDirection = normalize(cameraPosition - vWorldPosition);
    vec3 lightDirection = normalize(vec3(-0.35, 0.85, 0.25));
    vec3 halfDirection = normalize(lightDirection + viewDirection);
    float specular = pow(max(dot(normal, halfDirection), 0.0), 42.0);
    float glint = pow(max(0.0, sin(vUv.y * 72.0 + uTime * 1.4 + vUv.x * 18.0)), 16.0);
    color += vec3(1.0, 0.94, 0.78) * specular * 0.2 + glint * 0.035;

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function makeCurve(points: Vec2[]): THREE.CatmullRomCurve3 {
  return new THREE.CatmullRomCurve3(
    points.map(([x, z]) => new THREE.Vector3(x, 0, z)),
    false,
    'centripetal',
  );
}

function buildRibbon(
  curve: THREE.CatmullRomCurve3,
  width: number,
  lift: number,
  phase: number,
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= SEGMENTS; i += 1) {
    const t = i / SEGMENTS;
    const point = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const widthAt = width * (
      1 + Math.sin(t * 19 + phase) * 0.1 + Math.sin(t * 47 + phase * 1.7) * 0.04
    );
    const halfWidth = widthAt / 2;

    for (const sign of [-1, 1]) {
      const x = point.x + side.x * halfWidth * sign;
      const z = point.z + side.z * halfWidth * sign;
      positions.push(x, groundHeightAt(x, z) + lift, z);
      uvs.push(sign === -1 ? 0 : 1, t * 16);
    }

    if (i < SEGMENTS) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

interface RiverProps {
  river: RiverDefinition;
  lift?: number;
}

export function River({ river, lift = 0 }: RiverProps) {
  const curve = useMemo(() => makeCurve(river.points), [river.points]);
  const phase = river.points[0][0] * 0.17 + river.points[0][1] * 0.07;
  const outerBank = useMemo(
    () => buildRibbon(curve, river.width + 3.6, 0.07 + lift, phase),
    [curve, river.width, lift, phase],
  );
  const innerBank = useMemo(
    () => buildRibbon(curve, river.width + 1.5, 0.13 + lift, phase),
    [curve, river.width, lift, phase],
  );
  const water = useMemo(
    () => buildRibbon(curve, river.width, 0.24 + lift, phase),
    [curve, river.width, lift, phase],
  );

  const waterMaterial = useMemo(() => {
    const deepColor = new THREE.Color(river.color);
    const shallowColor = deepColor.clone().lerp(new THREE.Color('#b8d7cb'), 0.48);
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uDeepColor: { value: deepColor },
        uShallowColor: { value: shallowColor },
        uFoamColor: { value: new THREE.Color('#e8e7d2') },
      },
      vertexShader,
      fragmentShader,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
  }, [river.color]);

  useFrame(({ clock }) => {
    waterMaterial.uniforms.uTime.value = clock.elapsedTime;
  });

  useEffect(() => {
    return () => {
      outerBank.dispose();
      innerBank.dispose();
      water.dispose();
      waterMaterial.dispose();
    };
  }, [outerBank, innerBank, water, waterMaterial]);

  return (
    <group name={river.name}>
      <mesh geometry={outerBank} receiveShadow renderOrder={1}>
        <meshStandardMaterial color="#78866a" roughness={1} metalness={0} />
      </mesh>
      <mesh geometry={innerBank} receiveShadow renderOrder={2}>
        <meshStandardMaterial color="#c8b88f" roughness={0.98} metalness={0} />
      </mesh>
      <mesh geometry={water} material={waterMaterial} renderOrder={3} />
    </group>
  );
}
