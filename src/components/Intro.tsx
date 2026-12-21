"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// Frames, in the order they play. Each is a cut-out on the same 423×1000 canvas
// with the feet on the same baseline, so swapping opacity reads as one figure.
const frames = [
  { key: "walk", src: "/illustration/pose-0.webp" },
  { key: "step", src: "/illustration/pose-1.webp" },
  { key: "jump", src: "/illustration/pose-2.webp" },
  { key: "stand", src: "/illustration/pose-3.webp" },
] as const;

type FrameKey = (typeof frames)[number]["key"];

const SEEN = "intro-seen";
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** Station-platform intro: walk in waving, step toward the camera, jump, stand. */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const guy = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const fig = guy.current!;
    const sh = shade.current!;
    const html = document.documentElement;
    const imgs = [...fig.querySelectorAll<HTMLImageElement>("img")];
    let raf = 0;
    let t0 = 0;
    let done = true;
    let leaveTimer = 0;

    const show = (k: FrameKey) => imgs.forEach((i) => i.toggleAttribute("data-on", i.dataset.k === k));

    const frame = (now: number) => {
      const t = (now - t0) / 1000;
      let x = 0, y = 0, rot = 0, s = 1;
      let k: FrameKey = "stand";
      if (t < 2.4) {
        const p = easeInOut(Math.min(1, t / 2.4));
        x = -(1 - p) * window.innerWidth * 0.62;
        const ph = t * Math.PI * 3.4 * (1 - p * 0.5);
        y = -Math.abs(Math.sin(ph)) * 10;
        rot = Math.sin(ph) * 1.4;
        k = "walk";
      } else if (t < 3.3) {
        const p = (t - 2.4) / 0.9;
        s = 1 + 0.05 * Math.sin((Math.PI / 2) * p);
        y = -Math.abs(Math.sin(p * Math.PI * 2)) * 6;
        k = "step";
      } else if (t < 4.05) {
        const p = (t - 3.3) / 0.75;
        s = 1.05 - 0.05 * p;
        y = -Math.sin(Math.PI * p) * Math.min(120, window.innerHeight * 0.12);
        k = "jump";
      }
      show(k);
      fig.style.transform = `translateX(calc(-50% + ${x}px)) translateY(${y}px) rotate(${rot}deg) scale(${s})`;
      sh.style.transform = `translateX(${x}px) scale(${1 + y / 400})`;
      sh.style.opacity = String(1 + y / 300);
      if (t > 4.9) return finish();
      raf = requestAnimationFrame(frame);
    };

    const finish = () => {
      if (done) return;
      done = true;
      cancelAnimationFrame(raf);
      el.setAttribute("data-leaving", "");
      html.dataset.intro = "done";
      window.dispatchEvent(new Event("intro:done"));
      leaveTimer = window.setTimeout(() => el.setAttribute("data-done", ""), 900);
    };

    const play = () => {
      window.clearTimeout(leaveTimer);
      el.removeAttribute("data-done");
      el.removeAttribute("data-leaving");
      html.dataset.intro = "play";
      window.scrollTo({ top: 0, behavior: "instant" });
      window.dispatchEvent(new Event("intro:start"));
      try {
        sessionStorage.setItem(SEEN, "1");
      } catch {}
      done = false;
      t0 = performance.now();
      raf = requestAnimationFrame(frame);
    };

    // Any deliberate input skips the rest of the intro.
    const skip = () => {
      if (!done && performance.now() - t0 > 300) finish();
    };
    const inputs = ["wheel", "keydown", "touchstart", "pointerdown"] as const;
    inputs.forEach((ev) => window.addEventListener(ev, skip, { passive: true }));
    window.addEventListener("intro:replay", play);

    // The pre-paint script marks returning visits, deep links and reduced motion as "skip".
    if (html.dataset.intro !== "skip") play();

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(leaveTimer);
      inputs.forEach((ev) => window.removeEventListener(ev, skip));
      window.removeEventListener("intro:replay", play);
    };
  }, []);

  return (
    <div ref={root} className="intro" aria-hidden="true">
      <div className="intro-wall" />
      <p className="absolute top-[5svh] left-1/2 flex -translate-x-1/2 items-center gap-4 whitespace-nowrap rounded-md bg-[#111] px-6 py-3 text-[clamp(16px,2.6vw,26px)] font-medium text-[#f1ede3] shadow-[0_10px_0_-4px_rgba(0,0,0,.18)]">
        <span className="size-[0.9em] rounded-full bg-signal" />
        Next stop: Orhys Brown
      </p>
      <div className="intro-platform" />
      <div ref={shade} className="intro-shade" />
      <div ref={guy} className="intro-guy">
        {frames.map((f) => (
          <Image key={f.key} data-k={f.key} src={f.src} alt="" width={423} height={1000} loading="eager" sizes="(max-width: 600px) 50vw, 260px" />
        ))}
      </div>
      <button
        type="button"
        tabIndex={-1}
        className="absolute right-[max(5vw,16px)] bottom-[calc(22svh+16px)] min-h-11 rounded-full border-2 border-ink bg-paper px-5 font-medium text-ink hover:bg-ink hover:text-paper"
        onClick={() => window.dispatchEvent(new KeyboardEvent("keydown"))}
      >
        Skip intro
      </button>
    </div>
  );
}

/** Button that plays the intro again. */
export function ReplayIntro({ className = "" }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={(e) => { e.stopPropagation(); window.dispatchEvent(new Event("intro:replay")); }}>
      Replay intro
    </button>
  );
}
