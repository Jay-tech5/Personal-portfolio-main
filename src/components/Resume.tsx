import { ArrowLeft, Download } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { ghostButton, sectionSurface } from "./styles";

export function Resume() {
  return (
    <article className={`resume-sheet ${sectionSurface}`}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <a href="#profile" className={ghostButton}>
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
          Back to portfolio
        </a>
        <button type="button" className={ghostButton} onClick={() => window.print()}>
          <Download className="h-3.5 w-3.5" aria-hidden />
          Save as PDF
        </button>
      </div>

      <header className="border-b border-white/[0.08] pb-4">
        <h1 className="text-[26px] font-semibold tracking-tight text-white">{portfolio.name}</h1>
        <p className="mt-1 text-sm text-neutral-400">{portfolio.role}</p>
        {portfolio.socials.email || portfolio.socials.github || portfolio.socials.linkedin ? (
          <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-neutral-400">
            {portfolio.socials.email ? (
              <a className="hover:text-white" href={`mailto:${portfolio.socials.email}`}>
                {portfolio.socials.email}
              </a>
            ) : null}
            {portfolio.socials.github ? (
              <a className="hover:text-white" href={portfolio.socials.github}>
                {portfolio.socials.github.replace(/^https?:\/\//, "")}
              </a>
            ) : null}
            {portfolio.socials.linkedin ? (
              <a className="hover:text-white" href={portfolio.socials.linkedin}>
                {portfolio.socials.linkedin.replace(/^https?:\/\//, "")}
              </a>
            ) : null}
          </p>
        ) : null}
      </header>

      <section className="mt-6" aria-labelledby="resume-summary">
        <h2 id="resume-summary" className="text-sm font-semibold text-white">
          Summary
        </h2>
        <p className="mt-2 text-pretty text-[13px] leading-relaxed text-neutral-300">{portfolio.bio}</p>
      </section>

      <section className="mt-6" aria-labelledby="resume-skills">
        <h2 id="resume-skills" className="text-sm font-semibold text-white">
          Skills
        </h2>
        <ul className="mt-2 space-y-1.5">
          {portfolio.skills.map((group) => (
            <li key={group.category} className="text-[13px] leading-relaxed text-neutral-300">
              <span className="font-medium text-white">{group.category}: </span>
              {group.items.join(", ")}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6" aria-labelledby="resume-experience">
        <h2 id="resume-experience" className="text-sm font-semibold text-white">
          Experience
        </h2>
        <ul className="mt-3 space-y-4">
          {portfolio.experience.map((item) => (
            <li key={item.id}>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-sm font-medium text-white">
                  {item.title}
                  <span className="font-normal text-neutral-400"> · {item.company}</span>
                </h3>
                <p className="text-[12px] text-neutral-500">{item.duration}</p>
              </div>
              <p className="text-[12px] text-neutral-500">
                {item.employmentType} · {item.location}
              </p>
              {item.highlight ? (
                <p className="mt-1 text-[13px] font-medium text-white">{item.highlight}</p>
              ) : null}
              {item.description ? (
                <p className="mt-1 text-[13px] leading-relaxed text-neutral-300">{item.description}</p>
              ) : null}
              {item.responsibilities.length > 0 ? (
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-neutral-400">
                  {item.responsibilities.map((responsibility) => (
                    <li key={responsibility}>{responsibility}</li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6" aria-labelledby="resume-projects">
        <h2 id="resume-projects" className="text-sm font-semibold text-white">
          Projects
        </h2>
        <ul className="mt-3 space-y-3">
          {portfolio.projects.map((project) => (
            <li key={project.id}>
              <h3 className="text-sm font-medium text-white">{project.name}</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-neutral-300">{project.description}</p>
              <p className="mt-1 text-[12px] text-neutral-500">{project.technologies.join(" · ")}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
