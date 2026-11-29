import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Botao, IconeWhatsapp } from "@/components/ui/Botao";
import { empresa, mapa, navegacao, tratamentos, MODO_DEMONSTRACAO } from "@/content/site";
import { fotos } from "@/content/imagens";
import { linkWhatsapp } from "@/lib/whatsapp";

export function Footer() {
  const ano = new Date().getFullYear();
  return (
    <footer className="tema-noite relative overflow-hidden pb-28 lg:pb-24" data-fundo="noite">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-champagne/10 blur-3xl"
      />
      <div className="container-vl relative pt-20 md:pt-28">
        <div className="grid gap-10 border-b border-marfim/15 pb-16 md:grid-cols-[1.4fr_1fr] md:items-end">
          <p className="font-display text-display-md font-light">
            Uma conversa sem compromisso
            <span className="italico text-champagne"> pode ser o primeiro cuidado.</span>
          </p>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Botao href={linkWhatsapp()} variante="claro" icone={<IconeWhatsapp />}>
              Fale com a ViaLume
            </Botao>
          </div>
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div className="space-y-5">
            <Link href="/" className="inline-block">
              <Logo descricao rotulo="ViaLume Depilação e Clareamento, página inicial" />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-marfim/70">
              {empresa.segmento} em João Pessoa, com atendimento personalizado e reservado.
            </p>
          </div>

          <nav aria-label="Rodapé">
            <h2 className="mb-5 font-sans text-xs font-semibold tracking-[0.12em] text-champagne">
              NAVEGAÇÃO
            </h2>
            <ul className="space-y-3 text-[0.9375rem]">
              {navegacao.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-luz text-marfim/85 hover:text-marfim">
                    {n.rotulo}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/agendamento/" className="link-luz text-marfim/85 hover:text-marfim">
                  Agendamento
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="mb-5 font-sans text-xs font-semibold tracking-[0.12em] text-champagne">
              TRATAMENTOS
            </h2>
            <ul className="space-y-3 text-[0.9375rem]">
              {tratamentos.map((t) => (
                <li key={t.id}>
                  <Link
                    href={`/tratamentos/#${t.id}`}
                    className="link-luz text-marfim/85 hover:text-marfim"
                  >
                    {t.nomeCurto}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <address className="space-y-4 not-italic">
            <h2 className="mb-5 font-sans text-xs font-semibold tracking-[0.12em] text-champagne">
              ONDE ESTAMOS
            </h2>
            <p className="text-[0.9375rem] leading-relaxed text-marfim/85">
              {empresa.endereco.local}
              <br />
              {empresa.endereco.rua} · {empresa.endereco.complemento}
              <br />
              {empresa.endereco.bairro}, {empresa.endereco.cidade} — {empresa.endereco.uf}
            </p>
            <p className="flex flex-col gap-2 text-[0.9375rem]">
              <a
                href={linkWhatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                className="link-luz inline-flex w-fit items-center gap-2 text-marfim"
              >
                <IconeWhatsapp /> WhatsApp {empresa.whatsappExibicao}
              </a>
              <a
                href={mapa.rota}
                target="_blank"
                rel="noopener noreferrer"
                className="link-luz w-fit text-marfim/85"
              >
                Ver rota no Google Maps
              </a>
            </p>
            {empresa.horarios ? (
              <ul className="text-sm text-marfim/70">
                {empresa.horarios.map((h) => (
                  <li key={h.dias}>
                    {h.dias}: {h.horas}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-marfim/60">Horários de atendimento: consulte pelo WhatsApp.</p>
            )}
          </address>
        </div>

        <div className="flex flex-col gap-6 border-t border-marfim/15 py-8 text-xs leading-relaxed text-marfim/55 md:flex-row md:items-start md:justify-between">
          <div className="max-w-2xl space-y-2">
            <p>
              © {ano} {empresa.nomeCompleto}. As indicações de tratamento dependem de avaliação
              profissional.
            </p>
            {MODO_DEMONSTRACAO && (
              <p>
                Proposta digital desenvolvida pela KODEX Technology. Imagens e parte dos textos são
                demonstrativos e serão substituídos por material oficial da ViaLume. Fotografias
                (Unsplash):{" "}
                {Object.values(fotos).map((f, i, arr) => (
                  <span key={f.link}>
                    <a
                      href={f.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-marfim/25 underline-offset-2 hover:text-marfim"
                    >
                      {f.credito}
                    </a>
                    {i < arr.length - 1 ? ", " : "."}
                  </span>
                ))}
              </p>
            )}
          </div>
          <a href="#topo" className="link-luz shrink-0 text-marfim/80 hover:text-marfim">
            Voltar ao topo ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
