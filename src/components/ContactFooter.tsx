import { ArrowUpRight, Check, Copy, AlertCircle, Mail } from 'lucide-react';
import type { CopyStatus } from '../App';
import { SITE_PROFILE } from '../data/portfolioData';

interface ContactFooterProps {
  copyStatus: CopyStatus;
  onCopyEmail: () => void;
}

export function ContactFooter({ copyStatus, onCopyEmail }: ContactFooterProps) {
  return (
    <footer id="contact" className="bg-[var(--bg-stone)] py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-paper)] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--accent-cobalt)]">
                Direct Contact
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--ink-editorial)] sm:text-3xl">
                Build cloud analytics or launch a high-bar product.
              </h2>
              <p className="mt-2 text-sm text-[var(--muted-editorial)] sm:text-base">
                Available for Senior Data / BI Engineering discussions, technical advisory, and AKMERA studio engagements.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[var(--ink-editorial)] px-5 text-sm font-semibold text-[var(--bg-stone)] transition-opacity hover:opacity-90"
              >
                {copyStatus === 'copied' ? (
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                ) : copyStatus === 'failed' ? (
                  <AlertCircle className="h-4 w-4 text-amber-300" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {copyStatus === 'copied'
                    ? 'Email Copied'
                    : copyStatus === 'failed'
                      ? 'Copy Unavailable'
                      : 'Copy Email'}
                </span>
              </button>

              <a
                href={`mailto:${SITE_PROFILE.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-stone)] px-4 text-sm font-semibold text-[var(--ink-editorial)] hover:border-[var(--ink-editorial)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>
            </div>
          </div>

          <div
            aria-live="polite"
            className={`font-mono-code mt-4 min-h-[20px] text-xs font-semibold ${
              copyStatus === 'failed' ? 'text-amber-700' : 'text-emerald-700'
            }`}
          >
            {copyStatus === 'copied'
              ? `Copied ${SITE_PROFILE.email} to clipboard.`
              : copyStatus === 'failed'
                ? `Clipboard access blocked. Email directly at ${SITE_PROFILE.email}.`
                : ''}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-stone)] pt-6 text-xs text-[var(--muted-editorial)]">
            <div className="font-mono-code">
              {SITE_PROFILE.name} · {SITE_PROFILE.location} · {SITE_PROFILE.email}
            </div>
            <div className="flex flex-wrap items-center gap-4 font-semibold text-[var(--ink-editorial)]">
              <a
                href={SITE_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 hover:text-[var(--accent-cobalt)]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 hover:text-[var(--accent-cobalt)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_PROFILE.kadamUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 hover:text-[var(--accent-cobalt)]"
              >
                <span>Kadam</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_PROFILE.kriptiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 hover:text-[var(--accent-cobalt)]"
              >
                <span>KRIPTI</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
