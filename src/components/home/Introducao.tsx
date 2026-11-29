import { Foto } from "@/components/ui/Foto";

export function Introducao() {
  return (
    <section id="introducao" aria-labelledby="titulo-intro" className="secao relative overflow-hidden" data-fundo="marfim">
      {/* tipografia como composição: a palavra "lume" atravessa a seção */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -right-[4vw] top-[14%] select-none font-display text-[clamp(9rem,26vw,24rem)] font-light italic leading-none text-nude/35"
        data-revelar="60"
      >
        lume
      </p>
      <div className="container-vl relative grid gap-y-14 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-8">
          <p className="rotulo mb-8" data-revelar>
            A ViaLume
          </p>
          <h2 id="titulo-intro" className="font-display text-display-lg font-light" data-titulo>
            Cuidar da pele é também cuidar de como <em className="italico">você se sente nela.</em>
          </h2>
        </div>

        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2">
          <Foto
            id="perfil"
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="aspect-[16/10] rounded-[3px]"
            revelar
            parallax={7}
          />
        </div>

        <div className="flex flex-col justify-end gap-8 lg:col-span-4 lg:col-start-9 lg:row-start-2 lg:pb-4">
          <p className="text-lead" data-revelar>
            Na ViaLume, cada atendimento começa por ouvir você. Depilação a laser, cuidados com
            manchas e harmonização de glúteos são indicados com calma, depois de uma avaliação, no
            seu ritmo.
          </p>
          <ul className="divide-y divide-tinta/12 border-y border-tinta/12 text-[0.9375rem]" data-revelar>
            {[
              ["Atendimento", "personalizado e sem pressa"],
              ["Ambiente", "reservado e acolhedor"],
              ["Indicação", "sempre após avaliação"],
            ].map(([a, b]) => (
              <li key={a} className="flex items-baseline justify-between gap-6 py-4">
                <span className="font-display text-xl italic">{a}</span>
                <span className="texto-suave text-right">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
