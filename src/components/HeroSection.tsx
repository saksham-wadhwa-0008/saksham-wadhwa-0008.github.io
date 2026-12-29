import { ArrowDownRight, ArrowUpRight, Copy, Check, AlertCircle, MapPin, ShieldCheck } from 'lucide-react';
import type { CopyStatus } from '../App';
import { IMPACT_METRICS, SITE_PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  copyStatus: CopyStatus;
  onCopyEmail: () => void;
}

export function HeroSection({ copyStatus, onCopyEmail }: HeroSectionProps) {
  return (
    <section
      id="overview"
      className="border-b border-[var(--border-stone)] bg-[var(--bg-stone)] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-paper)] px-3.5 py-1.5 text-xs font-medium text-[var(--muted-editorial)] sm:rounded-full">
              <span className="inline-flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
                <span className="font-mono-code font-semibold text-[var(--ink-editorial)]">
                  Bain &amp; Company
                </span>
              </span>
              <span className="border-l border-[var(--border-stone)] pl-2.5">Co-Founder @ Kadam</span>
              <span className="border-l border-[var(--border-stone)] pl-2.5">Founder @ AKMERA</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-[var(--ink-editorial)] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              Governed cloud warehouses by day.{' '}
              <span className="font-editorial font-normal italic text-[var(--accent-cobalt)]">
                Local-first AI &amp; studio builds
              </span>{' '}
              after hours.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted-editorial)] sm:text-lg">
              I am <strong className="font-semibold text-[var(--ink-editorial)]">Saksham Wadhwa</strong>, Specialist,
              Corporate Relations &amp; Data Insights at{' '}
              <strong className="font-semibold text-[var(--ink-editorial)]">Bain &amp; Company</strong> (Gurgaon), with
              3.8+ years building 2TB+ BigQuery pipelines across{' '}
              <strong className="font-semibold text-[var(--ink-editorial)]">Gulaq by Estee</strong> and{' '}
              <strong className="font-semibold text-[var(--ink-editorial)]">Deloitte USI</strong>. Outside work, I
              co-founded{' '}
              <strong className="font-semibold text-[var(--ink-editorial)]">Kadam</strong> (local-first personal
              health OS, iOS v1.1.1 in App Store Review) and run{' '}
              <strong className="font-semibold text-[var(--ink-editorial)]">AKMERA</strong>, an independent engineering
              and product studio shipping software for founder-led brands.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#kadam"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--ink-editorial)] px-5 text-sm font-semibold text-[var(--bg-stone)] transition-opacity hover:opacity-90"
              >
                <span>Explore Kadam</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#akmera"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-paper)] px-5 text-sm font-semibold text-[var(--ink-editorial)] transition-colors hover:border-[var(--ink-editorial)]"
              >
                <span>AKMERA Studio</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={SITE_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-paper)] px-4 text-sm font-semibold text-[var(--ink-editorial)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-paper)] px-4 text-sm font-medium text-[var(--muted-editorial)] transition-colors hover:border-[var(--ink-editorial)] hover:text-[var(--ink-editorial)]"
              >
                {copyStatus === 'copied' ? (
                  <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                ) : copyStatus === 'failed' ? (
                  <AlertCircle className="h-4 w-4 text-amber-700" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span className="font-mono-code text-xs sm:text-sm">
                  {copyStatus === 'copied'
                    ? 'Email copied'
                    : copyStatus === 'failed'
                      ? 'Copy blocked'
                      : SITE_PROFILE.email}
                </span>
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[var(--muted-editorial)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Gurgaon, India (Ex-Bengaluru)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Microsoft Power BI · Google Cloud · AWS Certified
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:ml-auto lg:mr-0">
              <div className="overflow-hidden rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-paper)] p-2.5 shadow-sm">
                <div className="aspect-[4/5] overflow-hidden rounded-xl bg-[#EAE7DF]">
                  <img
                    src="/media/saksham-portrait.webp"
                    alt="Portrait of Saksham Wadhwa, Data and BI Engineer and builder"
                    width={800}
                    height={1000}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1 pb-1">
                  <div>
                    <p className="text-sm font-bold text-[var(--ink-editorial)]">Saksham Wadhwa</p>
                    <p className="font-mono-code text-xs text-[var(--muted-editorial)]">
                      MCA JAIN &apos;25 · BCA REVA &apos;22
                    </p>
                  </div>
                  <a
                    href={SITE_PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[var(--border-stone)] px-3 font-mono-code text-xs font-semibold text-[var(--ink-editorial)] transition-colors hover:border-[var(--ink-editorial)]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Verified Impact Strip */}
        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {IMPACT_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-paper)] p-4"
            >
              <div className="tabular-nums text-2xl font-extrabold tracking-tight text-[var(--ink-editorial)]">
                {metric.value}
              </div>
              <div className="font-mono-code mt-1 text-xs font-semibold uppercase tracking-wide text-[var(--accent-cobalt)]">
                {metric.label}
              </div>
              <div className="mt-1 text-xs text-[var(--muted-editorial)]">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
