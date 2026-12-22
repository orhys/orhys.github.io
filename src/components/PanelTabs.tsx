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
  const tabRow = useRef<HTMLDivElement>(null);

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

  // Show page i. If the panel is still down (only the tab row peeking),
  // also slide it up so the tab row sits just under the navbar; otherwise
  // the switch would happen off-screen and the tap would look dead.
  const go = (i: number) => {
    const el = scroller.current;
    if (!el) return;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "auto"
      : "smooth";
    el.scrollTo({ left: i * el.clientWidth, behavior });
    setIndex(i);
    const row = tabRow.current;
    if (row) {
      const bar = document.querySelector("header")?.offsetHeight ?? 0;
      const top = row.getBoundingClientRect().top;
      if (top > bar + 1) {
        window.scrollTo({ top: window.scrollY + top - bar, behavior });
      }
    }
  };

  return (
    <>
      {/* Exactly --peek tall: the strip that shows above the fold, tabs centred in it. */}
      <div ref={tabRow} className="flex h-[var(--peek)] items-center">
        <Tabs
          value={index}
          aria-label={label}
          textColor="inherit"
          sx={{
            minHeight: 0,
            "& .MuiTabs-indicator": { backgroundColor: "#fff", height: "1px" },
          }}
        >
          {panels.map((p, i) => (
            <Tab
              key={p.id}
              // onClick, not Tabs' onChange: tapping the tab already selected
              // (About, at first) must still raise the panel.
              onClick={() => go(i)}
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
