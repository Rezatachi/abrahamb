"use client";

import { useEffect, useRef } from "react";

export default function ContourCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    async function start() {
      if (motion.matches || !canvas) return;
      try {
        const { mountField } = await import("./renderer");
        if (!disposed && !motion.matches && !cleanup)
          cleanup = mountField(canvas);
      } catch {
        /* The server-rendered plate stays visible if graphics are unavailable. */
      }
    }
    function syncMotion() {
      if (motion.matches) {
        cleanup?.();
        cleanup = undefined;
      } else void start();
    }
    void start();
    motion.addEventListener("change", syncMotion);
    return () => {
      disposed = true;
      motion.removeEventListener("change", syncMotion);
      cleanup?.();
    };
  }, []);
  return <canvas ref={ref} />;
}
