import { ArrowUpRight, Star } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { Section } from "./Section";
import { card, ghostButton } from "./styles";

const languageColor: Record<string, string> = {
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34f26",
  CSS: "#563d7c",
};

export function OpenSource() {
  return (
    <Section id="open-source" title="Open Source">
      <div className={`${card} overflow-hidden`}>
        <ul className="divide-y divide-white/[0.06]">
          {portfolio.openSource.map((repo) => {
            const color = languageColor[repo.language] ?? "#8b8b8b";

            const row = (
                <>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-white">{repo.name}</span>
                    <span className="mt-1 block text-pretty text-[13px] leading-relaxed text-neutral-400">
                      {repo.description}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-3 text-[11px] text-neutral-500 sm:pt-0.5">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: color }}
                        aria-hidden
                      />
                      {repo.language}
                    </span>
                    {typeof repo.stars === "number" ? (
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3" aria-hidden />
                        {repo.stars}
                      </span>
                    ) : null}
                  </span>
                </>
            );

            return (
              <li key={repo.name}>
                {repo.url ? (
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex flex-col gap-2 px-3.5 py-3 transition-colors hover:bg-white/[0.03] sm:flex-row sm:items-start sm:justify-between"
                  >
                    {row}
                  </a>
                ) : (
                  <div className="flex flex-col gap-2 px-3.5 py-3 sm:flex-row sm:items-start sm:justify-between">
                    {row}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {portfolio.socials.github ? (
        <div className="mt-3 flex justify-center">
          <a
            href={portfolio.socials.github}
            target="_blank"
            rel="noreferrer noopener"
            className={ghostButton}
          >
            View all
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
        </div>
      ) : null}
    </Section>
  );
}
