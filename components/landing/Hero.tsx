// ─────────────────────────────────────────────────────────────────────────────
// HERO — the first screen of the landing page.
//
//   • The 3D AI character sits on the left (it lands in #ls-spot-hero, see
//     components/landing/CharacterDock.tsx).
//   • The name "Wireframe Studio" is set big in Tektur with a neon glow.
//   • When the loader hands off, the letters rise in one by one and the
//     character looks at the name.
//   • Then "Three teams. One canvas. One answer.", the short text and the
//     buttons fade up.
//
// Every element rests in its normal CSS position, so the page is complete
// without JavaScript and with reduced motion (nothing moves). The animation
// only changes transform, opacity and filter.
// ─────────────────────────────────────────────────────────────────────────────
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { StartChatButton } from "./StartChatButton";
import { onLoaded, prefersReducedMotion, tellAgent } from "./bus";
import { setAgentStatus } from "./LaunchNav";
import { wordmarkFont } from "./fonts";

const WORDS = ["Wireframe", "Studio"];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    setAgentStatus("watching");
    if (prefersReducedMotion()) return;
    const el = root.current!;
    const q = gsap.utils.selector(el);
    // Hidden behind the loader until it hands off.
    const ctx = gsap.context(() => {
      gsap.set(q(".ls-mark-ch"), { opacity: 0, yPercent: 60, filter: "blur(8px)" });
      gsap.set(q(".ls-sub, .ls-lede, .ls-actions"), { opacity: 0, y: 16 });
    }, el);
    const stop = onLoaded(() => {
      ctx.add(() => {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .add(() => {
            const r = q(".ls-mark")[0].getBoundingClientRect();
            tellAgent({ type: "look", x: r.left + r.width / 2, y: r.top + r.height / 2, ms: 1400 });
          }, 0.1)
          .to(q(".ls-mark-ch"), { opacity: 1, yPercent: 0, filter: "blur(0px)", duration: 0.7, stagger: 0.035 }, 0.1)
          .to(q(".ls-sub"), { opacity: 1, y: 0, duration: 0.5 }, 0.7)
          .to(q(".ls-lede"), { opacity: 1, y: 0, duration: 0.5 }, 0.82)
          .to(q(".ls-actions"), { opacity: 1, y: 0, duration: 0.5 }, 0.9);
      });
    });
    return () => {
      stop();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} id="top" className="ls-hero" aria-labelledby="ls-hero-title">
      <div className="ls-hero-top">
        {/* The 3D character lands here (components/landing/CharacterDock.tsx). */}
        <div id="ls-spot-hero" className="ls-spot-hero" aria-hidden />
        <h1 id="ls-hero-title" aria-label="Wireframe Studio" className={`ls-mark neon-text ${wordmarkFont.className}`}>
          {WORDS.map((w, i) => (
            <span key={w} className={`ls-mark-line ls-mark-line--${i + 1}`} aria-hidden>
              {[...w].map((ch, k) => (
                <span key={k} className="ls-mark-ch">
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </h1>
      </div>

      <div className="ls-hero-copy">
        <div className="ls-hero-foot">
          <div className="ls-hero-text">
            <p className="ls-sub">Three teams. One canvas. One answer.</p>
            <p className="ls-lede">
              Your team prompts one AI on one shared canvas. It merges the clashes and draws the screens for everyone.
            </p>
          </div>
          <div className="ls-actions">
            <StartChatButton />
            <a href="#problem" className="ls-scrollhint">
              <span>Scroll to see how it works</span>
              <svg width="12" height="16" viewBox="0 0 12 16" aria-hidden>
                <path d="M6 1v13M1 9l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
