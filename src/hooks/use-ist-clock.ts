"use client";

import { useEffect, useState } from "react";

function format(now: number) {
  const ist = new Date(now + 5.5 * 3600 * 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(ist.getUTCHours())}:${pad(ist.getUTCMinutes())} IST`;
}

/** Live Indian Standard Time, "HH:MM IST". Renders "--:-- IST" on the server to avoid hydration mismatch. */
export function useIstClock() {
  const [label, setLabel] = useState("--:-- IST");
  useEffect(() => {
    const tick = () => setLabel(format(Date.now()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return label;
}
