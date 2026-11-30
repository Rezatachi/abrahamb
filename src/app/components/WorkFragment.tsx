"use client";

import { useEffect } from "react";

// App Router navigation can resolve the fragment before native details expand.
export default function WorkFragment() {
  useEffect(() => {
    function reveal() {
      const target = document.getElementById(location.hash.slice(1));
      const entry = target?.closest<HTMLDetailsElement>("details.work-item");
      if (entry) {
        entry.open = true;
        entry.scrollIntoView({ block: "start", behavior: "instant" });
      }
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  return null;
}
