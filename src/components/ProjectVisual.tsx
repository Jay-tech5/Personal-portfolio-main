import type { ReactNode } from "react";

function Frame({
  id,
  accent,
  children,
}: {
  id: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id={`${id}-glow`} cx="80%" cy="0%" r="65%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.22" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="400" fill="#101114" />
      <rect width="640" height="400" fill={`url(#${id}-glow)`} />
      {children}
    </svg>
  );
}

function StoreVisual() {
  return (
    <Frame id="ecommerce" accent="#34d399">
      <rect x="28" y="24" width="584" height="40" rx="10" fill="#171b19" />
      <rect x="46" y="38" width="84" height="12" rx="6" fill="#2a3330" />
      <rect x="470" y="34" width="118" height="20" rx="10" fill="#34d399" />
      <rect x="28" y="80" width="372" height="220" rx="14" fill="#171b19" />
      <rect x="48" y="100" width="150" height="180" rx="12" fill="#101614" />
      <circle cx="123" cy="168" r="36" fill="#24312b" />
      <circle cx="123" cy="168" r="18" fill="#34d399" opacity="0.85" />
      <rect x="216" y="118" width="150" height="12" rx="6" fill="#31403a" />
      <rect x="216" y="142" width="110" height="10" rx="5" fill="#24302b" />
      <rect x="216" y="164" width="86" height="10" rx="5" fill="#24302b" />
      <rect x="216" y="200" width="72" height="22" rx="8" fill="#34d399" />
      <rect x="416" y="80" width="196" height="104" rx="14" fill="#171b19" />
      <rect x="432" y="96" width="72" height="72" rx="10" fill="#101614" />
      <rect x="516" y="112" width="76" height="10" rx="5" fill="#31403a" />
      <rect x="516" y="132" width="52" height="8" rx="4" fill="#24302b" />
      <rect x="416" y="196" width="196" height="104" rx="14" fill="#171b19" />
      <rect x="432" y="212" width="72" height="72" rx="10" fill="#101614" />
      <rect x="516" y="228" width="76" height="10" rx="5" fill="#31403a" />
      <rect x="516" y="248" width="52" height="8" rx="4" fill="#24302b" />
      <rect x="28" y="316" width="188" height="60" rx="12" fill="#171b19" />
      <rect x="226" y="316" width="188" height="60" rx="12" fill="#171b19" />
      <rect x="424" y="316" width="188" height="60" rx="12" fill="#171b19" />
    </Frame>
  );
}

function ChatVisual() {
  return (
    <Frame id="chat" accent="#38bdf8">
      <rect width="210" height="400" fill="#14181d" />
      <rect x="20" y="24" width="120" height="12" rx="6" fill="#2a3440" />
      {[0, 1, 2, 3, 4].map((row) => (
        <g key={row} transform={`translate(0 ${68 + row * 58})`}>
          <circle cx="36" cy="18" r="14" fill="#1e2832" />
          <rect x="60" y="8" width="110" height="8" rx="4" fill="#2c3844" />
          <rect x="60" y="24" width="78" height="7" rx="3.5" fill="#222b34" />
        </g>
      ))}
      <rect x="234" y="36" width="168" height="36" rx="12" fill="#1c2833" />
      <rect x="250" y="50" width="92" height="8" rx="4" fill="#314556" />
      <rect x="360" y="88" width="220" height="36" rx="12" fill="#163246" />
      <rect x="376" y="102" width="120" height="8" rx="4" fill="#8fd4fb" opacity="0.9" />
      <rect x="234" y="140" width="200" height="52" rx="12" fill="#1c2833" />
      <rect x="250" y="156" width="150" height="8" rx="4" fill="#314556" />
      <rect x="250" y="172" width="96" height="8" rx="4" fill="#283846" />
      <rect x="390" y="208" width="190" height="36" rx="12" fill="#163246" />
      <rect x="406" y="222" width="110" height="8" rx="4" fill="#8fd4fb" opacity="0.9" />
      <rect x="234" y="328" width="378" height="44" rx="12" fill="#1a2128" />
      <rect x="252" y="344" width="140" height="10" rx="5" fill="#2a3540" />
      <circle cx="582" cy="350" r="12" fill="#38bdf8" />
    </Frame>
  );
}

function TaskVisual() {
  const columns = [
    { x: 24, dot: "#f87171", cards: 3 },
    { x: 226, dot: "#fbbf24", cards: 2 },
    { x: 428, dot: "#34d399", cards: 3 },
  ];

  return (
    <Frame id="tasks" accent="#fbbf24">
      {columns.map((column) => (
        <g key={column.x}>
          <rect x={column.x} y="24" width="188" height="352" rx="14" fill="#171717" />
          <circle cx={column.x + 22} cy="46" r="5" fill={column.dot} />
          <rect x={column.x + 36} y="40" width="78" height="10" rx="5" fill="#333333" />
          {Array.from({ length: column.cards }, (_, index) => (
            <g key={index} transform={`translate(0 ${index * 96})`}>
              <rect x={column.x + 14} y="68" width="160" height="82" rx="10" fill="#101010" />
              <rect x={column.x + 28} y="84" width="104" height="8" rx="4" fill="#3a3a3a" />
              <rect x={column.x + 28} y="100" width="76" height="7" rx="3.5" fill="#2a2a2a" />
              <circle cx={column.x + 36} cy="128" r="5" fill={column.dot} />
              <rect x={column.x + 50} y="124" width="46" height="8" rx="4" fill="#2e2e2e" />
            </g>
          ))}
        </g>
      ))}
    </Frame>
  );
}

function JobVisual() {
  return (
    <Frame id="jobs" accent="#a78bfa">
      <rect x="28" y="24" width="584" height="44" rx="12" fill="#19181f" />
      <circle cx="54" cy="46" r="8" fill="#2e2a3d" />
      <rect x="74" y="40" width="180" height="12" rx="6" fill="#322e40" />
      <rect x="500" y="34" width="88" height="24" rx="8" fill="#a78bfa" />
      {[0, 1, 2, 3].map((row) => (
        <g key={row} transform={`translate(0 ${row * 76})`}>
          <rect x="28" y="86" width="584" height="64" rx="12" fill="#17161c" />
          <rect x="46" y="102" width="36" height="32" rx="8" fill="#241f33" />
          <rect x="98" y="104" width="180" height="10" rx="5" fill="#3a3450" />
          <rect x="98" y="122" width="120" height="8" rx="4" fill="#2a2636" />
          <rect x="500" y="106" width="86" height="24" rx="8" fill="#2a243c" />
        </g>
      ))}
    </Frame>
  );
}

export function ProjectVisual({ id }: { id: string }) {
  if (id === "chat") return <ChatVisual />;
  if (id === "tasks") return <TaskVisual />;
  if (id === "jobs") return <JobVisual />;
  return <StoreVisual />;
}
