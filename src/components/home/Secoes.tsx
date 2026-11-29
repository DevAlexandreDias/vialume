import { Acordeao } from "@/components/ui/Acordeao";
import { Botao, IconeWhatsapp } from "@/components/ui/Botao";
import { Foto } from "@/components/ui/Foto";
import { MapaEmbed } from "@/components/contact/MapaEmbed";
import { empresa, faqGeral, mapa } from "@/content/site";
import { linkWhatsapp } from "@/lib/whatsapp";

export function PerguntasFrequentes() {
  return (
    <section aria-labelledby="titulo-faq" className="secao" data-fundo="marfim">
      <div className="container-vl grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="rotulo mb-8" data-revelar>
              Perguntas frequentes
            </p>
            <h2 id="titulo-faq" className="font-display text-display-md font-light" data-titulo>
              Antes de começar, <em className="italico">tire suas dúvidas.</em>
            </h2>
            <p className="texto-suave mt-6 max-w-sm" data-revelar>
              Não encontrou o que procura? A equipe responde pelo WhatsApp, sem compromisso.
            </p>
            <a
              href={linkWhatsapp("Olá, ViaLume! Vi as perguntas frequentes no site e tenho uma dúvida:")}
              target="_blank"
              rel="noopener noreferrer"
              className="link-luz-fixo mt-6 inline-flex items-center gap-2 text-[0.9375rem] font-semibold"
              data-revelar
            >
              <IconeWhatsapp /> Enviar uma pergunta
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6" data-revelar>
          <Acordeao itens={faqGeral} />
        </div>
      </div>
    </section>
  );
}

export function Localizacao() {
  return (
    <section aria-labelledby="titulo-local" className="secao relative overflow-hidden" data-fundo="linho">
      <div className="container-vl">
        <p className="rotulo mb-8" data-revelar>
          Localização
        </p>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <h2 id="titulo-local" className="font-display font-light">
              <span className="block text-display-sm italic text-tinta-suave" data-revelar>
                No coração de
              </span>
              <span className="block text-[clamp(4.2rem,2rem+10vw,11rem)] leading-[0.9] tracking-[-0.03em]" data-titulo>
                Tambaú
              </span>
            </h2>
            <address className="mt-10 grid gap-8 not-italic sm:grid-cols-2" data-revelar>
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.12em] text-bronze">ENDEREÇO</p>
                <p className="text-lead leading-snug">
                  {empresa.endereco.local}
                  <br />
                  {empresa.endereco.rua}
                  <br />
                  {empresa.endereco.complemento}
                </p>
                <p className="texto-suave mt-1">
                  {empresa.endereco.bairro}, {empresa.endereco.cidade} — {empresa.endereco.uf}
                </p>
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.12em] text-bronze">CONTATO</p>
                <a
                  href={linkWhatsapp()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-luz-fixo text-lead"
                >
                  WhatsApp {empresa.whatsappExibicao}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
                <p className="texto-suave mt-2 text-sm">Horários: consulte pelo WhatsApp.</p>
              </div>
            </address>
            <div className="mt-10 flex flex-wrap gap-3" data-revelar>
              <Botao href={mapa.rota}>Como chegar</Botao>
            </div>
          </div>
          <div className="lg:col-span-6" data-revelar>
            <MapaEmbed className="aspect-[4/3.2] w-full lg:aspect-auto lg:h-full lg:min-h-[30rem]" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ChamadaFinal() {
  return (
    <section aria-labelledby="titulo-chamada" className="relative overflow-hidden" data-fundo="areia">
      <div className="container-vl grid items-center gap-12 py-24 md:py-32 lg:grid-cols-12 lg:gap-8">
        <div className="relative z-10 lg:col-span-6">
          <h2 id="titulo-chamada" className="font-display text-display-lg font-light" data-titulo>
            Reserve um tempo <em className="italico">para você.</em>
          </h2>
          <p className="text-lead texto-suave mt-8 max-w-md" data-revelar>
            Envie sua solicitação com o dia e o período de preferência. A equipe da ViaLume retorna
            pelo WhatsApp para combinar o horário.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap" data-revelar>
            <Botao href="/agendamento/">Agendar atendimento</Botao>
            <Botao href={linkWhatsapp()} variante="secundario" icone={<IconeWhatsapp />}>
              Prefiro conversar pelo WhatsApp
            </Botao>
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <Foto
            id="luz"
            sizes="(min-width: 1024px) 36vw, 100vw"
            className="arco mx-auto aspect-[4/5] w-full max-w-md lg:max-w-none"
            revelar
          />
        </div>
      </div>
    </section>
  );
}
