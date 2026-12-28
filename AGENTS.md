# AGENTS.md — Frontend (agenda-feita/web)

Guide for agents and people working on this frontend. Sections marked **[TBD]** still need a decision.

> Detailed documentation and best practices live in [`docs/`](./docs/README.md). Write all documentation in English.

## Documentation

- [`docs/README.md`](./docs/README.md): index and rules for the docs folder
- [`docs/architecture.md`](./docs/architecture.md): stack, structure, and architecture decisions
- [`docs/quality-checks.md`](./docs/quality-checks.md): linting, formatting, type checking, and the pre-push hook
- [`docs/testing.md`](./docs/testing.md): how to write and run unit tests
- [`docs/best-practices.md`](./docs/best-practices.md): coding conventions and working agreements

## Stack

- **Framework:** TanStack Start (SSR) + TanStack Router (file-based routes)
- **Client data:** TanStack Query, integrated with SSR via `@tanstack/react-router-ssr-query`
- **UI:** Mantine 9 (core, hooks, modals, notifications) + Tailwind CSS 4 (Vite plugin)
- **Base:** React 19, TypeScript, Vite
- **Lint/format:** Biome
- **Type check:** `tsc` (strict)
- **Unit tests:** Vitest + Testing Library (jsdom)
- **Git hooks:** lefthook (`lefthook.yml`)
- **Package manager:** npm (`package-lock.json`)

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on port 3000 |
| `npm run build` | Production build (also generates routes) |
| `npm run preview` | Preview the build |
| `npm run check` | Biome: lint + format + imports (read-only) |
| `npm run lint` / `npm run format` | Lint only / format only |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Unit tests, once (Vitest) |
| `npm run test:watch` | Unit tests, re-run on change |
| `npm run build:check` | Build, and fail if `routeTree.gen.ts` was out of date |
| `npm run verify` | `check` + `build:check` + `typecheck` + `test`. CI runs this on every pull request |

Run `npm run verify` before considering any change done.

### Pre-push hook

lefthook runs `check`, `typecheck` and `test` in parallel before every `git push`. The hook is installed automatically by the `prepare` script on `npm install`. Do not use `--no-verify` to get around failures: fix the problem.

## Architecture decisions

### Imports
- Use the `#/*` alias (mapped to `./src/*`) instead of long relative paths.

### Routing
- Routes are file-based (TanStack Router). Do not edit the generated route file (`routeTree.gen.ts`) by hand.

### Styling and UI
- **[TBD]** Split of responsibility between Mantine and Tailwind (e.g. Mantine for components, Tailwind for layout and spacing).
- **[TBD]** Theme: where tokens (colors, fonts) live, and whether the Mantine theme or Tailwind is the source of truth.

### Data and state
- Server data goes through TanStack Query.
- Query options and API calls live in the feature's `api/` folder.
- **[TBD]** Router loaders vs. `useQuery`.
- **[TBD]** Global client state (if needed) and when to use local state.

### Folder structure
- Code is organized by feature: `src/features/<feature>/` with `api/`, `components/`, `hooks/`, `layouts/` and `types/` as needed.
- `src/core/` holds code shared by two or more features. Start in a feature and move code to `core/` when a second one needs it.
- `src/routes/` stays thin: URL, data loading and composition.
- Features don't import each other, and `core/` doesn't import features. Biome enforces this.
- Before creating a feature, read [Adding a feature](./docs/architecture.md#adding-a-feature).

### Backend / API
- **[TBD]** How the frontend talks to the API (Start server functions or an external API), authentication, and error handling.

## Code conventions

- Formatting and linting follow Biome. Do not add ESLint or Prettier.
- Unit tests live next to the code as `*.test.ts(x)`. Every hook must have one (`npm test` enforces it); other files only when it is worth it. For components, test what the user does and sees. For hooks, test everything the hook promises, including requests and timers. Never test internals. See [`docs/testing.md`](./docs/testing.md).
- **[TBD]** File and component naming.

## For agents

- Read the existing code before creating new abstractions, and follow the patterns already in use.
- Do not add dependencies without agreeing on it first.
- Follow the [safety limits](./docs/safety-limits.md): they list what is blocked and what needs confirmation.
- Keep changes small and focused.
