import { useEffect, useState } from "react";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Hero } from "./components/Hero";
import { OpenSource } from "./components/OpenSource";
import { Projects } from "./components/Projects";
import { Resume } from "./components/Resume";
import { SectionNav } from "./components/SectionNav";
import { Skills } from "./components/Skills";
import { portfolio } from "./data/portfolio";

function isResumeHash() {
  return window.location.hash === "#resume";
}

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(isResumeHash);
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const sync = () => {
      setResumeOpen(isResumeHash());
      setHash(window.location.hash);
    };
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  useEffect(() => {
    document.title = resumeOpen
      ? `${portfolio.name} — Resume`
      : `${portfolio.name} — ${portfolio.role}`;
    if (resumeOpen) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return;
    }

    const id = hash.slice(1);
    const section = id ? document.getElementById(id) : null;
    if (!section) return;

    const frame = window.requestAnimationFrame(() => {
      section.scrollIntoView({ behavior: "auto", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [hash, resumeOpen]);

  return (
    <div className="min-h-screen bg-transparent pb-28 text-white min-[1100px]:pb-0">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:text-black"
      >
        Skip to content
      </a>
      {!resumeOpen ? <SectionNav /> : null}
      <main
        id="content"
        className={`relative mx-auto w-full max-w-[760px] px-4 before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:w-px before:bg-white/[0.08] after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:w-px after:bg-white/[0.08] sm:px-6 ${
          resumeOpen ? "py-6 sm:py-10" : "pb-6 sm:pb-10"
        }`}
      >
        {resumeOpen ? (
          <Resume />
        ) : (
          <>
            <Hero />
            <Experience />
            <OpenSource />
            <Projects />
            <Skills />
            <Contact />
            <footer className="mt-12 border-t border-white/[0.06] py-6 text-center text-xs text-neutral-500">
              <p>
                © {new Date().getFullYear()} {portfolio.name}
              </p>
            </footer>
          </>
        )}
      </main>
    </div>
  );
}
