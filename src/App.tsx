import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { KadamZone } from './components/KadamZone';
import { AkmeraZone } from './components/AkmeraZone';
import { ProjectArchive } from './components/ProjectArchive';
import { ProjectModal } from './components/ProjectModal';
import { ResumeSection } from './components/ResumeSection';
import { ContactFooter } from './components/ContactFooter';
import { SITE_PROFILE, type PortfolioProject } from './data/portfolioData';

export type CopyStatus = 'idle' | 'copied' | 'failed';

function legacyCopyText(text: string): boolean {
  if (typeof document === 'undefined' || typeof document.execCommand !== 'function') {
    return false;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

export function App() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleOpenProject = useCallback(
    (project: PortfolioProject, triggerEl: HTMLButtonElement | null) => {
      lastTriggerRef.current = triggerEl;
      setSelectedProject(project);
    },
    [],
  );

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    lastTriggerRef.current?.focus();
  }, []);

  const handleCopyEmail = useCallback(async () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SITE_PROFILE.email);
        copied = true;
      } else {
        copied = legacyCopyText(SITE_PROFILE.email);
      }
    } catch {
      copied = legacyCopyText(SITE_PROFILE.email);
    }

    setCopyStatus(copied ? 'copied' : 'failed');
    copyTimerRef.current = window.setTimeout(() => {
      setCopyStatus('idle');
      copyTimerRef.current = null;
    }, 3200);
  }, []);

  return (
    <div className="min-h-dvh bg-[var(--bg-stone)] text-[var(--ink-editorial)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--ink-editorial)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection copyStatus={copyStatus} onCopyEmail={handleCopyEmail} />
        <KadamZone />
        <AkmeraZone />
        <ProjectArchive onSelectProject={handleOpenProject} />
        <ResumeSection />
      </main>

      <ContactFooter copyStatus={copyStatus} onCopyEmail={handleCopyEmail} />

      <ProjectModal project={selectedProject} onClose={handleCloseProject} />
    </div>
  );
}

export default App;
