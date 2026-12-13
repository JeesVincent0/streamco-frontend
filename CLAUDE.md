# Streamco Client: Claude Code Guide

Read `AGENTS.md` at the repository root before making changes. It is the canonical project guide for architecture, routes, API/auth behavior, conventions, and commands; follow it in full. This file adds Claude Code-specific operating guidance.

## Working in this repository
- The project root is the Next.js application root. Do not assume there is a `src/` directory; the README's sample structure is outdated.
- Before modifying behavior, trace the relevant App Router page/layout through its domain components, service module, types/interfaces, validator, and route constants.
- Keep changes scoped to the requested feature. Preserve established patterns for React Hook Form + Zod, Redux Toolkit/RTK Query, and the atoms/molecules/organisms/templates component layers.
- Respect Next.js server/client component boundaries and existing role-aware navigation.
- Treat `.env` values as secrets. Never print, copy into source, or commit credentials.
- Do not modify generated content under `graphify-out/` manually.

## Verification and communication
- Use the package scripts documented in `AGENTS.md` when checks are appropriate. Clearly distinguish checks run from checks not run.
- Summarize changed files and user-visible behavior concisely. Mention material assumptions or API limitations.
- Avoid unrelated formatting or dependency changes.
