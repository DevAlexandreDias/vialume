import { Botao } from "@/components/ui/Botao";

export default function NaoEncontrada() {
  return (
    <section className="flex min-h-[80svh] items-center pt-28" data-fundo="marfim">
      <div className="container-vl">
        <p className="rotulo mb-8">Página não encontrada</p>
        <h1 className="font-display text-display-lg font-light">
          Este caminho <em className="italico">não leva a lugar nenhum.</em>
        </h1>
        <p className="text-lead texto-suave mt-6 max-w-lg">
          O endereço pode ter mudado. Volte ao início ou fale com a ViaLume.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Botao href="/">Voltar ao início</Botao>
          <Botao href="/agendamento/" variante="secundario">
            Agendar atendimento
          </Botao>
        </div>
      </div>
    </section>
  );
}
