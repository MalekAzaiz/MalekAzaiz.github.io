# Portfolio site: design

Date: 2026-12-30. Status: approved 2026-12-30.

## Why
Give recruiters and engineers one link that shows what I build, with working demos and measured results. It must be easy to extend as projects progress.

## Goals
- A visitor understands my profile and opens a project within a minute.
- Adding a project means adding one Markdown file and its images.
- Every push to `main` rebuilds and publishes the site.

## Not in the first version
Blog, French version, contact form, analytics, custom domain.

## To avoid
- Claims that are not backed by the project itself.
- Links that visitors cannot open (private repos).
- Phone number, or any employer-internal name, data or screenshot.

## Approaches considered
| Approach | Trade-off |
|---|---|
| **Astro on GitHub Pages (chosen)** | Markdown per project, fast static output; needs Node and a build step |
| Plain HTML/CSS | No build, but each new project means editing several pages |
| Jekyll | Built into GitHub Pages, but local preview needs Ruby |

## Pages
**Home:** photo, name, one-line headline, links (GitHub, LinkedIn, email), project cards in a compact grid, each with one checked figure, short work experience section in general terms, education and certificates (as text, no scans), skills.

**Project page**, same structure for each: links at the top, the problem, what I built, one diagram or screenshot, one measured result, tools.

| Order | Project | Links | Status |
|---|---|---|---|
| 1 | kora-elo | live site, API docs | live |
| 2 | Football Fun Index | live site, API docs, repo | live |
| 3 | swim-analytics | live demo, repo | complete |
| 4 | WeatherLake | repo | complete |
| 5 | StakeTrack | live demo, repo | complete |

## Project file
`src/content/projects/<name>.md`, with checked fields: title, summary, proof, status, order, tools, result, image, and optional extra images and links (demo, API, repo). The build fails if a required field is missing. Cards and pages are generated from these files.

## Look
Clean and text-first, one accent colour, light and dark themes, readable on mobile, keyboard accessible. Little or no JavaScript. A short contents list stays on the left on wide screens.

## Publishing
Public repo `MalekAzaiz.github.io`, GitHub Actions to GitHub Pages. Nothing is pushed before I have reviewed the site locally.

## Done when
- The build passes and every link opens when logged out.
- Pages are checked at phone and desktop widths, in both themes.
- Every figure matches its project.

## Defaults, confirmed
- English only; kora-elo first.
- Headline: "Signal Processing & Data Engineer".
- Email address shown publicly.
