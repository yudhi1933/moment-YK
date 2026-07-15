// components/PawPrints.tsx
// Ambient, decorative paw-print motif used sparingly across pages.
// Purely decorative -> aria-hidden, and respects prefers-reduced-motion (see globals.css).

const PAW_POSITIONS = [
  { top: "8%", left: "6%", size: 28, delay: "0s", variant: "float" },
  { top: "18%", left: "88%", size: 22, delay: "1.2s", variant: "float-slow" },
  { top: "62%", left: "3%", size: 18, delay: "2.1s", variant: "float-slow" },
  { top: "78%", left: "92%", size: 26, delay: "0.6s", variant: "float" },
  { top: "40%", left: "94%", size: 16, delay: "1.8s", variant: "float" },
  { top: "88%", left: "20%", size: 20, delay: "0.3s", variant: "float-slow" },
];

function PawIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="32" cy="40" rx="14" ry="12" fill="currentColor" />
      <ellipse cx="14" cy="24" rx="6.5" ry="8" fill="currentColor" />
      <ellipse cx="27" cy="14" rx="6.5" ry="8.5" fill="currentColor" />
      <ellipse cx="41" cy="14" rx="6.5" ry="8.5" fill="currentColor" />
      <ellipse cx="52" cy="26" rx="6" ry="7.5" fill="currentColor" />
    </svg>
  );
}

export default function PawPrints() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden text-rose/25"
    >
      {PAW_POSITIONS.map((p, i) => (
        <div
          key={i}
          className={`absolute ${
            p.variant === "float" ? "animate-float" : "animate-float-slow"
          }`}
          style={{ top: p.top, left: p.left, animationDelay: p.delay }}
        >
          <PawIcon size={p.size} />
        </div>
      ))}
    </div>
  );
}
