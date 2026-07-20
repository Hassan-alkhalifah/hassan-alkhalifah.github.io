import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { AdditiveBlending, Color, type SpriteMaterial as SpriteMaterialType } from 'three';
import { TIER_PROFILES, useSceneStore } from '../../store/useSceneStore';
import { ParticleField } from './ParticleField';
import { Icosahedron } from './Icosahedron';
import { WarpCorridor } from './WarpCorridor';
import { Effects } from './Effects';
import { getGlowTexture } from './textures';
import { accentColorForScroll, cameraForScroll, type CameraPose } from './choreography';

/** Drives the camera along the scroll path and keeps it aimed at the cloud. */
function CameraRig() {
  const pose = useRef<CameraPose>({ x: 0, y: 0, z: 6.2 });

  useFrame((state) => {
    const rtl = document.documentElement.dir === 'rtl';
    const s = useSceneStore.getState().scroll;
    cameraForScroll(s, rtl, pose.current);
    const cam = state.camera;
    cam.position.set(pose.current.x, pose.current.y, pose.current.z);
    cam.lookAt(0, 0, 0);
  });

  return null;
}

/**
 * A large soft sprite that tints the whole scene. Its color rests on cyan and
 * sweeps cyan→violet→magenta across the Projects beat — the "accent light color
 * shift" as each project card passes.
 */
function ColorWash() {
  const matRef = useRef<SpriteMaterialType>(null);
  const color = useMemo(() => new Color('#00e5ff'), []);
  const texture = useMemo(() => getGlowTexture(), []);

  useFrame((_, delta) => {
    const s = useSceneStore.getState().scroll;
    accentColorForScroll(s, color);
    if (matRef.current) {
      // Ease toward the target so card-to-card color shifts glide.
      matRef.current.color.lerp(color, Math.min(delta * 4, 1));
    }
  });

  return (
    <sprite position={[0, 0, -3]} scale={[16, 16, 1]}>
      <spriteMaterial
        ref={matRef}
        map={texture}
        transparent
        opacity={0.08}
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </sprite>
  );
}

/**
 * The single persistent Canvas fixed behind all content. It never remounts per
 * section — the scene morphs via scroll. The render loop is paused (frameloop
 * "never") whenever the tab is hidden or the canvas is scrolled off-screen, so a
 * backgrounded portfolio costs no GPU.
 */
export function Scene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tier = useSceneStore((s) => s.tier);
  const dpr = TIER_PROFILES[tier].dpr;

  const [tabVisible, setTabVisible] = useState(true);
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    const onVis = () => setTabVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      threshold: 0,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const frameloop = tabVisible && onScreen ? 'always' : 'never';

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      role="presentation"
      style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}
    >
      <Canvas
        flat
        frameloop={frameloop}
        dpr={dpr}
        gl={{ antialias: false, powerPreference: 'high-performance', alpha: true, stencil: false }}
        camera={{ position: [0, 0, 6.2], fov: 55, near: 0.1, far: 100 }}
      >
        <CameraRig />
        <ColorWash />
        <ParticleField />
        <Icosahedron />
        <WarpCorridor />
        <Effects />
      </Canvas>
    </div>
  );
}
