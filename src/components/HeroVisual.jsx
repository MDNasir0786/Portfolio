import { motion, useReducedMotion } from 'framer-motion';

const NODES = [
  { id: 'n1', cx: 140, cy: 62, delay: 0 },
  { id: 'n2', cx: 218, cy: 112, delay: 0.6 },
  { id: 'n3', cx: 204, cy: 208, delay: 1.2 },
  { id: 'n4', cx: 82, cy: 214, delay: 1.8 },
  { id: 'n5', cx: 64, cy: 118, delay: 2.4 },
];

const EDGES = [
  [140, 62, 218, 112],
  [218, 112, 204, 208],
  [204, 208, 82, 214],
  [82, 214, 64, 118],
  [64, 118, 140, 62],
  [140, 62, 140, 145],
  [218, 112, 140, 145],
  [204, 208, 140, 145],
  [82, 214, 140, 145],
  [64, 118, 140, 145],
];

export default function HeroVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
    >
      {/* Subtle internal grid */}
      <div className="pointer-events-none absolute inset-0 opacity-60 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:28px_28px]" />

      {/* Top corner metadata */}
      <div className="relative z-10 flex items-center justify-between px-5 pt-4 font-mono text-[11px] text-[var(--text-muted)]">
        <span>AI · ML</span>
        <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
          <span>SYSTEM</span>
        </span>
      </div>

      {/* Kinetic geometric network SVG */}
      <div className="relative z-10 flex h-[calc(100%-4.75rem)] items-center justify-center px-3">
        <svg
          viewBox="0 0 280 280"
          className="h-full w-full max-w-[260px]"
          fill="none"
        >
          {/* Outer slow-rotating dashed ring */}
          <motion.circle
            cx="140"
            cy="145"
            r="104"
            stroke="var(--svg-ring)"
            strokeWidth="1"
            strokeDasharray="4 6"
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '140px', originY: '145px' }}
          />

          {/* Inner counter-rotating subtle arc */}
          <motion.circle
            cx="140"
            cy="145"
            r="68"
            stroke="rgba(59,130,246,0.22)"
            strokeWidth="1"
            strokeDasharray="28 18 8 18"
            animate={prefersReducedMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '140px', originY: '145px' }}
          />

          {/* Static structural edges */}
          {EDGES.map(([x1, y1, x2, y2], idx) => (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="var(--svg-ring)"
              strokeWidth="1"
            />
          ))}

          {/* Subtle signal pulse along outer loop */}
          {!prefersReducedMotion && (
            <motion.circle
              r="2.5"
              fill="#3B82F6"
              animate={{
                cx: [140, 218, 204, 82, 64, 140],
                cy: [62, 112, 208, 214, 118, 62],
                opacity: [0.3, 1, 0.85, 1, 0.85, 0.3],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          )}

          {/* Perimeter nodes */}
          {NODES.map((node) => (
            <g key={node.id}>
              <motion.circle
                cx={node.cx}
                cy={node.cy}
                r="7"
                fill="var(--bg-surface)"
                stroke="var(--svg-node-stroke)"
                strokeWidth="1"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [1, 1.15, 1], opacity: [0.75, 1, 0.75] }
                }
                transition={{
                  duration: 3.6,
                  delay: node.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{ originX: `${node.cx}px`, originY: `${node.cy}px` }}
              />
              <circle cx={node.cx} cy={node.cy} r="2.2" fill="var(--svg-node-dot)" />
            </g>
          ))}

          {/* Central core */}
          <motion.circle
            cx="140"
            cy="145"
            r="22"
            fill="var(--bg-canvas)"
            stroke="rgba(59,130,246,0.45)"
            strokeWidth="1.25"
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }
            }
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '140px', originY: '145px' }}
          />
          <circle cx="140" cy="145" r="4.5" fill="#3B82F6" />
        </svg>
      </div>

      {/* Bottom corner metadata */}
      <div className="relative z-10 flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-overlay)] px-5 py-3 font-mono text-[11px] text-[var(--text-muted)]">
        <span>WEB · PRODUCT</span>
        <span className="text-[var(--text-secondary)]">NK.</span>
      </div>
    </div>
  );
}
