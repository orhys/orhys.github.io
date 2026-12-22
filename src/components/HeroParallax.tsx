"use client";

import { useEffect, useRef, type ReactNode } from "react";

// The pinned hero behind the About overlay. Writes --p on its element: 0 at
// the top of the page, 1 once the page has scrolled one screen. globals.css
// uses it to drift the figure up slowly (and shrink and dim it a little)
// while the overlay scrolls over it at normal speed: the parallax.
// Reduced motion keeps --p at 0; the overlay still scrolls normally.
export function HeroParallax({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    const write = () => {
      frame = 0;
      const p = calm.matches ? 0 : Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(write);
    };
    write();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    calm.addEventListener("change", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      calm.removeEventListener("change", onScroll);
    };
  }, []);

  return (
    <section ref={ref} className={className}>
      {children}
    </section>
  );
}
