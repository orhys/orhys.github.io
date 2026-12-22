// Copied unchanged from the v1 portfolio (orhys-portfolio/web/src/lib/sketch.ts)
// so hand-drawn marks here use the same seeded pen and smoothing.

/**
 * Hand-drawn path generators — the same maths used to draw the "Sketch board"
 * layers in Figma. Everything is seeded, so a given seed + size always draws
 * the same wobble (stable across server/client renders and re-measures).
 */

export type Pt = [number, number];

/** Park–Miller PRNG. */
export function rng(seed: number) {
  let s = Math.floor(Math.abs(seed)) % 2147483647;
  if (s === 0) s = 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** Stable numeric seed from a string id. */
export function seedFrom(id: string) {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 2147483646) + 1;
}

const f = (p: Pt) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;

/** Catmull-Rom → cubic Bézier through the points. */
export function smooth(pts: Pt[], close = false) {
  let d = `M${f(pts[0])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    d += `C${f([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6])} ${f([
      p2[0] - (p3[0] - p1[0]) / 6,
      p2[1] - (p3[1] - p1[1]) / 6,
    ])} ${f(p2)}`;
  }
  return d + (close ? "Z" : "");
}

/** A seeded "pen" that draws wobbly marks. */
export class Pen {
  private r: () => number;
  constructor(seed: number | string) {
    this.r = rng(typeof seed === "string" ? seedFrom(seed) : seed);
  }
  rand() {
    return this.r();
  }
  jit(a: number) {
    return (this.r() * 2 - 1) * a;
  }

  /** Wobbly straight-ish stroke with slight overshoot at both ends. */
  line(a: Pt, b: Pt, amp = 1.5) {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const n = Math.max(2, Math.ceil(len / 42));
    const ux = (b[0] - a[0]) / len;
    const uy = (b[1] - a[1]) / len;
    const ov = Math.min(8, len * 0.05);
    const pts: Pt[] = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      let x = a[0] + (b[0] - a[0]) * t;
      let y = a[1] + (b[1] - a[1]) * t;
      if (i === 0) {
        x -= ux * ov * this.r();
        y -= uy * ov * this.r();
      }
      if (i === n) {
        x += ux * ov * this.r();
        y += uy * ov * this.r();
      }
      const o = this.jit(i === 0 || i === n ? amp * 0.4 : amp);
      pts.push([x - uy * o, y + ux * o]);
    }
    return smooth(pts);
  }

  rect(x: number, y: number, w: number, h: number, amp = 1.5) {
    const q: Pt[] = [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h],
    ];
    return q.map((p, i) => this.line(p, q[(i + 1) % 4], amp)).join("");
  }

  /** Loose hand-drawn circle; turns > 1 overlaps the start. */
  circle(cx: number, cy: number, r: number, a = 0.1, turns = 1.12) {
    const N = Math.round(10 * turns);
    const pts: Pt[] = [];
    for (let k = 0; k <= N; k++) {
      const g = (k / 10) * Math.PI * 2 - 0.8;
      pts.push([cx + Math.cos(g) * r * (1 + this.jit(a)), cy + Math.sin(g) * r * (1 + this.jit(a))]);
    }
    return smooth(pts);
  }

  /** Closed blob (round or squarish) for off-register fills. */
  blob(cx: number, cy: number, rx: number, ry: number, a = 0.06, square = false) {
    const pts: Pt[] = [];
    const N = 14;
    for (let k = 0; k < N; k++) {
      const g = (k / N) * Math.PI * 2;
      const c = Math.cos(g);
      const s = Math.sin(g);
      const sx = square ? Math.sign(c) * Math.abs(c) ** 0.35 : c;
      const sy = square ? Math.sign(s) * Math.abs(s) ** 0.35 : s;
      pts.push([cx + sx * rx * (1 + this.jit(a)), cy + sy * ry * (1 + this.jit(a))]);
    }
    pts.push(pts[0], pts[1]);
    return smooth(pts, true);
  }

  /** Wobbly filled rectangle (marker swipe / header bar). */
  swipe(x: number, y: number, w: number, h: number, a = 1.6) {
    const pts: Pt[] = [];
    const N = Math.max(4, Math.round(w / 60));
    for (let k = 0; k < N; k++) pts.push([x + (w * k) / N + this.jit(a), y + this.jit(a)]);
    for (let k = 0; k < 3; k++) pts.push([x + w + this.jit(a), y + (h * k) / 3 + this.jit(a)]);
    for (let k = N; k > 0; k--) pts.push([x + (w * k) / N + this.jit(a), y + h + this.jit(a)]);
    for (let k = 3; k > 0; k--) pts.push([x + this.jit(a), y + (h * k) / 3 + this.jit(a)]);
    pts.push(pts[0], pts[1]);
    return smooth(pts, true);
  }

  /** Hatched drop shadow along the right + bottom edges. */
  shadow(x: number, y: number, w: number, h: number, so = 10, step = 8) {
    let d = "";
    for (let px = x + so + 6; px < x + w + so; px += step) d += this.line([px, y + h + 2], [px + so * 0.9, y + h + so], 0.5);
    for (let py = y + so + 6; py < y + h + so; py += step) d += this.line([x + w + 2, py], [x + w + so, py + so * 0.9], 0.5);
    return d;
  }

  /** Diagonal pencil hatching clipped to a box. */
  pencil(x: number, y: number, w: number, h: number, step = 14) {
    let d = "";
    for (let k = -h; k < w; k += step) {
      const xs = Math.max(0, k);
      const xe = Math.min(w, k + h);
      if (xe - xs < 6) continue;
      d += this.line([x + xs, y + h - (xs - k)], [x + xe, y + h - (xe - k)], 0.6);
    }
    return d;
  }

  squiggle(x: number, y: number, w: number, amp = 5, n = 12) {
    const pts: Pt[] = [];
    for (let k = 0; k <= n; k++) pts.push([x + (w * k) / n, y + (k % 2 ? amp : -amp) + this.jit(1.4)]);
    return smooth(pts);
  }

  sparkle(x: number, y: number, s: number) {
    return this.line([x, y - s], [x, y + s], 0.8) + this.line([x - s, y], [x + s, y], 0.8);
  }
}
