# Quality checks

Static checks run locally before code leaves your machine.

## Commands

| Command | What it does |
| --- | --- |
| `npm run check` | Biome: lint, format, and import ordering (read-only, does not modify files) |
| `npm run lint` | Biome lint only |
| `npm run format` | Biome format only |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Unit and integration tests (see [Testing](./testing.md)) |
| `npm run build:check` | Production build, and fails if `src/routeTree.gen.ts` was out of date |
| `npm run verify` | `check`, `build:check`, `typecheck`, then `test` |

Run `npm run verify` before considering a change done.

To apply Biome's automatic fixes, run `npx biome check --write`. Review the diff afterwards.

## Pre-push hook

[lefthook](https://lefthook.dev) runs `npm run check`, `npm run typecheck` and `npm test` in parallel before every `git push`. The configuration is in `lefthook.yml`.

- The hook is installed automatically by the `prepare` script on `npm install`.
- To reinstall it manually: `npx lefthook install`.
- A failing check blocks the push. Fix the problem instead of bypassing it with `--no-verify`.

The hook skips the build to stay fast. A local hook can also be bypassed, so it is a safety net and not a guarantee. CI covers both gaps.

## CI

GitHub Actions runs `npm run verify` on every pull request and on every push to `main` (`.github/workflows/verify.yml`), with the Node version from `.nvmrc`. It is the same command you run locally, so a CI failure can be reproduced on your machine.

## Generated routes

The build regenerates `src/routeTree.gen.ts`. If `build:check` says the file was out of date, it has already been updated: commit the new version and run the command again. The build runs before the type check because an outdated route tree causes confusing type errors.

## Formatting hook for Claude Code

`.claude/settings.json` runs `scripts/format-edited-file.mjs` after each edit Claude makes. It formats the file and sorts imports, but applies no lint fixes, because those could remove an import that the next edit is about to use.

## Biome configuration

Configured in `biome.json`:

- Tabs for indentation and double quotes for strings.
- Recommended lint rules enabled, including the React ones (hook dependencies, hooks at the top level, `dangerouslySetInnerHTML`).
- Skipped and focused tests, `any`, and parent-relative imports (`../`) are errors.
- Raw `<h1>` to `<h6>` and `<p>` tags are errors: use Mantine's `Title` and `Text`. Tailwind font classes are not checked.
- Imports between `routes/`, `features/` and `core/` follow the [import rules](./architecture.md#import-rules).
- Warnings fail `check` and `lint` (`--error-on-warnings`), because a warning that doesn't fail is easy to miss.
- Import organization enabled.
- Scope is every file type Biome supports, including config files. Files ignored by Git are skipped. Biome does not check Markdown or YAML.
- Excluded: `src/routeTree.gen.ts`, `src/core/api/generated/` and `package-lock.json` (all generated). TypeScript still checks the generated code.

Do not add ESLint or Prettier. Biome is the single tool for linting and formatting.

Biome expects LF line endings. `.gitattributes` makes Git check files out with LF on every system, because Git for Windows would otherwise convert them to CRLF and fail the format check.

## TypeScript configuration

`tsconfig.json` runs in strict mode and also enables `noUncheckedIndexedAccess`, `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`, and `noUncheckedSideEffectImports`. `verbatimModuleSyntax` is on, so use `import type` for type-only imports.

With `noUncheckedIndexedAccess`, reading an array item or a record key gives `T | undefined`. Handle the missing case instead of silencing it with `!`.

## Suppressing a rule

Fix the cause first. If a suppression is truly justified, keep it as narrow as possible and always explain why:

```ts
// biome-ignore lint/security/noDangerouslySetInnerHtml: content is a static string we control
```

## Planned

- Mark the CI check as required on `main`.
