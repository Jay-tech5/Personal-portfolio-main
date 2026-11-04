import { useState } from "react";
import { FileText, Github, Linkedin, Mail, type LucideIcon } from "lucide-react";
import { Avatar } from "./Avatar";
import { BannerArt } from "./Banner";
import { TechBadge } from "./TechBadge";
import { portfolio, profileLinks, type ProfileLink } from "../data/portfolio";
import { IntroActions } from "./IntroActions";
import { ghostButton } from "./styles";

const icons: Record<ProfileLink["icon"], LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
  resume: FileText,
};

function linkProps(href: string) {
  if (href.startsWith("http")) {
    return { target: "_blank", rel: "noreferrer noopener" } as const;
  }

  if (href.endsWith(".pdf")) {
    return { download: true } as const;
  }

  return {};
}

export function Hero() {
  const [bannerFailed, setBannerFailed] = useState(false);
  const showPhoto = Boolean(portfolio.banner) && !bannerFailed;

  return (
    <header id="profile" className="scroll-mt-6 rounded-b-2xl border border-t-0 border-white/[0.08] bg-black px-4 pb-5 pt-0 sm:px-5">
      <div className="relative -mx-4 h-[200px] overflow-hidden sm:-mx-5 sm:h-[250px]">
        {showPhoto ? (
          <img
            src={portfolio.banner}
            alt=""
            width={1280}
            height={720}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center"
            onError={() => setBannerFailed(true)}
          />
        ) : (
          <BannerArt />
        )}
        <div className="banner-grain" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#000_0%,rgba(0,0,0,0.25)_16%,transparent_42%)]" />
      </div>

      <div className="px-0.5">
        <div className="relative z-10 -mt-10 h-[72px] w-[72px] overflow-hidden rounded-lg border-4 border-black bg-[#1a1a1a] shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
          <Avatar name={portfolio.name} src={portfolio.avatar || undefined} />
        </div>

        <div className="mt-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-balance text-[22px] font-semibold tracking-tight text-white">
              {portfolio.name}
            </h1>
            <p className="mt-0.5 text-[13px] text-neutral-400">{portfolio.role}</p>
          </div>
          <IntroActions />
        </div>

        <p className="mt-3 max-w-[65ch] text-pretty text-sm leading-relaxed text-neutral-300">
          {portfolio.bio}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {profileLinks().map((link) => {
            const Icon = icons[link.icon];
            return (
              <a key={link.label} href={link.href} className={ghostButton} {...linkProps(link.href)}>
                <Icon className="h-3.5 w-3.5" aria-hidden />
                {link.label}
              </a>
            );
          })}
        </div>

        <ul className="mt-3.5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {portfolio.highlights.map((item) => (
            <li key={item}>
              <TechBadge label={item} />
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
