import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  AdditiveBlending,
  Color,
  EdgesGeometry,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  Sprite,
  SpriteMaterial,
} from 'three';
import { getGlowTexture } from './textures';
import { bell } from './choreography';
import { useSceneStore } from '../../store/useSceneStore';

/** Orbiting skill-chip orbs: radius, base height, phase offset, and tint. */
const ORBS = [
  { r: 3.0, y: 0.4, phase: 0.0, color: '#00e5ff' },
  { r: 3.4, y: -0.6, phase: 1.1, color: '#7c5cff' },
  { r: 2.7, y: 1.0, phase: 2.3, color: '#ff2e97' },
  { r: 3.2, y: -1.1, phase: 3.5, color: '#00e5ff' },
  { r: 2.9, y: 0.7, phase: 4.6, color: '#7c5cff' },
  { r: 3.5, y: 0.0, phase: 5.2, color: '#00e5ff' },
];

/**
 * Skills beat (~0.30–0.45): a slow-rotating wireframe icosahedron ringed by
 * orbiting glow orbs. Hidden and zero-opacity outside the beat; a bell envelope
 * fades it in/out. Rotation and opacity are mutated on refs, never React state.
 */
export function Icosahedron() {
  const groupRef = useRef<Group>(null);
  const wireRef = useRef<LineSegments>(null);
  const orbitRef = useRef<Group>(null);

  const { wireGeo, wireMat, orbs } = useMemo(() => {
    const solid = new IcosahedronGeometry(2.0, 0);
    const edges = new EdgesGeometry(solid);
    solid.dispose();
    const mat = new LineBasicMaterial({
      color: new Color('#00e5ff'),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: AdditiveBlending,
    });
    const tex = getGlowTexture();
    const built = ORBS.map((def) => {
      const material = new SpriteMaterial({
        map: tex,
        color: new Color(def.color),
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: AdditiveBlending,
      });
      const sprite = new Sprite(material);
      sprite.scale.setScalar(0.55);
      return { sprite, material, def };
    });
    return { wireGeo: edges, wireMat: mat, orbs: built };
  }, []);

  useEffect(
    () => () => {
      wireGeo.dispose();
      wireMat.dispose();
      orbs.forEach((o) => o.material.dispose());
    },
    [wireGeo, wireMat, orbs],
  );

  useFrame((state, delta) => {
    const s = useSceneStore.getState().scroll;
    const vis = bell(0.27, 0.46, s);

    const group = groupRef.current;
    if (group) {
      group.visible = vis > 0.01;
      group.scale.setScalar(0.7 + vis * 0.4);
    }
    wireMat.opacity = vis * 0.5;
    if (wireRef.current) {
      wireRef.current.rotation.y += delta * 0.25;
      wireRef.current.rotation.x += delta * 0.08;
    }
    if (orbitRef.current) orbitRef.current.rotation.y -= delta * 0.4;

    const t = state.clock.elapsedTime;
    orbs.forEach(({ sprite, material, def }) => {
      const a = def.phase + t * 0.3;
      sprite.position.set(
        Math.cos(a) * def.r,
        def.y + Math.sin(t * 0.6 + def.phase) * 0.25,
        Math.sin(a) * def.r,
      );
      material.opacity = vis * 0.9;
    });
  });

  return (
    <group ref={groupRef} visible={false}>
      <lineSegments ref={wireRef} geometry={wireGeo} material={wireMat} />
      <group ref={orbitRef}>
        {orbs.map((o, i) => (
          <primitive key={i} object={o.sprite} />
        ))}
      </group>
    </group>
  );
}
