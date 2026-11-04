import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type ThemeName = "dark" | "light";

let pendingTheme: ThemeName | null = null;
let wipeTimer = 0;
let wipeFrame = 0;

function readTheme(): ThemeName {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function commitTheme(next: ThemeName) {
  const root = document.documentElement;
  pendingTheme = null;
  root.dataset.theme = next;
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    "content",
    next === "light" ? "#f4f4f5" : "#0d0d0d",
  );
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* Private mode and blocked storage should still switch the theme. */
  }
  window.dispatchEvent(new Event("portfolio-theme"));
}

function toggleTheme() {
  const root = document.documentElement;
  const base = pendingTheme ?? readTheme();
  const next: ThemeName = base === "light" ? "dark" : "light";
  pendingTheme = next;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.clearTimeout(wipeTimer);
  window.cancelAnimationFrame(wipeFrame);

  if (reduced) {
    root.classList.remove("theme-wipe");
    commitTheme(next);
    return;
  }

  root.style.setProperty("--wipe", next === "light" ? "#f4f4f5" : "#0e0f10");
  root.classList.remove("theme-wipe");
  wipeFrame = window.requestAnimationFrame(() => {
    wipeFrame = window.requestAnimationFrame(() => {
      root.classList.add("theme-wipe");
    });
  });

  wipeTimer = window.setTimeout(() => {
    commitTheme(next);
    window.requestAnimationFrame(() => root.classList.remove("theme-wipe"));
  }, 380);
}

export function ThemeToggle({
  dock = false,
  tabIndex = 0,
}: {
  dock?: boolean;
  tabIndex?: number;
}) {
  const [theme, setTheme] = useState<ThemeName>(readTheme);
  const light = theme === "light";
  const Icon = light ? Sun : Moon;

  useEffect(() => {
    const sync = () => setTheme(readTheme());
    window.addEventListener("portfolio-theme", sync);
    return () => window.removeEventListener("portfolio-theme", sync);
  }, []);

  return (
    <button
      type="button"
      tabIndex={tabIndex}
      aria-hidden={tabIndex < 0 ? true : undefined}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      aria-pressed={light}
      data-theme-toggle=""
      onClick={toggleTheme}
      className={
        dock
          ? "theme-toggle inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#1a1a1a]/95 text-neutral-200 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md"
          : "theme-toggle intro-action inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border"
      }
    >
      <Icon aria-hidden className="h-4 w-4" />
    </button>
  );
}
