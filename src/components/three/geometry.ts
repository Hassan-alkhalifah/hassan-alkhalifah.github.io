import { IcosahedronGeometry, EdgesGeometry, type BufferAttribute } from 'three';

/**
 * Deterministic point-cloud generators for the particle field's six morph
 * targets. All randomness flows through a seeded PRNG so the layout looks
 * identical on every load (and across the SSR-free hydration). Each generator
 * returns a flat Float32Array of xyz triples sized for `n` particles.
 */

/** mulberry32 — tiny, fast, seedable PRNG. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Hero: evenly distributed sphere via the Fibonacci lattice. */
export function fibonacciSphere(n: number, radius: number): Float32Array {
  const arr = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / Math.max(n - 1, 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    arr[i * 3] = Math.cos(theta) * r * radius;
    arr[i * 3 + 1] = y * radius;
    arr[i * 3 + 2] = Math.sin(theta) * r * radius;
  }
  return arr;
}

/** About: a wavy horizontal ribbon/stream with a little thickness. */
export function ribbonStream(n: number, rng: () => number): Float32Array {
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const t = i / Math.max(n - 1, 1);
    arr[i * 3] = (t - 0.5) * 11;
    arr[i * 3 + 1] = Math.sin(t * Math.PI * 5) * 1.4 + (rng() - 0.5) * 0.8;
    arr[i * 3 + 2] = Math.cos(t * Math.PI * 4) * 1.2 + (rng() - 0.5) * 0.8;
  }
  return arr;
}

/** Skills: points scattered along the 30 edges of an icosahedron (wireframe). */
export function icosahedronEdges(n: number, radius: number, rng: () => number): Float32Array {
  const geo = new IcosahedronGeometry(radius, 0);
  const edges = new EdgesGeometry(geo);
  const pos = (edges.getAttribute('position') as BufferAttribute).array as ArrayLike<number>;
  const segments = pos.length / 6; // each edge = 2 vertices = 6 floats
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const s = Math.floor(rng() * segments) * 6;
    const t = rng();
    for (let k = 0; k < 3; k++) {
      const a = pos[s + k];
      const b = pos[s + 3 + k];
      arr[i * 3 + k] = a + (b - a) * t + (rng() - 0.5) * 0.03;
    }
  }
  geo.dispose();
  edges.dispose();
  return arr;
}

/** Projects: a long tube wall along z that the camera flies through (warp). */
export function warpTube(n: number, rng: () => number): Float32Array {
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const angle = rng() * Math.PI * 2;
    const r = 1.6 + rng() * 2.4;
    arr[i * 3] = Math.cos(angle) * r;
    arr[i * 3 + 1] = Math.sin(angle) * r;
    arr[i * 3 + 2] = (rng() - 0.5) * 18;
  }
  return arr;
}

/** Experience: a tall vertical constellation, clustered at timeline nodes. */
export function timelineConstellation(n: number, rng: () => number): Float32Array {
  const arr = new Float32Array(n * 3);
  const nodes = [4, 1.3, -1.3, -4];
  for (let i = 0; i < n; i++) {
    const clustered = rng() < 0.55;
    const y = clustered
      ? nodes[Math.floor(rng() * nodes.length)] + (rng() - 0.5) * 0.9
      : (rng() - 0.5) * 10;
    arr[i * 3] = (rng() - 0.5) * 3.2;
    arr[i * 3 + 1] = y;
    arr[i * 3 + 2] = (rng() - 0.5) * 2.2;
  }
  return arr;
}

/** Contact: a dense collapsed core (uniform-density small ball). */
export function collapsedCore(n: number, rng: () => number): Float32Array {
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const r = Math.cbrt(rng()) * 0.75;
    const theta = rng() * Math.PI * 2;
    const phi = Math.acos(2 * rng() - 1);
    arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    arr[i * 3 + 2] = r * Math.cos(phi);
  }
  return arr;
}

/** A scalar attribute filled with uniform random values in [min, max]. */
export function randomScalar(n: number, rng: () => number, min = 0, max = 1): Float32Array {
  const arr = new Float32Array(n);
  for (let i = 0; i < n; i++) arr[i] = min + (max - min) * rng();
  return arr;
}

/**
 * Neural-net line segments for the hero: pick a sample of sphere points and
 * connect each to its nearest neighbor within the sample. Returns segment
 * endpoints for a LineSegments geometry.
 */
export function neuralLines(sphere: Float32Array, sampleCount: number, rng: () => number): Float32Array {
  const count = sphere.length / 3;
  const sample = Math.min(sampleCount, count);
  const idx: number[] = [];
  for (let i = 0; i < sample; i++) idx.push(Math.floor(rng() * count));

  const lines: number[] = [];
  for (let a = 0; a < idx.length; a++) {
    const ia = idx[a];
    let best = -1;
    let bestD = Infinity;
    for (let b = 0; b < idx.length; b++) {
      if (a === b) continue;
      const ib = idx[b];
      const dx = sphere[ia * 3] - sphere[ib * 3];
      const dy = sphere[ia * 3 + 1] - sphere[ib * 3 + 1];
      const dz = sphere[ia * 3 + 2] - sphere[ib * 3 + 2];
      const d = dx * dx + dy * dy + dz * dz;
      if (d < bestD) {
        bestD = d;
        best = ib;
      }
    }
    if (best >= 0) {
      lines.push(sphere[ia * 3], sphere[ia * 3 + 1], sphere[ia * 3 + 2]);
      lines.push(sphere[best * 3], sphere[best * 3 + 1], sphere[best * 3 + 2]);
    }
  }
  return new Float32Array(lines);
}
