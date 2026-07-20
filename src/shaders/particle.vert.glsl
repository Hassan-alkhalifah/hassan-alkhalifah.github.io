// Particle field vertex shader.
// The `position` attribute holds the HERO (sphere) layout; five more morph
// targets are supplied as attributes. uWeights blends between all six per the
// scroll beat (weights sum to 1, computed on the CPU each frame). A simplex
// noise field gives the cloud its organic "breathing" pulse.
//
// three.js ShaderMaterial injects: position, modelViewMatrix, projectionMatrix
// and the float precision preamble — do not redeclare them here.

attribute vec3 aRibbon;   // About: flowing ribbon/stream
attribute vec3 aIco;      // Skills: wireframe icosahedron
attribute vec3 aTube;     // Projects: warp-corridor tube wall
attribute vec3 aTimeline; // Experience: vertical constellation
attribute vec3 aCore;     // Contact: dense collapsed core
attribute float aSeed;    // per-particle random 0..1 (noise phase + color pick)
attribute float aScale;   // per-particle size multiplier

uniform float uTime;
uniform float uSize;       // base point size in px (already DPR-scaled on CPU)
uniform float uWeights[6]; // [sphere, ribbon, ico, tube, timeline, core], sum = 1
uniform float uPulse;      // noise displacement amplitude

varying float vSeed;
varying float vDepth;

// ---- Ashima Arts simplex noise (snoise), public domain --------------------
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
        i.z + vec4(0.0, i1.z, i2.z, 1.0)) +
        i.y + vec4(0.0, i1.y, i2.y, 1.0)) +
        i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
// ---------------------------------------------------------------------------

void main() {
  // Blend the six morph targets. `position` is the sphere/hero layout.
  vec3 pos =
      position  * uWeights[0] +
      aRibbon   * uWeights[1] +
      aIco      * uWeights[2] +
      aTube     * uWeights[3] +
      aTimeline * uWeights[4] +
      aCore     * uWeights[5];

  // Organic pulse: push each point along its outward direction by a slow noise
  // field seeded per particle, so the whole cloud breathes without popping.
  float n = snoise(pos * 0.35 + vec3(aSeed * 6.2831, 0.0, uTime * 0.15));
  pos += normalize(pos + 1e-4) * n * uPulse;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  vDepth = -mvPosition.z;
  vSeed = aSeed;

  // Perspective size attenuation — closer points render larger. The 10.0
  // reference keeps hero points a few CSS px; uSize is DPR-scaled on the CPU.
  gl_PointSize = uSize * aScale * (10.0 / max(vDepth, 0.1));
  gl_Position = projectionMatrix * mvPosition;
}
