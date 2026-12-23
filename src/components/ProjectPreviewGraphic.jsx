import { motion, useReducedMotion } from 'framer-motion';

function SmartBhopalGraphic({ number }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:28px_28px]"
      />

      {/* Top mini bar */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[11px] text-[var(--text-muted)]">{number} · CIVIC PORTAL</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
          URBAN SERVICES
        </span>
      </div>

      {/* Vector city map & service nodes */}
      <div className="relative z-10 my-auto py-2">
        <svg viewBox="0 0 360 150" className="h-full w-full" fill="none">
          {/* City road network lines */}
          <path
            d="M20 115 L110 85 L195 95 L340 45"
            stroke="var(--svg-ring)"
            strokeWidth="1.5"
          />
          <path
            d="M55 25 L110 85 L145 135"
            stroke="var(--svg-ring)"
            strokeWidth="1.2"
          />
          <path
            d="M195 95 L230 28 L310 120"
            stroke="var(--svg-ring)"
            strokeWidth="1.2"
          />
          <path
            d="M25 60 Q 150 40 335 90"
            stroke="rgba(59,130,246,0.28)"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />

          {/* Radar pulse on central civic hub */}
          {!prefersReducedMotion && (
            <motion.circle
              cx="195"
              cy="95"
              r="18"
              stroke="#3B82F6"
              strokeWidth="1"
              initial={{ scale: 0.6, opacity: 0.65 }}
              animate={{ scale: 1.9, opacity: 0 }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
              style={{ originX: '195px', originY: '95px' }}
            />
          )}

          {/* Hub & utility pins */}
          <circle cx="110" cy="85" r="5" fill="var(--bg-surface)" stroke="var(--svg-node-stroke)" strokeWidth="1.5" />
          <circle cx="110" cy="85" r="2" fill="var(--svg-node-dot)" />

          <circle cx="230" cy="28" r="5" fill="var(--bg-surface)" stroke="var(--svg-node-stroke)" strokeWidth="1.5" />
          <circle cx="230" cy="28" r="2" fill="var(--svg-node-dot)" />

          <circle cx="195" cy="95" r="7" fill="var(--bg-surface)" stroke="#3B82F6" strokeWidth="1.5" />
          <circle cx="195" cy="95" r="3" fill="#3B82F6" />

          {/* Floating mini service cards */}
          <g transform="translate(24, 18)">
            <rect width="106" height="32" rx="6" fill="var(--bg-surface)" stroke="var(--svg-node-stroke)" />
            <circle cx="14" cy="16" r="3" fill="#3B82F6" />
            <rect x="24" y="11" width="52" height="4" rx="2" fill="var(--svg-node-dot)" opacity="0.75" />
            <rect x="24" y="19" width="34" height="3" rx="1.5" fill="var(--svg-node-dot)" opacity="0.3" />
          </g>

          <g transform="translate(232, 96)">
            <rect width="108" height="34" rx="6" fill="var(--bg-surface)" stroke="var(--svg-node-stroke)" />
            <rect x="10" y="10" width="44" height="4" rx="2" fill="var(--svg-node-dot)" opacity="0.75" />
            <rect x="10" y="19" width="76" height="4" rx="2" fill="rgba(59,130,246,0.45)" />
          </g>
        </svg>
      </div>

      {/* Bottom caption */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
        <span>Smart Bhopal</span>
        <span>Civic Tech Concept</span>
      </div>
    </div>
  );
}

function ProjectMgmtGraphic({ number }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:28px_28px]"
      />

      {/* Top mini bar */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[11px] text-[var(--text-muted)]">{number} · WORKSPACE</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
          KANBAN · SPRINTS
        </span>
      </div>

      {/* Clean Kanban board UI graphic */}
      <div className="relative z-10 my-auto grid grid-cols-3 gap-2.5 py-2">
        {/* Column 1 */}
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)]">To Do</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-muted)]/50" />
          </div>
          <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2 space-y-1.5">
            <div className="h-1.5 w-4/5 rounded bg-[var(--text-primary)]/70" />
            <div className="h-1.5 w-1/2 rounded bg-[var(--text-muted)]/40" />
          </div>
          <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2 space-y-1.5">
            <div className="h-1.5 w-3/4 rounded bg-[var(--text-primary)]/60" />
            <div className="h-1.5 w-2/5 rounded bg-[var(--text-muted)]/35" />
          </div>
        </div>

        {/* Column 2 */}
        <div className="rounded-lg border border-[#3B82F6]/30 bg-[var(--bg-surface)] p-2.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-wider text-[#3B82F6]">Active</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
          </div>
          <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2 space-y-1.5">
            <div className="h-1.5 w-5/6 rounded bg-[var(--text-primary)]/80" />
            <div className="h-1 w-full rounded bg-[#3B82F6]/40" />
          </div>
          <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2 space-y-1.5">
            <div className="h-1.5 w-2/3 rounded bg-[var(--text-primary)]/65" />
            <div className="h-1.5 w-1/3 rounded bg-[var(--text-muted)]/40" />
          </div>
        </div>

        {/* Column 3 */}
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)]">Done</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/70" />
          </div>
          <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2 space-y-1.5 opacity-80">
            <div className="h-1.5 w-3/4 rounded bg-[var(--text-primary)]/60" />
            <div className="h-1.5 w-1/2 rounded bg-emerald-500/40" />
          </div>
        </div>
      </div>

      {/* Bottom caption */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
        <span>Project Management System</span>
        <span>Workflow UI</span>
      </div>
    </div>
  );
}

function DroneSimGraphic({ number }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:28px_28px]"
      />

      {/* Top mini bar */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[11px] text-[var(--text-muted)]">{number} · FLIGHT CONTROL</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
          PID TUNED
        </span>
      </div>

      {/* Drone + Target + PID Curve */}
      <div className="relative z-10 my-auto py-1">
        <svg viewBox="0 0 360 150" className="h-full w-full" fill="none">
          {/* Target crosshair */}
          <circle cx="230" cy="54" r="14" stroke="rgba(59,130,246,0.35)" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="230" cy="54" r="3" fill="#3B82F6" />
          <line x1="210" y1="54" x2="250" y2="54" stroke="rgba(59,130,246,0.25)" strokeWidth="1" />
          <line x1="230" y1="34" x2="230" y2="74" stroke="rgba(59,130,246,0.25)" strokeWidth="1" />

          {/* Trajectory arc */}
          <path
            d="M95 72 Q 158 34 230 54"
            stroke="rgba(59,130,246,0.35)"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />

          {/* Subtle hovering drone */}
          <motion.g
            animate={prefersReducedMotion ? undefined : { y: [-3, 3, -3] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Drone arms */}
            <line x1="68" y1="62" x2="122" y2="62" stroke="var(--svg-node-dot)" strokeWidth="2" />
            <line x1="76" y1="54" x2="114" y2="70" stroke="var(--svg-node-stroke)" strokeWidth="1.5" />
            {/* Rotors */}
            <ellipse cx="68" cy="58" rx="14" ry="3" fill="rgba(59,130,246,0.35)" />
            <ellipse cx="122" cy="58" rx="14" ry="3" fill="rgba(59,130,246,0.35)" />
            {/* Body */}
            <rect x="85" y="57" width="20" height="10" rx="4" fill="var(--bg-surface)" stroke="#3B82F6" strokeWidth="1.5" />
          </motion.g>

          {/* Mini telemetry PID response graph at bottom */}
          <g transform="translate(20, 96)">
            <rect width="320" height="44" rx="6" fill="var(--bg-surface)" stroke="var(--svg-node-stroke)" />
            <line x1="12" y1="22" x2="308" y2="22" stroke="var(--svg-ring)" strokeWidth="1" strokeDasharray="3 3" />
            <path
              d="M12 34 C 55 6, 95 36, 135 16 C 165 8, 195 26, 235 22 L 308 22"
              stroke="#3B82F6"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>

      {/* Bottom caption */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
        <span>Kp · Ki · Kd Telemetry</span>
        <span>drone-sim-ten.vercel.app</span>
      </div>
    </div>
  );
}

function VisarjanGhatGraphic({ number }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:28px_28px]"
      />

      {/* Top mini bar */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[11px] text-[var(--text-muted)]">{number} · WATER INTELLIGENCE</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          BHOPAL GHATS
        </span>
      </div>

      {/* Water wave & phase telemetry SVG */}
      <div className="relative z-10 my-auto py-1">
        <svg viewBox="0 0 360 150" className="h-full w-full" fill="none">
          {/* Phase dividers: Before / During / After */}
          <line x1="120" y1="22" x2="120" y2="112" stroke="var(--svg-ring)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="240" y1="22" x2="240" y2="112" stroke="var(--svg-ring)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Secondary water contour */}
          <path
            d="M20 88 Q 75 68 120 78 T 240 52 T 340 72"
            stroke="var(--svg-ring)"
            strokeWidth="1.25"
          />

          {/* Primary water-quality trend curve */}
          <path
            d="M20 96 C 65 94, 95 88, 120 74 C 155 54, 185 38, 220 48 C 255 58, 290 80, 340 84"
            stroke="#3B82F6"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Monitoring station nodes */}
          <circle cx="120" cy="74" r="5" fill="var(--bg-surface)" stroke="var(--svg-node-stroke)" strokeWidth="1.5" />
          <circle cx="120" cy="74" r="2.2" fill="var(--svg-node-dot)" />

          <circle cx="220" cy="48" r="6" fill="var(--bg-surface)" stroke="#3B82F6" strokeWidth="1.5" />
          <circle cx="220" cy="48" r="2.5" fill="#3B82F6" />

          <circle cx="305" cy="79" r="5" fill="var(--bg-surface)" stroke="var(--svg-node-stroke)" strokeWidth="1.5" />
          <circle cx="305" cy="79" r="2.2" fill="var(--svg-node-dot)" />

          {/* Phase pills */}
          <g transform="translate(36, 120)">
            <rect width="68" height="20" rx="4" fill="var(--bg-surface)" stroke="var(--svg-node-stroke)" />
            <rect x="14" y="8" width="40" height="3.5" rx="1.75" fill="var(--svg-node-dot)" opacity="0.55" />
          </g>
          <g transform="translate(146, 120)">
            <rect width="68" height="20" rx="4" fill="var(--bg-surface)" stroke="rgba(59,130,246,0.45)" />
            <rect x="14" y="8" width="40" height="3.5" rx="1.75" fill="#3B82F6" opacity="0.75" />
          </g>
          <g transform="translate(256, 120)">
            <rect width="68" height="20" rx="4" fill="var(--bg-surface)" stroke="var(--svg-node-stroke)" />
            <rect x="14" y="8" width="40" height="3.5" rx="1.75" fill="var(--svg-node-dot)" opacity="0.55" />
          </g>
        </svg>
      </div>

      {/* Bottom caption */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
        <span>Visarjan Ghat Watch</span>
        <span>visarjan-ghat.vercel.app</span>
      </div>
    </div>
  );
}

function NexusGraphic({ number }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:28px_28px]"
      />

      {/* Top mini bar */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[11px] text-[var(--text-muted)]">{number} · AI COORDINATOR</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
          TEAM SYNC
        </span>
      </div>

      {/* Team coordination hub SVG */}
      <div className="relative z-10 my-auto py-1">
        <svg viewBox="0 0 360 150" className="h-full w-full" fill="none">
          {/* Connections from central AI hub to team member nodes */}
          <line x1="180" y1="74" x2="72" y2="38" stroke="var(--svg-ring)" strokeWidth="1.25" />
          <line x1="180" y1="74" x2="288" y2="38" stroke="var(--svg-ring)" strokeWidth="1.25" />
          <line x1="180" y1="74" x2="72" y2="114" stroke="var(--svg-ring)" strokeWidth="1.25" />
          <line x1="180" y1="74" x2="288" y2="114" stroke="rgba(59,130,246,0.4)" strokeWidth="1.25" strokeDasharray="4 3" />

          {/* Central AI hub */}
          <circle cx="180" cy="74" r="22" fill="var(--bg-surface)" stroke="#3B82F6" strokeWidth="1.5" />
          <circle cx="180" cy="74" r="6" fill="#3B82F6" />

          {/* Team task cards */}
          <g transform="translate(20, 22)">
            <rect width="92" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--svg-node-stroke)" />
            <circle cx="14" cy="15" r="3" fill="var(--svg-node-dot)" opacity="0.8" />
            <rect x="24" y="10" width="48" height="3.5" rx="1.75" fill="var(--svg-node-dot)" opacity="0.7" />
            <rect x="24" y="18" width="32" height="3" rx="1.5" fill="var(--svg-node-dot)" opacity="0.35" />
          </g>

          <g transform="translate(248, 22)">
            <rect width="92" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--svg-node-stroke)" />
            <circle cx="14" cy="15" r="3" fill="#10B981" />
            <rect x="24" y="10" width="50" height="3.5" rx="1.75" fill="var(--svg-node-dot)" opacity="0.7" />
            <rect x="24" y="18" width="36" height="3" rx="1.5" fill="var(--svg-node-dot)" opacity="0.35" />
          </g>

          <g transform="translate(20, 98)">
            <rect width="92" height="30" rx="6" fill="var(--bg-surface)" stroke="var(--svg-node-stroke)" />
            <circle cx="14" cy="15" r="3" fill="var(--svg-node-dot)" opacity="0.8" />
            <rect x="24" y="10" width="44" height="3.5" rx="1.75" fill="var(--svg-node-dot)" opacity="0.7" />
            <rect x="24" y="18" width="52" height="3" rx="1.5" fill="var(--svg-node-dot)" opacity="0.35" />
          </g>

          <g transform="translate(248, 98)">
            <rect width="92" height="30" rx="6" fill="var(--bg-surface)" stroke="rgba(59,130,246,0.45)" />
            <circle cx="14" cy="15" r="3" fill="#3B82F6" />
            <rect x="24" y="10" width="52" height="3.5" rx="1.75" fill="var(--svg-node-dot)" opacity="0.8" />
            <rect x="24" y="18" width="40" height="3" rx="1.5" fill="#3B82F6" opacity="0.55" />
          </g>
        </svg>
      </div>

      {/* Bottom caption */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
        <span>Nexus — AI Coordination</span>
        <span>Student Teams</span>
      </div>
    </div>
  );
}

export default function ProjectPreviewGraphic({ project }) {
  if (project.id === 'smart-bhopal') {
    return <SmartBhopalGraphic number={project.number} />;
  }

  if (project.id === 'project-management-system') {
    return <ProjectMgmtGraphic number={project.number} />;
  }

  if (project.id === 'pid-drone-simulator') {
    return <DroneSimGraphic number={project.number} />;
  }

  if (project.id === 'visarjan-ghat-watch') {
    return <VisarjanGhatGraphic number={project.number} />;
  }

  if (project.id === 'nexus-ai-coordinator') {
    return <NexusGraphic number={project.number} />;
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-6 sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:32px_32px]"
      />
      <div className="relative flex items-center justify-between">
        <span className="font-mono text-xs text-[var(--text-muted)]">{project.number}</span>
        <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-overlay)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
          {project.category}
        </span>
      </div>
      <div className="relative">
        <p className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
          {project.title}
        </p>
        <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
          {project.category}
        </p>
      </div>
    </div>
  );
}
