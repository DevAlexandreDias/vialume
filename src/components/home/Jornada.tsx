import type { CSSProperties } from "react";
import { jornada, MODO_DEMONSTRACAO } from "@/content/site";

/** Jornada de atendimento: uma via de luz que se desenha e acende cada etapa. */
export function Jornada() {
  const n = jornada.etapas.length;
  return (
    <section aria-labelledby="titulo-jornada" className="secao relative" data-fundo="areia">
      <div className="container-vl">
        <div className="mb-16 grid gap-8 md:mb-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="rotulo mb-8" data-revelar>
              Jornada de atendimento
            </p>
            <h2 id="titulo-jornada" className="font-display text-display-lg font-light" data-titulo>
              Do primeiro contato <em className="italico">ao acompanhamento.</em>
            </h2>
          </div>
          <p className="texto-suave self-end lg:col-span-4 lg:col-start-9" data-revelar>
            Um caminho claro, para você saber o que acontece em cada momento — e tirar dúvidas
            sempre que quiser.
          </p>
        </div>

        <div className="relative md:ml-[16%] lg:ml-[33%] xl:ml-0" data-linha-gatilho>
          {/* via de luz — horizontal no desktop */}
          <svg
            aria-hidden="true"
            className="absolute left-0 top-[0.15rem] hidden h-8 w-full xl:block"
            viewBox="0 0 1000 32"
            preserveAspectRatio="none"
            fill="none"
          >
            <path d="M0 16 H1000" stroke="rgb(68 52 47 / 0.15)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <path
              data-linha-luz
              d="M0 16 H1000"
              stroke="url(#grad-jornada)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <defs>
              <linearGradient id="grad-jornada" x1="0" x2="1000" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#C6A58D" />
                <stop offset="1" stopColor="#44342F" />
              </linearGradient>
            </defs>
          </svg>
          {/* vertical no celular */}
          <svg
            aria-hidden="true"
            className="absolute bottom-0 left-[1.15rem] top-0 w-px xl:hidden"
            viewBox="0 0 2 1000"
            preserveAspectRatio="none"
            fill="none"
          >
            <path d="M1 0 V1000" stroke="rgb(68 52 47 / 0.15)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <path data-linha-luz d="M1 0 V1000" stroke="#C6A58D" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>

          <ol
            className="relative grid gap-12 xl:grid-cols-[repeat(var(--etapas),minmax(0,1fr))] xl:gap-8"
            style={{ "--etapas": n } as CSSProperties}
          >
            {jornada.etapas.map((etapa, i) => (
              <li key={etapa.titulo} className="relative pl-14 xl:pl-0 xl:pt-16" data-revelar data-atraso={i * 0.08}>
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 flex h-[2.3rem] w-[2.3rem] items-center justify-center rounded-full border border-tinta/20 bg-areia font-display text-lg italic"
                >
                  {i + 1}
                </span>
                <h3 className="hyphens-auto break-words font-display text-display-sm font-light xl:text-[1.85rem]">{etapa.titulo}</h3>
                <p className="texto-suave mt-3 max-w-xs text-[0.9375rem] leading-relaxed">{etapa.texto}</p>
              </li>
            ))}
          </ol>
        </div>
        {MODO_DEMONSTRACAO && jornada.demonstrativo && (
          <p className="mt-14 text-xs text-tinta-suave">
            Etapas ilustrativas, a serem ajustadas ao fluxo de atendimento da ViaLume.
          </p>
        )}
      </div>
    </section>
  );
}
