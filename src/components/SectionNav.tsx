import { useEffect, useState } from "react";
import { MusicToggle } from "./MusicToggle";
import { ThemeToggle } from "./ThemeToggle";
import {
  Briefcase,
  Code2,
  FolderGit2,
  Home,
  LayoutGrid,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

const items: NavItem[] = [
  { id: "profile", label: "Profile", icon: Home },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "open-source", label: "Open source", icon: FolderGit2 },
  { id: "projects", label: "Projects", icon: LayoutGrid },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "contact", label: "Contact", icon: MessageCircle },
];

function currentSection() {
  const bottomGap = 4;
  const canScroll = document.documentElement.scrollHeight > window.innerHeight + bottomGap;
  const atBottom =
    canScroll &&
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - bottomGap;

  if (atBottom) return items[items.length - 1].id;

  const marker = window.innerHeight * 0.32;
  let active = items[0].id;

  for (const item of items) {
    const section = document.getElementById(item.id);
    if (!section) continue;
    if (section.getBoundingClientRect().top <= marker) active = item.id;
  }

  return active;
}

export function SectionNav() {
  const [active, setActive] = useState(items[0].id);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setActive(currentSection());
      setScrolled(window.scrollY > 140);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="fixed z-40 print:hidden bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 min-[1100px]:bottom-auto min-[1100px]:left-auto min-[1100px]:right-[max(1rem,calc((100%-760px)/2-4.25rem))] min-[1100px]:top-1/2 min-[1100px]:translate-x-0 min-[1100px]:-translate-y-1/2">
    <div className="relative">
    <nav
      aria-label="Sections"
      className="flex items-center gap-1 rounded-full border border-white/10 bg-[#1a1a1a]/95 p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md min-[1100px]:flex-col"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = active === item.id;

        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-label={item.label}
            aria-current={isActive ? "true" : undefined}
            className="group relative flex h-10 w-10 items-center justify-center rounded-full"
          >
            <span
              aria-hidden
              className={`pointer-events-none absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_4px_14px_rgba(0,0,0,0.25)] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                isActive
                  ? "scale-100"
                  : "scale-0 group-hover:scale-100 group-focus-visible:scale-100"
              }`}
            />
            <Icon
              aria-hidden
              strokeWidth={1.75}
              className={`relative z-10 h-[18px] w-[18px] transition-all duration-200 ease-out ${
                isActive
                  ? "scale-105 text-neutral-950"
                  : "text-neutral-300 group-hover:scale-110 group-hover:text-neutral-950 group-focus-visible:scale-110 group-focus-visible:text-neutral-950"
              }`}
            />
            <span
              aria-hidden
              className="pointer-events-none absolute z-20 whitespace-nowrap rounded-md border border-white/10 bg-[#141414] px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-[0_8px_20px_rgba(0,0,0,0.45)] transition-all duration-200 bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 min-[1100px]:bottom-auto min-[1100px]:left-auto min-[1100px]:right-full min-[1100px]:top-1/2 min-[1100px]:mb-0 min-[1100px]:mr-2.5 min-[1100px]:translate-x-1 min-[1100px]:-translate-y-1/2 min-[1100px]:group-hover:translate-x-0 min-[1100px]:group-focus-visible:translate-x-0"
            >
              {item.label}
            </span>
          </a>
        );
      })}
    </nav>
      <div
        className={`absolute left-full top-1/2 ml-2 -translate-y-1/2 transition-opacity duration-300 min-[1100px]:left-1/2 min-[1100px]:top-full min-[1100px]:ml-0 min-[1100px]:mt-2 min-[1100px]:-translate-x-1/2 min-[1100px]:translate-y-0 ${
          scrolled ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!scrolled}
      >
        <div className="flex flex-col gap-2">
          <MusicToggle dock tabIndex={scrolled ? 0 : -1} />
          <ThemeToggle dock tabIndex={scrolled ? 0 : -1} />
        </div>
      </div>
    </div>
    </div>
  );
}
