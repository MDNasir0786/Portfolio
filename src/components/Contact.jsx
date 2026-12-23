import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/socialLinks';

export default function Contact() {
  const { contact } = siteConfig;

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 border-b border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#3B82F6]">
            04 / Contact
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.035em] leading-[1.08] text-[var(--text-primary)]">
            {contact.heading}
          </h2>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
            {contact.description}
          </p>

          <div className="mt-9 sm:mt-11 flex flex-wrap items-center gap-3.5">
            <a
              href={`mailto:${contact.email}`}
              className="group inline-flex items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-3 text-sm font-medium text-[var(--btn-primary-text)] transition-colors duration-200 hover:bg-[var(--btn-primary-hover)]"
            >
              <span>Email Me</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--border-hover)] hover:bg-[var(--bg-surface-elevated)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]" />
            </a>

            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--border-hover)] hover:bg-[var(--bg-surface-elevated)]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]" />
            </a>

            <a
              href={contact.resumeUrl}
              download={contact.resumeFilename}
              className="group inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-transparent px-5 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:border-[#3B82F6]/60 hover:text-[var(--text-primary)]"
            >
              <span>Download Resume</span>
              <ArrowDown className="h-4 w-4 text-[#3B82F6] transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
