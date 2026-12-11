---
title: 'When Agents Write the Code, Lint Rules Enforce the Standards'
date: '2026-12-11'
excerpt: 'Turn the review comments you keep repeating into lint rules, so agents follow them on their own and reviewers stop being the bottleneck.'
---

A review comment I keep writing: "Props should use a named interface, not an inline `Readonly<{ ... }>` type." I have written some version of it many times.

A comment fixes one pull request. A rule fixes every one that comes after.

ESLint is nothing new. What changed is who reads its output. Coding agents run it in a loop, many times a day, and they don't get tired of its messages. That makes a linter the cheapest way I know to teach an agent your team's standards.

## Review is where standards go to repeat

I wrote about [why review became the bottleneck](/posts/code-got-cheap-review-didnt): agents write code faster than people can read it. A big share of what people say in review is not judgment. It's the same few reminders, from the same few people.

Prose doesn't stop those reminders. I tried `AGENTS.md` first, as I described in [Teaching Claude Code Your Standards](/posts/teaching-claude-code-your-standards). It helps, but a sentence in a file is advice.

An agent can miss it, forget it halfway through a long task, or read it differently than you meant.

A lint rule is not advice. It fails the run.

## The loop

The habit is small. When a comment comes back a second time, I stop and ask whether a rule could say it instead.

```mermaid
flowchart TB
  accTitle: From review comment to lint rule
  accDescr: A review comment that repeats becomes a lint rule. The rule runs in the agent's own loop, so the next change follows it. Fewer comments reach review, and the ones that do are the new, repeating ones, which start the loop again.
  c["Comment repeats"] e1@--> r["Lint rule"]
  r e2@--> a["Runs in agent loop"]
  a e3@--> n["Next change follows"]
  n e4@--> c
  e1@{ animate: true }
  e2@{ animate: true }
  e3@{ animate: true }
  e4@{ animate: true }
```

Each lap removes one class of comment from review for good. Nobody has to remember the rule, because the tool does. A new teammate gets it on day one, and so does an agent that has never seen the repo.

## Seconds instead of days

The biggest gain isn't the rule. It's when the feedback arrives.

```mermaid
flowchart LR
  accTitle: Feedback time, review versus lint
  accDescr: In review, the agent opens a pull request, waits for a human, reads the comment days later and fixes it. With a lint rule, the agent writes code, lint fails within seconds, and the agent fixes it in the same session.
  subgraph review["Comment in review"]
    direction TB
    r1["Agent opens PR"] --> r2["Waits for review"] --> r3["Comment,<br>days later"] --> r4["Fix, new round"]
  end
  subgraph lint["Rule in lint"]
    direction TB
    l1["Agent writes<br>code"] e1@--> l2["Lint fails,<br>in seconds"] e2@--> l3["Fix, same<br>session"]
  end
  review ~~~ lint
  e1@{ animate: true }
  e2@{ animate: true }
```

A comment in review reaches the agent after it has moved on, if it reaches it at all. A lint error arrives while the code is still in context, inside the loop the agent already runs. The agent fixes it before I ever see the diff.

## Rules that came from my own reviews

I keep my standards in a shared repo, [coding-standards](https://github.com/helderberto/coding-standards). It publishes `@helderberto/eslint-config`, a set of [flat config](https://eslint.org/docs/latest/use/configure/configuration-files) presets for React apps, Node apps and TypeScript libraries, plus a shared golangci-lint config for Go. Every project extends it, so a rule written once reaches all of them.

Some of what's in it:

- **Render helpers.** A function named `renderX` that returns JSX should be a component. I wrote this one as a [custom rule](https://eslint.org/docs/latest/extend/custom-rules), `helderberto/no-render-helpers`.
- **Testing Library.** The guidance said "use `userEvent`". The rules `prefer-user-event` and `prefer-user-event-setup`, from [eslint-plugin-testing-library](https://github.com/testing-library/eslint-plugin-testing-library), now enforce it.
- **Playwright.** `prefer-native-locators` and `no-get-by-title`, from [eslint-plugin-playwright](https://github.com/playwright-community/eslint-plugin-playwright).
- **React.** Rules from [eslint-react](https://eslint-react.xyz) such as `no-unstable-default-props`, `no-unstable-context-value`, `dom-no-missing-button-type` and `dom-no-unsafe-target-blank`.
- **Promises.** The type-aware rules from [typescript-eslint](https://typescript-eslint.io/rules/): `no-floating-promises`, `no-misused-promises`, `only-throw-error` and `await-thenable`. Agents forget an `await` more often than I'd like, and these catch it.

You don't always need a plugin or a custom rule. [`no-restricted-syntax`](https://eslint.org/docs/latest/rules/no-restricted-syntax) bans any code shape you can describe with an AST selector.

My docs said "mock HTTP with MSW, don't stub `fetch`". Agents kept stubbing `fetch` anyway. So now `vi.stubGlobal('fetch', ...)` and `vi.spyOn(globalThis, 'fetch')` fail lint, with a message that says what to do instead. The sentence in the docs became a check.

The one in progress came from the review comment at the top: React component props use a named interface, not an inline type.

## Measure a rule before you ship it

Two of my rules misfired at first. Both taught me the same thing.

`no-render-helpers` flagged test helpers like `renderWithProviders` and `renderPng`. They start with `render`, but they don't return JSX, so they were never the problem. I fixed the rule to report only functions that return JSX.

`playwright/no-raw-locators` lasted one patch release. It flagged 91 legitimate checks of `<head>` tags in end-to-end tests, and I dropped it in the next release.

A noisy rule is worse than no rule. The agent obeys it anyway, and bends good code around a false positive.

So I now run a new rule against real projects first and count the hits. If most of them are legitimate, the rule isn't ready.

## Some guidance stays prose

Not everything should be a rule. Examples from my own list:

- "Prefer named constants over magic numbers." I tried `no-magic-numbers`. It flagged about 400 places per project, and most were noise: array indexes, HTTP status codes, `0` and `1`.
- "Test behavior, not CSS classes." No selector can tell a class assertion that checks behavior from one that checks style.

Those stay in `AGENTS.md`. The test I use: can I describe the bad case precisely enough that a tool is right almost every time? If yes, it's a rule. If it needs judgment, it's a sentence, and a person or a reviewing agent applies it.

## Old code shouldn't block new rules

A new rule on a big codebase can light up hundreds of files. ESLint has a way out: [bulk suppressions](https://eslint.org/docs/latest/use/suppressions).

You record the existing violations in `eslint-suppressions.json`, with `--suppress-rule` for one rule or `--suppress-all` for everything. From then on, old violations are quiet, and any new one fails.

New code follows the rule on day one. Old code gets migrated later, and the suppression file shrinks as it does. In one project I filed an agent-ready issue to migrate 85 `fetch` stubs to MSW, so an agent can burn the list down without me.

## Agents go through the same gates

I don't give agents a special path. They hit the same checks as I do:

- A lefthook pre-commit hook formats and lints the staged files.
- CI runs the full set.
- `AGENTS.md` tells the agent to run `pnpm check` before calling anything done.

And one rule for everyone: never disable a lint rule, fix the code. If a rule is wrong, change the rule in the shared config, where it gets measured and reviewed. An inline `eslint-disable` just hides the problem from the next reader.

I wrote about what this overnight setup looks like in [Steer Your Coding Agents, Don't Babysit Them](/posts/steer-your-coding-agents-dont-babysit-them). The linter is what lets me trust the result in the morning.

## Not only ESLint

The idea doesn't care about the language. In Go, I extended my [golangci-lint](https://golangci-lint.run) config with linters taken from Go style guides: `errname`, `nilnil`, `gochecknoinits`, `sloglint`, `contextcheck`, and revive's `deep-exit`. Same loop: a guideline someone wrote down becomes a check that runs on every change.

## Start with your next comment

You don't need a big rollout. Next time you write the same review comment twice, open your lint config instead of the text box. Write the rule, measure it on real code, suppress the old violations, and ship it.

Every rule in this post is open in [helderberto/coding-standards](https://github.com/helderberto/coding-standards), with the measurements and the decisions behind each one. Borrow what fits.

Each rule is one less thing you explain, to a person or to an agent. After enough of them, review goes back to what only a person can do: judging whether the change is the right one.
