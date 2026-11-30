"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { workGroups } from "../portfolio";
const sections = ["Home", "Work", "Info", "Contact"];
function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}
function MotionControl() {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const q = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(q.matches);
    sync();
    setPaused(document.documentElement.dataset.paused === "true");
    const visibility = () => {
      document.documentElement.toggleAttribute("data-hidden", document.hidden);
    };
    visibility();
    document.addEventListener("visibilitychange", visibility);
    q.addEventListener("change", sync);
    return () => {
      q.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  return (
    <button
      className="motion-control"
      aria-label={
        reduced ? "Motion reduced" : paused ? "Play motion" : "Pause motion"
      }
      disabled={reduced}
      onClick={() => {
        const p = !paused;
        setPaused(p);
        document.documentElement.dataset.paused = String(p);
        save("motion", p ? "paused" : "running");
      }}
    >
      <span aria-hidden="true">{paused || reduced ? "▷" : "Ⅱ"}</span>
      <span>
        {reduced ? "Motion reduced" : paused ? "Play motion" : "Pause motion"}
      </span>
    </button>
  );
}
export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => {
    const legacy = () => {
      if (pathname !== "/") return;
      const id = location.hash.slice(1);
      if (["info", "about", "contact"].includes(id))
        router.replace(id === "contact" ? "/contact" : "/info");
      else if (
        id === "work" ||
        workGroups.some((g) => g.id === id || g.items.some((i) => i.id === id))
      )
        router.replace("/work" + location.hash);
    };
    legacy();
    window.addEventListener("hashchange", legacy);
    return () => window.removeEventListener("hashchange", legacy);
  }, [pathname, router]);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    const sync = () =>
      setDark(
        document.documentElement.dataset.theme
          ? document.documentElement.dataset.theme === "dark"
          : media.matches,
      );
    sync();
    media.addEventListener("change", sync);

    return () => {
      media.removeEventListener("change", sync);
    };
  }, []);
  return (
    <header className="rail">
      <Link href="/" className="brand" aria-label="Abraham Belayneh, home">
        <svg
          width="48"
          height="40"
          viewBox="0 0 48 40"
          aria-hidden="true"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M2 34V16L13 5h7v29h-5v-9H7v9zm5-14h8V11l-8 8zm18-15h12l7 6v7l-4 3 5 4v4l-6 5H25zm5 5v9h6l3-3v-3l-4-3zm0 14v5h7l3-2-4-3z"
          />
        </svg>
        <span>Abraham Belayneh</span>
      </Link>
      <nav aria-label="Primary">
        {sections.map((n) => {
          const href = n === "Home" ? "/" : "/" + n.toLowerCase();
          return (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
            >
              {n}
            </Link>
          );
        })}
      </nav>
      <div className="rail-foot">
        <span>San Francisco</span>
        <MotionControl />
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
      </div>
    </header>
  );
}
