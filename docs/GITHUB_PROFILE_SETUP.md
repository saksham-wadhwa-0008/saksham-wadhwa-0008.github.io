# GitHub Profile Setup & Pinned Repository Guide

See the companion profile repository documentation at `https://github.com/saksham-wadhwa-0008/saksham-wadhwa-0008/blob/main/docs/GITHUB_PROFILE_SETUP.md`.

## Summary Checklist
- **Bio (`145` chars):** `Senior BI & Data Engineer @ Gulaq by Estee | Co-Founder @ Kadam | Founder @ AKMERA Studio | Ex-Deloitte (2TB+ BigQuery) | 3x Cloud & BI Certified`
- **Company:** `Gulaq by Estee · Kadam · AKMERA`
- **Location:** `Gurgaon, India`
- **Website:** `https://saksham-wadhwa-0008.github.io`
- **Social:** `https://www.linkedin.com/in/saksham-wadhwa-/`
- **Busy Badge:** Off (`indicatesLimitedAvailability: false`)
- **Note on CLI Scopes:** Local `gh` auth holds `gist, read:org, repo` (lacking `user` and `workflow` scopes). Apply profile metadata updates in GitHub Settings UI or run `gh auth refresh -s user,workflow` before issuing `gh api -X PATCH /user` or activating `docs/GITHUB_ACTIONS_DEPLOY_WORKFLOW.yml` at `.github/workflows/deploy.yml`. Meanwhile, `gh-pages` branch deployment serves the verified production build live.
