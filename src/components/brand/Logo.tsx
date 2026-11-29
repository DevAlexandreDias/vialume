/**
 * Logotipo CONCEITUAL proposto pela KODEX.
 * Se a ViaLume tiver logo oficial, substitua este componente pelo arquivo da marca.
 */
type Props = { className?: string; mostrarSimbolo?: boolean; descricao?: boolean; rotulo?: string };

export function SimboloLume({ className = "" }: { className?: string }) {
  // um círculo de pele atravessado por uma via de luz
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className} fill="none">
      <circle cx="20" cy="20" r="18.25" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <path
        d="M6.5 27.5C12 21 19 15.5 33.5 12.5"
        stroke="url(#via)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="33.5" cy="12.5" r="1.6" fill="#C6A58D" />
      <defs>
        <linearGradient id="via" x1="6" y1="28" x2="34" y2="12" gradientUnits="userSpaceOnUse">
          <stop stopColor="currentColor" stopOpacity="0.15" />
          <stop offset="1" stopColor="#C6A58D" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Logo({
  className = "",
  mostrarSimbolo = true,
  descricao = false,
  rotulo = "ViaLume Depilação e Clareamento",
}: Props) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {mostrarSimbolo && <SimboloLume className="h-9 w-9 shrink-0" />}
      <span className="flex flex-col leading-none" aria-hidden="true">
        <span className="font-display text-[1.75rem] tracking-[-0.01em]">
          <span className="italico">Via</span>
          <span className="font-normal">Lume</span>
        </span>
        {descricao && (
          <span className="mt-1 text-[0.625rem] font-medium tracking-[0.14em] opacity-70">
            DEPILAÇÃO E CLAREAMENTO
          </span>
        )}
      </span>
      <span className="sr-only">{rotulo}</span>
    </span>
  );
}
