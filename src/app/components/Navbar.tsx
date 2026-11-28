"use client";
import { useEffect, useState } from "react";
const sections = ["Home", "Work", "Info", "Contact"];
function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}
export function MotionControl() {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const q = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(q.matches);
    sync();
    setPaused(document.documentElement.dataset.paused === "true");
    q.addEventListener("change", sync);
    return () => q.removeEventListener("change", sync);
  }, []);
  return (
    <button
      disabled={reduced}
      onClick={() => {
        const p = !paused;
        setPaused(p);
        document.documentElement.dataset.paused = String(p);
        save("motion", p ? "paused" : "running");
      }}
    >
      {reduced
        ? "Motion reduced"
        : paused
          ? "▶  Play motion"
          : "Ⅱ  Pause motion"}
    </button>
  );
}
export default function Navbar() {
  const [active, setActive] = useState("home");
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    const sync = () =>
      setDark(
        document.documentElement.dataset.theme
          ? document.documentElement.dataset.theme === "dark"
          : media.matches,
      );
    const scroll = () => {
      let id = "home";
      for (const name of sections) {
        const el = document.getElementById(name.toLowerCase());
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.4)
          id = el.id;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2)
        id = "contact";
      setActive(id);
    };
    sync();
    scroll();
    media.addEventListener("change", sync);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  return (
    <header>
      <a className="brand" href="#home" aria-label="Abraham Belayneh, home">
        <strong>
          ab<span>.</span>
        </strong>
        <span>Abraham Belayneh</span>
      </a>
      <nav aria-label="Primary">
        {sections.map((n) => (
          <a
            key={n}
            href={"#" + n.toLowerCase()}
            aria-current={active === n.toLowerCase() ? "location" : undefined}
          >
            {n}
          </a>
        ))}
      </nav>
      <button
        className="appearance"
        aria-label={dark ? "Use light appearance" : "Use dark appearance"}
        onClick={() => {
          const t = dark ? "light" : "dark";
          save("appearance", t);
          const apply = () => {
            document.documentElement.dataset.theme = t;
            setDark(t === "dark");
          };
          if (
            document.startViewTransition &&
            !matchMedia("(prefers-reduced-motion: reduce)").matches
          ) {
            document.startViewTransition(apply);
          } else {
            apply();
          }
        }}
      >
        <i /> <span>{dark ? "Dark" : "Light"}</span>
      </button>
    </header>
  );
}
