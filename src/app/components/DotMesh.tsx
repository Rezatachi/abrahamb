"use client";

import { useEffect, useRef } from "react";

const spacing = 16;
const radius = 1;
const travel = 5;

// Every center stays inside its own 10px square. Adjacent 2px dots
// keep at least 16 - 2 * 5 - 2 * 1 = 4 CSS pixels of clear space.
function offset() {
  return (Math.random() * 2 - 1) * travel;
}

function duration() {
  return 2.8 + Math.random() * 4;
}

function dot() {
  const period = duration();
  return {
    fromX: offset(),
    fromY: offset(),
    toX: offset(),
    toY: offset(),
    elapsed: Math.random() * period,
    period,
  };
}

export default function DotMesh() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    const rows: ReturnType<typeof dot>[][] = [];
    let width = 0,
      height = 0,
      frame = 0,
      last = 0;

    function draw(dt: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      ctx.beginPath();
      rows.forEach((row, y) =>
        row.forEach((point, x) => {
          point.elapsed += dt;
          if (point.elapsed >= point.period) {
            point.elapsed -= point.period;
            point.period = duration();
            point.fromX = point.toX;
            point.fromY = point.toY;
            point.toX = offset();
            point.toY = offset();
          }
          const t = point.elapsed / point.period;
          const blend = t * t * (3 - 2 * t);
          const cx =
            (x + 0.5) * spacing +
            point.fromX +
            blend * (point.toX - point.fromX);
          const cy =
            (y + 0.5) * spacing +
            point.fromY +
            blend * (point.toY - point.fromY);
          ctx.moveTo(cx + radius, cy);
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        }),
      );
      ctx.fill();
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
      const ratio = Math.min(devicePixelRatio, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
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
  return <canvas className="dot-mesh" ref={ref} aria-hidden="true" />;
}
