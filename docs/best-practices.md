# Best practices

Working agreements for this codebase. Keep them short and enforceable. If a rule can be checked by a tool, put it in Biome or the TypeScript config instead of here.

## General

- Read the surrounding code before adding something new, and follow the patterns already in use.
- Keep changes small and focused. One concern per pull request.
- Do not add a dependency without discussing it first.
- Prefer deleting code over commenting it out.

## TypeScript

- Do not use `any` (Biome rejects it). Use `unknown` and narrow it, or model the type properly.
- Use `import type` for type-only imports (required by `verbatimModuleSyntax`).
- Let TypeScript infer types where it can. Annotate public function boundaries.
- Remove unused variables and parameters instead of prefixing them. The compiler enforces this.

## React

- Write function components and hooks only.
- Keep components small. Extract a component or a hook when a file grows hard to follow.
- Do not duplicate server data in local state. Read it from TanStack Query.
- Keep side effects out of render. Reach for `useEffect` only when synchronizing with something external.

## Routing and data

- Add pages as files in `src/routes/`. Never edit `src/routeTree.gen.ts`.
- Fetch server data through TanStack Query so caching and SSR behave consistently.

## Imports

- Follow the [import rules](./architecture.md#import-rules) between `routes/`, `features/` and `core/`.
- Use the `#/*` alias to import from another folder under `src/`. `./` is fine for files in the same folder or below; Biome rejects `../`.
- Let Biome order imports. Do not reorder them by hand.

## Styling

- Prefer existing Mantine components before building custom ones.
- Use Tailwind utilities for layout and spacing.
- Reuse design tokens instead of hard-coding colors or font sizes. The exact token strategy is still TBD (see [architecture.md](./architecture.md)).

## Security

- Avoid `dangerouslySetInnerHTML`. If it is unavoidable, only pass content you fully control and document why next to the suppression.
- Never commit secrets or `.env` files.

## Git

- Do not bypass the pre-push hook with `--no-verify`. Fix the failing check.
- Write commit messages that explain why the change was made.

## Documentation

- Update the relevant file in `docs/` when you change a convention or make an architectural decision.
- Record the reason behind a decision, not only the decision.
