"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

// Each bit selects one of the two coordinates on a hypercube axis.
const vertices = Array.from({ length: 16 }, (_, index) =>
  [0, 1, 2, 3].map((axis) => (index & (1 << axis) ? 1 : -1)),
);
const edges = vertices.flatMap((_, index) =>
  [1, 2, 4, 8]
    .filter((bit) => !(index & bit))
    .map((bit) => [index, index ^ bit]),
);

function projection(angle: number) {
  const width = 77,
    height = 33;
  const pixels = Array.from({ length: height }, () =>
    Array<string>(width).fill(" "),
  );
  const depths = new Float32Array(width * height).fill(-Infinity);
  const c = Math.cos(angle),
    s = Math.sin(angle);
  const tilt = 0.45,
    ct = Math.cos(tilt),
    st = Math.sin(tilt);
  const fourthAngle = 0.45 * Math.sin(angle - 0.36);
  const cw = Math.cos(fourthAngle),
    sw = Math.sin(fourthAngle);
  const points = vertices.map(([initialX, y, z, initialW]) => {
    const x = initialX * cw - initialW * sw;
    const w = initialX * sw + initialW * cw;
    const perspective4D = 3.2 / (3.2 - w);
    const horizontal = x * c + z * s,
      depth = z * c - x * s;
    const vertical = y * ct - depth * st,
      front = y * st + depth * ct;
    const scale = (perspective4D * 8) / (8 - front * perspective4D * 0.3);
    return [38 + horizontal * 12 * scale, 16 + vertical * 6 * scale, front];
  });
  for (const [i, j] of edges) {
    const a = points[i],
      b = points[j];
    const dx = b[0] - a[0],
      dy = b[1] - a[1];
    const steps = Math.max(
      1,
      Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) * 1.5),
    );
    for (let step = 0; step <= steps; step++) {
      const t = step / steps,
        x = Math.round(a[0] + t * dx),
        y = Math.round(a[1] + t * dy);
      const z = a[2] + t * (b[2] - a[2]),
        index = y * width + x;
      if (x < 0 || x >= width || y < 0 || y >= height || depths[index] > z)
        continue;
      depths[index] = z;
      const stroke =
        Math.abs(dy) < Math.abs(dx) * 0.22
          ? "-"
          : Math.abs(dx) < Math.abs(dy) * 0.65
            ? "|"
            : dx * dy > 0
              ? "\\"
              : "/";
      pixels[y][x] = z < -0.55 ? "." : z < 0 ? ":" : stroke;
    }
  }
  for (const [x, y, z] of points)
    if (pixels[Math.round(y)] && x >= 0 && x < width - 1)
      pixels[Math.round(y)][Math.round(x)] = z > 0 ? "@" : "+";
  return pixels.map((row) => row.join("")).join("\n");
}

export default function AsciiLoader({ leaving }: { leaving: boolean }) {
  const pre = useRef<HTMLPreElement>(null);
  useEffect(() => {
    let angle = 0.36,
      previous = 0,
      frame = 0;
    const tick = (time: number) => {
      if (time - previous >= 45) {
        angle += previous ? Math.min(time - previous, 100) * 0.00065 : 0;
        previous = time;
        if (pre.current) pre.current.textContent = projection(angle);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  return createPortal(
    <div className="ascii-loader" data-leaving={leaving} role="status">
      <pre ref={pre} aria-hidden="true">
        {projection(0.36)}
      </pre>
      <span>Opening portfolio</span>
    </div>,
    document.body,
  );
}
