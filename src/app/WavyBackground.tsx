import { pointOnSection } from "./contours/shape";
import ContourCanvas from "./contours/ContourCanvas";
import styles from "./contours/field.module.css";

// Periodic Catmull-Rom interpolation keeps the static plate smooth and compact.
function sectionPath(t: number) {
  const points = Array.from({ length: 16 }, (_, n) =>
    pointOnSection(t, (n * Math.PI) / 8),
  );
  const pair = (p: number[]) =>
    p.map((v) => Math.round(v * 1000) / 1000).join(" ");
  let path = "M" + pair(points[0]);
  for (let n = 0; n < points.length; n++) {
    const [a, b, c, d] = [-1, 0, 1, 2].map(
      (offset) => points[(n + offset + 16) % 16],
    );
    path +=
      "C" +
      pair(b.map((v, i) => v + (c[i] - a[i]) / 6)) +
      " " +
      pair(c.map((v, i) => v - (d[i] - b[i]) / 6)) +
      " " +
      pair(c);
  }
  return path + "Z";
}

export default function WavyBackground() {
  return (
    <div className={styles.field} aria-hidden="true">
      <svg viewBox="-1.97 -1.14 3.94 2.28" focusable="false">
        <g transform="scale(1 -1)" strokeWidth=".0047" strokeLinejoin="round">
          {Array.from({ length: 68 }, (_, n) => (
            <path key={n} d={sectionPath(n / 67)} />
          ))}
        </g>
      </svg>
      <ContourCanvas />
    </div>
  );
}
