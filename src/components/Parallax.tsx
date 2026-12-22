"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Scroll parallax: writes --sy on its own element, 0 at the top of the page to
// 1 at the bottom; the layers inside inherit it and globals.css moves them at
// different speeds (vertical only). Reduced motion keeps it at 0.
export function Parallax({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

    // At most one write per frame.
    let frame = 0;
    const write = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const sy = calm.matches || max <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / max));
      el.style.setProperty("--sy", sy.toFixed(4));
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
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
