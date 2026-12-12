// ─────────────────────────────────────────────────────────────────────────────
// LANDING PAGE (launch site v2) — the front door at "/".
// Built with the /launch-site brief: docs/launch-site-v2/BRIEF.md.
// All parts live in components/landing/, all styles in components/landing/launch.css.
//
//   0. Splash       drag the 3D logo to enter (components/landing/Splash.tsx).
//      Loader       then the 3D AI character draws itself in orange while the site
//                   loads, turns solid, waves, and glides into the hero
//                   (LaunchLoader + CharacterDock + agent3d).
//   1. Hero         the first 8 seconds: three people build three screens
//                   that don't match; the AI merges them into one.
//                   "Everybody has the context, not just the AI." (Hero)
//   2. The problem  three setups, no shared picture (ProblemChapter)
//   3. How it works sticky four-layer story: board, notes, AI, screens (HowChapter)
//   3b. Live together  named cursors + the activity feed (LiveChapter)
//   4. Try it       the clickable demo + bring your own AI (TryChapter)
//   5. Join         Start the chat + footer (FinalChapter)
//
// Behind it all: the skyline background (World): a calm loop at the top, then a
// 10-second camera flight through the city that your scroll plays forward and back,
// ending at the AI's orange beacon. A thin orange AI line (AiThread) draws down the
// left gutter, lighting a node at each chapter.
// After the hero, the character shrinks into the top bar as the AI status.
// Colors: wine = people, ORANGE = the AI only.
// The old landing page files (Splash, HeroIntro, Chapters, ...) are no longer
// used by this page but are kept until you decide what to do with them.
// ─────────────────────────────────────────────────────────────────────────────
import { LaunchNav } from "@/components/landing/LaunchNav";
import { Hero } from "@/components/landing/Hero";
import { ProblemChapter } from "@/components/landing/ProblemChapter";
import { HowChapter } from "@/components/landing/HowChapter";
import { LiveChapter } from "@/components/landing/LiveChapter";
import { TryChapter } from "@/components/landing/TryChapter";
import { FinalChapter, Footer } from "@/components/landing/FinalChapter";
import { CharacterDock } from "@/components/landing/CharacterDock";
import { LaunchLoader } from "@/components/landing/LaunchLoader";
import { Splash } from "@/components/landing/Splash";
import { World } from "@/components/landing/World";
import { AiThread } from "@/components/landing/AiThread";
import { ChapterPills, LaunchScroll } from "@/components/landing/LaunchScroll";
import "@/components/landing/launch.css";

export default function LandingPage() {
  return (
    <div className="ls">
      <a href="#main" className="ls-skip">
        Skip to content
      </a>
      {/* The skyline behind everything: a calm loop at the top, then scrolling flies through it. */}
      <World />
      <LaunchNav />
      <main id="main" className="dots">
        <AiThread />
        <Hero />
        <ProblemChapter />
        <HowChapter />
        <LiveChapter />
        <TryChapter />
        <FinalChapter />
      </main>
      <Footer />
      <ChapterPills />
      <CharacterDock />
      <LaunchLoader />
      {/* Drag the 3D logo to enter; the loader starts when you let go. */}
      <Splash />
      <LaunchScroll />
    </div>
  );
}
