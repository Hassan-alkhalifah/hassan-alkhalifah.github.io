import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  LineBasicMaterial,
  LineSegments,
} from 'three';
import { useSceneStore, type QualityTier } from '../../store/useSceneStore';
import { bell } from './choreography';

const STREAK_COUNT: Record<QualityTier, number> = { high: 520, medium: 280, low: 120, static: 0 };
const RANGE = 9; // streaks live in z ∈ [-RANGE, RANGE]
const STREAK_LEN = 1.7;
const SPEED = 14;

interface Streak {
  x: number;
  y: number;
  z: number;
  speed: number;
}

/**
 * Projects beat (~0.45–0.75): elongated streaks stream toward the camera along
 * z, giving the "warp corridor" fly-through on top of the particle tube. Streak
 * z-positions advance and wrap on the CPU each frame (cheap at these counts);
 * the whole thing fades in/out with a bell envelope and is skipped on the
 * static/low-count tiers.
 */
export function WarpCorridor() {
  const tier = useSceneStore((s) => s.tier);
  const count = STREAK_COUNT[tier];
  const ref = useRef<LineSegments>(null);

  const { geometry, material, streaks, positions } = useMemo(() => {
    const positionArray = new Float32Array(Math.max(count, 1) * 2 * 3);
    const list: Streak[] = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = 1.2 + Math.random() * 2.6;
      list.push({
        x: Math.cos(angle) * r,
        y: Math.sin(angle) * r,
        z: (Math.random() - 0.5) * 2 * RANGE,
        speed: 0.6 + Math.random() * 0.8,
      });
    }
    const geo = new BufferGeometry();
    geo.setAttribute('position', new Float32BufferAttribute(positionArray, 3));
    const mat = new LineBasicMaterial({
      color: new Color('#00e5ff'),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: AdditiveBlending,
    });
    return { geometry: geo, material: mat, streaks: list, positions: positionArray };
  }, [count]);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = useSceneStore.getState().scroll;
    const vis = bell(0.45, 0.75, s);
    material.opacity = vis * 0.55;

    const shown = vis > 0.01 && count > 0;
    if (ref.current) ref.current.visible = shown;
    if (!shown) return;

    for (let i = 0; i < count; i++) {
      const st = streaks[i];
      st.z += dt * SPEED * st.speed;
      if (st.z > RANGE) st.z -= 2 * RANGE;
      const o = i * 6;
      positions[o] = st.x;
      positions[o + 1] = st.y;
      positions[o + 2] = st.z;
      positions[o + 3] = st.x;
      positions[o + 4] = st.y;
      positions[o + 5] = st.z - STREAK_LEN;
    }
    geometry.getAttribute('position').needsUpdate = true;
  });

  if (count === 0) return null;
  return <lineSegments ref={ref} geometry={geometry} material={material} visible={false} />;
}
