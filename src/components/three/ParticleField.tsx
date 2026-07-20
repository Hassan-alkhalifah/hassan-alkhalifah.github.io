import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Group,
  LineBasicMaterial,
  ShaderMaterial,
} from 'three';
import vertexShader from '../../shaders/particle.vert.glsl?raw';
import fragmentShader from '../../shaders/particle.frag.glsl?raw';
import { TIER_PROFILES, useSceneStore } from '../../store/useSceneStore';
import { computeWeights, pulseForScroll, smoothstep } from './choreography';
import {
  collapsedCore,
  fibonacciSphere,
  icosahedronEdges,
  mulberry32,
  neuralLines,
  randomScalar,
  ribbonStream,
  timelineConstellation,
  warpTube,
} from './geometry';

// Base point size in CSS px (multiplied by DPR each frame). Tuned visually.
const BASE_SIZE = 1.8;
const SPHERE_RADIUS = 2.25;
const ICO_RADIUS = 2.1;
const SEED = 1337; // fixed so the cloud looks identical on every load

// Frame-rate-independent damping toward a target.
function damp(current: number, target: number, lambda: number, dt: number): number {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

function readPalette(): { a: string; b: string; c: string } {
  const fallback = { a: '#00e5ff', b: '#7c5cff', c: '#ff2e97' };
  if (typeof window === 'undefined') return fallback;
  const cs = getComputedStyle(document.documentElement);
  const get = (name: string, f: string) => cs.getPropertyValue(name).trim() || f;
  return {
    a: get('--accent', fallback.a),
    b: get('--accent-2', fallback.b),
    c: get('--accent-3', fallback.c),
  };
}

/**
 * The single persistent particle system. It builds the six morph-target
 * attributes once per quality tier and mutates its shader uniforms + group
 * rotation directly in useFrame — never via React state — so scrolling never
 * triggers a re-render. Scroll is damped toward the store value so transitions
 * glide instead of snapping.
 */
export function ParticleField() {
  const groupRef = useRef<Group>(null);
  const tier = useSceneStore((s) => s.tier);
  const count = TIER_PROFILES[tier].particles;

  const { geometry, material, lineGeometry, lineMaterial } = useMemo(() => {
    const rng = mulberry32(SEED);
    const palette = readPalette();

    const sphere = fibonacciSphere(count, SPHERE_RADIUS);
    const geo = new BufferGeometry();
    geo.setAttribute('position', new Float32BufferAttribute(sphere, 3));
    geo.setAttribute('aRibbon', new Float32BufferAttribute(ribbonStream(count, rng), 3));
    geo.setAttribute('aIco', new Float32BufferAttribute(icosahedronEdges(count, ICO_RADIUS, rng), 3));
    geo.setAttribute('aTube', new Float32BufferAttribute(warpTube(count, rng), 3));
    geo.setAttribute('aTimeline', new Float32BufferAttribute(timelineConstellation(count, rng), 3));
    geo.setAttribute('aCore', new Float32BufferAttribute(collapsedCore(count, rng), 3));
    geo.setAttribute('aSeed', new Float32BufferAttribute(randomScalar(count, rng), 1));
    geo.setAttribute('aScale', new Float32BufferAttribute(randomScalar(count, rng, 0.6, 1.4), 1));

    const mat = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: BASE_SIZE },
        uWeights: { value: [1, 0, 0, 0, 0, 0] },
        uPulse: { value: 0.16 },
        uOpacity: { value: 1 },
        uColorA: { value: new Color(palette.a) },
        uColorB: { value: new Color(palette.b) },
        uColorC: { value: new Color(palette.c) },
      },
    });

    // Hero neural-net lines share the sphere layout and fade out on scroll.
    const lineGeo = new BufferGeometry();
    lineGeo.setAttribute(
      'position',
      new Float32BufferAttribute(neuralLines(sphere, Math.min(520, count), rng), 3),
    );
    const lineMat = new LineBasicMaterial({
      color: new Color(palette.a),
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      blending: AdditiveBlending,
    });

    return { geometry: geo, material: mat, lineGeometry: lineGeo, lineMaterial: lineMat };
  }, [count]);

  // Dispose GPU resources when the tier (and thus the memoized set) changes.
  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
    },
    [geometry, material, lineGeometry, lineMaterial],
  );

  const scrollRef = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05); // clamp spikes after a hidden tab
    const store = useSceneStore.getState();
    scrollRef.current = damp(scrollRef.current, store.scroll, 6, dt);
    const s = scrollRef.current;

    const u = material.uniforms;
    computeWeights(s, u.uWeights.value as number[]);
    u.uTime.value = state.clock.elapsedTime;
    u.uPulse.value = pulseForScroll(s);
    u.uSize.value = BASE_SIZE * state.gl.getPixelRatio();

    // Parallax tilt (<=6deg) + a slow idle spin + a scroll-linked turn.
    pointer.current.x = damp(pointer.current.x, store.pointerX, 4, dt);
    pointer.current.y = damp(pointer.current.y, store.pointerY, 4, dt);
    if (groupRef.current) {
      groupRef.current.rotation.y =
        pointer.current.x * 0.105 + state.clock.elapsedTime * 0.03 + s * Math.PI * 0.6;
      groupRef.current.rotation.x = -pointer.current.y * 0.105;
    }

    const lineOpacity = 0.14 * (1 - smoothstep(0.02, 0.13, s));
    lineMaterial.opacity = lineOpacity;
    lineMaterial.visible = lineOpacity > 0.002;
  });

  return (
    <group ref={groupRef}>
      <points geometry={geometry} material={material} />
      <lineSegments geometry={lineGeometry} material={lineMaterial} />
    </group>
  );
}
