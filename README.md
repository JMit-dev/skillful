# Skillful

A private DBT diary card for your phone or computer. Fill out your card each day, see the whole week like the paper card, look up any skill, and print the week for group.

Everything stays on your device. There is no account, no server, no analytics and no tracking. Your answers are saved in your browser's local storage and leave the device only if you save a backup file yourself.

## Features

- **Daily card**: every field on the paper diary card. Tap 0–5 ratings, yes/no answers and skill chips. Tapping a chosen answer again clears it, and everything saves as you go.
- **Week view**: days across, fields down, like the paper card. Tap any cell to change it. Includes the skills-practiced grid and the weekly questions.
- **Skills reference**: all 31 skills, grouped by module, with short descriptions. Search by name, number or idea.
- **History**: charts of ratings over 4, 8 or 12 weeks, the skills you practiced most, a table view, and every past week.
- **Print or save as PDF**: a one-page landscape card laid out like the paper version.
- **Backups**: save all your data as a JSON file and restore it later. Skillful can also restore backup files saved from the group's old diary card site.
- **PIN lock** (optional): a privacy screen so someone picking up your phone can't open your card. It is not encryption.
- **Settings**: light, dark or match-your-phone theme, choose which fields and skills appear, your name for the printout, and clear all data.
- **Installable and offline**: add it to your home screen and it works without a connection.

If you are in crisis, call or text **988** (Suicide & Crisis Lifeline), or call **911**.

## Getting started

You need Node.js 22.22 or newer (see `.nvmrc`).

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Scripts

| Command             | What it does                                                 |
| ------------------- | ------------------------------------------------------------ |
| `npm run dev`       | Start the dev server                                         |
| `npm run build`     | Typecheck and build to `dist/`                               |
| `npm run preview`   | Serve the production build locally                           |
| `npm run lint`      | Run ESLint                                                   |
| `npm run typecheck` | Run the TypeScript compiler                                  |
| `npm test`          | Run unit and component tests (Vitest)                        |
| `npm run test:e2e`  | Run end-to-end tests (Playwright; builds and serves the app) |
| `npm run format`    | Format with Prettier                                         |

Before the first end-to-end run, install the browser once with `npx playwright install chromium`.

A pre-commit hook (Husky + lint-staged) lints and formats staged files, typechecks, and runs the unit tests.

## Continuous integration

`.github/workflows/ci.yml` runs on every push to `master` and on every pull request:

- **Checks**: Prettier, ESLint, TypeScript, the Vitest unit tests, and a production build.
- **End-to-end**: the Playwright suite on the phone and desktop profiles, including the accessibility checks. If it fails, the traces are saved as a downloadable artifact for 7 days.
- **Deploy**: on `master` only, once both jobs pass, it builds for GitHub Pages and publishes.

## Deploying

`npm run build` produces a static site in `dist/` that any static host can serve.

### GitHub Pages

The CI workflow publishes the site on every push to `master`, but only after every check and end-to-end test passes.

1. Push the repo to GitHub.
2. In the repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `master` (or run the workflow from the **Actions** tab).

The site goes live at `https://<user>.github.io/<repo>/`. The workflow sets `BASE_PATH` to `/<repo>/` so every link, the service worker and the install manifest work under that path. Pages has no rewrite rules, so the workflow also copies `index.html` to `404.html`; links straight to a page like `/week/2026-12-07` still open the app.

To check a Pages build locally:

```bash
BASE_PATH=/skillful/ npm run build
npx vite preview --base /skillful/
```

On Windows Git Bash, prefix both commands with `MSYS_NO_PATHCONV=1` so the path isn't rewritten.

### Other hosts

On Netlify, Vercel or Cloudflare Pages, build with the default base and add a one-line SPA rewrite so every path serves `index.html`. Once loaded, the service worker handles navigation offline.

## Project structure

```
src/
  app/                 router, app shell, route wiring
  features/
    entry/             the daily card
    week/              week grid and weekly questions
    skills/            searchable skills reference
    history/           charts and past weeks
    backup/            export, import, print
    lock/              optional PIN screen
    settings/          settings page
  shared/
    components/ui/     buttons, cards, rating pills, sheets, icons
    components/diary/  field editor shared by the day and week views
    constants/card.ts  the diary card's fields, scales and skills
    hooks/             store hooks, theme, debouncing
    types/diary.ts     Zod schemas for all stored and imported data
    utils/             storage wrapper, diary store, dates, cn()
e2e/                   Playwright tests
```

Features never import from each other; shared code lives in `src/shared/`. Everything read from local storage or from an imported file is validated with Zod.

## Data and privacy

- Each week is stored under its own key (`skillful:week:YYYY-MM-DD`, using that week's Monday), next to `skillful:settings` and, if you set a PIN, `skillful:lock`.
- The PIN is stored only as a salted PBKDF2 hash. The diary data itself is **not** encrypted, and the app says so.
- iPhones can clear site data for sites that haven't been opened for a while. Installing the app to the home screen and saving a backup now and then keeps your card safe.
