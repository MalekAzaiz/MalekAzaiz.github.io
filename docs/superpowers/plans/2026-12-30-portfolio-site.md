# Portfolio Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the portfolio locally, ready for review: a home page and four project pages generated from Markdown.

**Architecture:** Astro static site. One content collection, `projects`, validates each Markdown file; the home cards and project pages are generated from it. No client-side JavaScript: themes follow the device through `prefers-color-scheme`.

**Tech Stack:** Astro 7.3.8 (newest release that runs on Node 22.15), TypeScript 5, `node:test`.

**Spec:** `docs/design.md`

## Global Constraints

- English only; project order: kora-elo, swim-analytics, WeatherLake, Football Fun Index.
- Headline: "Signal Processing & Data Engineer". Email shown publicly.
- No phone number, and no employer-internal name, data or screenshot. Work experience in general terms.
- Only link what opens when logged out. The kora-elo and Football Fun Index repos are private: not linked.
- Every figure must be traceable to its project (table below).
- Nothing is pushed, and no GitHub repo is created, before the local review.

## Figures and their evidence

| Project | Figure | Evidence |
|---|---|---|
| kora-elo | Spearman 0.945, 25 seasons x 5 leagues | README; recomputed from `kora.db` on 2026-12-30: 0.9451 over 125 league seasons |
| kora-elo | more than 46,000 matches | `kora.db`: 46,959 on 2026-09-20 |
| swim-analytics | 50 automated tests | `uv run pytest` on 2026-12-30; same count on public `main`, CI green |
| WeatherLake | 324 of 340 runs succeeded, June to August 2026 | public GitHub Actions history; the schedule no longer runs, so never present it as live |
| Football Fun Index | 9,651 matches scored; model gain 0.04 (-0.17 to 0.25) | `docs/fun-score.md`, ADR 0007 |

## Review Focus

- A project without some links (Football Fun Index has none): no empty buttons or "undefined". Task 2 test.
- A mistake in a project file (missing field): the build fails and names the field. Task 1 check.
- Phone width: no sideways scrolling, diagrams still readable. Task 4 check.
- A broken internal link or image: caught before publishing. Task 2 test.
- An external link that stops opening: caught by `npm run links`. Task 3.

---

### Task 1: Project files and their checked fields

**Files:** Create `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/content.config.ts`, `src/content/projects/{kora-elo,swim-analytics,weatherlake,football-fun-index}.md`, `src/content/projects/images/*`

**Interfaces:** Produces collection `projects` with `title: string`, `summary: string`, `status: 'live' | 'complete' | 'in progress'`, `order: number`, `tools: string[]`, `result: string`, `image: ImageMetadata`, `imageAlt: string`, `imageCaption?: string`, `demo?: url`, `api?: url`, `repo?: url`. The body has the headings "The problem" and "What I built".

- [x] Write the schema and the four files, using only the figures above.
- [x] Remove `result` from one file, run `npm run build`. Expected: failure naming `result`. Restore it.

### Task 2: Pages

**Files:** Create `src/layouts/Base.astro`, `src/pages/index.astro`, `src/pages/projects/[id].astro`, `src/styles/global.css`, `public/favicon.svg`. Test: `tests/site.test.mjs`

**Interfaces:** Consumes `projects`. Produces `/` and `/projects/<id>/` in `dist/`.

- [x] Write tests on `dist/`: cards in `order`; every project page has its problem, build, result, tools and an image with alt text; every internal link and image exists; no `<script>`, no `tel:` or phone number, no "undefined". Run them first: they fail, there is no `dist/`.
- [x] Write the pages and styles: one accent colour, both themes, visible keyboard focus, skip link.
- [x] `npm run build` then `npm test`. Expected: all pass.

### Task 3: Link check and publishing workflow

**Files:** Create `scripts/check-links.mjs`, `.github/workflows/deploy.yml`, `README.md`

- [x] `npm run links` requests every external link in `dist/` without credentials. A 4xx/5xx fails. LinkedIn (999) and Streamlit (cookie redirect) refuse scripts: listed for a manual check.
- [x] Workflow: on push to `main`, build, test, deploy to GitHub Pages. It stays local until the review.

### Task 4: Visual check

- [x] In a real browser: every page at 375 and 1280 px, light and dark. No horizontal overflow, text contrast at least 4.5:1, links reachable with Tab.
- [x] Open the Streamlit demo and kora-elo logged out.
- [ ] Hand over the local address for review.
