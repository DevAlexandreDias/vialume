"use client";

import { useId, useState } from "react";

type Item = { pergunta: string; resposta: string };

/** Perguntas frequentes acessíveis (botão + região), com abertura suave por grid-rows. */
export function Acordeao({ itens, tema = "claro" }: { itens: Item[]; tema?: "claro" | "noite" }) {
  const base = useId();
  const [aberto, setAberto] = useState<number | null>(0);
  const borda = tema === "noite" ? "border-marfim/15" : "border-tinta/15";
  return (
    <div className={`border-t ${borda}`}>
      {itens.map((item, i) => {
        const estaAberto = aberto === i;
        const idBotao = `${base}-b${i}`;
        const idPainel = `${base}-p${i}`;
        return (
          <div key={item.pergunta} className={`border-b ${borda}`}>
            <h3 className="font-sans">
              <button
                id={idBotao}
                type="button"
                aria-expanded={estaAberto}
                aria-controls={idPainel}
                onClick={() => setAberto(estaAberto ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left text-[1.0625rem] font-medium md:py-7 md:text-lg"
              >
                <span className="transition-transform duration-500 ease-[var(--ease-luz)] group-hover:translate-x-1">
                  {item.pergunta}
                </span>
                <span
                  aria-hidden="true"
                  className={`relative h-9 w-9 shrink-0 rounded-full border transition-colors duration-500 ${
                    tema === "noite" ? "border-marfim/30" : "border-tinta/20"
                  } ${estaAberto ? "bg-champagne/25" : ""}`}
                >
                  <span className="absolute left-1/2 top-1/2 h-px w-3.5 -translate-x-1/2 -translate-y-1/2 bg-current" />
                  <span
                    className={`absolute left-1/2 top-1/2 h-3.5 w-px -translate-x-1/2 -translate-y-1/2 bg-current transition-transform duration-500 ${
                      estaAberto ? "scale-y-0" : "scale-y-100"
                    }`}
                  />
                </span>
              </button>
            </h3>
            <div
              id={idPainel}
              role="region"
              aria-labelledby={idBotao}
              className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[var(--ease-luz)] ${
                estaAberto ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
              inert={!estaAberto}
            >
              <div className="overflow-hidden">
                <p className="texto-suave max-w-2xl pb-7 pr-12 leading-relaxed">{item.resposta}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
