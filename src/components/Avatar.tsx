export function Avatar({ name, src }: { name: string; src?: string }) {
  if (src) {
    return <img src={src} alt="" className="h-full w-full object-cover" />;
  }

  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#1a1a1a]" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_22%,rgba(255,255,255,0.18),transparent_36%),radial-gradient(circle_at_85%_100%,rgba(70,110,100,0.5),transparent_46%)]" />
      <span className="keep-light relative text-[22px] font-semibold tracking-[-0.04em] text-white">
        {initials}
      </span>
    </div>
  );
}
