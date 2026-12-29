import { useEffect, useRef } from 'react';
import { ArrowUpRight, CheckCircle2, FolderGit2, X } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-paper)] p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-stone)] pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-code rounded-md bg-[var(--bg-stone)] px-2.5 py-1 text-xs font-bold text-[var(--accent-cobalt)]">
                {project.category}
              </span>
              <span className="font-mono-code tabular-nums text-xs font-semibold text-[var(--muted-editorial)]">
                {project.metricBadge}
              </span>
            </div>
            <h2 id="project-modal-title" className="mt-2 text-2xl font-extrabold text-[var(--ink-editorial)]">
              {project.title}
            </h2>
            <p className="mt-1 text-sm font-medium text-[var(--muted-editorial)]">{project.subtitle}</p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details modal"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-[var(--border-stone)] bg-[var(--bg-stone)] text-[var(--ink-editorial)] hover:border-[var(--ink-editorial)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {project.image && (
          <div className="mt-5 overflow-hidden rounded-xl border border-[var(--border-stone)] bg-[#EFECE5]">
            <img
              src={project.image}
              alt={`${project.title} architecture visual`}
              width={1200}
              height={750}
              className="max-h-72 w-full object-cover object-top"
            />
          </div>
        )}

        <p className="mt-5 text-sm leading-relaxed text-[var(--muted-editorial)] sm:text-base">{project.summary}</p>

        <h3 className="font-mono-code mt-6 text-xs font-bold uppercase tracking-wider text-[var(--ink-editorial)]">
          Verified Engineering Notes
        </h3>
        <ul className="mt-3 space-y-2.5">
          {project.architectureBullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5 text-sm text-[var(--ink-editorial)]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cobalt)]" aria-hidden="true" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <h3 className="font-mono-code mt-6 text-xs font-bold uppercase tracking-wider text-[var(--ink-editorial)]">
          Technology Stack
        </h3>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono-code rounded-md border border-[var(--border-stone)] bg-[var(--bg-stone)] px-2.5 py-1 text-xs font-medium text-[var(--ink-editorial)]"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--border-stone)] pt-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--ink-editorial)] px-4 text-sm font-semibold text-[var(--bg-stone)] hover:opacity-90"
              >
                <span>Open Live Site</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-stone)] px-4 text-sm font-semibold text-[var(--ink-editorial)] hover:border-[var(--ink-editorial)]"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                <span>View Public Repository</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
