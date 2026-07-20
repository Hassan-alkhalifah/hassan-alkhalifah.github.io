/// <reference types="vite/client" />

// GLSL shaders are imported as raw strings via Vite's `?raw` suffix, e.g.
//   import frag from './particle.frag.glsl?raw'
// The `?raw` module declaration is provided by vite/client above. This extra
// declaration lets a plain `import x from './x.glsl'` resolve as a string too,
// in case the ?raw suffix is ever dropped.
declare module '*.glsl' {
  const value: string;
  export default value;
}
