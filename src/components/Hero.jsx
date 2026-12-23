import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteConfig } from '../data/socialLinks';
import HeroVisual from './HeroVisual';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function Hero() {
  const { brand, availability, hero } = siteConfig;

  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-1rem)] flex flex-col justify-between pt-28 pb-10 sm:pt-36 sm:pb-12 border-b border-[var(--border-subtle)] overflow-hidden"
    >
      {/* Minimal architectural grid texture + restrained spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-subtle-grid [mask-image:radial-gradient(ellipse_75%_60%_at_50%_30%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-[#3B82F6]/[0.045] blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 flex-1 flex flex-col justify-center">
        {/* Top Metadata Row */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-8 sm:mb-10"
        >
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">
            {brand.roleLabel}
          </span>

          {availability.enabled && (
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3B82F6] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3B82F6]" />
              </span>
              {availability.text}
            </span>
          )}
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-10 lg:gap-12 items-center">
          <div>
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.08}
              className="text-[2.35rem] sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.035em] leading-[1.06] text-[var(--text-primary)]"
            >
              <span className="block">{hero.headlineLine1}</span>
              <span className="block text-[var(--text-secondary)]">{hero.headlineLine2}</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.16}
              className="mt-6 sm:mt-8 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]"
            >
              {hero.description}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.24}
              className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3.5"
            >
              <a
                href={hero.primaryCta.href}
                className="group inline-flex items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-3 text-sm font-medium text-[var(--btn-primary-text)] transition-all duration-200 hover:bg-[var(--btn-primary-hover)]"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={hero.secondaryCta.href}
                className="group inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-all duration-200 hover:border-[#3B82F6]/60 hover:bg-[var(--bg-surface-elevated)]"
              >
                <span>{hero.secondaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4 text-[#3B82F6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="hidden lg:block"
          >
            {hero.profileImage.enabled && hero.profileImage.src ? (
              <div className="aspect-[4/5] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <img
                  src={hero.profileImage.src}
                  alt={hero.profileImage.alt}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <HeroVisual />
            )}
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar: Location & Subtle Scroll Indicator */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0.32}
        className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 pt-12 flex items-center justify-between text-xs text-[var(--text-muted)]"
      >
        <div className="inline-flex items-center gap-1.5 font-mono">
          <MapPin className="h-3.5 w-3.5 text-[#3B82F6]" />
          <span>{brand.location}</span>
        </div>

        <a
          href="#work"
          className="group inline-flex items-center gap-2 font-mono uppercase tracking-widest text-[11px] text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
        >
          <span>Scroll</span>
          <span className="inline-block h-4 w-[1px] bg-[var(--border-hover)] transition-all duration-300 group-hover:h-6 group-hover:bg-[#3B82F6]" />
        </a>
      </motion.div>
    </section>
  );
}
