# Safety limits

Limits on what an agent can do in this repo. The rules for Claude Code live in `.claude/settings.json`. Other agents don't read that file, so they rely on this page and `AGENTS.md`.

## Blocked

| Action | Why | Do this instead |
| --- | --- | --- |
| Reading or editing `.env` files (except `.env.example`) | They hold secrets | Ask the user to change them |
| Editing `src/routeTree.gen.ts` | It is generated | Run `npm run build` |
| Editing `package-lock.json` by hand | It is generated | Use npm |
| Editing `src/core/api/generated/` | It is generated | Run `npm run api:generate` |
| Skipping Git hooks (`--no-verify`) | It hides failing checks | Fix the failure |

## Needs confirmation

| Action | Why |
| --- | --- |
| `git push` | It publishes work. Never push directly to `main`: use a branch and a pull request |
| Installing, updating or removing packages, or editing `package.json` | Dependencies are agreed on first. `npm ci` is free to run |
| Editing check configuration: Biome, TypeScript, Vitest, lefthook, `scripts/`, `.github/`, `src/hooks.test.ts` | A failing check must be fixed, not weakened |
| Adding a URL param for UI state | It becomes part of the public URL. No tool enforces this one, so ask |
| Editing `.claude/` | It holds these limits |
| `git add --force` | It can commit ignored files, such as `.env` |

Adding a feature needs an entry in `biome.json`, so it asks for confirmation too. That is expected.

`test.skip` and `test.only` are lint errors, so tests can't be turned off quietly.

## What these limits don't cover

The rules catch the usual way to do each action. They are not a security boundary: a script or an unusual command can get around them. When you add another `.env.<name>` file, add its name to the rules, because blocking `.env*` as a whole would also block `.env.example`.

The real guarantee is on GitHub: `main` should be protected and require the CI check. This is still to do.

## Protecting `main`

After the first CI run, on GitHub:

1. Open **Settings > Rules > Rulesets** and create a branch ruleset for the default branch, with enforcement set to **Active**.
2. Turn on **Require a pull request before merging**.
3. Turn on **Require status checks to pass** and add `verify`.
4. Turn on **Block force pushes**.
