// ─────────────────────────────────────────────────────────────────────────────
// AI THREAD — the AI's signal: a thin orange line down the left gutter of the page.
//
//   • It starts at the top and draws itself down the page as you scroll, so the
//     line grows with how far you have got through the story.
//   • A small node sits at each chapter (top, problem, how, live, try, start).
//     A node lights up orange once the line has reached its chapter.
//   • It is orange because it is the AI, and orange is reserved for the AI only.
//   • It stays in the left gutter: a gentle S-curve runs between the nodes.
//   • Reduced motion: the whole line and every node are shown at once, no drawing.
// ─────────────────────────────────────────────────────────────────────────────
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "./bus";

gsap.registerPlugin(ScrollTrigger);

const STOPS = ["top", "problem", "how", "live", "try", "start"];

export function AiThread() {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const s = svg.current!;
    const main = s.parentElement!;
    const path = s.querySelector("path")!;
    const nodes = Array.from(s.querySelectorAll("circle"));
    const reduced = prefersReducedMotion();
    let len = 0;
    let marks: number[] = [];
    let st: ScrollTrigger | undefined;

    const draw = (p: number) => {
      path.style.strokeDashoffset = String(len * (1 - p));
      nodes.forEach((c, i) => c.classList.toggle("on", p >= marks[i] - 0.001));
    };
    // Measure the chapters and redraw the path (also after every ScrollTrigger refresh: resize, pins).
    const build = () => {
      const box = main.getBoundingClientRect();
      const h = main.scrollHeight;
      const x = Math.max(8, Math.min(28, innerWidth * 0.02)); // inside the left gutter
      s.setAttribute("viewBox", `0 0 ${box.width} ${h}`);
      s.style.height = `${h}px`;
      const ys = STOPS.map((id) => {
        const sec = document.getElementById(id);
        if (!sec) return 0;
        const b = sec.parentElement?.classList.contains("pin-spacer") ? sec.parentElement : sec;
        return b.getBoundingClientRect().top - box.top + 96;
      });
      let d = `M ${x} ${ys[0]}`;
      for (let i = 1; i < ys.length; i++) {
        const mid = (ys[i - 1] + ys[i]) / 2;
        d += ` C ${x + 10} ${mid} ${x - 10} ${mid} ${x} ${ys[i]}`; // a gentle S, never leaving the gutter
      }
      path.setAttribute("d", d);
      nodes.forEach((c, i) => {
        c.setAttribute("cx", String(x));
        c.setAttribute("cy", String(ys[i]));
      });
      len = path.getTotalLength();
      path.style.strokeDasharray = String(len);
      const span = Math.max(1, ys[ys.length - 1] - ys[0]);
      marks = ys.map((y) => (y - ys[0]) / span);
      draw(reduced ? 1 : (st?.progress ?? 0));
    };

    build();
    if (!reduced) {
      st = ScrollTrigger.create({ trigger: main, start: "top top", end: "bottom bottom", onUpdate: (self) => draw(self.progress) });
    }
    ScrollTrigger.addEventListener("refresh", build);
    return () => {
      st?.kill();
      ScrollTrigger.removeEventListener("refresh", build);
    };
  }, []);

  return (
    <svg ref={svg} className="ls-thread" aria-hidden>
      <path />
      {STOPS.map((id) => (
        <circle key={id} r={4} />
      ))}
    </svg>
  );
}
