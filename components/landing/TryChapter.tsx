// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER: TRY IT LIVE + BRING YOUR OWN AI
//
//   • The clickable demo (public/demo/index.html, the same one-file demo as
//     before). It only loads when you press "Open the live demo", so it never
//     slows down the first seconds of the page. Its agent is scripted, and
//     we say so: it works without a key or an account.
//     While the mouse is over the demo, scrolling still scrolls the page
//     (the demo passes the wheel up to us).
//   • Bring your own AI: your own key for Gemini,
//     Claude or OpenAI (names come from lib/ai-providers.ts).
// ─────────────────────────────────────────────────────────────────────────────
"use client";

import { useEffect, useState } from "react";
import type Lenis from "lenis";
import { PROVIDER_IDS, PROVIDERS } from "@/lib/ai-providers";

// The best-known services; the rest are summed up as "+N more".
const SHOWN = PROVIDER_IDS.slice(0, 5);

export function TryChapter() {
  const [open, setOpen] = useState(false);

  // Wheel over the demo → scroll the page.
  useEffect(() => {
    if (!open) return;
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== location.origin) return;
      const dy = (e.data as { wfsWheel?: number } | null)?.wfsWheel;
      if (typeof dy !== "number") return;
      const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
      if (lenis) lenis.scrollTo(lenis.scroll + dy, { immediate: false });
      else window.scrollBy(0, dy);
    };
    addEventListener("message", onMsg);
    return () => removeEventListener("message", onMsg);
  }, [open]);

  return (
    <section id="try" className="ls-chapter ls-try" aria-labelledby="ls-try-title">
      <div className="ls-try-head">
        <h2 id="ls-try-title" className="ls-h2">
          Try it. No sign-up.
        </h2>
        <p className="ls-body">Drop a note and watch the AI draw. This demo is scripted, so it needs no key.</p>
      </div>

      <div className="ls-demo">
        {open ? (
          <iframe src="/demo/index.html" title="Wireframe Studio demo" className="ls-demo-frame" />
        ) : (
          <button type="button" className="ls-demo-poster dots" onClick={() => setOpen(true)}>
            <span className="ls-demo-poster-frame" aria-hidden>
              <i />
              <i />
              <i />
            </span>
            <span className="ls-btn ls-btn--ghost">Open the live demo</span>
          </button>
        )}
      </div>

      <div className="ls-byo">
        <div>
          <h3 className="ls-h3">Bring your own AI</h3>
          <p className="ls-body">
            Runs on your own key from Gemini, Claude, OpenAI and {PROVIDER_IDS.length - 3} more services. Saved only
            in this browser.
          </p>
        </div>
        <ul className="ls-providers">
          {SHOWN.map((id) => (
            <li key={id}>
              <span className="ls-prov-name">{PROVIDERS[id].label}</span>
            </li>
          ))}
          <li>
            <span className="ls-prov-name">+{PROVIDER_IDS.length - SHOWN.length} more</span>
            <span className="ls-mono ls-prov-k">Grok, DeepSeek, Kimi, Mistral…</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
