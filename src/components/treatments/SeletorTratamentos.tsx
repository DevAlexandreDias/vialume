"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Botao, IconeWhatsapp } from "@/components/ui/Botao";
import { Foto } from "@/components/ui/Foto";
import { tratamentos } from "@/content/site";
import { linkWhatsapp } from "@/lib/whatsapp";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/**
 * Seletor visual: ao escolher um tratamento, a foto troca com transição suave,
 * o texto aparece aos poucos, o fundo responde e o botão atualiza a mensagem do WhatsApp.
 */
export function SeletorTratamentos() {
  const [indice, setIndice] = useState(0);
  const secao = useRef<HTMLElement>(null);
  const abas = useRef<(HTMLButtonElement | null)[]>([]);
  const primeira = useRef(true);
  const t = tratamentos[indice];

  useGSAP(
    () => {
      const q = gsap.utils.selector(secao);
      gsap.to(secao.current, { backgroundColor: t.tom, duration: 1.2, ease: "power2.out" });
      if (primeira.current) {
        primeira.current = false;
        return;
      }
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          q(`[data-foto-trat="${t.id}"]`),
          { clipPath: "inset(0% 0% 0% 100%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" },
        );
        gsap.fromTo(q(`[data-foto-trat="${t.id}"] img`), { scale: 1.15 }, { scale: 1, duration: 1.8 });
        gsap.fromTo(
          q("[data-texto-trat]"),
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08, delay: 0.15 },
        );
      });
      return () => mm.revert();
    },
    { dependencies: [indice], scope: secao },
  );

  // navegação por setas entre as abas (padrão WAI-ARIA)
  const aoTeclar = (e: KeyboardEvent<HTMLButtonElement>) => {
    const ultimo = tratamentos.length - 1;
    let novo: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") novo = indice === ultimo ? 0 : indice + 1;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") novo = indice === 0 ? ultimo : indice - 1;
    if (e.key === "Home") novo = 0;
    if (e.key === "End") novo = ultimo;
    if (novo !== null) {
      e.preventDefault();
      setIndice(novo);
      abas.current[novo]?.focus();
    }
  };

  return (
    <section ref={secao} aria-labelledby="titulo-seletor" className="relative py-20 md:py-28">
      <div className="container-vl">
        <h2 id="titulo-seletor" className="sr-only">
          Escolha um tratamento
        </h2>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* lista de tratamentos */}
          <div className="lg:col-span-5">
            <p className="rotulo mb-8">Escolha um cuidado</p>
            <div role="tablist" aria-label="Tratamentos" aria-orientation="vertical" className="border-t border-tinta/15">
              {tratamentos.map((item, i) => {
                const sel = i === indice;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      abas.current[i] = el;
                    }}
                    role="tab"
                    id={`aba-${item.id}`}
                    aria-selected={sel}
                    aria-controls="painel-tratamento"
                    tabIndex={sel ? 0 : -1}
                    onClick={() => setIndice(i)}
                    onKeyDown={aoTeclar}
                    className="group relative flex w-full items-start gap-5 border-b border-tinta/15 py-7 text-left"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-4 h-2 w-2 shrink-0 rounded-full transition-all duration-700 ease-[var(--ease-luz)] ${
                        sel ? "scale-100 bg-cacau" : "scale-75 bg-tinta/20 group-hover:bg-champagne"
                      }`}
                    />
                    <span className="flex-1">
                      <span
                        className={`block font-display text-[clamp(2rem,1.4rem+2.2vw,3.25rem)] font-light leading-[1.05] transition-[color,transform] duration-700 ease-[var(--ease-luz)] ${
                          sel ? "italic text-tinta" : "text-tinta/70 group-hover:translate-x-2 group-hover:text-tinta"
                        }`}
                      >
                        {item.nomeCurto}
                      </span>
                      <span className={`mt-2 block text-sm transition-colors ${sel ? "text-tinta" : "text-tinta-suave"}`}>
                        {item.chamada}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-[-1px] left-0 h-px bg-cacau transition-[width] duration-1000 ease-[var(--ease-luz)] ${
                        sel ? "w-full" : "w-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* painel */}
          <div
            id="painel-tratamento"
            role="tabpanel"
            aria-labelledby={`aba-${t.id}`}
            className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:col-span-7"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] md:order-2">
              {tratamentos.map((item, i) => (
                <div
                  key={item.id}
                  data-foto-trat={item.id}
                  className={`absolute inset-0 ${i === indice ? "z-10" : "z-0"}`}
                  aria-hidden={i !== indice}
                >
                  <Foto id={item.foto} sizes="(min-width: 768px) 30vw, 100vw" className="h-full w-full" />
                </div>
              ))}
            </div>
            <div className="flex flex-col justify-end gap-6 md:order-1">
              <h3 data-texto-trat className="font-display text-display-sm font-light">
                {t.nome}
              </h3>
              <p data-texto-trat className="texto-suave leading-relaxed">
                {t.descricao}
              </p>
              <p data-texto-trat className="border-l border-champagne pl-4 text-[0.9375rem] leading-relaxed">
                <span className="font-semibold">Objetivo: </span>
                {t.objetivo}
              </p>
              <div data-texto-trat className="flex flex-col gap-3 pt-2">
                <Botao href={linkWhatsapp(t.mensagemWhatsapp)} icone={<IconeWhatsapp />}>
                  Quero saber mais
                </Botao>
                <a href={`#${t.id}`} className="link-luz-fixo w-fit text-sm font-semibold">
                  Ver informações completas
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
