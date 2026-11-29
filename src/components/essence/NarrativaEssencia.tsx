"use client";

import { useRef, useState } from "react";
import { Foto } from "@/components/ui/Foto";
import { essencia } from "@/content/site";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Narrativa editorial: no desktop a fotografia fica fixa e muda a cada capítulo,
 * com uma transição suave; no celular cada capítulo traz sua própria foto.
 */
export function NarrativaEssencia() {
  const ref = useRef<HTMLDivElement>(null);
  const [ativo, setAtivo] = useState(0);

  useGSAP(
    () => {
      const capitulos = gsap_utils_toArray(ref.current);
      capitulos.forEach((cap, i) => {
        ScrollTrigger.create({
          trigger: cap,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setAtivo(i),
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="container-vl grid gap-16 pb-24 lg:grid-cols-12 lg:gap-8 lg:pb-40">
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28 h-[calc(100svh-9rem)] max-h-[52rem]">
          <div className="arco relative h-full overflow-hidden">
            {essencia.capitulos.map((c, i) => (
              <div
                key={c.id}
                aria-hidden={i !== ativo}
                className={`absolute inset-0 transition-[opacity,transform,filter] duration-[1400ms] ease-[var(--ease-luz)] ${
                  i === ativo ? "scale-100 opacity-100 blur-0" : "scale-105 opacity-0 blur-sm"
                }`}
              >
                <Foto id={c.foto} sizes="40vw" className="h-full w-full" />
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-2" aria-hidden="true">
            {essencia.capitulos.map((c, i) => (
              <span
                key={c.id}
                className={`h-px flex-1 transition-colors duration-700 ${i <= ativo ? "bg-cacau" : "bg-tinta/15"}`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 lg:col-start-7">
        {essencia.capitulos.map((c, i) => (
          <section
            key={c.id}
            data-capitulo
            aria-labelledby={`cap-${c.id}`}
            className="flex flex-col justify-center border-t border-tinta/12 py-14 first:border-t-0 lg:min-h-[85svh] lg:py-0"
          >
            <Foto id={c.foto} sizes="100vw" className="arco mb-10 aspect-[4/5] lg:hidden" revelar />
            <p className="mb-6 font-display text-xl italic text-bronze" data-revelar>
              Capítulo {i + 1} de {essencia.capitulos.length}
            </p>
            <h2 id={`cap-${c.id}`} className="font-display text-display-md font-light" data-titulo>
              {c.titulo}
            </h2>
            <p className="text-lead texto-suave mt-8 max-w-xl" data-revelar>
              {c.texto}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}

function gsap_utils_toArray(raiz: HTMLElement | null) {
  return raiz ? Array.from(raiz.querySelectorAll<HTMLElement>("[data-capitulo]")) : [];
}
