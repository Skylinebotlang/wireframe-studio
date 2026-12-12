// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER: HOW IT WORKS — four layers, one story.
//
// Left: four numbered stages, with a progress rail running down the side.
// Right: an exploded isometric stack of four layers, bottom to top: the shared
// board, the notes everyone adds, the AI that settles them, and the screens.
//
// On a wide screen the section sticks while you scroll. Each stage lights up
// as you reach it and its layer lifts out of the stack. Scroll back up and it
// all reverses, because every frame is worked out from the scroll position.
// At the end of the section it lets go and the page carries on.
//
// Phones and tablets: one column, the stack is a small picture under the
// stages, nothing sticks.
// Reduced motion: no scroll story; every stage and layer is shown at once.
//
// Colours: orange is the AI only (its layer and threads). Wine is people.
// Then: "Ready when your team is." + Start the chat.
// ─────────────────────────────────────────────────────────────────────────────
"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { StartChatButton } from "./StartChatButton";
import { prefersReducedMotion } from "./bus";

gsap.registerPlugin(ScrollTrigger);

// The four layers, bottom to top. Only facts the product really does.
const STAGES = [
  { t: "One shared board", d: "Create a room and share the link. Everyone who joins gets a name and a live cursor on the same canvas." },
  { t: "Everyone adds a note", d: "PMs, designers and developers drop prompt notes in their own words. Nobody has to agree first." },
  { t: "The AI settles the clashes", d: "The agent reads all the notes together, resolves where they clash and explains how it merged them." },
  { t: "Screens for the whole room", d: "It draws phone-sized wireframes live on the canvas, so everyone sees the same result at the same time." },
];

// Isometric helpers: a spot on a plate (u, v from 0 to 1) becomes an SVG point around the plate's centre.
const W = 200; // half the plate's width
const H = 100; // half the plate's height (2:1 isometric)
const iso = (u: number, v: number): [number, number] => [260 + (u - v) * W, (u + v - 1) * H];
const quad = (u0: number, v0: number, u1: number, v1: number) =>
  [iso(u0, v0), iso(u1, v0), iso(u1, v1), iso(u0, v1)].map((p) => p.join(",")).join(" ");

const NOTE_SPOTS: [number, number][] = [
  [0.1, 0.14],
  [0.62, 0.1],
  [0.3, 0.64],
]; // where the three notes sit
const MID: [number, number] = [0.5, 0.5]; // where the AI merges them
const BASE_Y = [440, 330, 220, 110]; // resting height of each layer (board at the bottom)

function Plate({ kind = "" }: { kind?: string }) {
  return (
    <>
      <polygon points={`60,0 260,${H} 260,${H + 12} 60,12`} className="ls-stack-side" />
      <polygon points={`260,${H} 460,0 460,12 260,${H + 12}`} className="ls-stack-side ls-stack-side--r" />
      <polygon points={quad(0, 0, 1, 1)} className={`ls-stack-plate ${kind}`} />
    </>
  );
}

const [MX, MY] = iso(MID[0], MID[1]);

const LAYERS = [
  // 1. The board: the dotted canvas everyone shares.
  <g key="board">
    <Plate />
    {Array.from({ length: 81 }, (_, k) => {
      const [x, y] = iso(((k % 9) + 1) / 10, (Math.floor(k / 9) + 1) / 10);
      return <circle key={k} cx={x} cy={y} r={1.4} className="ls-stack-dot" />;
    })}
  </g>,
  // 2. The notes: one per person, in wine (the people's colour).
  <g key="notes">
    <Plate kind="ls-stack-plate--glass" />
    {NOTE_SPOTS.map(([u, v], k) => (
      <g key={k}>
        <polygon points={quad(u, v, u + 0.26, v + 0.2)} className="ls-stack-note" />
        <polygon points={quad(u + 0.04, v + 0.06, u + 0.22, v + 0.08)} className="ls-stack-line" />
        <polygon points={quad(u + 0.04, v + 0.11, u + 0.16, v + 0.13)} className="ls-stack-line" />
      </g>
    ))}
  </g>,
  // 3. The AI: reads every note (orange threads) and merges them in one place. Orange = the AI only.
  <g key="ai">
    <Plate kind="ls-stack-plate--ai" />
    {NOTE_SPOTS.map(([u, v], k) => {
      const [x, y] = iso(u + 0.13, v + 0.1);
      return <line key={k} x1={x} y1={y} x2={MX} y2={MY} className="ls-stack-thread" />;
    })}
    <circle cx={MX} cy={MY} r={7} className="ls-stack-core" />
  </g>,
  // 4. The screens: two phone wireframes, drawn for everyone.
  <g key="screens">
    <Plate kind="ls-stack-plate--glass" />
    {[0.14, 0.56].map((u, k) => (
      <g key={k}>
        <polygon points={quad(u, 0.12, u + 0.3, 0.88)} className="ls-stack-phone" />
        <polygon points={quad(u + 0.04, 0.2, u + 0.26, 0.4)} className="ls-stack-box" />
        <polygon points={quad(u + 0.04, 0.46, u + 0.26, 0.52)} className="ls-stack-box" />
        <polygon points={quad(u + 0.04, 0.58, u + 0.2, 0.64)} className="ls-stack-box" />
        <polygon points={quad(u + 0.04, 0.72, u + 0.26, 0.8)} className="ls-stack-btn" />
      </g>
    ))}
  </g>,
];

export function HowChapter() {
  const root = useRef<HTMLElement>(null);
  const layers = useRef<(SVGGElement | null)[]>([]);
  // -1 = every stage shown in full (phones, reduced motion, before the scroll story starts).
  const [active, setActive] = useState(-1);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      const ease = gsap.parseEase("power2.out");
      // Everything is a function of scroll progress, so scrolling up reverses it exactly.
      const update = (p: number) => {
        const s = p * STAGES.length; // 0 → 4 through the section
        const open = ease(Math.min(1, s / 0.6)); // the stack opens in the first part of stage 1
        layers.current.forEach((g, i) => {
          if (!g) return;
          const near = Math.max(0, 1 - Math.abs(s - (i + 0.5))); // 1 while this layer's stage is in focus
          const press = (i - 1.5) * 34 * (1 - open); // closed: layers pressed toward the middle
          g.style.transform = `translateY(${press - 16 * near}px)`;
          g.style.opacity = String(0.4 + 0.6 * Math.max(near, 1 - open));
        });
        setActive(Math.min(STAGES.length - 1, Math.floor(s)));
      };
      const st = ScrollTrigger.create({
        trigger: el.querySelector(".ls-stack-track"),
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => update(self.progress),
      });
      update(st.progress);
      return () => {
        layers.current.forEach((g) => {
          if (g) {
            g.style.transform = "";
            g.style.opacity = "";
          }
        });
        setActive(-1);
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="how" className="ls-chapter ls-stack" aria-labelledby="ls-how-title">
      <div className="ls-stack-track">
        <div className="ls-stack-sticky">
          <div className="ls-stack-text">
            <h2 id="ls-how-title" className="ls-h2">
              How it works
            </h2>
            <div className="ls-stack-steps">
              <span className="ls-stack-rail" aria-hidden>
                <span
                  className="ls-stack-fill"
                  style={{ transform: `scaleY(${active < 0 ? 1 : (active + 1) / STAGES.length})` }}
                />
              </span>
              <ol className="ls-stack-list">
                {STAGES.map((s, i) => (
                  <li
                    key={s.t}
                    className={`ls-stack-stage${active < 0 || i === active ? " is-active" : ""}`}
                    aria-current={i === active ? "step" : undefined}
                  >
                    <span className="ls-stack-n ls-mono" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="ls-stack-t">{s.t}</h3>
                      <p className="ls-stack-d">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="ls-stack-art" aria-hidden>
            <svg viewBox="0 0 520 570" className="ls-stack-svg">
              {LAYERS.map((layer, i) => (
                <g key={i} transform={`translate(0 ${BASE_Y[i]})`}>
                  <g
                    ref={(g) => {
                      layers.current[i] = g;
                    }}
                    className="ls-stack-layer"
                  >
                    {layer}
                  </g>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>

      <div className="ls-how-cta">
        <p className="ls-h3">Ready when your team is.</p>
        <StartChatButton />
      </div>
    </section>
  );
}
