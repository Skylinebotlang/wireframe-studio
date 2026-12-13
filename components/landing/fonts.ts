// ─────────────────────────────────────────────────────────────────────────────
// WORDMARK FONT — "Wireframe Studio" on the splash and in the hero.
// Tektur (Google Fonts, SIL Open Font License: free, also for commercial use).
// One place, so both use the exact same font file.
// ─────────────────────────────────────────────────────────────────────────────
import { Tektur } from "next/font/google";

export const wordmarkFont = Tektur({ subsets: ["latin"], weight: ["600"] });
