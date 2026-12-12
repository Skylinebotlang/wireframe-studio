// ─────────────────────────────────────────────────────────────────────────────
// RATE LIMIT — how often a room may run the agent. SERVER ONLY.
//
// Stops one busy room from firing the agent over and over: at most 1 run
// every 10 seconds per room. Every run uses the person's own AI key, so there
// is no daily cap.
// "Make it real" (app/api/design) skips the cooldown (each screen is its own
// call, back to back) but still marks the room's last run time.
//
// The last run time lives in the room's Liveblocks METADATA. Only our server
// (with the secret key) can write metadata, so people in the room can't reset
// it, unlike room Storage, which every browser can edit.
// ─────────────────────────────────────────────────────────────────────────────

import { Liveblocks } from "@liveblocks/node";

export const COOLDOWN_MS = 10_000;

/**
 * Pure decision: may this run go ahead? Returns null if yes, or a friendly
 * message saying when to try again. (Kept separate so it can be tested
 * without Liveblocks: see rate-limit.check.ts.)
 */
export function decide(lastRunAt: number, now: number, cooldownMs = COOLDOWN_MS): string | null {
  const wait = lastRunAt + cooldownMs - now;
  if (wait <= 0) return null;
  const s = Math.ceil(wait / 1000);
  return `The agent needs a short breather. Try again in ${s} second${s === 1 ? "" : "s"}.`;
}

/**
 * Check the room's cooldown and, if allowed, record this run.
 * Returns null when the run may go ahead, or a friendly error message.
 */
export async function claimAgentRun(roomId: string, cooldownMs = COOLDOWN_MS): Promise<string | null> {
  const secret = process.env.LIVEBLOCKS_SECRET_KEY;
  if (!secret || secret.includes("paste_yours_here")) {
    return "The server isn't set up: LIVEBLOCKS_SECRET_KEY is missing from .env.local.";
  }
  const liveblocks = new Liveblocks({ secret });

  let room;
  try {
    room = await liveblocks.getRoom(roomId);
  } catch {
    return "Couldn't find this room. Reload the page and try again.";
  }

  const now = Date.now();
  const tooSoon = decide(Number(room.metadata.agentLastRunAt) || 0, now, cooldownMs);
  if (tooSoon) return tooSoon;

  // ponytail: read-then-write, so two clicks in the same instant can both
  // pass. Fine for a 10s cooldown; use an atomic store (e.g. Upstash Redis)
  // if exact timing ever matters.
  try {
    await liveblocks.updateRoom(roomId, { metadata: { agentLastRunAt: String(now) } });
  } catch {
    return "The agent couldn't start. Please try again.";
  }
  return null;
}

/**
 * The AI failed (busy, bad key, broken answer): clear the cooldown, so the
 * Retry button works right away.
 * Best effort: if this fails, the next run just waits the normal 10s.
 */
export async function refundAgentRun(roomId: string) {
  const secret = process.env.LIVEBLOCKS_SECRET_KEY;
  if (!secret) return;
  try {
    await new Liveblocks({ secret }).updateRoom(roomId, { metadata: { agentLastRunAt: "0" } });
  } catch (err) {
    console.error("Rate limit: couldn't refund a failed run:", err);
  }
}
