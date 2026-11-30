"use client";

import { useEffect, useRef } from "react";

const spacing = 22;
const travel = 8;

// Independent phase and speed on each axis keep paths smooth and varied.
// Each center stays within 8 CSS pixels of its grid position.
function axis() {
  return {
    phase: Math.random() * 2 * Math.PI,
    speed: (0.85 + Math.random() * 0.8) * (Math.random() < 0.5 ? -1 : 1),
    amplitude: travel * (0.7 + 0.3 * Math.random()),
  };
}

function dot() {
  return { x: axis(), y: axis() };
}

export default function DotMesh({
  insidePlot = false,
}: {
  insidePlot?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    const rows: ReturnType<typeof dot>[][] = [];
    let ratio = 1,
      dotPixels = 1;
    let width = 0,
      height = 0,
      frame = 0,
      last = 0;

    function draw(dt: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, Math.ceil(width * ratio), Math.ceil(height * ratio));
      rows.forEach((row, y) =>
        row.forEach((point, x) => {
          point.x.phase += point.x.speed * dt;
          point.y.phase += point.y.speed * dt;
          const cx =
            (x + 0.5) * spacing + Math.sin(point.x.phase) * point.x.amplitude;
          const cy =
            (y + 0.5) * spacing + Math.sin(point.y.phase) * point.y.amplitude;
          // Snap the footprint to backing pixels so motion never softens an edge.
          ctx.fillRect(
            Math.round(cx * ratio - dotPixels / 2),
            Math.round(cy * ratio - dotPixels / 2),
            dotPixels,
            dotPixels,
          );
        }),
      );
    }

    function tick(now: number) {
      const elapsed = now - last;
      if (elapsed >= 1000 / 30) {
        draw(Math.min(elapsed / 1000, 0.1));
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      if (document.hidden || reduced.matches || root.dataset.paused === "true")
        return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function resize() {
      if (!canvas || !ctx) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      ratio = Math.min(devicePixelRatio, 3);
      dotPixels = Math.max(1, Math.round(ratio));
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.fillStyle = getComputedStyle(canvas).color;
      rows.length = Math.ceil(height / spacing);
      for (let y = 0; y < rows.length; y++) {
        const row = rows[y] ?? (rows[y] = []);
        row.length = Math.min(row.length, Math.ceil(width / spacing));
        while (row.length < Math.ceil(width / spacing)) row.push(dot());
      }
      draw(0);
      canvas.dataset.ready = "";
    }

    resize();
    sync();
    const bounds = new ResizeObserver(resize);
    bounds.observe(canvas);
    const preferences = new MutationObserver(sync);
    preferences.observe(root, {
      attributes: true,
      attributeFilter: ["data-paused"],
    });
    const theme = matchMedia("(prefers-color-scheme: dark)");
    const recolor = () => {
      ctx.fillStyle = getComputedStyle(canvas).color;
      draw(0);
    };
    const appearance = new MutationObserver(recolor);
    appearance.observe(root, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    theme.addEventListener("change", recolor);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      bounds.disconnect();
      appearance.disconnect();
      theme.removeEventListener("change", recolor);
      preferences.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      delete canvas.dataset.ready;
    };
  }, []);
  return (
    <canvas
      className={insidePlot ? "plot-mesh" : "dot-mesh"}
      ref={ref}
      aria-hidden="true"
    />
  );
}
