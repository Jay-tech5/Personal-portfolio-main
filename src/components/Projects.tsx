import { ArrowUpRight, Github, type LucideIcon } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { ProjectVisual } from "./ProjectVisual";
import { Section } from "./Section";
import { TechBadge } from "./TechBadge";
import { card } from "./styles";

function ProjectLink({
  href,
  label,
  icon: Icon,
}: {
  href: string;
  label: string;
  icon: LucideIcon;
}) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      className="inline-flex items-center gap-1 text-[12px] font-medium text-neutral-300 transition-colors hover:text-white"
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden />
      {label}
    </a>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2">
        {portfolio.projects.map((project) => (
          <li key={project.id} className="h-full">
            <article
              className={`${card} group flex h-full flex-col overflow-hidden transition-colors hover:border-white/[0.16]`}
            >
              <div className="aspect-[16/10] shrink-0 overflow-hidden border-b border-white/[0.06] bg-[#101114]">
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ProjectVisual id={project.id} />
                  )}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-3.5">
                <h3 className="text-sm font-medium leading-snug text-white">{project.name}</h3>
                <p className="mt-1.5 text-pretty text-[13px] leading-relaxed text-neutral-400">
                  {project.description}
                </p>
                <div className="mt-auto pt-3">
                  <ul className="flex flex-wrap gap-1.5">
                    {project.technologies.map((technology) => (
                      <li key={technology}>
                        <TechBadge label={technology} />
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex min-h-5 flex-wrap items-center gap-3">
                    {project.github ? (
                      <ProjectLink href={project.github} label="GitHub" icon={Github} />
                    ) : null}
                    {project.live ? (
                      <ProjectLink href={project.live} label="Live demo" icon={ArrowUpRight} />
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
