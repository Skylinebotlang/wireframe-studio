// @ts-nocheck -- dev-only check script, run directly with node
// Quick self-check for the rate-limit rule (10 seconds between runs per room). Run with:
//   node --experimental-strip-types lib/server/rate-limit.check.ts
import assert from "node:assert";
import { decide } from "./rate-limit.ts";

const noon = Date.parse("2026-10-12T12:00:00Z");

// First run ever in a room: allowed.
assert.equal(decide(0, noon), null);

// Within 10 seconds: blocked, says how long to wait.
assert.ok(decide(noon, noon + 3000)?.includes("7 seconds"));
assert.ok(decide(noon, noon + 9001)?.includes("1 second."));

// After 10 seconds: allowed.
assert.equal(decide(noon, noon + 10_000), null);

// Design calls: no cooldown.
assert.equal(decide(noon, noon + 1, 0), null);

console.log("rate-limit checks passed");
