import { motion } from 'framer-motion';
import {
  Atom,
  Braces,
  Cloud,
  Code2,
  Coffee,
  Cpu,
  CreditCard,
  Database,
  Flame,
  FolderGit2,
  GitBranch,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  Layout,
  Route,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  SquareCode,
  Store,
  Terminal,
  Triangle,
  Wind,
  Zap,
} from 'lucide-react';
import { skillCategories, techStackSection } from '../data/skills';

const iconMap = {
  code: Code2,
  layout: Layout,
  braces: Braces,
  atom: Atom,
  wind: Wind,
  server: Server,
  route: Route,
  database: Database,
  layers: Layers,
  flame: Flame,
  terminal: Terminal,
  cpu: Cpu,
  coffee: Coffee,
  sparkles: Sparkles,
  'git-branch': GitBranch,
  github: FolderGit2,
  'square-code': SquareCode,
  zap: Zap,
  smartphone: Smartphone,
  key: KeyRound,
  'credit-card': CreditCard,
  'shield-check': ShieldCheck,
  cloud: Cloud,
  globe: Globe,
  'hard-drive': HardDrive,
  store: Store,
  triangle: Triangle,
};

export default function TechStack() {
  return (
    <section
      id="stack"
      className="py-20 sm:py-28 border-b border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-12 sm:mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#3B82F6]">
            03 / Stack
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
            {techStackSection.heading}
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
            {techStackSection.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: categoryIndex * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7 transition-colors duration-300 hover:border-[var(--border-hover)]"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                  {category.title}
                </h3>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {String(category.items.length).padStart(2, '0')}
                </span>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2.5">
                {category.items.map((item) => {
                  const Icon = iconMap[item.icon] || Code2;
                  return (
                    <li
                      key={item.name}
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                    >
                      <Icon
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                      />
                      <span>{item.name}</span>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
