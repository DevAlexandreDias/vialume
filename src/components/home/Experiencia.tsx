"use client";

import { useRef } from "react";
import { Foto } from "@/components/ui/Foto";
import { pilares } from "@/content/site";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/**
 * Seção imersiva: a fotografia fica fixa enquanto os pilares do atendimento
 * se acendem um a um, como uma luz que percorre o texto.
 */
export function Experiencia() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const itens = gsap.utils.toArray<HTMLElement>("[data-pilar]");
        itens.forEach((item) => {
          gsap.fromTo(
            item,
            { opacity: 0.18 },
            {
              opacity: 1,
              ease: "none",
              scrollTrigger: { trigger: item, start: "top 75%", end: "top 45%", scrub: true },
            },
          );
          gsap.fromTo(
            item.querySelector("[data-pilar-luz]"),
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { trigger: item, start: "top 70%", end: "top 40%", scrub: true },
            },
          );
        });
        // a luz sobre a foto acompanha o progresso da seção
        gsap.fromTo(
          "[data-exp-brilho]",
          { yPercent: -60, opacity: 0.2 },
          {
            yPercent: 60,
            opacity: 0.85,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-labelledby="titulo-experiencia" className="tema-noite relative">
      <div className="container-vl grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:gap-8 lg:py-0">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:items-center">
            <div className="relative w-full">
              <p className="rotulo mb-8" data-revelar>
                A experiência
              </p>
              <h2 id="titulo-experiencia" className="font-display text-display-md font-light" data-titulo>
                Aqui, a luz é suave. <em className="italico text-champagne">E o cuidado também.</em>
              </h2>
              <div className="relative mt-10 overflow-hidden rounded-[3px]">
                <Foto
                  id="maos"
                  sizes="(min-width: 1024px) 34vw, 100vw"
                  className="aspect-[5/4] lg:aspect-[4/3.4]"
                  graduada
                  revelar
                />
                <div
                  data-exp-brilho
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-1/2 h-1/2 -translate-y-1/2 bg-[radial-gradient(60%_50%_at_50%_50%,rgb(233_205_185/0.35),transparent_70%)] mix-blend-screen"
                />
              </div>
            </div>
          </div>
        </div>

        <ol className="lg:col-span-6 lg:col-start-7 lg:py-[28vh]">
          {pilares.map((p) => (
            <li
              key={p.titulo}
              data-pilar
              className="relative border-t border-marfim/15 py-10 lg:flex lg:min-h-[46vh] lg:flex-col lg:justify-center lg:py-0"
            >
              <span
                data-pilar-luz
                aria-hidden="true"
                className="absolute left-0 top-[-1px] h-px w-full origin-left bg-gradient-to-r from-champagne to-transparent"
              />
              <h3 className="font-display text-[clamp(2.6rem,1.8rem+3.4vw,5.2rem)] font-light italic leading-none">
                {p.titulo}
              </h3>
              <p className="mt-5 max-w-md text-lead text-marfim/75">{p.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
