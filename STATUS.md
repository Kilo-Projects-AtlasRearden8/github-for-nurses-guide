# STATUS

## What was built

A beginner manual for nurses and healthcare staff new to GitHub, published by Asdale Dynamics, LLC. It teaches how to set up a GitHub repository, store shift notes and form templates, use version control for personal documents, and publish a simple static HTML guide site with GitHub Pages. The manual directly addresses the real-world problem of emailing shift documents to yourself and offers GitHub as a free, versioned alternative.

## Repository contents

| File/Folder | Purpose |
|-------------|---------|
| `README.md` | Project overview with the "emailing yourself" pain point, a Usage section containing copy-paste commands, and credit to Asdale Dynamics, LLC |
| `idea.md` | Project idea and quality-gate verdict (VERDICT: BUILD) |
| `docs/01-getting-started.md` | GitHub account setup, repository creation, Git configuration, cloning; opens with the emailing problem |
| `docs/02-storing-shift-notes.md` | Creating shift notes, form templates, organizing by date, pulling changes |
| `docs/03-version-control.md` | Commit history, comparing versions, restoring older versions, fixing mistakes |
| `docs/04-publishing-guide-site.md` | Adding HTML files, enabling GitHub Pages, publishing and updating a site |
| `site/index.html` | Static HTML homepage of the guide |
| `site/getting-started.html` | HTML version of guide 1 |
| `site/storing-shift-notes.html` | HTML version of guide 2 |
| `site/version-control.html` | HTML version of guide 3 |
| `site/publishing-guide-site.html` | HTML version of guide 4 |
| `site/style.css` | Shared stylesheet for the static site |
| `LICENSE` | MIT License, Copyright (c) 2026 Asdale Dynamics, LLC |
| `package.json` | Node project with `test` script |
| `test/manifest.test.js` | Automated offline tests |
| `STATUS.md` | This file |

## How to run it

Read the manual:

```bash
ls docs/
cat docs/01-getting-started.md
```

Or open the static site locally:

```bash
ls site/
open site/index.html    # macOS
# or double-click site/index.html in your file explorer
```

Run the automated tests:

```bash
npm test
```

All tests pass offline with `node --test`.

## Verification results

- `npm test`: 8 pass, 0 fail
- README.md has a Usage section with copy-paste commands
- 4 docs in docs/ with 3000+ words total
- LICENSE contains exactly `Copyright (c) 2026 Asdale Dynamics, LLC`
- All local links in site HTML resolve to existing files
- All site HTML files credit Asdale Dynamics, LLC
- No stubs, TODOs, or placeholder content
- No `.github/workflows` directory
- No secrets, API keys, or personal data in any file
- README credits Asdale Dynamics, LLC and links to dylanasdale.github.io

## Known gaps

- GitHub Pages publishing is documented but not actually deployed (no remote repo created, per instructions).
- HTML pages link to github.com/signup and github.com for account steps; those are external links by design.
- Manuals are Markdown and HTML only; no printed/PDF versions.
- Personal access token workflow is described but not demonstrated with a real token (no secrets stored).
