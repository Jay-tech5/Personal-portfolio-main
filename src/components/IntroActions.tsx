import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import {
  Briefcase,
  Code2,
  FolderGit2,
  FolderOpen,
  Home,
  Mail,
  Search,
  type LucideIcon,
} from "lucide-react";
import { MusicToggle } from "./MusicToggle";
import { ThemeToggle } from "./ThemeToggle";

interface CommandItem {
  group: "Navigation" | "Sections";
  id: string;
  label: string;
  icon: LucideIcon;
}

const commands: CommandItem[] = [
  { group: "Navigation", id: "profile", label: "Home", icon: Home },
  { group: "Navigation", id: "projects", label: "All Projects", icon: FolderOpen },
  { group: "Navigation", id: "experience", label: "All Experience", icon: Briefcase },
  { group: "Navigation", id: "open-source", label: "Open Source", icon: FolderGit2 },
  { group: "Sections", id: "skills", label: "Skills", icon: Code2 },
  { group: "Sections", id: "contact", label: "Contact", icon: Mail },
];

const groups = ["Navigation", "Sections"] as const;

export function IntroActions() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const results = useMemo(() => {
    const text = query.trim().toLowerCase();
    if (!text) return commands;
    return commands.filter((item) => item.label.toLowerCase().includes(text));
  }, [query]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
        setQuery("");
        setActive(0);
      }
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        setQuery("");
        setActive(0);
        triggerRef.current?.focus({ preventScroll: true });
      }
    }

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function close(restoreFocus = true) {
    setOpen(false);
    setQuery("");
    setActive(0);
    if (restoreFocus) triggerRef.current?.focus({ preventScroll: true });
  }

  function go(id: string) {
    document.body.style.overflow = "";
    close(false);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
      const nextHash = `#${id}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, "", nextHash);
      }
    });
  }

  function trapFocus(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab") return;
    const dialog = event.currentTarget;
    const focusable = Array.from(
      dialog.querySelectorAll<HTMLElement>("button, input, a, [tabindex]:not([tabindex='-1'])"),
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function onSearchKey(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => Math.min(index + 1, Math.max(results.length - 1, 0)));
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => Math.max(index - 1, 0));
    }
    if (event.key === "Enter" && results[active]) {
      event.preventDefault();
      go(results[active].id);
    }
    if (event.key === "Escape") close();
  }

  return (
    <div className="relative flex shrink-0 items-center gap-2">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="command-panel"
        onClick={() => {
          setOpen((current) => !current);
          setQuery("");
          setActive(0);
        }}
        className="intro-action inline-flex h-8 items-center gap-1 rounded-full border px-2.5 text-xs font-medium"
      >
        <span aria-hidden>⌘</span>K
      </button>
      <MusicToggle />
      <ThemeToggle />
      {open ? (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/50 px-4 pt-[14vh]"
          onClick={() => close()}
        >
          <div
            id="command-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            className="w-full max-w-md overflow-hidden rounded-xl border border-white/10 bg-[#141414] text-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={trapFocus}
          >
            <div className="flex items-center gap-2 px-3">
              <Search className="h-4 w-4 shrink-0 text-neutral-400" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActive(0);
                }}
                onKeyDown={onSearchKey}
                placeholder="Type a command or search..."
                className="command-search h-11 w-full border-0 bg-transparent text-base text-white shadow-none outline-none ring-0 placeholder:text-neutral-500"
              />
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {results.length === 0 ? (
                <p className="px-2 py-6 text-center text-sm text-neutral-400">No matching sections.</p>
              ) : (
                groups.map((group) => {
                  const items = results.filter((item) => item.group === group);
                  if (items.length === 0) return null;
                  return (
                    <div key={group} className="mb-2">
                      <p className="px-2 py-1.5 text-[11px] font-medium tracking-wide text-neutral-500">
                        {group.toUpperCase()}
                      </p>
                      <ul>
                        {items.map((item) => {
                          const index = results.indexOf(item);
                          const Icon = item.icon;
                          const selected = index === active;
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm ${
                                  selected ? "bg-white/10" : "hover:bg-white/[0.06]"
                                }`}
                                onMouseEnter={() => setActive(index)}
                                onClick={() => go(item.id)}
                              >
                                <Icon className="h-4 w-4 text-neutral-400" aria-hidden />
                                {item.label}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
