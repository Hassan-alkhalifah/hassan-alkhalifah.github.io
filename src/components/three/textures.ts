import { CanvasTexture, SRGBColorSpace } from 'three';

let glow: CanvasTexture | null = null;

/**
 * Lazily-built soft radial glow texture (white → transparent), reused by every
 * sprite (orbiting orbs, color wash). Tinted per-sprite via material.color with
 * additive blending so each reads as a soft light, not a hard square.
 */
export function getGlowTexture(): CanvasTexture {
  if (glow) return glow;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.45)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  glow = new CanvasTexture(canvas);
  glow.colorSpace = SRGBColorSpace;
  glow.needsUpdate = true;
  return glow;
}
