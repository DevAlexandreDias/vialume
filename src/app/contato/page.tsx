import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { CabecalhoPagina } from "@/components/ui/CabecalhoPagina";
import { MapaEmbed } from "@/components/contact/MapaEmbed";
import { Botao, IconeWhatsapp } from "@/components/ui/Botao";
import { Foto } from "@/components/ui/Foto";
import { empresa, mapa } from "@/content/site";
import { linkWhatsapp } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contato e localização",
  description:
    "ViaLume no Shopping Pirâmide, Av. Antônio Lira, 300, piso 01, sala 102, Tambaú, João Pessoa — PB. Fale pelo WhatsApp (83) 99143-5710.",
  alternates: { canonical: "contato/" },
};

export default function PaginaContato() {
  const e = empresa.endereco;
  return (
    <>
      <CabecalhoPagina
        rotulo="Contato e localização"
        titulo={
          <>
            Estamos em Tambaú, <em className="italico">perto do mar.</em>
          </>
        }
        texto="No Shopping Pirâmide, com acesso fácil e um espaço reservado para o seu atendimento."
      />

      <section aria-labelledby="titulo-endereco" className="pb-20 md:pb-28" data-fundo="marfim">
        <div className="container-vl grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            {/* destaque visual do local */}
            <div className="relative overflow-hidden rounded-[3px] bg-noite p-8 text-marfim md:p-10" data-revelar>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-champagne/25 blur-3xl"
              />
              <p className="relative flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-champagne">
                <MapPin className="h-4 w-4" aria-hidden="true" /> ONDE ESTAMOS
              </p>
              <h2 id="titulo-endereco" className="relative mt-6 font-display text-display-md font-light">
                {e.local}
              </h2>
              <address className="relative mt-6 space-y-1 text-lead not-italic text-marfim/85">
                <span className="block">{e.rua}</span>
                <span className="block">{e.complemento}</span>
                <span className="block">
                  {e.bairro}, {e.cidade} — {e.uf}
                </span>
              </address>
              <div className="relative mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Botao href={mapa.rota} variante="claro">
                  Como chegar
                </Botao>
                <Botao href={mapa.abrir} variante="contorno-claro">
                  Abrir no Google Maps
                </Botao>
              </div>
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2" data-revelar>
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.12em] text-bronze">WHATSAPP</p>
                <a
                  href={linkWhatsapp()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-luz-fixo inline-flex items-center gap-2 text-lead"
                >
                  <IconeWhatsapp /> {empresa.whatsappExibicao}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
                <p className="texto-suave mt-2 text-sm">Fale direto, sem preencher formulário.</p>
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.12em] text-bronze">FUNCIONAMENTO</p>
                {empresa.horarios ? (
                  <ul className="text-[0.9375rem]">
                    {empresa.horarios.map((h) => (
                      <li key={h.dias}>
                        {h.dias}: {h.horas}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[0.9375rem] leading-relaxed">
                    Consulte os horários disponíveis pelo WhatsApp.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7" data-revelar>
            <MapaEmbed className="aspect-[4/3.4] w-full lg:aspect-auto lg:h-full lg:min-h-[36rem]" />
          </div>
        </div>
      </section>

      <section aria-labelledby="titulo-conversa" className="secao" data-fundo="linho">
        <div className="container-vl grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Foto id="janela" sizes="(min-width: 1024px) 38vw, 100vw" className="aspect-[3/2] rounded-[3px]" revelar />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 id="titulo-conversa" className="font-display text-display-md font-light" data-titulo>
              Uma mensagem é o suficiente <em className="italico">para começar.</em>
            </h2>
            <p className="text-lead texto-suave mt-6 max-w-lg" data-revelar>
              Conte o que você procura e a equipe orienta sobre o atendimento e a avaliação.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap" data-revelar>
              <Botao href={linkWhatsapp()} icone={<IconeWhatsapp />}>
                Fale com a ViaLume
              </Botao>
              <Botao href="/agendamento/" variante="secundario">
                Solicitar agendamento
              </Botao>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
