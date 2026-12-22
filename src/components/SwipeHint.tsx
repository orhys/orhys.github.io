import { Pen, smooth, type Pt } from "@/lib/sketch";

// Hand-drawn "swipe up" cue for the corner above the peeking panel. Drawn with
// the v1 portfolio's seeded Pen (src/lib/sketch.ts), so the wobble is the same
// on every render and it can be prerendered. globals.css animates it: the
// shaft draws itself, then the arrowhead, then the arrow nudges up and fades,
// and it loops. It fades out as the page scrolls (--p from HeroParallax).
// Says "swipe up" on touch screens and "scroll" with a mouse or trackpad.
const W = 40;
const H = 64;

function arrow() {
  const pen = new Pen("swipe-up-hint");
  const top: Pt = [W / 2, 8];
  // Shaft: a slightly bowed stroke, drawn twice for a pencil double-pass.
  const shaft = (j: number): Pt[] => [
    [W / 2 + 1 + pen.jit(j), H - 6],
    [W / 2 - 3 + pen.jit(j), H * 0.68],
    [W / 2 + 2 + pen.jit(j), H * 0.38],
    [top[0] + pen.jit(j * 0.5), top[1] + 1],
  ];
  return {
    shaft: smooth(shaft(1.2)),
    shaft2: smooth(shaft(1.8)),
    head: pen.line([top[0] - 11, top[1] + 12], top, 1) + pen.line(top, [top[0] + 11, top[1] + 13], 1),
  };
}

export function SwipeHint({ className = "" }: { className?: string }) {
  const d = arrow();
  return (
    <div aria-hidden="true" className={`swipe-hint pointer-events-none flex flex-col items-center gap-2 ${className}`}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none" overflow="visible" className="swipe-hint-arrow">
        <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d={d.shaft} pathLength={1} strokeWidth={2} className="swipe-hint-shaft" />
          <path d={d.shaft2} pathLength={1} strokeWidth={1} opacity={0.5} className="swipe-hint-shaft" />
          <path d={d.head} pathLength={1} strokeWidth={2} className="swipe-hint-head" />
        </g>
      </svg>
      <span className="text-[0.65rem] tracking-[0.2em] uppercase">
        <span className="swipe-word-touch">Swipe up</span>
        <span className="swipe-word-mouse">Scroll</span>
      </span>
    </div>
  );
}
