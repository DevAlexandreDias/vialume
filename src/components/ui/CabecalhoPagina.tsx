import type { CSSProperties, ReactNode } from "react";

/** Abertura editorial das páginas internas. */
export function CabecalhoPagina({
  rotulo,
  titulo,
  texto,
  children,
}: {
  rotulo: string;
  titulo: ReactNode;
  texto?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-14 pt-36 md:pb-20 md:pt-48" data-fundo="marfim">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgb(233_214_200/0.9),transparent_68%)]"
      />
      <div className="container-vl relative grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">
          <p className="intro-subir rotulo mb-8" style={{ "--atraso": "0.1s" } as CSSProperties}>
            {rotulo}
          </p>
          <h1
            className="intro-subir font-display text-display-lg font-light"
            style={{ "--atraso": "0.2s" } as CSSProperties}
          >
            {titulo}
          </h1>
        </div>
        {texto && (
          <p
            className="intro-subir text-lead texto-suave self-end lg:col-span-4"
            style={{ "--atraso": "0.45s" } as CSSProperties}
          >
            {texto}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
