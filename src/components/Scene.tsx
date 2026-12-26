import { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { EraId } from '../data/eras';
import { CAMERA_VIEWS, type ViewId } from '../data/geography';
import { POSITIONED_MONUMENTS } from '../data/monuments';
import { Terrain } from './Terrain';
import { Monument } from './Monument';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';

interface CameraRigProps {
  view: ViewId;
  viewNonce: number;
}

function CameraRig({ view, viewNonce }: CameraRigProps) {
  const controls = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const animating = useRef(false);
  const targetPos = useRef(new THREE.Vector3());
  const targetLook = useRef(new THREE.Vector3());

  useEffect(() => {
    const v = CAMERA_VIEWS[view];
    targetPos.current.set(...v.position);
    targetLook.current.set(...v.target);
    animating.current = true;
  }, [view, viewNonce]);

  useFrame((_, delta) => {
    if (!animating.current) return;
    const t = Math.min(1, delta * 2.4);
    camera.position.lerp(targetPos.current, t);
    if (controls.current) {
      controls.current.target.lerp(targetLook.current, t);
      controls.current.update();
    }
    if (
      camera.position.distanceTo(targetPos.current) < 0.6 &&
      controls.current &&
      controls.current.target.distanceTo(targetLook.current) < 0.6
    ) {
      animating.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      minDistance={18}
      maxDistance={260}
      maxPolarAngle={Math.PI / 2.15}
      onStart={() => {
        animating.current = false;
      }}
    />
  );
}

function Atmosphere() {
  const width = useThree((s) => s.size.width);
  const isMobile = width < 768;

  return (
    <>
      <hemisphereLight args={['#fdf6e3', '#8a7f5c', 0.75]} />
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[60, 90, 40]}
        intensity={1.5}
        color="#fff2d8"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-90}
        shadow-camera-right={90}
        shadow-camera-top={90}
        shadow-camera-bottom={-90}
        shadow-camera-near={10}
        shadow-camera-far={260}
        shadow-bias={-0.0004}
      />
      {!isMobile && <fog attach="fog" args={['#efe9d8', 190, 340]} />}
    </>
  );
}

interface SceneProps {
  era: EraId;
  view: ViewId;
  viewNonce: number;
  showLabels: boolean;
}

export function Scene({ era, view, viewNonce, showLabels }: SceneProps) {
  return (
    <Canvas
      shadows
      camera={{ position: CAMERA_VIEWS.overview.position, fov: 42, near: 0.5, far: 600 }}
      dpr={[1, 2]}
      gl={{ antialias: true }}
      style={{ background: 'linear-gradient(#f4f1e8, #e7dfc9)' }}
    >
      <Atmosphere />
      <CameraRig view={view} viewNonce={viewNonce} />
      <Terrain />
      {POSITIONED_MONUMENTS.map((m) => (
        <Monument key={m.id} monument={m} era={era} showLabels={showLabels} />
      ))}
    </Canvas>
  );
}
