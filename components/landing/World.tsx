// ─────────────────────────────────────────────────────────────────────────────
// SKYLINE BACKGROUND — the city picture behind the whole landing page.
//
//   • At the very top, a calm 5-second loop of the skyline plays on its own
//     (skyline-loop.mp4). The still picture (skyline.jpg) sits underneath it.
//   • As soon as you scroll, the loop fades out and a 10-second camera flight
//     through the city (skyline-flight.mp4) takes over. Scrolling plays the
//     flight forward, and scrolling back plays it backward.
//   • Each section is a "stop": top 0, problem 1, how 2, live 3, try 4, start 5,
//     and the very bottom 6. Between two stops the flight moves smoothly.
//     Pinned sections (problem, how) get more road, because they are measured
//     by their pin spacer.
//   • The flight eases toward its place instead of jumping, so fast scrolling
//     stays smooth. Every frame of the flight is a keyframe, so seeking is instant.
//   • Reduced motion: only the still picture is shown. Nothing moves.
// ─────────────────────────────────────────────────────────────────────────────
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "./bus";

const STOPS = ["top", "problem", "how", "live", "try", "start"];

export function World() {
  const host = useRef<HTMLDivElement>(null);
  const loop = useRef<HTMLVideoElement>(null);
  const flight = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = host.current!;
    const lv = loop.current!;
    const fv = flight.current!;
    document.documentElement.classList.add("ls-has-world");
    if (prefersReducedMotion()) {
      el.classList.add("is-still");
      lv.pause();
      return () => document.documentElement.classList.remove("ls-has-world");
    }

    // Document top of each stop (pin spacer when pinned), plus the very bottom.
    const tops = () => {
      const t = STOPS.map((id) => {
        const s = document.getElementById(id);
        if (!s) return 0;
        const box = s.parentElement?.classList.contains("pin-spacer") ? s.parentElement : s;
        return box.getBoundingClientRect().top + scrollY;
      });
      t.push(document.documentElement.scrollHeight - innerHeight);
      return t;
    };
    let t = tops();
    let target = 0; // where the flight should be, in seconds
    let shown = 0; // where it is now; eases toward target so seeking stays smooth
    let raf = 0;

    const step = () => {
      raf = 0;
      shown += (target - shown) * 0.15;
      if (Math.abs(target - shown) < 0.01) shown = target;
      if (fv.readyState >= 1 && Math.abs(fv.currentTime - shown) > 0.02) fv.currentTime = shown;
      if (shown !== target) raf = requestAnimationFrame(step);
    };
    const onScroll = () => {
      const y = scrollY;
      let u = 0;
      for (let i = 0; i < t.length - 1; i++) {
        if (y >= t[i]) u = i + Math.min(1, (y - t[i]) / Math.max(1, t[i + 1] - t[i]));
      }
      const flying = u > 0.02; // at the very top the calm loop plays; once you scroll, the flight takes over
      el.classList.toggle("is-flying", flying);
      if (flying) lv.pause();
      else lv.play().catch(() => {});
      target = (u / STOPS.length) * (fv.duration || 10);
      if (!raf) raf = requestAnimationFrame(step);
    };
    const onRefresh = () => {
      t = tops();
      onScroll();
    };
    addEventListener("scroll", onScroll, { passive: true });
    ScrollTrigger.addEventListener("refresh", onRefresh);
    fv.addEventListener("loadedmetadata", onScroll);
    onRefresh();

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      fv.removeEventListener("loadedmetadata", onScroll);
      document.documentElement.classList.remove("ls-has-world");
    };
  }, []);

  return (
    <div ref={host} className="ls-world" aria-hidden>
      <Image className="ls-bg" src="/bg/skyline.jpg" alt="" fill priority sizes="100vw" />
      <video ref={loop} className="ls-bg ls-bg--loop" src="/bg/skyline-loop.mp4" muted loop playsInline autoPlay preload="auto" />
      <video ref={flight} className="ls-bg ls-bg--flight" src="/bg/skyline-flight.mp4" muted playsInline preload="auto" />
    </div>
  );
}
