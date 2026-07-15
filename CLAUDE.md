# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repository is

This is the **skillrepos/ccode** training repository for the workshop "AI-Powered Coding with Claude Code" — a 3-hour hands-on course. It is not a software application with a build/test/lint pipeline. Its purpose is to teach Claude Code usage through guided labs, so the "code" in this repo is mostly small, disposable demo artifacts that labs create/modify on the fly (e.g. `hello.js`, `goodbye.py`, `config.json`, `profile.html`) plus example Claude Code configuration used as teaching material.

There are no package.json/build tooling, test suites, or linters to run — do not assume standard build/lint/test commands exist here.

## Repository structure

- `README.md` — participant setup instructions (Codespaces or local, authentication).
- `STARTUP.md` — step-by-step first-login/authentication walkthrough referenced from README.md.
- `labs.md` — the actual lab content: numbered labs with step-by-step actions participants perform in Claude Code. Currently at "Revision 6.6". Screenshots referenced throughout come from `images/`.
- `images/` — screenshots referenced by `README.md`, `STARTUP.md`, and `labs.md`. Treat as documentation assets, not something to edit.
- `.devcontainer/devcontainer.json` — GitHub Codespaces / Dev Container definition. Base image is `mcr.microsoft.com/devcontainers/javascript-node:20`. On create it installs `@anthropic-ai/claude-code` globally; on attach it copies `extra/.claude.json` into the home directory and adds a `claude-yolo` bash alias for `claude --dangerously-skip-permissions`.
- `extra/` — example Claude Code configuration files that labs later have participants copy into `.claude/` (or reference directly) to demonstrate features. This includes:
  - `commands/` — example slash commands (`commit.md`, `deploy.md`, `document.md`, `pr.md`, `refactor.md`, `test.md`, plus `template.md.example` as a starting template). Frontmatter uses `description` and `argument-hint`.
  - `agents/test-runner.md` — example subagent definition (frontmatter: `name`, `description`, `tools`).
  - `skills/` — example skills (`api-tester`, `code-quality`, `database-helper`), each a `SKILL.md` with `name`/`description` frontmatter.
  - `hooks.json`, `mcp.json`, `settings.local.json`, `team-config.json`, `.claude.json` — example settings/config files used as lab teaching material for hooks, MCP servers, and team-shared settings.
- Top-level scratch files (`hello.js`, `goodbye.py`, `config.json`, `profile.html`, `user.js`/`user.test.js`) — created/edited during labs as small, disposable examples (e.g. `config.json` intentionally contains a plaintext dummy DB password used to demonstrate security-review features). These aren't part of a real application; don't try to wire them together or treat them as a cohesive project.

## Running a scratch test file

When a lab produces a `*.test.js` file (e.g. `user.test.js`), it's a self-contained Node script using the built-in `assert` module, not a framework — there's no Jest/Mocha config in this repo. Run it directly:

```
node user.test.js
```

## Working in this repo

- Prefer editing `labs.md` (and its counterpart images) when asked to change lab content; keep numbering and the `Revision X.Y - MM/DD/YY` header at the top of `labs.md` in sync with edits, and bump it when lab content changes.
- Files under `extra/` are intentionally simplified teaching examples — when editing them, keep them illustrative and self-contained rather than production-grade.
- Since scratch files at the repo root are lab byproducts, it's normal for them to be overwritten or deleted between sessions.
