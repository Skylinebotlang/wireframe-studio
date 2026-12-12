# Wireframe Studio: where the data lives

A short map of every place the app stores something, what is in it, and who
can read it. Keep it up to date when you add a table or a storage field.

## 1. Supabase (Postgres + Auth). Kept forever

Server only: every table has row-level security ON and is granted to
`service_role` only. The browser never reads tables directly; it goes through
our `/api/*` routes, which check the sign-in first (`lib/server/auth-server.ts`).

| Table | One row per | Key columns | Used by |
|---|---|---|---|
| `auth.users` (Supabase Auth) | account | email, password hash, `user_metadata.name` | sign-up / sign-in / forgot password (`lib/auth.ts`, `components/auth/AccountForm.tsx`, `app/forgot-password`, `app/reset-password`) |
| `boards` | board (= Liveblocks room) | `id` (room id), `name`, `created_by` (account id), `updated_at` | `/boards` list, delete (creator only). `lib/server/boards-db.ts` |
| `board_visits` | person × board | `board_id`, `user_id`, `user_name`, `last_opened_at` | "my boards, most recent first", "With Alice, Bob". Deleted with the board (cascade) |
| `decisions` | design decision | `board_id`, `kind` (merge / pick), `summary`, `decision`, `decided_by`, `screens` | Decision log tab. `lib/server/decisions-db.ts`. Deleted with the board (cascade) |
| `board_briefs` | design brief, one per board | `board_id`, `doc`, `dos`, `donts`, `brand_colors` (palette), `brand_font`, `locked_style`, `updated_by_name` | Brief panel; read by Make it real. `lib/server/brief-db.ts`. Owner/editors write. Deleted with the board (cascade) |
| `board_images` | brief picture | `board_id`, `kind` (logo / reference), `note`, `mime`, `data` (base64) | Logo + up to 5 references, sent to the AI by Make it real. `lib/server/brief-db.ts`. Deleted with the board (cascade) |
| `agent_usage` | person × day (UTC) | `user_id`, `day`, `runs` | UNUSED: the old per-person daily limit (50) for an app AI key. Removed from the code (no app key any more); the table and functions `claim_agent_run` / `refund_agent_run` are still in the database |

SQL for each table: `supabase/*.sql` (already applied; kept as a record).

## 2. Liveblocks. Live, shared by everyone in a board

Everything here is visible to **every person in the room**. Never put an API
key or anything private in it.

**Canvas (Yjs document)**: every shape: wireframe phone frames and boxes,
prompt notes, sticky notes, design cards (only their id; the HTML lives in
Storage), drawings. Synced by `components/room/useYjsStore.ts`.

**Presence (Yjs awareness, not saved)**: each person's cursor, selection,
name and cursor colour.

**Storage** (types in `lib/liveblocks.config.ts`, logic in `lib/agent/agent-room.ts`
and `lib/design/agent-design-room.ts`):

| Field | What | Size limit |
|---|---|---|
| `agentRun` | the current / last agent run: status, plan steps, who started it, result, error | one |
| `activity` | the activity feed lines | newest 100 |
| `agentUndo` | what the last run drew, for "Undo last run" | one |
| `designs` | "Make it real" HTML mockups by design id | newest 12 |
| `colors` | each person's cursor colour by name, for the feed and decision log | one per person |

**Room metadata (server-written only)**: the per-room limit:
`agentLastRunAt` (10 s cooldown). `lib/server/rate-limit.ts`.
(Older rooms may still carry unused `agentDay` / `agentRuns` keys from the
removed daily limit.)

## 3. The person's own browser (localStorage). Never leaves their computer

| Key | What |
|---|---|
| `wireframe-studio-identity` | name, role, cursor colour picked on "Who's drawing?" (`lib/user.ts`) |
| `wireframe-studio-ai-key` | their own AI key, if they added one. Sent to our server for one request, then forgotten (`lib/byok.ts`) |
| `sb-…-auth-token` | the Supabase sign-in session (managed by Supabase) |

## 4. Server settings (Vercel environment variables / `.env.local`)

Secret keys: Liveblocks secret, Supabase secret (no AI keys: the agent only
runs on each person's own key). Server only;
never `NEXT_PUBLIC_`, never in code. The only public ones are the Supabase URL
and publishable key (they can sign people in, not read tables).

## Deleting a board

`DELETE /api/boards` (creator only) removes the `boards` row, which also
removes its `board_visits`, `decisions`, `board_briefs` and `board_images` (cascade), then deletes the
Liveblocks room (canvas, Storage, metadata).
