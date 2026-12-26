# Krunal Dave: portfolio

A one-page portfolio. Astro, TypeScript and plain CSS, built to static files and hosted on Vercel.

## Run it

```sh
npm install
npm run dev                    # http://localhost:4321
npm run check                  # types and content schemas
npm run build && npm test      # tests run against the production build
```

The first test run needs a browser: `npx playwright install chromium`.

## How it is organised

Content, presentation and page assembly are separate, so most changes touch one file.

| To change | Edit |
|---|---|
| Name, hero line, email, CV link | `src/data/site.ts` |
| A case study, job or project | One YAML file in `src/content/` |
| Order of sections | `src/pages/index.astro` |
| Colour, type or spacing | `src/styles/tokens.css` |

`src/content.config.ts` validates every content file. A missing or misspelled field fails the build.

### Adding a project, a video or the CV

- **Project:** add a YAML file to `src/content/projects/` with `order`, `name` and `summary`. `note`, `links` and `video` are optional; `docgen.yaml` shows the format.
- **Video, guide or CV:** put the file in `public/`, then reference it from the project file, or set `cv` in `src/data/site.ts`.

Nothing renders for an asset that is not set, so the page never shows an empty box or a dead link.
After changing the hero line, run `npm run og` to redraw the sharing image.

## Decisions

- **Astro, not Next.js.** The page has almost no interaction. Astro ships HTML and only the script a component needs.
- **Plain CSS with tokens.** One page does not need a utility framework.
- **Self-hosted fonts.** No third-party requests. Atkinson Hyperlegible keeps similar characters distinct, such as I, l and 1.
- **Budgets are tests.** CI fails on over 100KB before video, a console error, a broken local link, sideways scroll or an accessibility violation, at three screen sizes.

## Deploying

Import the repo in Vercel; it detects Astro and needs no settings. Every branch gets a preview URL and `main` is production.
Canonical and sharing URLs follow the production domain set in Vercel.

Require the `verify` check on `main` in GitHub branch protection. Without it, Vercel can deploy a commit that failed CI.
