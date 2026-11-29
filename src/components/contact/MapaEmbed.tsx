"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { empresa, mapa } from "@/content/site";

/**
 * Mapa com carregamento otimizado: o Google Maps (pesado e com cookies de terceiros)
 * só é carregado quando a pessoa pede. Até lá, uma ilustração leve indica o local.
 */
export function MapaEmbed({ className = "" }: { className?: string }) {
  const [estado, setEstado] = useState<"capa" | "carregando" | "pronto">("capa");

  return (
    <div className={`relative overflow-hidden rounded-[3px] bg-areia ${className}`}>
      {estado !== "capa" && (
        <iframe
          title={`Mapa: ${empresa.endereco.local}, ${empresa.endereco.rua}, ${empresa.endereco.bairro}`}
          src={mapa.embed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setEstado("pronto")}
          className="absolute inset-0 h-full w-full border-0 grayscale-[35%] sepia-[12%]"
        />
      )}

      {estado !== "pronto" && (
        <div className="absolute inset-0 flex flex-col">
          {/* ilustração abstrata: orla de Tambaú e o ponto de luz */}
          <svg aria-hidden="true" viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
            <rect width="400" height="300" fill="#E9DED3" />
            <path d="M300 -10 C 285 60, 320 120, 300 180 S 320 280, 310 320 L 420 320 L 420 -10 Z" fill="#D7B8A8" opacity="0.55" />
            <path d="M300 -10 C 285 60, 320 120, 300 180 S 320 280, 310 320" stroke="#C6A58D" strokeWidth="1.5" fill="none" />
            {[40, 90, 140, 190, 240].map((y) => (
              <path key={y} d={`M0 ${y} C 90 ${y - 8}, 180 ${y + 10}, 295 ${y - 4}`} stroke="#44342F" strokeOpacity="0.09" fill="none" />
            ))}
            {[60, 130, 200].map((x) => (
              <path key={x} d={`M${x} 0 C ${x + 10} 100, ${x - 8} 200, ${x + 6} 300`} stroke="#44342F" strokeOpacity="0.07" fill="none" />
            ))}
            <path d="M0 150 C 100 142, 200 158, 298 148" stroke="#44342F" strokeOpacity="0.35" strokeWidth="2" fill="none" />
            <circle cx="232" cy="151" r="26" fill="#C6A58D" opacity="0.25" className="motion-safe:animate-pulse" />
            <circle cx="232" cy="151" r="7" fill="#44342F" />
            <text x="352" y="40" fontSize="11" fill="#44342F" fillOpacity="0.55" fontFamily="var(--font-sans)" textAnchor="middle">
              mar
            </text>
            <text x="24" y="140" fontSize="10" fill="#44342F" fillOpacity="0.6" fontFamily="var(--font-sans)">
              Av. Antônio Lira
            </text>
          </svg>
          <div className="relative mt-auto flex flex-wrap items-end justify-between gap-4 bg-gradient-to-t from-marfim/95 via-marfim/70 to-transparent p-5 pt-16">
            <p className="flex items-start gap-2 text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
              <span>
                <strong className="font-semibold">{empresa.endereco.local}</strong>
                <br />
                <span className="texto-suave">{empresa.endereco.bairro}, {empresa.endereco.cidade}</span>
              </span>
            </p>
            <button
              type="button"
              onClick={() => setEstado("carregando")}
              disabled={estado === "carregando"}
              aria-live="polite"
              className="btn btn-secundario !min-h-11 bg-marfim/80 !px-5 !text-sm disabled:cursor-wait disabled:opacity-80"
            >
              {estado === "carregando" ? (
                <>
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-tinta/25 border-t-tinta" aria-hidden="true" />
                  Carregando mapa…
                </>
              ) : (
                "Ver mapa interativo"
              )}
            </button>
          </div>
        </div>
      )}
      <noscript>
        <a href={mapa.abrir} className="absolute inset-0 flex items-center justify-center underline">
          Abrir no Google Maps
        </a>
      </noscript>
    </div>
  );
}
