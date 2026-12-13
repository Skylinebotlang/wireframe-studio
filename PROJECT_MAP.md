# Project map

**Project:** Wireframe Studio (the `multiplyaer ui` folder)  
**Last checked:** 9 December 2026

This folder is both the Next.js application and its Git repository. The root is also where its development tools expect configuration files. Items marked **local only** are ignored by Git; they are not automatically included when the repository is copied or cloned.

## Start here

| If you want to… | Go to… |
| --- | --- |
| Understand the app and local setup | `README.md` |
| Pick up the current work | `notes/HANDOFF-2026-12-09.md`, then `notes/PROJECT_CONTEXT.md` (local only) |
| Find a page or server endpoint | `app/` |
| Change a visual component | `components/` |
| Find the application logic | `lib/` |
| Find the database SQL | `supabase/` |
| Find design and product notes | `notes/` (local only) and `docs/` |
| Find older creative material | `archive/` (local only) |

## Application folders

| Location | What's there and what belongs there |
| --- | --- |
| `app/` | Next.js App Router pages, layouts, global styles and API routes. |
| `app/page.tsx`, `app/layout.tsx`, `app/globals.css` | Landing page, shared page layout and global styling. |
| `app/login/`, `app/signup/`, `app/forgot-password/`, `app/reset-password/` | Account and sign-in pages. |
| `app/boards/`, `app/room/[roomId]/` | Board list and the shared room page. |
| `app/agent-test/` | Developer page for testing the agent. |
| `app/api/` | Server endpoints for the agent, authentication, boards, decisions, design and Liveblocks authentication. |
| `app/fonts/` | Font files used by the app; keep the accompanying licence. |
| `components/auth/` | Account and sign-in interface components. |
| `components/landing/studio/` | Landing page components; `components/landing/studio/DESIGN_RECORD.md` is the design record. |
| `components/room/` | Shared room, canvas, agent and other room interface components. |
| `components/shared/` | Interface components shared across the app. |
| `lib/agent/` | Agent logic, schemas, wireframe drawing and related checks. |
| `lib/design/` | Design/brief processing, screenshot support and related checks. |
| `lib/server/` | Server-side authentication, database access, limits and related checks. |
| `lib/*.ts` | Shared application helpers, including roles, theme, authentication and AI providers. |
| `public/` | Publicly served assets: the logo, fonts and `public/demo/index.html`. |
| `supabase/` | SQL files for boards, briefs, decisions and agent usage. |

## Notes and reference material

| Location | What's there |
| --- | --- |
| `docs/DATA-MODEL.md` | Database/data-model documentation. |
| `docs/launch-site-v2/` | Launch-site brief. |
| `notes/` | Local project context, handoff, acceptance criteria, product and design notes. |
| `notes/memory/` | Earlier local handover material. |
| `archive/` | Existing older material. It was already here; nothing was newly archived during this organisation. |
| `archive/brag-output/` | Existing launch-video files and composition. |
| `archive/compare-screenshots/`, `archive/screenshots/` | Existing visual comparison and reference images. |
| `archive/mockups/`, `archive/genjutsu/` | Existing mockups and creative experiments. |
| `.ux/audits/` | Local UX audit index and report; may contain private session material. |
| `.playwright-mcp/` | Local browser-test screenshots, page captures and logs. The tools may continue to write here. |

## Root files and tool folders

These locations are intentional. Do not move or rename them just to make the root look tidier.

| Location | Purpose |
| --- | --- |
| `package.json`, `package-lock.json` | npm scripts, dependencies and the locked dependency versions. |
| `next.config.ts`, `next-env.d.ts`, `tsconfig.json` | Next.js and TypeScript configuration or generated declarations. |
| `eslint.config.mjs`, `postcss.config.mjs` | Linting and CSS processing configuration. |
| `proxy.ts` | Next.js request proxy and authentication-related handling. |
| `.env.local` | Local environment settings and secrets. Keep private; do not put its contents in documentation or Git. |
| `.env.local.example` | Template showing which environment settings to supply. |
| `.git/`, `.gitignore` | Git history and ignore rules. |
| `.vercel/`, `.vercelignore` | Local Vercel project linkage and deployment exclusions. |
| `.claude/`, `CLAUDE.md`, `AGENTS.md` | Local Claude Code configuration, project instructions and agent guidance. |
| `.impeccable/` | Local interface-design tool configuration and cache. |
| `.next/`, `node_modules/`, `tsconfig.tsbuildinfo` | Generated Next.js output, installed dependencies and TypeScript's incremental cache. |
| `PROJECT_MAP.md` | This guide to the project. |

## Keeping things in place

- Put new pages and API routes in the appropriate `app/` subfolder, reusable interface pieces in `components/`, and application logic in `lib/`.
- Put public assets in `public/`, SQL in `supabase/`, durable project documentation in `docs/`, and personal working notes in `notes/`. Remember that `notes/` is local only.
- Keep tool-owned, generated and configuration paths where they are. Check code, documentation, scripts and tool references before moving an existing item.
- No existing files were moved, deleted or newly archived: the root items are app/configuration paths or already-grouped folders, and moving them could disrupt the app or tools. Existing local working material and Git changes were left in place.
- The map contains locations, not secret values. `notes/`, `archive/`, `.claude/`, browser-test captures and other ignored material may be private and may not be present in another clone.

## Useful commands

Run these in a terminal opened at this folder:

```text
npm install      Install dependencies when needed
npm run dev      Start the development server on port 3000
npm run lint     Check the code with ESLint
npm run build    Make a production build
```

A production build writes to `.next/`; coordinate with any running development server before using it. Configuration and account credentials are not included in this map.
