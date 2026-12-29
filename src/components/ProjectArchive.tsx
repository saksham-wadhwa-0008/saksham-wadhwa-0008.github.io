import { useState, type RefObject } from 'react';
import { ArrowUpRight, FolderGit2, Layers3 } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolioData';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Health & Consumer',
  'Client Studio',
  'Data & AI',
  'Developer Tools',
];

interface ProjectArchiveProps {
  onSelectProject: (project: PortfolioProject, triggerRef: HTMLButtonElement | null) => void;
  lastTriggerRef?: RefObject<HTMLButtonElement | null>;
}

export function ProjectArchive({ onSelectProject }: ProjectArchiveProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const visibleProjects =
    selectedCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="border-b border-[var(--border-stone)] bg-[var(--bg-stone)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono-code inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-cobalt)]">
              <Layers3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Full Engineering Archive</span>
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--ink-editorial)] sm:text-4xl">
              Selected Systems, Ventures &amp; Open Source
            </h2>
            <p className="mt-2 text-sm text-[var(--muted-editorial)] sm:text-base">
              Inspect architecture choices, commit footprint, and shipped details across all 11 platforms.
            </p>
          </div>

          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`min-h-[44px] cursor-pointer rounded-xl px-4 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[var(--ink-editorial)] text-[var(--bg-stone)]'
                      : 'border border-[var(--border-stone)] bg-[var(--bg-paper)] text-[var(--muted-editorial)] hover:border-[var(--ink-editorial)] hover:text-[var(--ink-editorial)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-paper)] p-5 transition-shadow hover:shadow-md"
            >
              <div>
                {project.image && (
                  <div
                    className={`mb-4 aspect-[16/10] overflow-hidden rounded-xl border border-[var(--border-stone)] ${
                      project.id === 'kadam' ? 'bg-[#F7F3EC] p-2' : 'bg-[#EFECE5]'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      width={project.id === 'kadam' ? 760 : 1200}
                      height={project.id === 'kadam' ? 1652 : 750}
                      loading="lazy"
                      className={`h-full w-full ${
                        project.id === 'kadam' ? 'object-contain' : 'object-cover object-top'
                      }`}
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-code shrink-0 whitespace-nowrap rounded-md bg-[var(--bg-stone)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-cobalt)]">
                    {project.visibility}
                  </span>
                  <span className="font-mono-code tabular-nums whitespace-nowrap text-xs font-semibold text-[var(--muted-editorial)]">
                    {project.metricBadge}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold text-[var(--ink-editorial)]">{project.title}</h3>
                <p className="mt-1 text-xs font-semibold text-[var(--muted-editorial)]">{project.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted-editorial)]">{project.summary}</p>
              </div>

              <div className="mt-5 border-t border-[var(--border-stone)] pt-4">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-code rounded bg-[var(--bg-stone)] px-2 py-0.5 text-[11px] text-[var(--muted-editorial)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={(e) => onSelectProject(project, e.currentTarget)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--ink-editorial)] px-4 text-xs font-bold text-[var(--bg-stone)] transition-opacity hover:opacity-90"
                  >
                    <span>Architecture Details</span>
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[var(--border-stone)] px-3 text-xs font-semibold text-[var(--ink-editorial)] hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
                    >
                      <span>Visit</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[var(--border-stone)] px-3 text-xs font-semibold text-[var(--ink-editorial)] hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
