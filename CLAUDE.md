# Skillful

A private DBT diary card web app. React 19 + TypeScript (strict), Vite, React Router, Tailwind v4, Zod, Vitest, Playwright. Installable PWA. No backend: all data lives in the user's localStorage.

Product truth is in [PRODUCT.md](PRODUCT.md). Design system is in DESIGN.md once it exists.

## Hard rules

- **No backend, no accounts, no analytics, no third-party requests.** Nothing leaves the device unless the user exports it.
- **Never commit secrets.** That includes the reference site password. `BUILD_BRIEF.md` is private and gitignored. Never add it to git, and never copy credentials into code, comments, commits, the README, or `.env` files.
- **Keep reference screenshots out of the repo** (`screenshots/` and `.playwright-mcp/` are gitignored).
- **Validate everything read from localStorage or from imported files** with Zod. Types come from `z.infer<>`.
- **No new dependencies** unless they clearly earn their place.

## Commits

Commit automatically as you work: small, frequent commits, one logical change each.

Format: exactly one line, a conventional prefix, then one short lowercase sentence. Nothing else.

```
feat: added week view grid
fix: fixed rating buttons not saving on mobile
docs: added setup steps to readme
chore: set up eslint and prettier
style: tightened spacing on diary form
refactor: moved skill list into its own feature
test: added tests for storage wrapper
```

- No body, no bullet points, no extra lines.
- No credit to Claude or AI anywhere: no Co-Authored-By trailer, no "Generated with" line, and no mention of Claude in commits, PR descriptions, code comments, or the README.
- Run lint and tests before committing (the Husky pre-commit hook runs lint-staged, typecheck, and Vitest). Never commit failing code, and never skip hooks.

## Structure

```
src/
  app/                 router, layout, app shell
  features/<feature>/  components/, hooks/, utils/, types/ and an index.ts public API
  shared/
    components/ui/     reusable UI primitives
    hooks/
    utils/             cn(), storage wrapper, dates
    types/             Zod schemas shared across features (diary data model)
  test/setup.ts
e2e/                   Playwright end-to-end tests
```

- Features never import from other features (enforced by ESLint). Shared code goes in `src/shared/`.
- Import other modules through `@/` (e.g. `@/shared/utils/cn`). Inside a feature, use relative imports.
- Tests sit next to the code: `Component.test.tsx`, `util.test.ts`.

## Code style

- Prettier: single quotes, semicolons, trailing commas, width 80.
- Use `cn()` from `@/shared/utils/cn` for conditional Tailwind classes.
- Use the `storage` wrapper from `@/shared/utils/storage`, never `localStorage` directly.
- Follow Vercel react-best-practices (skip the Next.js and server rules).
- Accessibility: real labels, keyboard navigation, visible focus, AA contrast, touch targets of at least 44px.

## Commands

```
npm run dev        # start the dev server
npm run build      # typecheck and build
npm run lint
npm run typecheck
npm test           # Vitest
npm run test:e2e   # Playwright
```

Node 22.22+ is required (see .nvmrc).
