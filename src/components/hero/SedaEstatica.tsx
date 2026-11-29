/** Alternativa 2D da escultura: fitas de seda em SVG com gradientes acetinados e respiração lenta. */
export function SedaEstatica({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="seda-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e6db" />
          <stop offset="0.45" stopColor="#e2c4b2" />
          <stop offset="0.55" stopColor="#fff6ef" />
          <stop offset="1" stopColor="#c9a690" />
        </linearGradient>
        <linearGradient id="seda-b" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d7b8a8" stopOpacity="0.2" />
          <stop offset="0.5" stopColor="#f3dfd2" stopOpacity="0.7" />
          <stop offset="1" stopColor="#c6a58d" stopOpacity="0.15" />
        </linearGradient>
        <filter id="seda-blur">
          <feGaussianBlur stdDeviation="0.6" />
        </filter>
      </defs>
      <g className="motion-safe:animate-[respirar_9s_ease-in-out_infinite]" style={{ transformOrigin: "300px 300px" }}>
        <path
          d="M-20 470 C 120 300, 230 520, 330 330 S 520 120, 640 170 L 640 215 C 520 170, 420 370, 330 395 S 140 380, -20 520 Z"
          fill="url(#seda-a)"
          filter="url(#seda-blur)"
        />
        <path
          d="M-20 400 C 160 260, 260 420, 360 270 S 560 90, 640 110 L 640 128 C 560 112, 440 300, 360 300 S 150 300, -20 425 Z"
          fill="url(#seda-b)"
        />
      </g>
    </svg>
  );
}
