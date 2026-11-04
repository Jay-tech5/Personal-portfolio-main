import { useEffect, useState } from "react";
import { ImagePlus } from "lucide-react";
import { portfolio, type ExperienceItem } from "../data/portfolio";
import { Section } from "./Section";
import { TechBadge } from "./TechBadge";
import { card } from "./styles";

const storageKey = (id: string) => `experience-logo-${id}`;

function loadLogos() {
  const saved: Record<string, string> = {};
  try {
    for (const item of portfolio.experience) {
      const value = localStorage.getItem(storageKey(item.id));
      if (value?.startsWith("data:image/")) saved[item.id] = value;
    }
  } catch {
    return saved;
  }
  return saved;
}

function readLogo(file: File) {
  if (!file.type.startsWith("image/")) {
    return Promise.reject(new Error("Choose an image file."));
  }
  if (file.size > 8 * 1024 * 1024) {
    return Promise.reject(new Error("Use an image smaller than 8 MB."));
  }

  return new Promise<string>((resolve, reject) => {
    const image = new Image();
    const url = URL.createObjectURL(file);
    image.onload = () => {
      const longest = Math.max(image.width, image.height);
      if (!longest) {
        URL.revokeObjectURL(url);
        reject(new Error("Could not read that image."));
        return;
      }
      const scale = Math.min(1, 128 / longest);
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const context = canvas.getContext("2d");
      if (!context) {
        URL.revokeObjectURL(url);
        reject(new Error("Could not read that image."));
        return;
      }
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/png"));
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read that image."));
    };
    image.src = url;
  });
}

function Logo({
  item,
  src,
  onUpload,
  onRemove,
}: {
  item: ExperienceItem;
  src?: string;
  onUpload: (file: File) => void;
  onRemove: () => void;
}) {
  const mark = item.company.slice(0, 1).toUpperCase();

  return (
    <div className="flex shrink-0 flex-col items-center gap-1.5">
      <label className="group relative h-11 w-11 cursor-pointer overflow-hidden rounded-lg border border-white/10 bg-[#1a1a1a]">
        {src ? (
          <img src={src} alt="" className="h-full w-full object-cover" onError={onRemove} />
        ) : (
          <span className="keep-light flex h-full w-full items-center justify-center text-sm font-semibold text-white">
            {mark}
          </span>
        )}
        <span className="keep-light absolute inset-0 flex items-center justify-center bg-black/55 text-white opacity-0 transition-opacity group-hover:opacity-100">
          <ImagePlus className="h-4 w-4" aria-hidden />
        </span>
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          aria-label={`Upload logo for ${item.company}`}
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) onUpload(file);
            event.target.value = "";
          }}
        />
      </label>
    </div>
  );
}

export function Experience() {
  const [logos, setLogos] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setLogos(loadLogos());
  }, []);

  function onRemove(id: string) {
    try {
      localStorage.removeItem(storageKey(id));
    } catch {
      /* Storage can be blocked; still drop the broken preview. */
    }
    setLogos((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  }

  async function onUpload(id: string, file: File) {
    try {
      const url = await readLogo(file);
      try {
        localStorage.setItem(storageKey(id), url);
      } catch {
        setNotice("This browser blocked saving the logo. The preview was not stored.");
        return;
      }
      setLogos((current) => ({ ...current, [id]: url }));
      setNotice("");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not save that logo.");
    }
  }

  return (
    <Section id="experience" title="Experience">
      <ul id="experience-list" className="space-y-2.5">
        {portfolio.experience.map((item) => (
          <li key={item.id}>
            <article className={`${card} p-3.5`}>
              <div className="flex gap-3">
                <Logo
                  item={item}
                  src={logos[item.id]}
                  onUpload={(file) => onUpload(item.id, file)}
                  onRemove={() => onRemove(item.id)}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                      <p className="text-[13px] text-neutral-300">
                        {item.company}
                        <span className="text-neutral-500"> · {item.employmentType}</span>
                      </p>
                    </div>
                    {item.current ? (
                      <span className="shrink-0 rounded-md bg-sky-400/15 px-2 py-0.5 text-[11px] font-medium text-sky-300">
                        Present
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-[12px] text-neutral-500">{item.duration}</p>
                  <p className="text-[12px] text-neutral-500">{item.location}</p>
                  {item.highlight ? (
                    <p className="mt-3 text-[13px] font-medium text-white">{item.highlight}</p>
                  ) : null}
                  {item.description ? (
                    <p className="mt-1 text-pretty text-[13px] leading-relaxed text-neutral-400">
                      {item.description}
                    </p>
                  ) : null}
                  {item.technologies.length > 0 ? (
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {item.technologies.map((technology) => (
                        <li key={technology}>
                          <TechBadge label={technology} />
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
      {notice ? (
        <p className="mt-2 text-xs text-rose-300" role="status">
          {notice}
        </p>
      ) : null}
    </Section>
  );
}
