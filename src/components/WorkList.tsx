"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Work } from "@/content/site";

/**
 * Work as a list of large names. With a mouse, hovering a row shows its
 * screenshot following the cursor; on touch screens it sits under the row.
 */
export function WorkList({ items }: { items: Work[] }) {
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const el = preview.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const tick = () => {
      cx += (x - cx) * (reduce ? 1 : 0.18);
      cy += (y - cy) * (reduce ? 1 : 0.18);
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX + 28;
      y = e.clientY - el.offsetHeight / 2;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <ol className="work-list border-t border-white/15" onPointerLeave={() => setActive(null)}>
        {items.map((w, i) => {
          const inner = (
            <>
              <span className="label pt-3 md:pt-5">{String(i + 1).padStart(2, "0")}</span>
              <span className="min-w-0">
                <span className="work-name block font-serif text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.01em]">{w.name}</span>
                <span className="mt-3 block text-white/55 md:text-lg">{w.line}</span>
              </span>
              <span className="label max-md:col-start-2 md:justify-self-end md:pt-5 md:text-right">
                {w.status}{w.url && <span aria-hidden="true"> ↗</span>}
              </span>
            </>
          );
          const row = "grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 gap-y-2 py-8 md:grid-cols-[4rem_minmax(0,1fr)_auto] md:py-10";
          return (
            <li key={w.name} className="work-row border-b border-white/15" onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}>
              {w.url ? (
                <a href={w.url} target="_blank" rel="noopener noreferrer" className={row} onFocus={() => setActive(i)} onBlur={() => setActive(null)}>
                  {inner}<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <div className={row}>{inner}</div>
              )}
              {/* Touch screens: the screenshot sits under the row. */}
              <Image src={w.image} alt={w.imageAlt} width={1440} height={900} sizes="100vw" className="work-thumb mb-8 w-full rounded-sm" />
            </li>
          );
        })}
      </ol>

      <div ref={preview} aria-hidden="true" className="work-preview" data-on={active !== null || undefined}>
        {items.map((w, i) => (
          <Image key={w.name} src={w.image} alt="" width={1440} height={900} sizes="420px" data-on={active === i || undefined} />
        ))}
      </div>
    </>
  );
}
