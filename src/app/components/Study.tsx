"use client";
import DotMesh from "./DotMesh";
import { useState } from "react";
export default function Study({ children }: { children: React.ReactNode }) {
  const [wire, setWire] = useState(false);
  return (
    <figure className="instrument" data-wire={wire}>
      <figcaption>
        <span>Contour study</span>
        <div role="group" aria-label="Contour rendering">
          {["Surface", "Wire"].map((label, i) => (
            <button
              key={label}
              onClick={() => setWire(i === 1)}
              aria-pressed={wire === (i === 1)}
            >
              {label}
            </button>
          ))}
        </div>
      </figcaption>
      <div className="plot">
        <DotMesh insidePlot />
        <div className="field">{children}</div>
      </div>
    </figure>
  );
}
