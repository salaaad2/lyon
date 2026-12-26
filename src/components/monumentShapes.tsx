import type { MonumentKind } from '../data/monuments';

interface ShapeProps {
  kind: MonumentKind;
  color: string;
}

function Stone({ color, ...props }: { color: string } & Record<string, unknown>) {
  return (
    <meshStandardMaterial color={color} roughness={0.9} metalness={0.05} {...props} />
  );
}

function Theater({ color }: { color: string }) {
  const tiers = [
    { r: 2.3, h: 1.7 },
    { r: 1.85, h: 1.3 },
    { r: 1.4, h: 0.95 },
    { r: 0.95, h: 0.6 },
  ];
  return (
    <group>
      {tiers.map((t, i) => (
        <mesh key={i} position={[0, t.h / 2, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[t.r, t.r, t.h, 24, 1, false, 0, Math.PI]} />
          <Stone color={color} />
        </mesh>
      ))}
      <mesh position={[0, 0.25, 1.5]} castShadow>
        <boxGeometry args={[3.4, 0.5, 1.4]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[0, 0.9, 2.1]} castShadow>
        <boxGeometry args={[3.4, 1.3, 0.25]} />
        <Stone color={color} />
      </mesh>
    </group>
  );
}

function Temple({ color }: { color: string }) {
  const cols = [-1.1, -0.55, 0, 0.55, 1.1];
  return (
    <group>
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[3, 0.4, 2]} />
        <Stone color={color} />
      </mesh>
      {cols.map((x, i) => (
        <mesh key={i} position={[x, 1.15, 0.75]} castShadow>
          <cylinderGeometry args={[0.11, 0.13, 1.5, 10]} />
          <Stone color={color} />
        </mesh>
      ))}
      {cols.map((x, i) => (
        <mesh key={`b${i}`} position={[x, 1.15, -0.75]} castShadow>
          <cylinderGeometry args={[0.11, 0.13, 1.5, 10]} />
          <Stone color={color} />
        </mesh>
      ))}
      <mesh position={[0, 2.0, 0]} castShadow>
        <boxGeometry args={[3, 0.3, 2]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[0, 2.55, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[1.9, 0.9, 4]} />
        <Stone color={color} />
      </mesh>
    </group>
  );
}

function Aqueduct({ color }: { color: string }) {
  const arches = [-3, -1.5, 0, 1.5, 3];
  return (
    <group>
      {arches.map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          <mesh position={[-0.55, 0.9, 0]} castShadow>
            <boxGeometry args={[0.3, 1.8, 0.5]} />
            <Stone color={color} />
          </mesh>
          <mesh position={[0.55, 0.9, 0]} castShadow>
            <boxGeometry args={[0.3, 1.8, 0.5]} />
            <Stone color={color} />
          </mesh>
          <mesh position={[0, 1.8, 0]} rotation={[0, 0, 0]} castShadow>
            <torusGeometry args={[0.55, 0.14, 8, 16, Math.PI]} />
            <Stone color={color} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 2.55, 0]} castShadow>
        <boxGeometry args={[8, 0.35, 0.7]} />
        <Stone color={color} />
      </mesh>
      {arches.map((x, i) => (
        <group key={`top${i}`} position={[x, 2.7, 0]}>
          <mesh position={[-0.4, 0.45, 0]} castShadow>
            <boxGeometry args={[0.22, 0.9, 0.4]} />
            <Stone color={color} />
          </mesh>
          <mesh position={[0.4, 0.45, 0]} castShadow>
            <boxGeometry args={[0.22, 0.9, 0.4]} />
            <Stone color={color} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 3.25, 0]} castShadow>
        <boxGeometry args={[8, 0.25, 0.55]} />
        <Stone color={color} />
      </mesh>
    </group>
  );
}

function Forum({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.06, 0]} receiveShadow>
        <boxGeometry args={[5.5, 0.12, 4]} />
        <Stone color="#c9bb95" />
      </mesh>
      <mesh position={[-1.2, 1.0, -0.8]} castShadow>
        <boxGeometry args={[2.6, 1.8, 1.6]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[-1.2, 2.05, -0.8]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[1.9, 0.5, 4]} />
        <Stone color={color} />
      </mesh>
      {[-2.2, -1.6, -1.0, -0.4, 0.2].map((x, i) => (
        <mesh key={i} position={[x, 0.75, 0.9]} castShadow>
          <cylinderGeometry args={[0.09, 0.1, 1.3, 8]} />
          <Stone color={color} />
        </mesh>
      ))}
      <mesh position={[-1.0, 1.5, 0.9]} castShadow>
        <boxGeometry args={[2.6, 0.2, 0.5]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[1.6, 0.5, 0.6]} castShadow>
        <boxGeometry args={[1.2, 0.9, 1.2]} />
        <Stone color={color} />
      </mesh>
    </group>
  );
}

function Insula({ color }: { color: string }) {
  const blocks = [
    { p: [-1.4, 0.7, -1.0] as const, s: [1.6, 1.4, 1.4] as const },
    { p: [0.4, 0.95, -1.1] as const, s: [1.4, 1.9, 1.3] as const },
    { p: [-1.3, 0.55, 0.7] as const, s: [1.7, 1.1, 1.3] as const },
    { p: [0.5, 0.65, 0.8] as const, s: [1.5, 1.3, 1.2] as const },
  ];
  return (
    <group>
      {blocks.map((b, i) => (
        <mesh key={i} position={[...b.p]} castShadow receiveShadow>
          <boxGeometry args={[...b.s]} />
          <Stone color={color} />
        </mesh>
      ))}
    </group>
  );
}

function Cathedral({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.9, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.7, 1.8, 4.4]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[0, 2.05, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[1.55, 0.7, 4]} />
        <Stone color="#8d7f66" />
      </mesh>
      <mesh position={[0, 0.85, 0.4]} castShadow>
        <boxGeometry args={[3.4, 1.7, 1.4]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[0, 1.95, 0.4]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[2.3, 0.5, 4]} />
        <Stone color="#8d7f66" />
      </mesh>
      {[-0.85, 0.85].map((x, i) => (
        <group key={i} position={[x, 0, -2.5]}>
          <mesh position={[0, 1.6, 0]} castShadow>
            <boxGeometry args={[0.75, 3.2, 0.75]} />
            <Stone color={color} />
          </mesh>
          <mesh position={[0, 3.45, 0]} castShadow>
            <coneGeometry args={[0.55, 0.9, 4]} />
            <Stone color="#8d7f66" />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 2.6, -1.2]} castShadow>
        <cylinderGeometry args={[0.16, 0.2, 1.6, 8]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[0, 3.7, -1.2]} castShadow>
        <coneGeometry args={[0.28, 1.1, 8]} />
        <Stone color="#8d7f66" />
      </mesh>
    </group>
  );
}

function Hotel({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.75, -0.9]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 1.5, 1.1]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[-1.35, 0.6, 0.5]} castShadow>
        <boxGeometry args={[0.7, 1.2, 1.9]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[1.35, 0.6, 0.5]} castShadow>
        <boxGeometry args={[0.7, 1.2, 1.9]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[0, 1.65, -0.9]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[2.35, 0.5, 4]} />
        <Stone color="#8d7f66" />
      </mesh>
      <mesh position={[0, 1.35, 0.9]} castShadow>
        <boxGeometry args={[0.9, 2.7, 0.7]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[0, 2.95, 0.9]} castShadow>
        <coneGeometry args={[0.75, 0.7, 4]} />
        <Stone color="#8d7f66" />
      </mesh>
      <mesh position={[0, 3.45, 0.9]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.5, 6]} />
        <Stone color="#6b5d45" />
      </mesh>
    </group>
  );
}

function Houses({ color }: { color: string }) {
  const houses = [
    { x: -1.8, h: 1.3, c: color },
    { x: -0.9, h: 1.7, c: '#bfa077' },
    { x: 0.0, h: 1.45, c: color },
    { x: 0.9, h: 1.85, c: '#b3956e' },
    { x: 1.8, h: 1.35, c: color },
  ];
  return (
    <group>
      {houses.map((h, i) => (
        <group key={i} position={[h.x, 0, 0]}>
          <mesh position={[0, h.h / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.82, h.h, 1.3]} />
            <Stone color={h.c} />
          </mesh>
          <mesh position={[0, h.h + 0.22, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <coneGeometry args={[0.62, 0.45, 4]} />
            <Stone color="#8d6f4f" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Workshop({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.65, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 1.3, 1.6]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[0, 1.5, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[1.6, 0.5, 4]} />
        <Stone color="#8d6f4f" />
      </mesh>
      <mesh position={[0, 0.75, 0.83]}>
        <boxGeometry args={[1.4, 0.7, 0.06]} />
        <meshStandardMaterial color="#3d3222" roughness={0.6} />
      </mesh>
      <mesh position={[0.85, 2.0, -0.4]} castShadow>
        <cylinderGeometry args={[0.12, 0.16, 1.4, 8]} />
        <Stone color="#9a8462" />
      </mesh>
    </group>
  );
}

function Basilica({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.7, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.6, 1.4, 3.6]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[0, 1.75, -0.4]} castShadow>
        <cylinderGeometry args={[0.85, 0.9, 0.7, 16]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[0, 2.45, -0.4]} castShadow>
        <sphereGeometry args={[0.95, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <Stone color="#cfc8b4" />
      </mesh>
      <mesh position={[0, 3.5, -0.4]} castShadow>
        <cylinderGeometry args={[0.05, 0.07, 0.7, 8]} />
        <Stone color="#cfc8b4" />
      </mesh>
      {[-1.05, 1.05].map((x, i) => (
        <group key={i} position={[x, 0, -1.9]}>
          <mesh position={[0, 1.5, 0]} castShadow>
            <boxGeometry args={[0.6, 3.0, 0.6]} />
            <Stone color={color} />
          </mesh>
          <mesh position={[0, 3.35, 0]} castShadow>
            <coneGeometry args={[0.46, 1.1, 4]} />
            <Stone color="#b9b09a" />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 1.9, 1.5]} castShadow>
        <boxGeometry args={[0.7, 3.8, 0.7]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[0, 4.25, 1.5]} castShadow>
        <coneGeometry args={[0.5, 1.4, 4]} />
        <Stone color="#b9b09a" />
      </mesh>
      <mesh position={[0, 5.15, 1.5]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.5, 6]} />
        <Stone color="#6b5d45" />
      </mesh>
    </group>
  );
}

function MetalTower({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 1.0, 0]} castShadow>
        <cylinderGeometry args={[0.55, 1.05, 2.0, 4]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.6} wireframe />
      </mesh>
      <mesh position={[0, 1.0, 0]} castShadow>
        <cylinderGeometry args={[0.55, 1.05, 2.0, 4]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.6} transparent opacity={0.35} />
      </mesh>
      <mesh position={[0, 2.6, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.55, 1.4, 4]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.6} wireframe />
      </mesh>
      <mesh position={[0, 3.9, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.22, 1.2, 4]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.6} />
      </mesh>
      <mesh position={[0, 5.1, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.05, 1.2, 6]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.7} />
      </mesh>
      <mesh position={[0, 2.0, 0]} castShadow>
        <boxGeometry args={[1.5, 0.12, 1.5]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.6} />
      </mesh>
    </group>
  );
}

function Opera({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 1.7, 2.2]} />
        <Stone color={color} />
      </mesh>
      {[-1.2, -0.6, 0, 0.6, 1.2].map((x, i) => (
        <mesh key={i} position={[x, 0.95, 1.25]} castShadow>
          <cylinderGeometry args={[0.12, 0.14, 1.9, 10]} />
          <Stone color="#d5c6a4" />
        </mesh>
      ))}
      <mesh position={[0, 2.0, 1.25]} castShadow>
        <boxGeometry args={[3.2, 0.3, 0.6]} />
        <Stone color="#d5c6a4" />
      </mesh>
      <mesh position={[0, 2.45, 0.9]} rotation={[0.35, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[2.1, 0.7, 4]} />
        <Stone color="#8d7f66" />
      </mesh>
      <mesh position={[0, 2.3, -0.6]} castShadow>
        <cylinderGeometry args={[0.5, 0.55, 0.5, 12]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[0, 2.75, -0.6]} castShadow>
        <sphereGeometry args={[0.55, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <Stone color="#b9b09a" />
      </mesh>
    </group>
  );
}

function Station({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.7, -0.9]} castShadow receiveShadow>
        <boxGeometry args={[4.6, 1.4, 1.2]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[0, 1.6, -0.9]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[3.1, 0.5, 4]} />
        <Stone color="#8d7f66" />
      </mesh>
      <mesh position={[0, 0.9, 0.9]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[1.0, 1.0, 4.4, 18, 1, true, 0, Math.PI]} />
        <meshStandardMaterial color="#9a8a6d" roughness={0.7} metalness={0.4} side={2} />
      </mesh>
      {[-1.8, 1.8].map((x, i) => (
        <mesh key={i} position={[x, 0.55, 0.9]} castShadow>
          <boxGeometry args={[0.5, 1.1, 2.4]} />
          <Stone color={color} />
        </mesh>
      ))}
      <mesh position={[0, 2.1, -0.9]} castShadow>
        <boxGeometry args={[0.7, 1.4, 0.5]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[0, 2.95, -0.9]} castShadow>
        <coneGeometry args={[0.5, 0.5, 4]} />
        <Stone color="#8d7f66" />
      </mesh>
    </group>
  );
}

function Funicular({ color }: { color: string }) {
  return (
    <group rotation={[0, 0, -0.42]}>
      <mesh position={[0, 0.12, 0]} castShadow>
        <boxGeometry args={[7.5, 0.12, 0.5]} />
        <meshStandardMaterial color="#6b5d45" roughness={0.8} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.16, 0.18]} castShadow>
        <boxGeometry args={[7.5, 0.08, 0.08]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0.16, -0.18]} castShadow>
        <boxGeometry args={[7.5, 0.08, 0.08]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.5} />
      </mesh>
      <mesh position={[-1.6, 0.55, 0]} castShadow>
        <boxGeometry args={[0.9, 0.7, 0.7]} />
        <meshStandardMaterial color="#a33b3b" roughness={0.6} />
      </mesh>
      <mesh position={[1.8, 0.55, 0]} castShadow>
        <boxGeometry args={[0.9, 0.7, 0.7]} />
        <meshStandardMaterial color="#a33b3b" roughness={0.6} />
      </mesh>
    </group>
  );
}

function Bridge({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[9, 0.22, 1.5]} />
        <Stone color={color} />
      </mesh>
      {[-3.2, 0, 3.2].map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          <mesh position={[0, 0.35, 0]} castShadow>
            <torusGeometry args={[0.85, 0.16, 8, 18, Math.PI]} />
            <Stone color={color} />
          </mesh>
          <mesh position={[0, 0.2, 0.55]} castShadow>
            <boxGeometry args={[0.35, 0.5, 0.35]} />
            <Stone color={color} />
          </mesh>
          <mesh position={[0, 0.2, -0.55]} castShadow>
            <boxGeometry args={[0.35, 0.5, 0.35]} />
            <Stone color={color} />
          </mesh>
        </group>
      ))}
      {[-4.4, -1.6, 1.6, 4.4].map((x, i) => (
        <mesh key={`p${i}`} position={[x, 1.05, 0.62]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 0.5, 6]} />
          <Stone color={color} />
        </mesh>
      ))}
      {[-4.4, -1.6, 1.6, 4.4].map((x, i) => (
        <mesh key={`q${i}`} position={[x, 1.05, -0.62]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 0.5, 6]} />
          <Stone color={color} />
        </mesh>
      ))}
    </group>
  );
}

function Skyscraper({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 2.6, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.75, 1.0, 5.2, 4]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.55} />
      </mesh>
      <mesh position={[0, 5.6, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.72, 1.2, 4]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.55} />
      </mesh>
      <mesh position={[0, 6.6, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.06, 1.0, 6]} />
        <meshStandardMaterial color="#8a94a0" roughness={0.4} metalness={0.7} />
      </mesh>
      <mesh position={[0, 0.15, 0]} receiveShadow>
        <boxGeometry args={[2.6, 0.3, 2.6]} />
        <Stone color="#b5a88a" />
      </mesh>
    </group>
  );
}

function Museum({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.55, 0.4]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 1.1, 2.2]} />
        <meshStandardMaterial color="#a89f8d" roughness={0.95} />
      </mesh>
      <mesh position={[-0.3, 1.7, -0.3]} rotation={[0.12, 0.25, -0.08]} castShadow>
        <boxGeometry args={[3.0, 1.5, 1.8]} />
        <meshStandardMaterial
          color={color}
          roughness={0.15}
          metalness={0.85}
          transparent
          opacity={0.92}
        />
      </mesh>
      <mesh position={[1.1, 2.6, -0.6]} rotation={[0.2, 0, -0.35]} castShadow>
        <coneGeometry args={[0.35, 2.6, 4]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.8} />
      </mesh>
      {[-1.3, 1.3].map((x, i) => (
        <mesh key={i} position={[x, 0.15, 1.2]} castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.3, 6]} />
          <meshStandardMaterial color="#8a8378" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

function Congress({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.2, 3.0]} />
        <Stone color="#c2b48c" />
      </mesh>
      <mesh position={[-0.7, 1.6, 0]} rotation={[0, 0.18, 0.06]} castShadow>
        <boxGeometry args={[1.0, 3.0, 2.6]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.35} />
      </mesh>
      <mesh position={[0.9, 1.1, 0.3]} rotation={[0, -0.35, 0]} castShadow>
        <boxGeometry args={[1.6, 2.0, 1.8]} />
        <meshStandardMaterial color="#c9b48f" roughness={0.7} metalness={0.2} />
      </mesh>
      <mesh position={[-0.7, 3.25, 0]} rotation={[0, 0.18, 0]} castShadow>
        <boxGeometry args={[1.1, 0.15, 2.7]} />
        <meshStandardMaterial color="#8a94a0" roughness={0.4} metalness={0.6} />
      </mesh>
    </group>
  );
}

function Stadium({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <cylinderGeometry args={[2.6, 2.6, 0.1, 32]} />
        <meshStandardMaterial color="#5f7d4f" roughness={1} />
      </mesh>
      <mesh position={[0, 0.55, 0]} scale={[1, 1, 0.72]} castShadow>
        <cylinderGeometry args={[2.9, 2.9, 1.0, 32, 1, true]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.4} side={2} />
      </mesh>
      <mesh position={[0, 1.15, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.72, 1]} castShadow>
        <torusGeometry args={[2.75, 0.3, 10, 32]} />
        <meshStandardMaterial color="#d5d9de" roughness={0.4} metalness={0.5} />
      </mesh>
    </group>
  );
}

function Amphitheater({ color }: { color: string }) {
  const tiers = [
    { radius: 2.4, inner: 1.95, height: 1.2 },
    { radius: 1.95, inner: 1.5, height: 0.85 },
    { radius: 1.5, inner: 1.1, height: 0.5 },
  ];
  return (
    <group scale={[1, 1, 0.68]}>
      {tiers.map((tier, index) => (
        <group key={index}>
          <mesh position={[0, tier.height / 2, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[tier.radius, tier.radius, tier.height, 32, 1, true]} />
            <Stone color={color} side={2} />
          </mesh>
          <mesh position={[0, tier.height, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <ringGeometry args={[tier.inner, tier.radius, 32]} />
            <Stone color={color} side={2} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[1.1, 32]} />
        <Stone color="#b9a77f" side={2} />
      </mesh>
    </group>
  );
}

function Church({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.6, 0.25]} castShadow receiveShadow>
        <boxGeometry args={[1.3, 1.2, 2.8]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[0, 1.45, 0.25]} rotation={[0, Math.PI / 4, 0]} scale={[1, 1, 1.8]} castShadow>
        <coneGeometry args={[0.95, 0.65, 4]} />
        <Stone color="#80715d" />
      </mesh>
      <mesh position={[0, 1.2, -1.35]} castShadow>
        <boxGeometry args={[0.58, 2.4, 0.58]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[0, 2.85, -1.35]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[0.46, 1.1, 4]} />
        <Stone color="#80715d" />
      </mesh>
      <mesh position={[0, 3.55, -1.35]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 0.45, 6]} />
        <Stone color="#6b5d45" />
      </mesh>
    </group>
  );
}

function Market({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[3.8, 0.16, 2.2]} />
        <Stone color="#b9a77f" />
      </mesh>
      {[-1.5, -0.75, 0, 0.75, 1.5].map((x, index) => (
        <mesh key={index} position={[x, 0.75, 0.75]} castShadow>
          <cylinderGeometry args={[0.07, 0.09, 1.3, 8]} />
          <Stone color={color} />
        </mesh>
      ))}
      {[-1.5, -0.75, 0, 0.75, 1.5].map((x, index) => (
        <mesh key={`rear-${index}`} position={[x, 0.75, -0.75]} castShadow>
          <cylinderGeometry args={[0.07, 0.09, 1.3, 8]} />
          <Stone color={color} />
        </mesh>
      ))}
      <mesh position={[0, 1.65, 0]} rotation={[0, Math.PI / 4, 0]} scale={[2.2, 1, 1.25]} castShadow>
        <coneGeometry args={[1.1, 0.65, 4]} />
        <meshStandardMaterial color="#7f8f8d" roughness={0.45} metalness={0.45} />
      </mesh>
      {[-1.1, 0, 1.1].map((x, index) => (
        <mesh key={`stall-${index}`} position={[x, 0.38, 0]} castShadow>
          <boxGeometry args={[0.75, 0.55, 0.8]} />
          <Stone color="#a88c64" />
        </mesh>
      ))}
    </group>
  );
}

function Warehouse({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.6, 1.1, 1.5]} />
        <Stone color={color} />
      </mesh>
      {[-1.2, 0, 1.2].map((x, index) => (
        <mesh key={index} position={[x, 1.22, 0]} rotation={[0, 0, 0.22]} castShadow>
          <boxGeometry args={[1.0, 0.28, 1.65]} />
          <Stone color="#80715d" />
        </mesh>
      ))}
      {[-1.1, 0, 1.1].map((x, index) => (
        <mesh key={`door-${index}`} position={[x, 0.42, 0.77]}>
          <boxGeometry args={[0.65, 0.75, 0.05]} />
          <meshStandardMaterial color="#4d4638" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

function Townhouse({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[-0.25, 0.9, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 1.8, 1.5]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[0.75, 0.6, 0.35]} castShadow>
        <boxGeometry args={[0.85, 1.2, 1.8]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[-0.25, 2.0, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[0.95, 0.5, 4]} />
        <Stone color="#80715d" />
      </mesh>
      <mesh position={[-0.75, 1.0, 0.65]} castShadow>
        <cylinderGeometry args={[0.2, 0.24, 2.0, 8]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[-0.75, 2.25, 0.65]} castShadow>
        <coneGeometry args={[0.32, 0.65, 8]} />
        <Stone color="#80715d" />
      </mesh>
      <mesh position={[0.35, 0.35, -0.85]} castShadow>
        <boxGeometry args={[2.0, 0.7, 0.18]} />
        <Stone color="#a88c64" />
      </mesh>
    </group>
  );
}

function Factory({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 1.1, 1.6]} />
        <Stone color={color} />
      </mesh>
      {[-1.25, -0.42, 0.42, 1.25].map((x, index) => (
        <mesh key={index} position={[x, 1.25, 0]} rotation={[0, 0, 0.32]} castShadow>
          <boxGeometry args={[0.85, 0.32, 1.7]} />
          <Stone color="#80715d" />
        </mesh>
      ))}
      <mesh position={[1.35, 1.65, -0.45]} castShadow>
        <cylinderGeometry args={[0.14, 0.2, 2.3, 8]} />
        <Stone color="#8b7157" />
      </mesh>
      {[-1.1, 0, 1.1].map((x, index) => (
        <mesh key={`window-${index}`} position={[x, 0.65, 0.82]}>
          <boxGeometry args={[0.65, 0.38, 0.05]} />
          <meshStandardMaterial color="#3d4a46" roughness={0.35} metalness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

function Villa({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[-0.35, 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 1.0, 1.4]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[1.0, 0.35, 0.25]} castShadow>
        <boxGeometry args={[1.0, 0.7, 1.0]} />
        <Stone color={color} />
      </mesh>
      <mesh position={[-0.35, 1.2, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[1.35, 0.5, 4]} />
        <Stone color="#80715d" />
      </mesh>
      <mesh position={[1.0, 0.85, 0.25]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[0.8, 0.35, 4]} />
        <Stone color="#80715d" />
      </mesh>
      <mesh position={[0, 0.22, 1.25]} castShadow>
        <boxGeometry args={[3.2, 0.44, 0.35]} />
        <meshStandardMaterial color="#5d7752" roughness={1} />
      </mesh>
    </group>
  );
}

export function MonumentBody({ kind, color }: ShapeProps) {
  switch (kind) {
    case 'theater':
      return <Theater color={color} />;
    case 'temple':
      return <Temple color={color} />;
    case 'aqueduct':
      return <Aqueduct color={color} />;
    case 'forum':
      return <Forum color={color} />;
    case 'insula':
      return <Insula color={color} />;
    case 'cathedral':
      return <Cathedral color={color} />;
    case 'hotel':
      return <Hotel color={color} />;
    case 'houses':
      return <Houses color={color} />;
    case 'workshop':
      return <Workshop color={color} />;
    case 'basilica':
      return <Basilica color={color} />;
    case 'metalTower':
      return <MetalTower color={color} />;
    case 'opera':
      return <Opera color={color} />;
    case 'station':
      return <Station color={color} />;
    case 'funicular':
      return <Funicular color={color} />;
    case 'bridge':
      return <Bridge color={color} />;
    case 'skyscraper':
      return <Skyscraper color={color} />;
    case 'museum':
      return <Museum color={color} />;
    case 'congress':
      return <Congress color={color} />;
    case 'stadium':
      return <Stadium color={color} />;
    case 'amphitheater':
      return <Amphitheater color={color} />;
    case 'church':
      return <Church color={color} />;
    case 'market':
      return <Market color={color} />;
    case 'warehouse':
      return <Warehouse color={color} />;
    case 'townhouse':
      return <Townhouse color={color} />;
    case 'factory':
      return <Factory color={color} />;
    case 'villa':
      return <Villa color={color} />;
    default:
      return null;
  }
}
