import { useMemo, useRef, type Ref } from 'react';
import { useFrame } from '@react-three/fiber';
import { Bloom, ChromaticAberration, EffectComposer, Vignette } from '@react-three/postprocessing';
import { BloomEffect } from 'postprocessing';
import { Vector2 } from 'three';
import { TIER_PROFILES, useSceneStore } from '../../store/useSceneStore';
import { bloomForScroll, warpForScroll } from './choreography';

/**
 * Postprocessing stack, gated by quality tier and viewport width:
 *   - High:   bloom + chromatic aberration + vignette
 *   - Medium: bloom only
 *   - Low / static / < 768px: none
 * Bloom intensity rises through Skills/Projects; the chromatic-aberration offset
 * pulses during the warp beat. Both are mutated per frame without re-rendering.
 */
export function Effects() {
  const tier = useSceneStore((s) => s.tier);
  const profile = TIER_PROFILES[tier];
  const wideEnough = typeof window === 'undefined' || window.innerWidth >= 768;
  const enabled = profile.postprocessing && wideEnough;

  const bloomRef = useRef<BloomEffect>(null);
  // @react-three/postprocessing types the Bloom ref as the effect *class*, not
  // the instance; this cast lets us hold an instance ref and read .intensity.
  const bloomRefProp = bloomRef as unknown as Ref<typeof BloomEffect>;
  // Stable Vector2 passed to ChromaticAberration and mutated in place each frame.
  const caOffset = useMemo(() => new Vector2(0.0006, 0.0006), []);

  useFrame(() => {
    const s = useSceneStore.getState().scroll;
    if (bloomRef.current) bloomRef.current.intensity = bloomForScroll(s);
    const amt = 0.0006 + warpForScroll(s) * 0.0022;
    caOffset.set(amt, amt);
  });

  if (!enabled) return null;

  if (profile.bloomOnly) {
    return (
      <EffectComposer multisampling={0}>
        <Bloom
          ref={bloomRefProp}
          mipmapBlur
          intensity={0.6}
          luminanceThreshold={0.15}
          luminanceSmoothing={0.35}
        />
      </EffectComposer>
    );
  }

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        ref={bloomRefProp}
        mipmapBlur
        intensity={0.6}
        luminanceThreshold={0.15}
        luminanceSmoothing={0.35}
      />
      <ChromaticAberration offset={caOffset} radialModulation={false} modulationOffset={0} />
      <Vignette eskil={false} offset={0.28} darkness={0.72} />
    </EffectComposer>
  );
}
