# Contributing to Notai

Notai is open source under the [MIT licence](LICENSE). By opening a pull request
you agree that your contribution is licensed under the same terms.

## Setup

- **Node ≥ 22** (`.nvmrc`) and **pnpm 10.13.1** (`packageManager` in `package.json`;
  `corepack enable` picks it up).
- `pnpm install` — then copy `.env.example` to `.env.local` and fill in the required
  values. `docs/environment-setup.md` is the single source of truth for every
  variable; the app is secrets-optional by design and unlocks a feature only when
  its keys are present.
- `pnpm docker:up` starts the local Postgres (with pgvector), then `pnpm db:migrate`.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | web + realtime server together (Turborepo) |
| `pnpm build` | build every app except the Tauri desktop app |
| `pnpm lint` / `pnpm typecheck` | ESLint / `tsc --noEmit`, per package |
| `pnpm test` | Vitest unit tests (`apps/web/src/lib`) — run by CI |
| `pnpm --filter @notai/web e2e` | Playwright, including the axe accessibility spec |
| `pnpm format` / `pnpm format:check` | Prettier |
| `pnpm db:generate` / `db:push` / `db:migrate` / `db:studio` / `db:seed` | Drizzle |

## Before you open a PR

1. **Run the verifying command and read its output** — `pnpm lint`, `pnpm typecheck`
   and `pnpm test` must pass. A change is not done until you have seen it pass.
2. **Conventional Commits** — `type(scope): subject`, at most 100 characters. The
   allowed types are `build, chore, ci, docs, feat, fix, perf, refactor, revert,
   style, test`. This is enforced by `.husky/commit-msg` and declared in
   `commitlint.config.mjs`.
3. **Changelog** — a `package.json` version bump must come with a matching
   `CHANGELOG.md` entry (enforced by `.husky/pre-commit` → `scripts/check-changelog.mjs`).
   Follow [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Each app is
   versioned independently — the table at the top of `CHANGELOG.md` lists what
   triggers a release for each one.
4. Keep the diff focused; do not reformat files you did not otherwise change.

## Reporting bugs and security issues

- Bugs and feature requests go through GitHub issues.
- **Do not open a public issue for a security problem** — report it privately (see
  `SECURITY.md` if present, otherwise email the maintainer listed in `README.md`).

## Where the deeper docs live

`docs/README.md` indexes everything: `docs/adr/` for decisions, `docs/runbooks/`
for operational steps, `docs/legal/` for the licence and privacy policy.
