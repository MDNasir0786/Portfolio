import { ArrowUp } from 'lucide-react';
import { siteConfig } from '../data/socialLinks';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
          <a
            href="#home"
            className="text-base font-bold tracking-[-0.04em] text-[var(--text-primary)]"
          >
            NASIR<span className="text-[#3B82F6]">.</span>
          </a>
          <p className="text-xs text-[var(--text-muted)]">
            &copy; {currentYear} {siteConfig.brand.name}. {siteConfig.footer.note}
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={siteConfig.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            GitHub
          </a>
          <a
            href={siteConfig.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            LinkedIn
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
