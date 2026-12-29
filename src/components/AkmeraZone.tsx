import { useState } from 'react';
import { ArrowUpRight, Layers, Mail, Sparkles } from 'lucide-react';
import { AKMERA_CLIENTS, SITE_PROFILE } from '../data/portfolioData';

export function AkmeraZone() {
  const [selectedClientId, setSelectedClientId] = useState(AKMERA_CLIENTS[0].id);
  const [showDieline, setShowDieline] = useState(false);

  const activeClient = AKMERA_CLIENTS.find((c) => c.id === selectedClientId) ?? AKMERA_CLIENTS[0];

  return (
    <section
      id="akmera"
      data-akmera-zone
      className="border-b border-[var(--akmera-border)] bg-[var(--akmera-bg)] py-14 text-[var(--akmera-ink)] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--akmera-border)] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <img
                src="/media/akmera-mark-white.svg"
                alt="AKMERA Levitating Quantum Apex mark"
                width={38}
                height={38}
                className="h-9 w-9"
              />
              <span className="font-mono-code rounded-full border border-[var(--akmera-border)] bg-[var(--akmera-surface)] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--akmera-soft-flame)]">
                Pre-Incorporation Collective · Independent Sister Venture to Kadam
              </span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--akmera-ink)] sm:text-4xl">
              AKMERA: Independent Engineering &amp; Product Studio.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--akmera-muted)]">
              Shipping full-stack commerce engines, interactive 3D brand experiences, physical packaging systems, and
              role-gated operational SaaS for founder-led businesses.
            </p>
          </div>

          <a
            href={`mailto:${SITE_PROFILE.email}?subject=AKMERA%20Studio%20Product%20Inquiry`}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-[var(--akmera-flame)] px-5 text-sm font-extrabold text-[#0B0F19] transition-opacity hover:opacity-90"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Start a Studio Build</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Client Roster Selector */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {AKMERA_CLIENTS.map((client) => {
            const selected = client.id === activeClient.id;
            return (
              <button
                key={client.id}
                type="button"
                onClick={() => {
                  setSelectedClientId(client.id);
                  setShowDieline(false);
                }}
                aria-pressed={selected}
                className={`min-h-[44px] cursor-pointer rounded-xl border p-4 text-left transition-colors ${
                  selected
                    ? 'border-[var(--akmera-flame)] bg-[var(--akmera-surface)]'
                    : 'border-[var(--akmera-border)] bg-[var(--akmera-bg)] hover:border-[var(--akmera-soft-flame)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-bold text-[var(--akmera-ink)]">{client.name}</span>
                  <span className="font-mono-code tabular-nums text-xs font-semibold text-[var(--akmera-soft-flame)]">
                    {client.commits}
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs text-[var(--akmera-muted)]">{client.tagline}</p>
              </button>
            );
          })}
        </div>

        {/* Active Client Spotlight Card */}
        <div className="mt-6 rounded-2xl border border-[var(--akmera-border)] bg-[var(--akmera-surface)] p-5 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-code rounded-md bg-[var(--akmera-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--akmera-soft-flame)]">
                  {activeClient.commits}
                </span>
                {activeClient.liveUrl && (
                  <a
                    href={activeClient.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-md border border-[var(--akmera-border)] px-2.5 font-mono-code text-xs font-semibold text-[var(--akmera-ink)] hover:border-[var(--akmera-flame)]"
                  >
                    <span>Live Storefront</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              <h3 className="mt-3 text-2xl font-extrabold text-[var(--akmera-ink)]">{activeClient.name}</h3>
              <p className="mt-1 text-sm font-medium text-[var(--akmera-soft-flame)]">{activeClient.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--akmera-muted)] sm:text-base">
                {activeClient.summary}
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {activeClient.metrics.map((m) => (
                  <li
                    key={m}
                    className="flex items-start gap-2 rounded-lg border border-[var(--akmera-border)] bg-[var(--akmera-bg)] px-3 py-2 text-xs font-medium text-[var(--akmera-ink)]"
                  >
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--akmera-soft-flame)]" aria-hidden="true" />
                    <span className="tabular-nums">{m}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeClient.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-code rounded-md border border-[var(--akmera-border)] bg-[var(--akmera-bg)] px-2.5 py-1 text-xs text-[var(--akmera-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Client Visual Surface */}
            <div className="lg:col-span-6">
              {activeClient.image ? (
                <div>
                  {activeClient.dielineUrl && (
                    <div className="mb-3 flex justify-end gap-2">
                      <button
                        type="button"
                        aria-pressed={!showDieline}
                        onClick={() => setShowDieline(false)}
                        className={`min-h-[44px] cursor-pointer rounded-lg px-3.5 text-xs font-bold ${
                          !showDieline
                            ? 'bg-[var(--akmera-flame)] text-[#0B0F19]'
                            : 'border border-[var(--akmera-border)] text-[var(--akmera-muted)]'
                        }`}
                      >
                        Packaging Mockup
                      </button>
                      <button
                        type="button"
                        aria-pressed={showDieline}
                        onClick={() => setShowDieline(true)}
                        className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg px-3.5 text-xs font-bold ${
                          showDieline
                            ? 'bg-[var(--akmera-flame)] text-[#0B0F19]'
                            : 'border border-[var(--akmera-border)] text-[var(--akmera-muted)]'
                        }`}
                      >
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Print Dieline SVG</span>
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-12">
                    <div
                      className={`overflow-hidden rounded-xl border border-[var(--akmera-border)] ${
                        showDieline ? 'bg-[#F4F1EA]' : 'bg-[var(--akmera-bg)]'
                      } ${
                        activeClient.mobileImage
                          ? 'aspect-[1200/718] sm:col-span-8'
                          : showDieline
                            ? 'aspect-[3/2] sm:col-span-12'
                            : 'aspect-[1200/896] sm:col-span-12'
                      }`}
                    >
                      <img
                        src={showDieline && activeClient.dielineUrl ? activeClient.dielineUrl : activeClient.image}
                        alt={
                          showDieline
                            ? `${activeClient.name} print-ready packaging dieline specification`
                            : `${activeClient.name} showcase preview`
                        }
                        width={showDieline ? 2400 : 1200}
                        height={showDieline ? 1600 : activeClient.mobileImage ? 718 : 896}
                        loading="lazy"
                        className={`h-full w-full ${showDieline ? 'object-contain' : 'object-cover object-top'}`}
                      />
                    </div>
                    {activeClient.mobileImage && (
                      <div className="mx-auto hidden aspect-[390/844] w-full max-w-[164px] overflow-hidden rounded-xl border border-[var(--akmera-border)] bg-[var(--akmera-bg)] sm:col-span-4 sm:block">
                        <img
                          src={activeClient.mobileImage}
                          alt={`${activeClient.name} mobile takeaway interface`}
                          width={390}
                          height={844}
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-[var(--akmera-border)] bg-[var(--akmera-bg)] p-6">
                  <div className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--akmera-soft-flame)]">
                    Architectural Delivery Summary
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--akmera-muted)]">
                    Built for client operational reliability rather than static brochure sites: schema-backed access
                    controls, typed server mutations, and clear audit boundaries.
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-lg border border-[var(--akmera-border)] bg-[var(--akmera-surface)] p-3">
                      <div className="font-mono-code text-xs text-[var(--akmera-soft-flame)]">Git Footprint</div>
                      <div className="tabular-nums mt-1 text-lg font-bold text-[var(--akmera-ink)]">
                        {activeClient.commits}
                      </div>
                    </div>
                    <div className="rounded-lg border border-[var(--akmera-border)] bg-[var(--akmera-surface)] p-3">
                      <div className="font-mono-code text-xs text-[var(--akmera-soft-flame)]">Architecture</div>
                      <div className="mt-1 text-sm font-bold text-[var(--akmera-ink)]">Production System</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
