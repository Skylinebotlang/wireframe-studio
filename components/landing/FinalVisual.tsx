// ─────────────────────────────────────────────────────────────────────────────
// FINAL VISUAL (landing page, the Join chapter) — the payoff for "The problem".
//
// The same three AI chats from the problem chapter come back (Priya, Leo,
// Sam) and move together into one larger shared canvas. Inside it: their
// three notes, one orange AI agent and a single checkout wireframe.
// It shows three ideas becoming one board, not three canvases being merged
// (the product is a shared board, not a canvas-merging feature).
//
// Motion: chats highlight once, their accents arrive at the shared notes,
// then the checkout appears. On phones the board gets its own viewport trigger.
// Without JavaScript or with reduced motion, the finished picture simply shows.
// ─────────────────────────────────────────────────────────────────────────────
"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "./bus";

// Same people and the same asks as the problem chapter.
const INPUTS = [
  { name: "Priya", role: "PM", text: "Make checkout one step." },
  { name: "Leo", role: "Design", text: "Show the products as cards." },
  { name: "Sam", role: "Dev", text: "Use tabs, not one long list." },
];

export function FinalVisual() {
  const visual = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = visual.current;
    if (!el || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    const inputs = el.querySelector(".ls-finale-inputs");
    const board = el.querySelector(".ls-finale-board");
    if (!inputs || !board) return;

    // On a narrow screen the board sits below the chats; wait until each
    // part is visible rather than playing the entire sequence offscreen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          el.classList.add(entry.target === inputs ? "is-chats-active" : "is-board-active");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(inputs);
    observer.observe(board);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={visual}
      className="ls-finale-visual"
      role="img"
      aria-label="Priya, Leo and Sam’s three AI chats come together on one shared canvas: their notes, one AI agent and one checkout screen."
    >
      {/* The three separate chats, styled exactly like the problem chapter's. */}
      <div className="ls-finale-inputs">
        {INPUTS.map((s) => (
          <div className="ls-setup ls-finale-input" key={s.name}>
            <div className="ls-setup-bar ls-mono">
              <span className="ls-dotrow">
                <i />
                <i />
                <i />
              </span>
              {s.name}’s AI chat
            </div>
            <p className="ls-setup-ask">
              <span className="ls-mono ls-setup-who">
                {s.name} ({s.role})
              </span>
              {s.text}
            </p>
          </div>
        ))}
      </div>

      <div className="ls-finale-join">
        <span />
      </div>

      {/* The one shared canvas they all land on. */}
      <div className="ls-finale-board">
        <div className="ls-finale-board-bar">
          <span className="ls-finale-board-name">
            <i /> Shared board
          </span>
          <span className="ls-finale-members">
            <i>P</i>
            <i>L</i>
            <i>S</i>
          </span>
        </div>
        <div className="ls-finale-board-content">
          <div className="ls-finale-notes">
            {INPUTS.map((s) => (
              <div className="ls-finale-note" key={s.name}>
                <span className="ls-mono">{s.name}</span>
                {s.text}
              </div>
            ))}
          </div>
          <div className="ls-finale-agent">
            <i /> <span>AI agent</span>
            <span className="ls-finale-agent-status">Ideas brought together</span>
          </div>
          <div className="ls-finale-screen">
            <div className="ls-finale-screen-top">
              <span>Checkout</span>
              <i />
            </div>
            <div className="ls-finale-tabs">
              <span>Summary</span>
              <span>Details</span>
              <span>Payment</span>
            </div>
            <div className="ls-finale-product">
              <span className="ls-finale-product-image" />
              <span className="ls-finale-product-lines">
                <i />
                <i />
              </span>
            </div>
            <div className="ls-finale-summary">
              <span>Order summary</span>
              <span>Review</span>
            </div>
            <div className="ls-finale-screen-button">Continue to payment</div>
          </div>
          <span className="ls-finale-board-caption">One shared direction</span>
        </div>
      </div>
    </div>
  );
}
