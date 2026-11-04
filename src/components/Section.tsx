import type { ReactNode } from "react";
import { sectionSurface } from "./styles";

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="mt-10 scroll-mt-6">
      <h2
        id={`${id}-heading`}
        className="mb-4 text-[2rem] font-bold leading-none tracking-tight text-white sm:text-4xl"
      >
        {title}
      </h2>
      <div className={sectionSurface}>{children}</div>
    </section>
  );
}
