"use client";

import { useSyncExternalStore } from "react";

// Local time in Brooklyn. Empty on the server, filled in once the page loads.
const fmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit" });

const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 15_000);
  return () => clearInterval(id);
};

export function Clock() {
  const time = useSyncExternalStore(subscribe, () => fmt.format(new Date()), () => "");
  return <time className="tabular-nums">{time}</time>;
}
