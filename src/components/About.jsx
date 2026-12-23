import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import { siteConfig } from '../data/socialLinks';

export default function About() {
  const { about } = siteConfig;

  return (
    <section
      id="about"
      className="py-20 sm:py-28 border-b border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Heading + About Text */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-8 sm:mb-10">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#3B82F6]">
                02 / About
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
                {about.heading}
              </h2>
            </div>

            <div className="space-y-5 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Right: Profile Image or Minimal Visual Element */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative aspect-[4/5] w-full max-w-[300px] sm:max-w-[320px] overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              {about.profileImage.src ? (
                <img
                  src={about.profileImage.src}
                  alt={about.profileImage.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col justify-between p-6 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-60 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:32px_32px]"
                  />

                  <div className="relative flex items-center justify-between">
                    <span className="font-mono text-xs text-[var(--text-muted)]">PROFILE</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)]">
                      <User className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="relative">
                    <p className="text-3xl sm:text-4xl font-semibold tracking-[-0.04em] text-[var(--text-primary)]">
                      NK<span className="text-[#3B82F6]">.</span>
                    </p>
                    <p className="mt-1.5 font-mono text-xs text-[var(--text-muted)]">
                      {siteConfig.brand.name} · {siteConfig.brand.roleLabel}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Compact Information Row */}
        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--border-subtle)]"
        >
          {about.facts.map((fact) => (
            <div key={fact.label} className="bg-[var(--bg-canvas)] p-5 sm:p-6">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {fact.label}
              </dt>
              <dd className="mt-2 text-sm font-medium leading-snug text-[var(--text-primary)]">
                {fact.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
