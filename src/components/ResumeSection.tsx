import { Award, Briefcase, FileDown, GraduationCap } from 'lucide-react';
import {
  CERTIFICATIONS,
  CORE_SKILL_GROUPS,
  EDUCATION_TIMELINE,
  EXPERIENCE_TIMELINE,
  SITE_PROFILE,
} from '../data/portfolioData';

export function ResumeSection() {
  return (
    <section
      id="resume"
      className="border-b border-[var(--border-stone)] bg-[var(--bg-paper)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-[var(--border-stone)] pb-8 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--accent-cobalt)]">
              Career &amp; Academic Ledger
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--ink-editorial)] sm:text-4xl">
              Experience, Education &amp; Credentials
            </h2>
            <p className="mt-2 text-sm text-[var(--muted-editorial)] sm:text-base">
              3.8+ years building BigQuery data platforms, automated ETL pipelines, and executive BI ecosystems.
            </p>
          </div>

          <a
            href={SITE_PROFILE.resumePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-[var(--ink-editorial)] px-5 text-sm font-semibold text-[var(--bg-stone)] transition-opacity hover:opacity-90"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            <span>Download Resume PDF</span>
          </a>
        </div>

        {/* Experience Timeline */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <h3 className="flex items-center gap-2 text-lg font-bold text-[var(--ink-editorial)]">
              <Briefcase className="h-5 w-5 text-[var(--accent-cobalt)]" aria-hidden="true" />
              <span>Work Experience</span>
            </h3>

            {EXPERIENCE_TIMELINE.map((exp) => (
              <div
                key={exp.id}
                className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)] p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h4 className="text-lg font-extrabold text-[var(--ink-editorial)]">{exp.role}</h4>
                    <p className="text-sm font-semibold text-[var(--accent-cobalt)]">{exp.organization}</p>
                  </div>
                  <div className="font-mono-code tabular-nums text-xs font-semibold text-[var(--muted-editorial)]">
                    {exp.period} · {exp.location}
                  </div>
                </div>

                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--muted-editorial)]">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education, Certifications & Core Skills */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)] p-5 sm:p-6">
              <h3 className="flex items-center gap-2 text-lg font-bold text-[var(--ink-editorial)]">
                <GraduationCap className="h-5 w-5 text-[var(--accent-cobalt)]" aria-hidden="true" />
                <span>Education</span>
              </h3>
              <div className="mt-4 space-y-4">
                {EDUCATION_TIMELINE.map((edu) => (
                  <div
                    key={edu.degree}
                    className="border-b border-[var(--border-stone)] pb-3 last:border-b-0 last:pb-0"
                  >
                    <p className="text-sm font-bold text-[var(--ink-editorial)]">{edu.degree}</p>
                    <p className="text-sm text-[var(--muted-editorial)]">{edu.institution}</p>
                    <p className="font-mono-code tabular-nums mt-1 text-xs font-semibold text-[var(--accent-cobalt)]">
                      {edu.period} · {edu.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)] p-5 sm:p-6">
              <h3 className="flex items-center gap-2 text-lg font-bold text-[var(--ink-editorial)]">
                <Award className="h-5 w-5 text-[var(--accent-cobalt)]" aria-hidden="true" />
                <span>Certifications</span>
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-[var(--ink-editorial)]">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert}
                    className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-paper)] px-3.5 py-2.5"
                  >
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Core Skills Matrix */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)] p-5"
            >
              <h3 className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--accent-cobalt)]">
                {group.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[var(--border-stone)] bg-[var(--bg-paper)] px-2.5 py-1 text-xs font-medium text-[var(--ink-editorial)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
