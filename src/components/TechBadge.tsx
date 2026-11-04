const techColors: Record<string, string> = {
  "React.js": "#61dafb",
  React: "#61dafb",
  "JavaScript (ES6+)": "#f7df1e",
  JavaScript: "#f7df1e",
  HTML5: "#e34f26",
  CSS3: "#38bdf8",
  "Responsive Design": "#a3e635",
  Python: "#4b8bbe",
  Django: "#44b78b",
  Flask: "#71717a",
  MongoDB: "#4db33d",
  MySQL: "#5b8db8",
  Git: "#f05032",
  GitHub: "#71717a",
  Postman: "#ff6c37",
  "VS Code": "#3b9cff",
  Stripe: "#7a73ff",
  "Socket.IO": "#71717a",
};

export function TechBadge({ label }: { label: string }) {
  const color = techColors[label] ?? "#a3a3a3";

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-[11px] font-medium leading-none text-neutral-200">
      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: color }}
        aria-hidden
      />
      {label}
    </span>
  );
}
