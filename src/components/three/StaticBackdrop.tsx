/**
 * The "static" tier / reduced-motion fallback: no WebGL at all, just a calm
 * gradient poster with the signature palette and a faint blueprint grid. Fixed
 * behind all content, decorative and inert to assistive tech.
 */
export function StaticBackdrop() {
  return (
    <div
      aria-hidden="true"
      role="presentation"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0, // --z-canvas
        pointerEvents: 'none',
        background:
          'radial-gradient(60% 50% at 30% 20%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 70%),' +
          'radial-gradient(55% 45% at 78% 70%, color-mix(in srgb, var(--accent-2) 16%, transparent), transparent 70%),' +
          'var(--bg-void)',
      }}
    >
      <div
        className="blueprint-grid"
        style={{ position: 'absolute', inset: 0, opacity: 0.04 }}
      />
    </div>
  );
}
