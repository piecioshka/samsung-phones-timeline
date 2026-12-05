# Contributing to samsung-phones-timeline

How to run, test, extend and deploy the site. For what it shows, see the [README](README.md).

## Getting started

Prerequisites:

- Node.js 22.12 or newer (_`.nvmrc` pins `lts/krypton`_)
- `rsvg-convert` (librsvg) only if you regenerate the share images with `npm run share-images`

```bash
git clone https://github.com/piecioshka/samsung-phones-timeline
cd samsung-phones-timeline
npm install
npm run dev
```

Then open the URL printed in the terminal.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server on the first free port from 3000 |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Serve the production build |
| `npm start` | Same as `npm run preview` |
| `npm test` | Run unit tests (Vitest) |
| `npm run test:watch` | Run unit tests in watch mode |
| `npm run e2e` | Build, then run smoke and accessibility tests (Playwright + axe-core) |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run `astro check` |
| `npm run format` | Format the repository with Prettier |
| `npm run format:check` | Verify formatting |
| `npm run share-images` | Render the Open Graph images (`public/og-image-*.png`) from the SVG templates in `assets/og/`, with the year range taken from the dataset |

## Tests

Unit tests (`*.test.ts` next to the code in `src/`) run with Vitest. End-to-end tests in `e2e/` run with Playwright: a smoke test and an axe-core accessibility check in both themes.

Before the first `npm run e2e`, install the browser once with `npx playwright install chromium`.

## CI

[ci.yml](.github/workflows/ci.yml) runs on every push and pull request with Node from `.nvmrc`, in two jobs:

- `build`: `format:check`, `lint`, `typecheck`, `test` and `build`
- `e2e`: Playwright tests, with the Playwright report uploaded as an artifact when they fail

## Deployment

The build is static, so `dist/` works on any static host. Two environment variables shape the URLs when set before `npm run build`:

| Variable | What it sets |
| --- | --- |
| `SITE_URL` | Public origin, for example `https://timeline.example.com`. It feeds canonical URLs, `hreflang` links, Open Graph URLs, the sitemap and `robots.txt`; without it those fall back to relative paths and the sitemap is skipped. |
| `BASE_PATH` | Path prefix when the site lives in a subdirectory of the origin, for example `/samsung-phones-timeline`. Leave it unset to serve from the root. |

[pages.yml](.github/workflows/pages.yml) publishes the site to GitHub Pages on every push to `main` once Pages is enabled for the repository; it reads the origin and the path prefix from the Pages settings.

## Project structure

- `src/data/` - the datasets: `devices.ts`, `rumors.ts` and `meta.ts`
- `src/lib/` - categories, product lines, pictograms, timeline grouping, source hosts, paths, JSON-LD and the theme script, each with its tests
- `src/components/` and `src/layouts/` - Astro components
- `src/pages/` - English pages at the root, Polish under `pl/`, plus `404`, `robots.txt` and the web manifest
- `src/i18n/` - interface strings in both languages
- `assets/og/` - SVG templates for the share images, rendered by `scripts/share-images.mjs`
- `e2e/` - Playwright tests

## Data

Each entry in `src/data/devices.ts` has:

- `id`: stable slug, also the card anchor
- `name`: marketing name without the "Samsung" prefix
- `category`: one of the slugs in `src/lib/categories.ts`
- `line`: product family from `PRODUCT_LINES` in `src/lib/lines.ts`; the index at the bottom of the page groups by it
- `thumbnail`: form-factor pictogram from `src/lib/thumbnails.ts` (_`home-button`, `punch-hole`, `fold`, `qwerty`..._)
- `announcedAt`: ISO date of the announcement, or `YYYY-MM` when no source names the day (_never a guessed day_)
- `markets`: `eu`, `us` or both
- `url`: Samsung's product page, otherwise GSMArena, otherwise Wikipedia
- `event`: optional launch event name (_Galaxy Unpacked, MWC, IFA_)
- `highlight`: one sentence in English and Polish

The scope rules sit in the comment at the top of the file. The dataset tests (`npm test`) check ids, dates, markets, categories, lines, ordering and forbidden characters. [CLAUDE.md](CLAUDE.md) describes the refresh procedure step by step.

Rumored phones sit in `src/data/rumors.ts` with the same `id`, `name`, `category`, `line` and `thumbnail` fields, plus `expectedAt` (_a month like `2027-02`, a half-year like `2027-H1` or a year like `2028`_), a one-line `summary` per language and a list of `sources`. When Samsung announces one, move it to `devices.ts` under the same id and delete the rumor; the tests reject ids present in both files and windows that have already passed.

`src/data/meta.ts` holds `DATA_UPDATED_AT`, an ISO instant in UTC shown as "last updated" in the header (_converted to the visitor's time zone in the browser_) and as the "as of" date of the rumors section. Bump it with every data change.

## Conventions

Commits follow [Conventional Commits](https://www.conventionalcommits.org/), often with a scope: `feat(data):`, `fix(header):`, `docs(readme):`, `chore:`.
