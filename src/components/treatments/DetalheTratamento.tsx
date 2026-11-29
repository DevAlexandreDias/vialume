import { Info } from "lucide-react";
import { Acordeao } from "@/components/ui/Acordeao";
import { Botao, IconeWhatsapp } from "@/components/ui/Botao";
import { Foto } from "@/components/ui/Foto";
import type { Tratamento } from "@/content/site";
import { MODO_DEMONSTRACAO } from "@/content/site";
import { linkWhatsapp } from "@/lib/whatsapp";

export function DetalheTratamento({ t, invertido = false }: { t: Tratamento; invertido?: boolean }) {
  return (
    <article
      id={t.id}
      aria-labelledby={`titulo-${t.id}`}
      className="secao scroll-mt-20"
      data-fundo={invertido ? "linho" : "marfim"}
    >
      <div className="container-vl grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className={`lg:col-span-5 ${invertido ? "lg:order-2 lg:col-start-8" : ""}`}>
          <div className="lg:sticky lg:top-28">
            <Foto
              id={t.foto}
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="arco aspect-[4/5] w-full"
              revelar
            />
          </div>
        </div>

        <div className={`lg:col-span-6 ${invertido ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}>
          <p className="rotulo mb-6" data-revelar>
            Tratamento
          </p>
          <h2 id={`titulo-${t.id}`} className="font-display text-display-lg font-light" data-titulo>
            {t.nome}
          </h2>
          <p className="mt-4 font-display text-2xl italic text-tinta-suave" data-revelar>
            {t.chamada}
          </p>
          <p className="text-lead mt-8" data-revelar>
            {t.descricao}
          </p>

          <dl className="mt-12 grid gap-10 border-t border-tinta/15 pt-10 md:grid-cols-[10rem_1fr]" data-revelar>
            <dt className="font-display text-2xl italic">Objetivo</dt>
            <dd className="texto-suave leading-relaxed">{t.objetivo}</dd>
            <dt className="font-display text-2xl italic">Informações gerais</dt>
            <dd>
              <ul className="space-y-3">
                {t.informacoes.map((info) => (
                  <li key={info} className="texto-suave flex gap-3 leading-relaxed">
                    <span aria-hidden="true" className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-champagne" />
                    {info}
                  </li>
                ))}
              </ul>
            </dd>
          </dl>

          <div className="mt-14" data-revelar>
            <h3 className="mb-4 font-display text-display-sm font-light">Perguntas frequentes</h3>
            <Acordeao itens={t.faq} />
          </div>

          <div
            role="note"
            className="mt-12 flex gap-4 rounded-[3px] border border-champagne/60 bg-porcelana/50 p-5 text-[0.9375rem] leading-relaxed"
            data-revelar
          >
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-bronze" aria-hidden="true" />
            <p>
              <strong className="font-semibold">A indicação depende de avaliação profissional.</strong>{" "}
              As informações desta página são gerais e não substituem a consulta com a equipe da
              ViaLume.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap" data-revelar>
            <Botao href={`/agendamento/?tratamento=${t.id}`}>Solicitar uma avaliação</Botao>
            <Botao href={linkWhatsapp(t.mensagemWhatsapp)} variante="secundario" icone={<IconeWhatsapp />}>
              Tirar dúvidas no WhatsApp
            </Botao>
          </div>
          {MODO_DEMONSTRACAO && t.demonstrativo && (
            <p className="mt-6 text-xs text-tinta-suave">
              Texto demonstrativo — a ser validado pela ViaLume.
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
