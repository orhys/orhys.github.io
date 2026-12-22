"use client";

import { useEffect, useSyncExternalStore } from "react";

// Temporary: flip between name treatments to pick one. Keys 1–5 work too.
// The choice lives in the URL hash (#type-serif), so a link opens the same one.
export const TYPES = [
  { id: "grotesk", label: "Grotesk" },
  { id: "serif", label: "Serif" },
  { id: "condensed", label: "Condensed" },
  { id: "mono", label: "Mono" },
  { id: "mixed", label: "Mixed" },
] as const;

type TypeId = (typeof TYPES)[number]["id"];
const DEFAULT: TypeId = "grotesk";

const read = (): TypeId => {
  const h = window.location.hash.replace("#type-", "");
  return TYPES.find((t) => t.id === h)?.id ?? DEFAULT;
};
const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  window.addEventListener("typechange", cb);
  return () => {
    window.removeEventListener("hashchange", cb);
    window.removeEventListener("typechange", cb);
  };
};
const choose = (t: TypeId) => {
  history.replaceState(null, "", `#type-${t}`);
  window.dispatchEvent(new Event("typechange"));
};

export function TypePicker() {
  const type = useSyncExternalStore(subscribe, read, () => DEFAULT);

  // The chosen treatment lives on <html> so plain CSS can style the name.
  useEffect(() => {
    document.documentElement.dataset.type = type;
  }, [type]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = TYPES[Number(e.key) - 1];
      if (t && !e.metaKey && !e.ctrlKey && !e.altKey) choose(t.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <nav aria-label="Name typeface" className="fixed bottom-4 left-1/2 z-50 flex max-w-[calc(100vw-32px)] -translate-x-1/2 gap-1 overflow-x-auto rounded-full border border-white/15 bg-black/80 p-1 text-[13px] backdrop-blur sm:text-sm">
      {TYPES.map((t, i) => (
        <button
          key={t.id}
          type="button"
          aria-pressed={type === t.id}
          onClick={() => choose(t.id)}
          className={`min-h-11 shrink-0 rounded-full px-2.5 sm:px-3.5 transition-colors ${type === t.id ? "bg-white text-black" : "text-white/60 hover:text-white"}`}
        >
          <span className="opacity-50 max-sm:hidden">{i + 1} </span>{t.label}
        </button>
      ))}
    </nav>
  );
}
