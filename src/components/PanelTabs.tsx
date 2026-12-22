"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";

export type Panel = { id: string; label: string; content: ReactNode };

// Pages side by side in one horizontal scroller (scroll-snap). Swipe or
// scroll sideways to move between them, or use the tabs above; the tab
// underline follows whichever page is showing.
export function PanelTabs({
  panels,
  label,
}: {
  panels: Panel[];
  label: string;
}) {
  const [index, setIndex] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);

  // Keep the selected tab in step with the scroll position.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() =>
        setIndex(Math.round(el.scrollLeft / el.clientWidth)),
      );
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  const go = (i: number) => {
    const el = scroller.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({
      left: i * el.clientWidth,
      behavior: calm ? "auto" : "smooth",
    });
    setIndex(i);
  };

  return (
    <>
      {/* Exactly --peek tall: the strip that shows above the fold, tabs centred in it. */}
      <div className="flex h-[var(--peek)] items-center">
        <Tabs
          value={index}
          onChange={(_, i: number) => go(i)}
          aria-label={label}
          textColor="inherit"
          sx={{
            minHeight: 0,
            "& .MuiTabs-indicator": { backgroundColor: "#fff", height: "1px" },
          }}
        >
          {panels.map((p) => (
            <Tab
              key={p.id}
              id={`tab-${p.id}`}
              aria-controls={`panel-${p.id}`}
              label={p.label}
              disableRipple
              sx={{
                minWidth: 0,
                minHeight: 0,
                px: 0,
                py: 1,
                "&:not(:last-of-type)": { mr: 3 },
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255, 255, 255, 0.5)",
                "&.Mui-selected": { color: "#fff" },
              }}
            />
          ))}
        </Tabs>
      </div>

      <div
        ref={scroller}
        className="panel-scroller mt-4 flex snap-x snap-mandatory overflow-x-auto"
      >
        {panels.map((p) => (
          <section
            key={p.id}
            id={`panel-${p.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${p.id}`}
            className="w-full shrink-0 snap-start"
          >
            {p.content}
          </section>
        ))}
      </div>
    </>
  );
}
