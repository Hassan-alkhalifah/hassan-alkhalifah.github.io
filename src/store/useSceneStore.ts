import { create } from 'zustand';

export type QualityTier = 'high' | 'medium' | 'low' | 'static';
export type TierMode = 'auto' | QualityTier;

/** Per-tier scene budget. Read by ParticleField / Effects / Canvas dpr. */
export interface TierProfile {
  particles: number;
  dpr: [number, number];
  postprocessing: boolean;
  bloomOnly: boolean;
}

export const TIER_PROFILES: Record<QualityTier, TierProfile> = {
  high: { particles: 15000, dpr: [1, 2], postprocessing: true, bloomOnly: false },
  medium: { particles: 5000, dpr: [1, 1.5], postprocessing: true, bloomOnly: true },
  low: { particles: 1500, dpr: [1, 1], postprocessing: false, bloomOnly: false },
  static: { particles: 0, dpr: [1, 1], postprocessing: false, bloomOnly: false },
};

export interface SceneState {
  /* ---- High-frequency values ----
   * Updated every frame by Lenis / pointer handlers. Read them transiently with
   * useSceneStore.getState() inside useFrame / rAF loops. Do NOT subscribe to
   * them with a selector in a component — that would re-render on every frame. */
  scroll: number; // normalized page progress 0..1
  pointerX: number; // -1..1
  pointerY: number; // -1..1
  setScroll: (v: number) => void;
  setPointer: (x: number, y: number) => void;

  /* ---- Low-frequency reactive state (safe to select) ---- */
  tier: QualityTier;
  autoTier: QualityTier; // detected baseline, before FPS downgrades
  tierMode: TierMode; // user override from the footer toggle ('auto' = detect)
  ready: boolean; // preloader finished, scene revealed
  reducedMotion: boolean;
  activeSection: string;

  setTier: (t: QualityTier) => void;
  setAutoTier: (t: QualityTier) => void;
  setTierMode: (m: TierMode) => void;
  setReady: (b: boolean) => void;
  setReducedMotion: (b: boolean) => void;
  setActiveSection: (id: string) => void;
}

// Detect reduced-motion synchronously at store creation so the first render
// already picks the static tier — no one-frame flash of the WebGL scene.
const prefersReduced =
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const useSceneStore = create<SceneState>((set) => ({
  scroll: 0,
  pointerX: 0,
  pointerY: 0,
  setScroll: (v) => set({ scroll: v }),
  setPointer: (x, y) => set({ pointerX: x, pointerY: y }),

  tier: prefersReduced ? 'static' : 'high',
  autoTier: 'high',
  tierMode: 'auto',
  ready: false,
  reducedMotion: prefersReduced,
  activeSection: 'hero',

  setTier: (t) => set({ tier: t }),
  setAutoTier: (t) => set({ autoTier: t }),
  setTierMode: (m) => set({ tierMode: m }),
  setReady: (b) => set({ ready: b }),
  setReducedMotion: (b) => set({ reducedMotion: b }),
  setActiveSection: (id) => set({ activeSection: id }),
}));
