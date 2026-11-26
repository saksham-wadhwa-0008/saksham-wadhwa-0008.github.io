# Portfolio Architecture (`saksham-wadhwa-0008.github.io`)

## Stack
- **Framework:** React 19 + TypeScript (strict mode)
- **Bundler:** Vite 6 (`base: '/'` for root user GitHub Pages domain)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with CSS custom-property theme scopes (`[data-pal]`, `[data-akmera-zone]`)
- **Icons:** `lucide-react` (vector-only icons, zero structural emojis)
- **Quality Gates:** `tsc --noEmit`, `eslint .`, Vitest + React Testing Library (`jsdom`), `vite build`, and GitHub Pages deployment (`gh-pages` branch publishing active; GitHub Actions workflow template provided at `docs/GITHUB_ACTIONS_DEPLOY_WORKFLOW.yml`).

## Key Modules
- `src/data/portfolioData.ts`: Single typed source of truth for career history, Kadam architecture tabs, AKMERA client builds, and archive project modals.
- `src/components/KadamZone.tsx`: Interactive Ivory/Dawn live theme switcher, 5-screen product gallery, and ARIA keyboard-navigable 4-tab system explorer.
- `src/components/AkmeraZone.tsx`: Studio showcase featuring interactive KRIPTI packaging/dieline switcher and LA TANA desktop+mobile views.
- `src/components/ProjectArchive.tsx` & `ProjectModal.tsx`: Category filter grid + accessible dialog restoring trigger focus on `Escape`.
- `public/Saksham_Wadhwa_Resume.pdf`: Sanitized A4 2-page PDF resume (personal phone number excluded).
