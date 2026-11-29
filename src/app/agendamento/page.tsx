import type { Metadata } from "next";
import { Suspense } from "react";
import { FormularioAgendamento } from "@/components/booking/FormularioAgendamento";
import { CabecalhoPagina } from "@/components/ui/CabecalhoPagina";
import { Foto } from "@/components/ui/Foto";
import { IconeWhatsapp } from "@/components/ui/Botao";
import { empresa, enderecoLinha } from "@/content/site";
import { linkWhatsapp } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Agendamento",
  description:
    "Solicite seu atendimento na ViaLume, em Tambaú, João Pessoa. Escolha tratamento, data e período de preferência e envie pelo WhatsApp.",
  alternates: { canonical: "agendamento/" },
};

const passos = [
  ["Você envia", "suas preferências de tratamento, data e período."],
  ["A equipe responde", "pelo WhatsApp com as opções de horário."],
  ["Horário combinado", "e você recebe as orientações para o atendimento."],
];

export default function PaginaAgendamento() {
  return (
    <>
      <CabecalhoPagina
        rotulo="Agendamento"
        titulo={
          <>
            Solicite seu atendimento <em className="italico">em poucos passos.</em>
          </>
        }
        texto="Preencha suas preferências e envie pelo WhatsApp. A equipe da ViaLume retorna para confirmar o melhor horário para você."
      />

      <section aria-label="Formulário de agendamento" className="pb-24 md:pb-36" data-fundo="marfim">
        <div className="container-vl grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <Suspense fallback={<p className="texto-suave">Carregando formulário…</p>}>
              <FormularioAgendamento />
            </Suspense>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9" aria-label="Como funciona">
            <div className="space-y-10 lg:sticky lg:top-28">
              <Foto
                id="acolhimento"
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="arco hidden aspect-[4/4.6] lg:block"
                revelar
              />
              <div>
                <h2 className="mb-6 font-display text-display-sm font-light">Como funciona</h2>
                <ol className="space-y-5">
                  {passos.map(([titulo, texto], i) => (
                    <li key={titulo} className="flex gap-4">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-areia font-display text-base italic"
                      >
                        {i + 1}
                      </span>
                      <p className="text-[0.9375rem] leading-relaxed">
                        <strong className="font-semibold">{titulo}</strong>{" "}
                        <span className="texto-suave">{texto}</span>
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="border-t border-tinta/15 pt-8">
                <p className="mb-3 font-display text-2xl italic">Prefere conversar direto?</p>
                <p className="texto-suave mb-5 text-[0.9375rem]">
                  Sem formulário: chame a equipe no WhatsApp {empresa.whatsappExibicao}.
                </p>
                <a
                  href={linkWhatsapp()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secundario"
                >
                  <IconeWhatsapp />
                  <span>Conversar no WhatsApp</span>
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
                <p className="mt-6 text-xs leading-relaxed text-tinta-suave">{enderecoLinha}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
