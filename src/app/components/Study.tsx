"use client";
import { useState } from "react";
export default function Study({ children }: { children: React.ReactNode }) {
  const [wire, setWire] = useState(false);
  return (
    <figure className="instrument" data-wire={wire}>
      <div className="plot">
        <div className="field">{children}</div>
      </div>
      <div className="render-modes" role="group" aria-label="Contour rendering">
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
    </figure>
  );
}
