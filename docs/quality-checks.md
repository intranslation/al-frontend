# Quality checks

Static checks run locally before code leaves your machine.

## Commands

| Command | What it does |
| --- | --- |
| `npm run check` | Biome: lint, format, and import ordering (read-only, does not modify files) |
| `npm run lint` | Biome lint only |
| `npm run format` | Biome format only |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run verify` | `check` followed by `typecheck` |

Run `npm run verify` before considering a change done.

To apply Biome's automatic fixes, run `npx biome check --write`. Review the diff afterwards.

## Pre-push hook

[lefthook](https://lefthook.dev) runs `npm run check` and `npm run typecheck` in parallel before every `git push`. The configuration is in `lefthook.yml`.

- The hook is installed automatically by the `prepare` script on `npm install`.
- To reinstall it manually: `npx lefthook install`.
- A failing check blocks the push. Fix the problem instead of bypassing it with `--no-verify`.

A local hook can be skipped, so it is a safety net and not a guarantee. A required CI check is the planned next step to enforce this on the server side.

## Biome configuration

Configured in `biome.json`:

- Tabs for indentation and double quotes for strings.
- Recommended lint rules enabled, including the React ones (hook dependencies, hooks at the top level, `dangerouslySetInnerHTML`).
- `any` and parent-relative imports (`../`) are errors.
- Warnings fail `check` and `lint` (`--error-on-warnings`), because a warning that doesn't fail is easy to miss.
- Import organization enabled.
- Scope is every file type Biome supports, including config files. Files ignored by Git are skipped. Biome does not check Markdown or YAML.
- Excluded: `src/routeTree.gen.ts` and `package-lock.json` (both generated).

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

- A CI workflow that runs `npm run verify` on pull requests, marked as a required check.
- A test runner, once the testing approach is decided.
