"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Foto } from "@/components/ui/Foto";
import { tratamentos } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Tratamentos como linhas tipográficas (não cartões).
 * No desktop, a fotografia acompanha o cursor sobre a linha; no celular ela aparece na própria linha.
 */
export function VitrineTratamentos() {
  const area = useRef<HTMLDivElement>(null);
  const flutuante = useRef<HTMLDivElement>(null);
  const [ativo, setAtivo] = useState<number | null>(null);

  const { contextSafe } = useGSAP({ scope: area });

  const mover = contextSafe((e: React.PointerEvent) => {
    if (!flutuante.current || !area.current || e.pointerType !== "mouse") return;
    const r = area.current.getBoundingClientRect();
    gsap.to(flutuante.current, {
      x: e.clientX - r.left,
      y: e.clientY - r.top,
      duration: 0.9,
      ease: "power3.out",
    });
  });

  return (
    <section aria-labelledby="titulo-vitrine" className="secao relative" data-fundo="linho">
      <div className="container-vl">
        <div className="mb-14 grid gap-8 md:mb-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="rotulo mb-8" data-revelar>
              Tratamentos
            </p>
            <h2 id="titulo-vitrine" className="font-display text-display-lg font-light" data-titulo>
              Dois cuidados, <em className="italico">a mesma delicadeza.</em>
            </h2>
          </div>
          <p className="texto-suave self-end lg:col-span-4 lg:col-start-9" data-revelar>
            Cada indicação é feita depois de uma avaliação profissional, considerando sua pele, sua
            rotina e o que você deseja.
          </p>
        </div>

        <div
          ref={area}
          className="relative"
          onPointerMove={mover}
          onPointerLeave={() => setAtivo(null)}
        >
          {/* foto flutuante (desktop) */}
          <div
            ref={flutuante}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-20 hidden lg:block"
          >
            <div className="-translate-x-1/2 -translate-y-1/2">
              {tratamentos.map((t, i) => (
                <div
                  key={t.id}
                  className={`absolute left-0 top-0 h-[22rem] w-[17rem] -translate-x-1/2 -translate-y-1/2 transition-[opacity,transform] duration-700 ease-[var(--ease-luz)] ${
                    ativo === i ? "scale-100 opacity-100" : "scale-90 opacity-0"
                  }`}
                >
                  <Foto id={t.foto} sizes="272px" className="arco h-full w-full" selo={false} />
                </div>
              ))}
            </div>
          </div>

          <ul className="border-t border-tinta/15">
            {tratamentos.map((t, i) => (
              <li key={t.id} className="border-b border-tinta/15" data-revelar>
                <Link
                  href={`/tratamentos/#${t.id}`}
                  onPointerEnter={() => setAtivo(i)}
                  onFocus={() => setAtivo(i)}
                  onBlur={() => setAtivo(null)}
                  className="group relative grid items-center gap-6 py-10 md:py-14 lg:grid-cols-12 lg:gap-8"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-[-1px] h-px origin-left scale-x-0 bg-gradient-to-r from-champagne via-cacau to-transparent transition-transform duration-1000 ease-[var(--ease-luz)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                  <span className="lg:hidden">
                    <Foto id={t.foto} sizes="100vw" className="aspect-[16/10] rounded-[3px]" />
                  </span>
                  <span className="font-display text-display-md font-light transition-transform duration-700 ease-[var(--ease-luz)] group-hover:translate-x-3 lg:col-span-6">
                    {t.nomeCurto}
                    <span className="mt-2 block font-display text-xl italic text-tinta-suave md:text-2xl">
                      {t.chamada}
                    </span>
                  </span>
                  <span className="texto-suave text-[0.9375rem] leading-relaxed lg:col-span-4">
                    {t.descricao}
                  </span>
                  <span className="inline-flex items-center gap-3 text-sm font-semibold lg:col-span-2 lg:justify-self-end">
                    <span className="link-luz-fixo">Quero saber mais</span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-tinta/25 transition-all duration-500 group-hover:border-cacau group-hover:bg-cacau group-hover:text-marfim">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
