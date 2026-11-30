"use client";
import { useState } from "react";
import { MotionControl } from "./Navbar";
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
        <div className="field">{children}</div>
      </div>
      <div className="study-foot">
        <span>Procedural geometry</span>
        <MotionControl />
      </div>
    </figure>
  );
}
