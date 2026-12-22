"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

export type NavSection = { id: string; label: string; content: ReactNode };

// Sections stacked one under another, with a row of jump links above them.
// The row is exactly --peek tall (the strip of panel that shows above the
// fold) and sticks just under the navbar once the panel reaches it, gaining a
// solid black backdrop so content slides under it. The underline follows the
// section being read; tapping a link glides to that section.
export function SectionNav({
  sections,
  label,
}: {
  sections: NavSection[];
  label: string;
}) {
  const [active, setActive] = useState(0);
  const [stuck, setStuck] = useState(false);
  const [bar, setBar] = useState({ left: 0, width: 0 });
  const row = useRef<HTMLDivElement>(null);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  // While a tap's scroll is gliding, hold the underline on the tapped link
  // instead of letting it pass through the sections in between.
  const lock = useRef<number | null>(null);

  const offsets = () => {
    const nav = document.querySelector("header")?.offsetHeight ?? 0;
    return { nav, top: nav + (row.current?.offsetHeight ?? 0) };
  };

  // Keep --bar (the navbar's real height) in step, for the sticky offset.
  useEffect(() => {
    const set = () =>
      document.documentElement.style.setProperty("--bar", `${offsets().nav}px`);
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);

  // Scroll spy: the active section is the last one whose top has reached a
  // line a quarter of the way down the screen, below the sticky row.
  useEffect(() => {
    let frame = 0;
    const read = () => {
      const { nav, top } = offsets();
      const r = row.current?.getBoundingClientRect();
      setStuck(!!r && r.top <= nav + 0.5);
      if (lock.current !== null) return;
      const line = top + window.innerHeight * 0.25;
      let i = 0;
      sections.forEach((s, k) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) i = k;
      });
      setActive(i);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(read);
    };
    const release = () => {
      lock.current = null;
      onScroll();
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("scrollend", release);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("scrollend", release);
    };
  }, [sections]);

  // Slide the underline under the active link.
  useLayoutEffect(() => {
    const place = () => {
      const a = links.current[active];
      if (a) setBar({ left: a.offsetLeft, width: a.offsetWidth });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  const go = (e: React.MouseEvent, i: number) => {
    const el = document.getElementById(sections[i].id);
    if (!el) return;
    e.preventDefault();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setActive(i);
    lock.current = i;
    // Fallback release for browsers without scrollend, or if nothing scrolls.
    window.setTimeout(() => {
      if (lock.current === i) lock.current = null;
    }, 1200);
    window.scrollTo({
      top: window.scrollY + el.getBoundingClientRect().top - offsets().top,
      behavior: calm ? "auto" : "smooth",
    });
  };

  return (
    <>
      <div
        ref={row}
        data-stuck={stuck || undefined}
        className="section-nav sticky top-[var(--bar)] z-10 -mx-6 px-6 sm:-mx-10 sm:px-10"
      >
        <nav aria-label={label} className="mx-auto flex h-[var(--peek)] max-w-xl items-center">
          <ul className="relative flex gap-6">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  ref={(el) => {
                    links.current[i] = el;
                  }}
                  href={`#${s.id}`}
                  onClick={(e) => go(e, i)}
                  aria-current={i === active ? "true" : undefined}
                  className={`block py-2 text-xs tracking-[0.2em] uppercase transition-colors ${
                    i === active ? "text-white" : "text-white/50 hover:text-white/80"
                  }`}
                >
                  {s.label}
                </a>
              </li>
            ))}
            <span
              aria-hidden="true"
              className="section-nav-bar absolute bottom-0 left-0 h-px bg-white"
              style={{ width: bar.width, transform: `translateX(${bar.left}px)` }}
            />
          </ul>
        </nav>
      </div>

      <div className="mx-auto max-w-xl">
        {sections.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-heading`}
            className={`scroll-mt-[calc(var(--bar)+var(--peek))] ${
              // Gap between sections is margin, outside the section, so a jump
              // lands with the same 16px under the row for every section.
              i === 0 ? "pt-4" : "mt-16 pt-4"
            } ${
              // The last section is tall enough to scroll up to the sticky
              // row, so its link can become active on any screen.
              i === sections.length - 1
                ? "min-h-[calc(100svh-var(--bar)-var(--peek))]"
                : ""
            }`}
          >
            <h2 id={`${s.id}-heading`} className="sr-only">
              {s.label}
            </h2>
            {s.content}
          </section>
        ))}
      </div>
    </>
  );
}
