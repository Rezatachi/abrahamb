// Sections through a bent sleeve. Each section rolls as its centre follows the spine.
export function pointOnSection(t: number, angle: number) {
  const roll = -0.78 + 1.75 * Math.sin(t * Math.PI - 0.57);
  const radius = 0.74 + 0.15 * Math.cos(t * Math.PI * 2 + 0.5);
  const shoulder = 1 + 0.19 * Math.cos(3 * angle + 0.55 + t * 2);
  const x = radius * Math.cos(angle) * shoulder;
  const y =
    radius * Math.sin(angle) * shoulder * (0.34 + 0.13 * Math.cos(t * 4));
  return [
    -1.26 + 2.06 * t + x * Math.cos(roll) - y * Math.sin(roll),
    0.84 *
      (0.42 * Math.sin(t * Math.PI * 2 - 0.9) +
        0.52 * t +
        0.17 +
        x * Math.sin(roll) +
        y * Math.cos(roll)),
  ];
}
