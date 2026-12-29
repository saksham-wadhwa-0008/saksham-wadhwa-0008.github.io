import { render, screen, fireEvent, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { PORTFOLIO_PROJECTS, SITE_PROFILE } from '../data/portfolioData';

describe('Saksham Wadhwa Portfolio App', () => {
  it('renders hero, verified impact metrics, and career ledger', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Governed cloud warehouses by day/i,
    );
    expect(screen.getByText('2TB+ / $2B+')).toBeInTheDocument();
    expect(screen.getByText('99.9% / -30%')).toBeInTheDocument();
    expect(screen.getByText('12/2026 - Present · Gurgaon')).toBeInTheDocument();
    expect(screen.getByText('04/2026 - 12/2026 · Gurgaon')).toBeInTheDocument();
    expect(screen.getByText('02/2023 - 04/2026 · Bengaluru')).toBeInTheDocument();
    expect(screen.getByText('2023 - 2025 · Bengaluru, India')).toBeInTheDocument();
    expect(screen.getByText('2019 - 2022 · Bengaluru, India')).toBeInTheDocument();
  });

  it('switches Kadam palette between Ivory and Dawn and navigates ARIA architecture tabs', () => {
    const { container } = render(<App />);
    const kadamSection = container.querySelector('#kadam');
    expect(kadamSection).toHaveAttribute('data-pal', 'ivory');

    fireEvent.click(screen.getByRole('button', { name: /Dawn Mode/i }));
    expect(kadamSection).toHaveAttribute('data-pal', 'dawn');

    fireEvent.click(screen.getByRole('button', { name: /Ivory Mode/i }));
    expect(kadamSection).toHaveAttribute('data-pal', 'ivory');

    const vaultTab = screen.getByRole('tab', { name: /Privacy Vault/i });
    fireEvent.click(vaultTab);
    expect(vaultTab).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByText(/SQLCipher AES-256 \+ BIP-39 keys with 59 enforced architectural invariants/i),
    ).toBeInTheDocument();

    fireEvent.keyDown(vaultTab, { key: 'ArrowRight' });
    const aiTab = screen.getByRole('tab', { name: /AI & LoRA/i });
    expect(aiTab).toHaveAttribute('aria-selected', 'true');
  });

  it('switches AKMERA client showcases and toggles KRIPTI dieline preview', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Print Dieline SVG/i }));
    expect(
      screen.getByAltText(/KRIPTI print-ready packaging dieline specification/i),
    ).toBeInTheDocument();

    const latanaButton = screen.getByRole('button', { name: /LA TANA \/ The Pasta Den/i });
    fireEvent.click(latanaButton);
    expect(latanaButton).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByText(/Brand-first takeaway storefront engineered with React Three Fiber geometry/i),
    ).toBeInTheDocument();
  });

  it('filters project archive and opens/closes accessible modal on Escape', () => {
    render(<App />);
    const archiveSection = document.querySelector('#projects') as HTMLElement;
    expect(within(archiveSection).getAllByRole('article')).toHaveLength(PORTFOLIO_PROJECTS.length);

    fireEvent.click(within(archiveSection).getByRole('button', { name: 'Developer Tools' }));
    const devCards = within(archiveSection).getAllByRole('article');
    expect(devCards).toHaveLength(2);

    const detailButtons = within(archiveSection).getAllByRole('button', {
      name: /Architecture Details/i,
    });
    const firstTrigger = detailButtons[0];
    fireEvent.click(firstTrigger);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByRole('heading', { level: 2 })).toHaveTextContent(
      /SQL Interview Frontier/i,
    );

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.activeElement).toBe(firstTrigger);
  });

  it('copies email and announces status via aria-live region', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: { writeText },
    });

    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Copy Email/i }));
    expect(writeText).toHaveBeenCalledWith(SITE_PROFILE.email);
    expect(
      await screen.findByText(`Copied ${SITE_PROFILE.email} to clipboard.`),
    ).toBeInTheDocument();
  });

  it('enforces public privacy and typography constraints across rendered DOM', () => {
    const { container } = render(<App />);
    const text = container.textContent ?? '';
    expect(text).not.toMatch(new RegExp(['97003', '10410'].join('')));
    expect(text).not.toMatch(new RegExp(['glix', 'ing'].join(''), 'i'));
    expect(text).not.toMatch(new RegExp(['global', 'holding', 'group'].join(' '), 'i'));
    expect(text).not.toMatch(/pvt\.?\s*ltd/i);
    expect(text).not.toMatch(/\u2014/);
    const bannedWords = [
      'del' + 've',
      'cru' + 'cial',
      'rob' + 'ust',
      'compre' + 'hensive',
      'nuan' + 'ced',
      'multi' + 'faceted',
      'seam' + 'less',
      'lever' + 'age',
      'tape' + 'stry',
    ];
    expect(text).not.toMatch(new RegExp(`\\b(${bannedWords.join('|')})\\b`, 'i'));
  });
});
