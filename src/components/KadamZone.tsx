import { useState, type KeyboardEvent } from 'react';
import { ArrowUpRight, Sun, MoonStar, Shield, Cpu, Database, Smartphone } from 'lucide-react';
import {
  KADAM_ARCHITECTURE_TABS,
  KADAM_SCREENS,
  SITE_PROFILE,
  type KadamTab,
} from '../data/portfolioData';

const TAB_ICONS: Record<KadamTab['id'], typeof Database> = {
  'offline-db': Database,
  vault: Shield,
  'ai-proxy': Cpu,
  native: Smartphone,
};

export function KadamZone() {
  const [palette, setPalette] = useState<'ivory' | 'dawn'>('ivory');
  const [selectedScreenId, setSelectedScreenId] = useState(KADAM_SCREENS[0].id);
  const [activeTabId, setActiveTabId] = useState<KadamTab['id']>('offline-db');

  const activeScreen = KADAM_SCREENS.find((s) => s.id === selectedScreenId) ?? KADAM_SCREENS[0];
  const activeTab = KADAM_ARCHITECTURE_TABS.find((t) => t.id === activeTabId) ?? KADAM_ARCHITECTURE_TABS[0];

  const handlePaletteSwitch = (next: 'ivory' | 'dawn') => {
    setPalette(next);
    if (next === 'dawn') {
      setSelectedScreenId('cycle');
    } else if (selectedScreenId === 'cycle') {
      setSelectedScreenId('today');
    }
  };

  const handleScreenSelect = (screenId: typeof selectedScreenId) => {
    setSelectedScreenId(screenId);
    const screen = KADAM_SCREENS.find((s) => s.id === screenId);
    if (screen) {
      setPalette(screen.palette);
    }
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (currentIndex + delta + KADAM_ARCHITECTURE_TABS.length) % KADAM_ARCHITECTURE_TABS.length;
    const nextTab = KADAM_ARCHITECTURE_TABS[nextIndex];
    setActiveTabId(nextTab.id);
    const el = document.getElementById(`kadam-tab-${nextTab.id}`);
    el?.focus();
  };

  return (
    <section
      id="kadam"
      data-pal={palette}
      className="border-b border-[var(--kadam-border)] bg-[var(--kadam-bg)] py-14 text-[var(--kadam-ink)] transition-colors duration-300 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Bar */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--kadam-border)] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <div className="mb-3 flex items-center gap-3">
              <img
                src="/media/kadam-mark-colour-light.svg"
                alt="Kadam official brand mark"
                width={38}
                height={36}
                className="h-9 w-auto"
              />
              <span className="font-mono-code rounded-full bg-[var(--kadam-pill-bg)] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--kadam-accent)]">
                Co-Founder · Flagship Venture
              </span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--kadam-ink)] sm:text-4xl">
              Kadam: Zero-invention personal health intelligence.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--kadam-muted)]">
              Local-first React Native HealthOS combining deterministic HRV, strain, sleep partitioning, cycle
              tracking, and a 76,279-entry Indian food database inside an encrypted on-device SQLCipher + BIP-39 vault.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {/* Live Ivory / Dawn Persona Switcher */}
            <div
              role="group"
              aria-label="Kadam adaptive palette mode"
              className="inline-flex rounded-xl border border-[var(--kadam-border)] bg-[var(--kadam-surface)] p-1"
            >
              <button
                type="button"
                onClick={() => handlePaletteSwitch('ivory')}
                aria-pressed={palette === 'ivory'}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg px-3.5 text-xs font-bold transition-colors ${
                  palette === 'ivory'
                    ? 'bg-[var(--kadam-ink)] text-white'
                    : 'text-[var(--kadam-muted)] hover:text-[var(--kadam-ink)]'
                }`}
              >
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ivory Mode</span>
              </button>
              <button
                type="button"
                onClick={() => handlePaletteSwitch('dawn')}
                aria-pressed={palette === 'dawn'}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg px-3.5 text-xs font-bold transition-colors ${
                  palette === 'dawn'
                    ? 'bg-[var(--kadam-ink)] text-white'
                    : 'text-[var(--kadam-muted)] hover:text-[var(--kadam-ink)]'
                }`}
              >
                <MoonStar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dawn Mode</span>
              </button>
            </div>

            <a
              href={SITE_PROFILE.kadamUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--kadam-ink)] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <span>kadam.health Waitlist</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Interactive Screen Showcase + 4-Tab Architecture Explorer */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Device Showcase Column */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[var(--kadam-border)] bg-[var(--kadam-surface)] p-5 shadow-sm">
              <div className="mb-4 flex flex-wrap gap-1.5">
                {KADAM_SCREENS.map((screen) => {
                  const selected = screen.id === activeScreen.id;
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      onClick={() => handleScreenSelect(screen.id)}
                      className={`min-h-[44px] cursor-pointer rounded-lg px-3 text-xs font-semibold transition-colors ${
                        selected
                          ? 'bg-[var(--kadam-ink)] text-white'
                          : 'bg-[var(--kadam-pill-bg)] text-[var(--kadam-ink)] hover:opacity-85'
                      }`}
                    >
                      {screen.label}
                    </button>
                  );
                })}
              </div>

              <div className="mx-auto max-w-[270px] overflow-hidden rounded-[2rem] border-4 border-[var(--kadam-ink)] bg-[#0E1116] p-1.5 shadow-md">
                <img
                  src={activeScreen.image}
                  alt={activeScreen.alt}
                  width={760}
                  height={1652}
                  loading="lazy"
                  className="aspect-[760/1652] w-full rounded-[1.5rem] object-cover"
                />
              </div>

              <p className="mt-4 text-center text-xs leading-relaxed text-[var(--kadam-muted)]">
                {activeScreen.caption}
              </p>
            </div>
          </div>

          {/* 4-Tab Architecture Explorer */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[var(--kadam-border)] bg-[var(--kadam-surface)] p-5 sm:p-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--kadam-accent)]">
                  System Architecture Deep Dive
                </span>
                <span className="font-mono-code rounded-md bg-[var(--kadam-pill-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--kadam-ink)]">
                  iOS v1.1.1 in App Store Review
                </span>
              </div>

              <div role="tablist" aria-label="Kadam architecture layers" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {KADAM_ARCHITECTURE_TABS.map((tab, idx) => {
                  const Icon = TAB_ICONS[tab.id];
                  const isActive = tab.id === activeTab.id;
                  return (
                    <button
                      key={tab.id}
                      id={`kadam-tab-${tab.id}`}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      aria-controls={`kadam-panel-${tab.id}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveTabId(tab.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-left text-xs font-bold transition-colors ${
                        isActive
                          ? 'border-[var(--kadam-ink)] bg-[var(--kadam-ink)] text-white'
                          : 'border-[var(--kadam-border)] bg-[var(--kadam-bg)] text-[var(--kadam-ink)] hover:border-[var(--kadam-accent)]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div
                id={`kadam-panel-${activeTab.id}`}
                role="tabpanel"
                aria-labelledby={`kadam-tab-${activeTab.id}`}
                className="mt-6"
              >
                <h3 className="text-xl font-bold leading-snug text-[var(--kadam-ink)]">
                  {activeTab.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--kadam-muted)] sm:text-base">
                  {activeTab.summary}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeTab.specs.map((spec) => (
                    <div
                      key={spec.key}
                      className="rounded-xl border border-[var(--kadam-border)] bg-[var(--kadam-bg)] p-3.5"
                    >
                      <dt className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[var(--kadam-accent)]">
                        {spec.key}
                      </dt>
                      <dd className="tabular-nums mt-1 text-sm font-semibold text-[var(--kadam-ink)]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Kadam Engineering Ledger Strip */}
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-[var(--kadam-border)] bg-[var(--kadam-surface)] p-3.5">
                <div className="tabular-nums text-xl font-extrabold text-[var(--kadam-ink)]">1,081</div>
                <div className="text-xs text-[var(--kadam-muted)]">Commits on HEAD</div>
              </div>
              <div className="rounded-xl border border-[var(--kadam-border)] bg-[var(--kadam-surface)] p-3.5">
                <div className="tabular-nums text-xl font-extrabold text-[var(--kadam-ink)]">521</div>
                <div className="text-xs text-[var(--kadam-muted)]">370 Core + 151 Tests</div>
              </div>
              <div className="rounded-xl border border-[var(--kadam-border)] bg-[var(--kadam-surface)] p-3.5">
                <div className="tabular-nums text-xl font-extrabold text-[var(--kadam-ink)]">76,279</div>
                <div className="text-xs text-[var(--kadam-muted)]">ICMR-NIN Food Entries</div>
              </div>
              <div className="rounded-xl border border-[var(--kadam-border)] bg-[var(--kadam-surface)] p-3.5">
                <div className="tabular-nums text-xl font-extrabold text-[var(--kadam-ink)]">59</div>
                <div className="text-xs text-[var(--kadam-muted)]">Architectural Invariants</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
