// components/CatMascot.tsx
// Line-art cat peeking illustration. The one bold, memorable signature element
// of the design — everything else stays quiet around it.

export default function CatMascot({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 180"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Kucing sedang mengintip"
    >
      {/* body / head shape peeking from bottom edge */}
      <path
        d="M40 180 C40 100 80 55 130 55 C180 55 220 100 220 180 Z"
        fill="#4A1942"
      />
      {/* ears */}
      <path d="M62 78 L48 30 L92 62 Z" fill="#4A1942" />
      <path d="M198 78 L212 30 L168 62 Z" fill="#4A1942" />
      <path d="M65 68 L57 42 L82 60 Z" fill="#FF6FA5" />
      <path d="M195 68 L203 42 L178 60 Z" fill="#FF6FA5" />

      {/* face patch */}
      <ellipse cx="130" cy="120" rx="62" ry="46" fill="#FFF8F5" />

      {/* eyes (blink animation respects reduced-motion globally) */}
      <g className="origin-center animate-blink" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
        <ellipse cx="108" cy="112" rx="7" ry="10" fill="#33102E" />
      </g>
      <g className="origin-center animate-blink" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
        <ellipse cx="152" cy="112" rx="7" ry="10" fill="#33102E" />
      </g>

      {/* blush */}
      <ellipse cx="90" cy="132" rx="10" ry="6" fill="#FFC6DC" opacity="0.8" />
      <ellipse cx="170" cy="132" rx="10" ry="6" fill="#FFC6DC" opacity="0.8" />

      {/* nose + mouth */}
      <path d="M124 128 L136 128 L130 136 Z" fill="#FF6FA5" />
      <path
        d="M130 136 C130 144 118 148 110 142 M130 136 C130 144 142 148 150 142"
        stroke="#33102E"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* whiskers */}
      <g stroke="#8B5D73" strokeWidth="2" strokeLinecap="round">
        <path d="M58 118 L92 122" />
        <path d="M56 132 L91 132" />
        <path d="M202 118 L168 122" />
        <path d="M204 132 L169 132" />
      </g>

      {/* little gold collar */}
      <path
        d="M96 158 C110 168 150 168 164 158"
        stroke="#E8B23D"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="130" cy="164" r="5" fill="#E8B23D" />
    </svg>
  );
}
