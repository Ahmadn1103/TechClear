// Decorative falling-line background. Each line is a full-height column moved
// with a CSS transform (GPU-composited, no layout or SVG attribute work per
// frame). Server component: no JavaScript ships for it. Lines hold still under
// prefers-reduced-motion. Hidden from assistive tech.
const LINES = Array.from({ length: 32 }, (_, i) => ({
  left: `${(i * 13) % 100}%`,
  width: i % 2 === 0 ? 1 : 2,
  height: `${20 + (i % 30)}%`,
  duration: `${3 + (i % 5)}s`,
  delay: `${(i % 10) * 0.5}s`,
  // Every other line is skipped on phones: half the layers, same look.
  mobile: i % 2 === 0,
}));

export default function DataStream() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-[0.15]">
      {LINES.map((l, i) => (
        <span
          key={i}
          className={`data-stream-line absolute top-0 h-full will-change-transform ${l.mobile ? "" : "hidden md:block"}`}
          style={{ left: l.left, width: l.width, animationDuration: l.duration, animationDelay: l.delay }}
        >
          <span className="block w-full bg-white" style={{ height: l.height }} />
        </span>
      ))}
    </div>
  );
}
