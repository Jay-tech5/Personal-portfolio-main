import { portfolio } from "../data/portfolio";
import { Section } from "./Section";
import { TechBadge } from "./TechBadge";
import { card } from "./styles";

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className={`${card} divide-y divide-white/[0.06] px-3.5`}>
        {portfolio.skills.map((group) => (
          <div
            key={group.category}
            className="grid gap-2 py-3.5 sm:grid-cols-[108px_1fr] sm:items-center"
          >
            <h3 className="text-xs font-medium text-neutral-500">{group.category}</h3>
            <ul className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <li key={item}>
                  <TechBadge label={item} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
