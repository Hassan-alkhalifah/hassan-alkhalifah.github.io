import { Color } from 'three';

/**
 * The single mapping from normalized scroll (0..1) to scene state. Keeping all
 * the beat math here means the scroll story can be re-tuned without touching the
 * render components. Beat windows mirror the brief's storyboard.
 */

export function clamp(x: number, a: number, b: number): number {
  return Math.min(b, Math.max(a, x));
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/** A soft 0→1→0 bell between `start` and `end`, peaking in the middle. */
export function bell(start: number, end: number, x: number): number {
  const mid = (start + end) / 2;
  return smoothstep(start, mid, x) * (1 - smoothstep(mid, end, x));
}

/**
 * Scroll positions at which each morph target is fully formed:
 * [sphere, ribbon, ico, tube, timeline, core]. Between anchors we cross-fade the
 * two adjacent targets so the cloud continuously transforms rather than popping.
 */
const ANCHORS = [0.12, 0.27, 0.41, 0.6, 0.82, 0.97];

/** Fill `out` (length 6) with blend weights that sum to 1 for scroll `s`. */
export function computeWeights(s: number, out: number[]): void {
  for (let i = 0; i < 6; i++) out[i] = 0;
  if (s <= ANCHORS[0]) {
    out[0] = 1;
    return;
  }
  if (s >= ANCHORS[5]) {
    out[5] = 1;
    return;
  }
  for (let k = 0; k < 5; k++) {
    if (s >= ANCHORS[k] && s <= ANCHORS[k + 1]) {
      const t = smoothstep(ANCHORS[k], ANCHORS[k + 1], s);
      out[k] = 1 - t;
      out[k + 1] = t;
      return;
    }
  }
}

/** Piecewise-linear curve through [scroll, value] control points. */
function curve(points: ReadonlyArray<readonly [number, number]>, s: number): number {
  if (s <= points[0][0]) return points[0][1];
  const last = points[points.length - 1];
  if (s >= last[0]) return last[1];
  for (let i = 0; i < points.length - 1; i++) {
    const [s0, v0] = points[i];
    const [s1, v1] = points[i + 1];
    if (s >= s0 && s <= s1) {
      const t = (s - s0) / (s1 - s0);
      return v0 + (v1 - v0) * t;
    }
  }
  return last[1];
}

const CAM_Z: ReadonlyArray<readonly [number, number]> = [
  [0.0, 6.2],
  [0.12, 5.6],
  [0.27, 4.7],
  [0.41, 4.3],
  [0.55, 3.4],
  [0.62, 3.0], // push in during the warp fly-through
  [0.75, 3.9],
  [0.82, 4.2],
  [0.9, 3.6],
  [1.0, 3.2],
];

// Pan sideways during the About beat so the ribbon drifts opposite the text.
const CAM_X: ReadonlyArray<readonly [number, number]> = [
  [0.15, 0],
  [0.27, 0.9],
  [0.42, 0],
  [1.0, 0],
];

export interface CameraPose {
  x: number;
  y: number;
  z: number;
}

export function cameraForScroll(s: number, rtl: boolean, out: CameraPose): void {
  out.z = curve(CAM_Z, s);
  // Mirror the horizontal pan in RTL so the drift still opposes the text.
  out.x = curve(CAM_X, s) * (rtl ? -1 : 1);
  out.y = 0;
}

/** Bloom intensity multiplier — rises through Skills and peaks in Projects. */
export function bloomForScroll(s: number): number {
  return 0.55 + 0.5 * bell(0.3, 0.45, s) + 0.8 * bell(0.45, 0.75, s);
}

/** Noise pulse amplitude — largest at the calm hero and the breathing core. */
export function pulseForScroll(s: number): number {
  return 0.16 + 0.12 * (1 - smoothstep(0.0, 0.2, s)) + 0.14 * smoothstep(0.85, 1.0, s);
}

/** Chromatic-aberration base offset — only meaningful during the warp beat. */
export function warpForScroll(s: number): number {
  return bell(0.45, 0.75, s);
}

const CYAN = new Color('#00e5ff');
const VIOLET = new Color('#7c5cff');
const MAGENTA = new Color('#ff2e97');

/** Accent light color: cyan at rest, sweeping cyan→violet→magenta in Projects. */
export function accentColorForScroll(s: number, out: Color): void {
  if (s < 0.45 || s > 0.78) {
    out.copy(CYAN);
    return;
  }
  const t = (s - 0.45) / (0.78 - 0.45); // 0..1 across the projects beat
  if (t < 0.5) {
    out.copy(CYAN).lerp(VIOLET, t * 2);
  } else {
    out.copy(VIOLET).lerp(MAGENTA, (t - 0.5) * 2);
  }
}
