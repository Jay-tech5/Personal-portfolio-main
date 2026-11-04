export function BannerArt() {
  return (
    <svg
      viewBox="0 0 1200 480"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden
    >
      <defs>
        <linearGradient id="fallback-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070b14" />
          <stop offset="55%" stopColor="#10141c" />
          <stop offset="100%" stopColor="#0d0d0d" />
        </linearGradient>
        <radialGradient id="fallback-moon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff6dd" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fff6dd" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="480" fill="url(#fallback-sky)" />
      <circle cx="860" cy="120" r="150" fill="url(#fallback-moon)" />
      <circle cx="860" cy="118" r="42" fill="#f4f0e6" />
      <path
        d="M0 300 C180 280 260 210 420 230 C620 254 700 180 900 200 C1040 214 1120 250 1200 230 L1200 480 L0 480 Z"
        fill="#121722"
      />
      <path
        d="M0 360 C200 340 280 290 420 310 C600 336 760 280 960 310 C1080 326 1140 350 1200 340 L1200 480 L0 480 Z"
        fill="#07080c"
      />
      <g fill="#05060a" transform="translate(300 236)">
        <circle cx="16" cy="12" r="8" />
        <path d="M6 24c-2 16-4 34 2 52h6l2-24 4 24h8l4-24 2 24h6c6-20 2-38-4-52-6 6-14 8-22 8s-14-4-22-8z" />
      </g>
    </svg>
  );
}
