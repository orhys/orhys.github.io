"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Pointer parallax: the figure eases toward the mouse with a small 3D tilt and
// shift. It writes two CSS variables, --px and --py (each -1 to 1, 0 = centre),
// and globals.css turns them into the transform. Only on devices with a real
// mouse, and never with reduced motion; it eases back to the centre when the
// pointer leaves the window.
export function Parallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

    let targetX = 0, targetY = 0, x = 0, y = 0, frame = 0;

    const tick = () => {
      // Ease a little of the way to the target each frame, for a soft follow.
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      el.style.setProperty("--px", x.toFixed(4));
      el.style.setProperty("--py", y.toFixed(4));
      const settled = Math.abs(targetX - x) < 0.001 && Math.abs(targetY - y) < 0.001;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const aim = (nx: number, ny: number) => {
      targetX = nx;
      targetY = ny;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !mouse.matches || calm.matches) return;
      aim((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };
    const onLeave = () => aim(0, 0);
    const onCalm = () => {
      if (calm.matches) aim(0, 0);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    calm.addEventListener("change", onCalm);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      calm.removeEventListener("change", onCalm);
    };
  }, []);

  return (
    <div ref={ref} className="parallax">
      {children}
    </div>
  );
}
