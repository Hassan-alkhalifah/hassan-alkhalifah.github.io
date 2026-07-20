// Particle field fragment shader.
// Draws each point as a soft round sprite and tints it across the signature
// palette (cyan → violet → magenta) by the per-particle seed. Additive blending
// on the material turns overlapping points into glow. Far points fade with depth
// so the back of the cloud recedes into the void.
//
// three.js injects the float precision preamble — do not redeclare it.

uniform vec3 uColorA;  // --accent    (electric cyan)
uniform vec3 uColorB;  // --accent-2  (violet)
uniform vec3 uColorC;  // --accent-3  (magenta, used sparingly)
uniform float uOpacity;

varying float vSeed;
varying float vDepth;

void main() {
  // Round point with a soft edge; discard the corners of the point quad.
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  if (d > 0.5) discard;
  float alpha = smoothstep(0.5, 0.0, d);

  // Most points cyan→violet; only the top of the seed range reaches magenta,
  // keeping the magenta accent rare (per the design system).
  vec3 col = mix(uColorA, uColorB, smoothstep(0.0, 0.65, vSeed));
  col = mix(col, uColorC, smoothstep(0.82, 1.0, vSeed));

  // Depth fade: points beyond ~3 units dim toward the background.
  float depthFade = clamp(1.0 - (vDepth - 3.0) / 13.0, 0.22, 1.0);

  gl_FragColor = vec4(col, alpha * uOpacity * depthFade);
}
