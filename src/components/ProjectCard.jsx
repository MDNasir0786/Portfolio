import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Code2, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import ProjectPreviewGraphic from './ProjectPreviewGraphic';

export default function ProjectCard({ project, index }) {
  const [showDetails, setShowDetails] = useState(false);

  const hasLinks = Boolean(project.liveUrl || project.githubUrl);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-all duration-300 hover:border-[var(--border-hover)] hover:shadow-[0_14px_34px_-16px_rgba(0,0,0,0.35)]"
    >
      {/* Visual Preview */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-preview)]">
        {project.screenshot ? (
          <img
            src={project.screenshot}
            alt={project.screenshotAlt || `${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
            <ProjectPreviewGraphic project={project} />
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#3B82F6]">
              {project.number} · {project.category}
            </span>
            <h3 className="mt-1.5 text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              {project.title}
            </h3>
          </div>

          <ArrowUpRight
            aria-hidden="true"
            className="mt-1 h-5 w-5 shrink-0 text-[var(--text-muted)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]"
          />
        </div>

        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
          {project.description}
        </p>

        {/* Technology Tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Optional Details & Links Footer */}
        {(project.details || hasLinks) && (
          <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {project.details ? (
                <button
                  type="button"
                  onClick={() => setShowDetails((prev) => !prev)}
                  aria-expanded={showDetails}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <span>{showDetails ? 'Hide details' : 'Project details'}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      showDetails ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              ) : (
                <span />
              )}

              {hasLinks && (
                <div className="flex items-center gap-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:text-[#3B82F6]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span>Live Demo</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>Source</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            <AnimatePresence initial={false}>
              {showDetails && project.details && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)] space-y-2">
                    {project.details.overview && <p>{project.details.overview}</p>}
                    {project.details.highlights?.length > 0 && (
                      <ul className="space-y-1 text-[var(--text-muted)]">
                        {project.details.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#3B82F6]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </motion.article>
  );
}
