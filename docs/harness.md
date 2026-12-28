# Harness plan

The harness is the set of guides, checks and limits that lets agents (and people) work on this project safely.

**Principle:** the guide says what to do; the checks show when something is wrong. Whenever possible, turn a rule into an automatic check.

**Status:** in progress. The checklists below track what is done.

## Order of work

| Phase | Section | Done when |
| --- | --- | --- |
| 0 | Working baseline | `npm ci`, `verify` and `build` pass on a clean clone |
| 1 | Code quality | Biome and `tsc` pass, and cover every file we write by hand |
| 2 | Tests | Vitest runs and the first unit tests pass |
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

- [X] Vitest with Testing Library for components and logic
- [X] First tests: the home page renders, and each router gets its own query client
- [X] Tests run in `npm run verify` and in the pre-push hook
- [X] Every hook must have a test, enforced by `src/hooks.test.ts`

See [Testing](./testing.md) for how to write them.

Postponed until there are real screens and API calls:

- [ ] Playwright for browser tests, which also cover SSR and hydration
- [ ] First browser test: the home page renders with no console errors
- [ ] Mock the API at the network level (MSW), so integration tests don't need the backend running. Orval can generate the mocks
- [ ] First rule: when a time slot is already taken, the booking form shows the error and keeps what the user typed

The backend owns the business rules (booking conflicts, permissions). Frontend tests cover how the screen reacts to them, not the rules themselves.

## Phase 3: Single check command

One command, `npm run verify`, used by agents, people and CI:

1. Lint, formatting and import order
2. Production build
3. `routeTree.gen.ts` is up to date (the build doesn't change it)
4. Types
5. Unit and component tests

Browser tests, once added, run in CI as a separate job, because they are slower.

- [X] `verify` runs all five steps
- [X] GitHub Actions workflow that runs it on every pull request
- [ ] See the workflow pass on GitHub
- [X] Claude Code hook that formats edited files

## Phase 4: Safety limits

Without approval, an agent must not:

- commit secrets or `.env` files
- add or upgrade dependencies
- edit generated files by hand (`src/routeTree.gen.ts`, `package-lock.json`)
- push directly to `main`, or bypass hooks with `--no-verify`
- weaken a check to make it pass (Biome rules, `tsconfig.json`, skipped tests)

- [X] Configure permissions in `.claude/settings.json`
- [X] Make skipped and focused tests (`test.skip`, `test.only`) lint errors
- [ ] See the permission rules work in a real session
- [ ] Protect `main` on GitHub and require the CI check (needs one CI run first)

See [Safety limits](./safety-limits.md) for the rules.

## Phase 5: Project guide

- [ ] Update `AGENTS.md` with the architecture and final commands, resolving its **[TBD]** sections
- [X] Define the folder structure in [Architecture](./architecture.md), with import rules enforced by Biome
- [ ] Define "done": `npm run verify` passes, every hook has a test, other behavior is tested as [Testing](./testing.md#what-to-test) describes, and visual changes were checked in the browser
- [ ] List what needs confirmation first
- [ ] Make sure Claude Code and other agents read the same guide

## Phase 6: Code practices

- [ ] Build one complete `Agendamento` (booking) screen as the reference: route, data loading, form, and the loading, empty and error states
- [ ] Create `.env.example` with the first variable (probably the API address). `VITE_*` variables ship to the browser, so they must never hold a secret
- [X] Define where things live: routes, components, API hooks, query keys and types (see [Architecture](./architecture.md#structure))
- [ ] Install Orval when the backend has its first endpoint, and protect the generated folder
- [ ] Install Zustand when the first global state appears
- [X] Define where state lives (see [Architecture](./architecture.md#where-state-lives))
- [ ] Reuse rule: look for an existing primitive or project code before creating something new

## Open decisions

General frontend decisions live in [Architecture](./architecture.md#open-decisions-tbd). These ones block a phase of this plan:

- [X] API types: generated by Orval from the backend's Swagger schema (see [Architecture](./architecture.md#api-client))
- [ ] API access: does the browser call Django directly, or go through Start server functions? This also decides where the login session lives (blocks phase 6)
- [X] Component library: Mantine is installed but unused. Keep it or choose another? This also decides who owns the theme (blocks phase 6)
- [X] Test location: unit tests live next to the code

## Out of scope for now

Custom subagents, skills, per-folder guides, visual regression tests and Storybook. Add them only when an agent repeats the same mistake.
