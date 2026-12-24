# Harness plan

The harness is the set of guides, checks and limits that lets agents (and people) work on this project safely.

**Principle:** the guide says what to do; the checks show when something is wrong. Whenever possible, turn a rule into an automatic check.

**Status:** in progress. The checklists below track what is done.

## Order of work

| Phase | Section | Done when |
| --- | --- | --- |
| 0 | Working baseline | `npm ci`, `verify` and `build` pass on a clean clone |
| 1 | Code quality | Biome and `tsc` pass, and cover every file we write by hand |
| 2 | Tests | One component test and one browser test pass |
| 3 | Single check command | `npm run verify` runs everything, locally and in CI |
| 4 | Safety limits | Critical actions are blocked or need confirmation |
| 5 | Project guide | `AGENTS.md` describes commands and structure that already exist |
| 6 | Code practices | There is a real screen to use as an example |

The guide and the practices come last because they should describe code that exists, not guesses.

## Phase 0: Working baseline

- [X] `npm ci` works on a clean clone and installs the pre-push hook
- [X] `npm run typecheck` and `npm run build` pass on a clean clone
- [X] `npm run check` passes on a clean clone, including on Windows (`.gitattributes` keeps line endings as LF)
- [X] Pin the Node version (`engines` in `package.json` and `.nvmrc`)
- [X] Ignore every `.env*` file except `.env.example`
- [X] Remove scaffold leftovers: the `pnpm` block in `package.json` and the `@/*` alias in `tsconfig.json`

## Phase 1: Code quality

- [X] Biome for linting, formatting and import order
- [X] TypeScript in strict mode
- [X] Pre-push hook configured with lefthook
- [X] Extend Biome to files outside `src/` (`package.json`, `tsconfig.json` and future test and config files)
- [X] Turn on `noUncheckedIndexedAccess`
- [X] Turn written rules into lint errors: no `any`, no parent-relative imports, correct hook dependencies
- [X] Make lint warnings fail the check

See [Quality checks](./quality-checks.md) for how to use them.

## Phase 2: Tests

Agents can't see the screen, so tests are how they find out that a change broke it.

- [ ] Vitest with Testing Library for components and logic
- [ ] Playwright for browser tests, which also cover SSR and hydration
- [ ] First browser test: the home page renders with no console errors
- [ ] Mock the API at the network level (MSW), so tests don't need the backend running
- [ ] First rule: when a time slot is already taken, the booking form shows the error and keeps what the user typed

The backend owns the business rules (booking conflicts, permissions). Frontend tests cover how the screen reacts to them, not the rules themselves.

## Phase 3: Single check command

One command, `npm run verify`, used by agents, people and CI:

1. Lint, formatting and import order
2. Types
3. Unit and component tests
4. Production build
5. `routeTree.gen.ts` is up to date (the build leaves no git diff)

Browser tests run in CI as a separate job, because they are slower.

- [ ] Extend `verify`, which only runs steps 1 and 2 today
- [ ] Run it in GitHub Actions on every pull request
- [ ] Claude Code hook that formats edited files

## Phase 4: Safety limits

Without approval, an agent must not:

- commit secrets or `.env` files
- add or upgrade dependencies
- edit generated files by hand (`src/routeTree.gen.ts`, `package-lock.json`)
- push directly to `main`, or bypass hooks with `--no-verify`
- weaken a check to make it pass (Biome rules, `tsconfig.json`, skipped tests)

- [ ] Configure permissions in `.claude/settings.json`
- [ ] Protect `main` on GitHub and require the CI check

## Phase 5: Project guide

- [ ] Update `AGENTS.md` with the architecture and final commands, resolving its **[TBD]** sections
- [ ] Fix the folder structure in [Architecture](./architecture.md), which lists files that no longer exist
- [ ] Define "done": `npm run verify` passes, new behavior has a test, and visual changes were checked in the browser
- [ ] List what needs confirmation first
- [ ] Make sure Claude Code and other agents read the same guide

## Phase 6: Code practices

- [ ] Build one complete `Agendamento` (booking) screen as the reference: route, data loading, form, and the loading, empty and error states
- [ ] Create `.env.example` with the first variable (probably the API address). `VITE_*` variables ship to the browser, so they must never hold a secret
- [ ] Define where things live: routes, components, API hooks, query keys and types
- [ ] Reuse rule: look for an existing Mantine component or project code before creating something new

## Open decisions

General frontend decisions live in [Architecture](./architecture.md#open-decisions-tbd). These ones block a phase of this plan:

- [ ] API types: generate them from the backend's Swagger schema, or write them by hand? The backend has a schema page but no endpoints yet (blocks phase 6)
- [ ] API access: does the browser call Django directly, or go through Start server functions? This also decides where the login session lives (blocks phase 6)
- [ ] Mantine and Tailwind: which one owns the theme? (blocks phase 6)
- [ ] Test location: next to the code or in a separate folder? (blocks phase 2)
- [ ] Development environment: Windows or WSL? Settle it together with the backend
- [ ] Time zone: the backend currently uses `UTC`. Which zone do booking times appear in? (blocks phase 6)

## Out of scope for now

Custom subagents, skills, per-folder guides, visual regression tests and Storybook. Add them only when an agent repeats the same mistake.
