"use client";

import { useEffect, useRef, useState } from "react";
import AsciiLoader from "./AsciiLoader";

let introSeen = false;
export default function ContourCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [intro, setIntro] = useState<"off" | "loading" | "leaving">("off");
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let disposed = false,
      showing = false,
      pending = false;
    let cleanup: (() => void) | undefined;
    let deadline: number | undefined, fade: number | undefined;
    const opened = performance.now();
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function dismiss() {
      showing = false;
      clearTimeout(deadline);
      clearTimeout(fade);
      setIntro("off");
    }
    function finish() {
      if (!showing || disposed) return;
      showing = false;
      clearTimeout(deadline);
      setIntro("leaving");
      fade = window.setTimeout(dismiss, 420);
    }
    async function start() {
      if (pending || cleanup || motion.matches || !canvas) return;
      pending = true;
      try {
        const { mountField } = await import("./renderer");
        if (!disposed && !motion.matches) cleanup = mountField(canvas);
      } catch {
        /* The server-rendered contour remains available. */
      } finally {
        pending = false;
        if (showing && !disposed) {
          clearTimeout(deadline);
          deadline = window.setTimeout(
            finish,
            Math.max(0, 3200 - (performance.now() - opened)),
          );
        }
      }
    }
    function sync() {
      if (motion.matches) {
        dismiss();
        cleanup?.();
        cleanup = undefined;
      } else void start();
    }
    if (!introSeen && !motion.matches && !document.hidden && !location.hash) {
      showing = true;
      setIntro("loading");
      deadline = window.setTimeout(finish, 5000);
    }
    introSeen = true;
    sync();
    motion.addEventListener("change", sync);
    const events = ["pointerdown", "keydown", "wheel", "pagehide"] as const;
    for (const event of events)
      window.addEventListener(event, dismiss, { passive: true });
    return () => {
      disposed = true;
      clearTimeout(deadline);
      clearTimeout(fade);
      for (const event of events) window.removeEventListener(event, dismiss);
      motion.removeEventListener("change", sync);
      cleanup?.();
    };
  }, []);
  return (
    <>
      <canvas ref={ref} />
      {intro !== "off" && <AsciiLoader leaving={intro === "leaving"} />}
    </>
  );
}
