import type { Metadata } from "next";
import { CabecalhoPagina } from "@/components/ui/CabecalhoPagina";
import { NarrativaEssencia } from "@/components/essence/NarrativaEssencia";
import { Foto } from "@/components/ui/Foto";
import { Botao } from "@/components/ui/Botao";
import { pilares, MODO_DEMONSTRACAO } from "@/content/site";

export const metadata: Metadata = {
  title: "Nossa essência",
  description:
    "Cuidado individualizado, conforto, respeito e atenção às necessidades de cada pessoa. Conheça a forma de cuidar da ViaLume, em João Pessoa.",
  alternates: { canonical: "essencia/" },
};

export default function PaginaEssencia() {
  return (
    <>
      <CabecalhoPagina
        rotulo="Nossa essência"
        titulo={
          <>
            A beleza de se sentir bem <em className="italico">na própria pele.</em>
          </>
        }
        texto="Acreditamos em um cuidado que começa pela escuta, respeita o tempo de cada pele e faz você se sentir à vontade do primeiro contato ao acompanhamento."
      />

      <section aria-label="Manifesto" className="relative pb-20 md:pb-28" data-fundo="marfim">
        <div className="container-vl">
          <Foto
            id="tecido"
            sizes="100vw"
            className="aspect-[16/9] w-full rounded-[3px] md:aspect-[21/8]"
            revelar
            parallax={8}
          />
          <p
            className="mx-auto mt-16 max-w-4xl text-center font-display text-display-sm font-light leading-snug md:mt-24"
            data-revelar
          >
            Luz, pele e tempo. Três palavras que guiam cada atendimento: revelar com delicadeza,
            respeitar quem você é e <em className="italico">nunca apressar o que precisa de cuidado.</em>
          </p>
        </div>
      </section>

      <NarrativaEssencia />

      <section aria-labelledby="titulo-valores" className="tema-noite secao">
        <div className="container-vl">
          <p className="rotulo mb-8" data-revelar>
            O que você encontra aqui
          </p>
          <h2 id="titulo-valores" className="sr-only">
            Valores do atendimento
          </h2>
          <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            {pilares.map((p) => (
              <li key={p.titulo} className="border-t border-marfim/15 pt-8" data-revelar>
                <h3 className="font-display text-[clamp(2.4rem,1.8rem+2.6vw,4.4rem)] font-light italic leading-none">
                  {p.titulo}
                </h3>
                <p className="mt-5 max-w-md text-lead text-marfim/75">{p.texto}</p>
              </li>
            ))}
          </ul>
          <div className="mt-20 flex flex-col items-start justify-between gap-8 border-t border-marfim/15 pt-12 md:flex-row md:items-center">
            <p className="max-w-xl font-display text-display-sm font-light">
              Quer conhecer a ViaLume de perto?
            </p>
            <Botao href="/agendamento/" variante="claro">
              Agendar atendimento
            </Botao>
          </div>
          {MODO_DEMONSTRACAO && (
            <p className="mt-10 text-xs text-marfim/55">
              Textos institucionais demonstrativos, a serem validados pela ViaLume. Não incluem
              informações sobre fundação, equipe ou credenciais.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
