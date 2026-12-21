# AGENTS.md — Frontend (agenda-feita/web)

Guide for agents and people working on this frontend. Sections marked **[TBD]** still need a decision.

> Detailed documentation and best practices live in [`docs/`](./docs/README.md). Write all documentation in English.

## Documentation

- [`docs/README.md`](./docs/README.md): index and rules for the docs folder
- [`docs/architecture.md`](./docs/architecture.md): stack, structure, and architecture decisions
- [`docs/quality-checks.md`](./docs/quality-checks.md): linting, formatting, type checking, and the pre-push hook
- [`docs/best-practices.md`](./docs/best-practices.md): coding conventions and working agreements

## Stack

- **Framework:** TanStack Start (SSR) + TanStack Router (file-based routes)
- **Client data:** TanStack Query, integrated with SSR via `@tanstack/react-router-ssr-query`
- **UI:** Mantine 9 (core, hooks, modals, notifications) + Tailwind CSS 4 (Vite plugin)
- **Base:** React 19, TypeScript, Vite
- **Lint/format:** Biome
- **Type check:** `tsc` (strict)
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
| `npm run verify` | `check` + `typecheck` |

Run `npm run verify` before considering any change done.

### Pre-push hook

lefthook runs `check` and `typecheck` in parallel before every `git push`. The hook is installed automatically by the `prepare` script on `npm install`. Do not use `--no-verify` to get around failures: fix the problem.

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
- **[TBD]** Router loaders vs. `useQuery`; where query keys and API hooks live.
- **[TBD]** Global client state (if needed) and when to use local state.

### Folder structure
- **[TBD]** Organization of `src/` (by feature or by type), and where shared components, hooks, the API client, and types live.

### Backend / API
- **[TBD]** How the frontend talks to the API (Start server functions or an external API), authentication, and error handling.

## Code conventions

- Formatting and linting follow Biome. Do not add ESLint or Prettier.
- **[TBD]** File and component naming, testing policy.

## For agents

- Read the existing code before creating new abstractions, and follow the patterns already in use.
- Do not add dependencies without agreeing on it first.
- Keep changes small and focused.
