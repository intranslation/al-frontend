# Testing

Unit and integration tests run with [Vitest](https://vitest.dev) and [Testing Library](https://testing-library.com/react), in a simulated browser (jsdom). Browser tests are postponed, see the [harness plan](./harness.md).

## Commands

| Command | What it does |
| --- | --- |
| `npm test` | Runs every test once |
| `npm run test:watch` | Re-runs tests as files change |
| `npx vitest run src/router.test.ts` | Runs one file |

Use `npm test` in scripts and agents. `test:watch` never exits by itself.

## Principle: test behavior, not implementation

- **Hooks:** always tested. They hold the business logic, so test everything the hook promises, directly and in depth.
- **Big components:** integration test. Render the whole thing and test what the user does and sees.
- **Small components and UI primitives:** no test of their own. The integration tests use them for real.

A component is big when it is composed of many small components, or orchestrates the behavior of many components. See [Building a complex component](./architecture.md#building-a-complex-component).

### Big components

An integration test renders the big component with its real hooks and primitives, and fakes only the network, with the mocks in `core/api/custom/`. It acts like a user: open the screen, click, type, then check what appears. It doesn't know how the code does it. **If a refactor keeps the behavior the same, no test should break.**

| Do | Don't |
| --- | --- |
| Render the whole form or screen and use it | Test each small child component separately |
| Check visible results: text, errors, a disabled button | Check state, props, or which internal function was called |
| Let the real child components and hooks run | Mock our own components and hooks |
| Fake only the edges: network, clock, browser APIs | Fake modules inside `src/` |
| Write explicit expectations | Use snapshots of the rendered HTML |

The hook's own test covers every rule and edge case. The integration test checks that the pieces work together: the main path, plus the errors the user can run into. Don't repeat every hook case here.

For a booking form, "picking a taken slot shows an error and keeps the typed name" is a good test. "`setError` is called with `SLOT_TAKEN`" is not.

### Hooks

A hook's user is the code that calls it. Test its full contract in isolation: every returned value, every function, the edge cases, and its effects on the outside, such as requests, timers and saved data.

To decide whether something belongs in a test, ask: **if this changed, would something actually get worse?**

Take a `useClientSearch` hook that waits until the user stops typing before it searches:

| Change | Does something get worse? | Test it? |
| --- | --- | --- |
| It returns the wrong clients | Yes, the user sees wrong results | Yes |
| It sends 5 requests for "maria" instead of 1 | Yes, the server gets extra load | Yes |
| It keeps searching after the screen closes | Yes, work is wasted | Yes |
| It uses `useReducer` instead of `useState` | No, nobody would notice | No |
| An internal helper is renamed or split | No, nobody would notice | No |

Counting requests is fine here, because sending only one is part of the hook's job.

Other code without a screen, such as a price calculation, works the same way: pass inputs, check outputs.

## What to test

**Every hook must have a test.** `src/hooks.test.ts` enforces this: `npm test` fails when a file in a `hooks/` folder, or a file named `useSomething` or `use-something`, has no test file next to it. The check only sees that the file exists, so the reviewer still has to judge whether the test is useful. Keep each hook in its own file so the check can find it.

For everything else, ask: if it broke, would a user notice, and would the type checker miss it? If both are yes, test it. There is no coverage target.

| Test it | Skip it |
| --- | --- |
| Every hook (mandatory) | Small components and UI primitives |
| Logic with branches or calculations: dates, time slots, prices | Thin route files, layouts and styling |
| Big components, as integration tests: forms, booking, payment, login | Types, constants, config and generated code |
| Loading, empty and error states, inside those integration tests | Simple wrappers around a library, unless they are hooks |

Prefer one test of a whole behavior over several tests of its small parts.

## Writing tests

- Render components with `renderWithProviders` from `#/core/testing/render`, or `renderWithRouter` when they have links. The router appears a moment later, so start with a `findBy` query. For hooks that call the API, pass `TestProviders` from `#/core/testing/providers` as the `wrapper` of `renderHook`.
- Every test starts with the default mocks. To test another answer, such as an empty list or an error, use `server.use(...)` inside the test. It is undone afterwards.
- Test hooks with `renderHook` from `@testing-library/react`. If a hook only makes sense with a UI, its test can render a small component that uses it.
- Put the test next to the code: `price.ts` and `price.test.ts`.
- Import `test` and `expect` from `vitest`. Globals are off, so nothing appears by magic.
- Name the test after the behavior, not the function: "shows an error when the slot is taken".
- Find elements the way a user does: `getByRole` first, then `getByLabelText` or `getByText`. Avoid test ids and CSS classes.
- Don't test the library (components, Router, Query) or Orval's output. Test what this project adds.
- A bug fix comes with a test that fails without the fix.

## What these tests can't show

jsdom has no layout and doesn't run SSR, so these tests don't prove that a page looks right or hydrates correctly. Check visual changes in the browser.

## Configuration

- `vitest.config.ts` is separate from `vite.config.ts`, so tests don't load the TanStack Start plugin, which builds the server and regenerates routes.
- `vitest.setup.ts` starts the API mocks, and after each test removes rendered components and resets the mocks.
- `tsr.config.json` tells the router to ignore `*.test.ts(x)`, so a test inside `src/routes/` doesn't become a page.
