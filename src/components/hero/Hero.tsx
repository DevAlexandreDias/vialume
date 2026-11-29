"use client";

import dynamic from "next/dynamic";
import { useRef, type CSSProperties } from "react";
import { Botao } from "@/components/ui/Botao";
import { Foto } from "@/components/ui/Foto";
import { empresa } from "@/content/site";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

const EsculturaSeda = dynamic(() => import("./EsculturaSeda").then((m) => m.EsculturaSeda), {
  ssr: false,
});

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  // a entrada é feita em CSS (globals.css: .intro-*) para aparecer já na primeira pintura;
  // aqui fica só o parallax sutil ao rolar
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(ref);
        gsap.to(q("[data-intro-escultura]"), {
          yPercent: -14,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(q("[data-intro-foto] img"), {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      aria-labelledby="titulo-hero"
      className="relative isolate overflow-hidden pt-28 md:pt-32 lg:min-h-[100svh] lg:pt-36"
      data-fundo="marfim"
    >
      {/* luz ambiente: um halo quente que "acende" a página */}
      <div
        aria-hidden="true"
        className="intro-fade pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 55% at 78% 30%, rgb(233 214 200 / 0.9) 0%, rgb(248 245 240 / 0) 70%), radial-gradient(40% 40% at 12% 85%, rgb(239 228 217 / 0.9) 0%, rgb(248 245 240 / 0) 70%)",
        }}
      />

      <div className="container-vl relative grid gap-y-10 lg:grid-cols-12 lg:gap-x-8">
        {/* COLUNA EDITORIAL */}
        <div className="relative z-10 lg:col-span-7 lg:pt-10 xl:pt-16">
          <p className="intro-subir rotulo mb-8 md:mb-10" style={{ "--atraso": "0.3s" } as CSSProperties}>
            Depilação a laser · Clareamento · Harmonização de glúteos
          </p>
          <h1
            id="titulo-hero"
            className="font-display text-display-xl font-light text-tinta"
          >
            <span className="linha-mascara">
              <span className="intro-linha block" style={{ "--atraso": "0.35s" } as CSSProperties}>
                Sua pele,
              </span>
            </span>
            <span className="linha-mascara">
              <span
                className="intro-linha block pl-[0.6em] italic sm:pl-[1.1em]"
                style={{ "--atraso": "0.47s" } as CSSProperties}
              >
                no seu tempo.
              </span>
            </span>
          </h1>

          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[minmax(0,26rem)_1fr] md:items-end">
            <p className="intro-subir text-lead texto-suave max-w-md" style={{ "--atraso": "0.95s" } as CSSProperties}>
              Uma experiência de cuidado que combina tecnologia, delicadeza e atenção a você.
            </p>
          </div>
          <div
            className="intro-subir mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            style={{ "--atraso": "1.05s" } as CSSProperties}
          >
            <Botao href="/agendamento/">Agendar atendimento</Botao>
            <Botao href="/tratamentos/" variante="secundario">
              Conheça nossos cuidados
            </Botao>
          </div>
        </div>

        {/* COLUNA VISUAL */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto w-[86%] max-w-[30rem] sm:w-[62%] lg:ml-auto lg:mr-0 lg:w-full">
            <div
              data-intro-foto
              className="intro-arco arco overflow-hidden shadow-[0_40px_80px_-40px_rgb(46_35_32/0.55)]"
              style={{ "--atraso": "0.55s" } as CSSProperties}
            >
              <Foto
                id="hero"
                prioridade
                sizes="(min-width: 1024px) 38vw, (min-width: 640px) 62vw, 86vw"
                className="aspect-[4/5.3]"
                imgClassName="intro-zoom will-change-transform"
                maxLargura={1920}
                graduada={false}
              />
            </div>
            <p
              className="intro-subir relative z-20 mt-5 flex items-center justify-between gap-4 text-xs text-tinta-suave"
              style={{ "--atraso": "1.15s" } as CSSProperties}
            >
              <span>A luz percorre, revela e cuida.</span>
              <span className="whitespace-nowrap">
                {empresa.endereco.bairro} · {empresa.endereco.cidade}
              </span>
            </p>
          </div>
        </div>

        {/* ESCULTURA 3D — atravessa a composição, por trás do texto */}
        <div
          data-intro-escultura
          aria-hidden="true"
          className="pointer-events-none absolute -right-[18%] top-[30%] z-0 h-[22rem] w-[130%] sm:top-[22%] sm:h-[28rem] lg:-right-[6%] lg:top-[4%] lg:h-[46rem] lg:w-[78%]"
        >
          <EsculturaSeda className="h-full w-full" />
        </div>
      </div>

      <div className="container-vl relative z-10 mt-14 hidden items-center justify-between pb-10 text-xs text-tinta-suave lg:flex">
        <a href="#introducao" className="group inline-flex items-center gap-3">
          <span className="relative block h-10 w-px overflow-hidden bg-tinta/15">
            <span className="absolute inset-x-0 top-0 h-1/2 bg-tinta motion-safe:animate-[descer_2.4s_var(--ease-luz)_infinite]" />
          </span>
          <span className="link-luz">Role para conhecer</span>
        </a>
        <span>{empresa.endereco.local}, piso 01 — sala 102</span>
      </div>
    </section>
  );
}
