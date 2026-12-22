"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Parallax: a scene whose layers ease toward an input. It writes two CSS
// variables on its own element, --px and --py (each -1 to 1, 0 = centre);
// the layers inside inherit them and globals.css turns them into transforms
// (the figure leans toward the input, the name behind drifts the other way).
// Inputs:
//   - Mouse: follows the pointer; back to centre when it leaves the window.
//   - Finger: follows a finger while it is on the screen; back on release.
//   - Phone tilt: follows changes in how the phone is held, where the browser
//     gives motion data without asking (Android, over HTTPS). iPhone Safari
//     only gives it after a permission prompt, which we don't show, so iPhones
//     get the finger alone.
//   - Scroll: --sy goes from 0 at the top of the page to 1 at the bottom, so
//     layers can move at different speeds as the page scrolls.
// A finger on the screen beats tilt. Reduced motion turns it all off.
export function Parallax({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));

    let targetX = 0, targetY = 0, x = 0, y = 0, frame = 0;
    let touching = false;
    let tiltX = 0, tiltY = 0;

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
      if (calm.matches) [nx, ny] = [0, 0];
      targetX = clamp(nx);
      targetY = clamp(ny);
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const toWindow = (cx: number, cy: number) =>
      aim((cx / window.innerWidth) * 2 - 1, (cy / window.innerHeight) * 2 - 1);

    // Mouse
    const onMouse = (e: PointerEvent) => {
      if (e.pointerType === "mouse") toWindow(e.clientX, e.clientY);
    };
    // Only a mouse leaving recentres: a touch "leaves" as soon as the browser
    // takes it over for scrolling, while the finger is still down.
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") aim(0, 0);
    };
    const onBlur = () => aim(0, 0);

    // Finger (touch events keep coming even when the browser starts a gesture)
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      touching = true;
      toWindow(t.clientX, t.clientY);
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length) return;
      touching = false;
      aim(tiltX, tiltY); // hand back to tilt (0 if there is none)
    };

    // Tilt. The neutral angle is however the phone is held: it starts at the
    // first reading and slowly drifts toward the current one, so only changes
    // move the figure and it recentres after a few seconds held still.
    let base: { beta: number; gamma: number } | null = null;
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.beta == null || e.gamma == null) return;
      if (!base) base = { beta: e.beta, gamma: e.gamma };
      base.beta += (e.beta - base.beta) * 0.01;
      base.gamma += (e.gamma - base.gamma) * 0.01;
      const fb = (e.beta - base.beta) / 20; // forward/back, about ±20° = full
      const lr = (e.gamma - base.gamma) / 20; // left/right
      const angle = window.screen.orientation?.angle ?? 0;
      [tiltX, tiltY] =
        angle === 90 ? [fb, -lr] : angle === 270 || angle === -90 ? [-fb, lr] : [lr, fb];
      if (!touching) aim(tiltX, tiltY);
    };
    // Scroll progress, 0 at the top to 1 at the bottom (once per frame).
    let scrollFrame = 0;
    const writeScroll = () => {
      scrollFrame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const sy = calm.matches || max <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / max));
      el.style.setProperty("--sy", sy.toFixed(4));
    };
    const onScroll = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(writeScroll);
    };
    writeScroll();

    const onCalm = () => {
      aim(0, 0);
      writeScroll();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onMouse, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onBlur);
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    // Never calls requestPermission, so no prompt: where the browser wants one
    // (iPhone Safari) the event just doesn't arrive and only the finger works.
    window.addEventListener("deviceorientation", onTilt);
    calm.addEventListener("change", onCalm);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(scrollFrame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onMouse);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("deviceorientation", onTilt);
      calm.removeEventListener("change", onCalm);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
