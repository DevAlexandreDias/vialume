import type { Metadata } from "next";
import { SeletorTratamentos } from "@/components/treatments/SeletorTratamentos";
import { DetalheTratamento } from "@/components/treatments/DetalheTratamento";
import { CabecalhoPagina } from "@/components/ui/CabecalhoPagina";
import { ChamadaFinal } from "@/components/home/Secoes";
import { tratamentos } from "@/content/site";

export const metadata: Metadata = {
  title: "Tratamentos",
  description:
    "Depilação a laser, tratamento de manchas e clareamento e harmonização de glúteos em Tambaú, João Pessoa. Conheça cada cuidado e solicite uma avaliação na ViaLume.",
  alternates: { canonical: "tratamentos/" },
};

export default function PaginaTratamentos() {
  return (
    <>
      <CabecalhoPagina
        rotulo="Tratamentos"
        titulo={
          <>
            Cuidados pensados <em className="italico">para a sua pele.</em>
          </>
        }
        texto="Depilação a laser, tratamento de manchas e harmonização de glúteos, sempre a partir de uma avaliação individual. Escolha um cuidado para conhecer melhor."
      />
      <SeletorTratamentos />
      {tratamentos.map((t, i) => (
        <DetalheTratamento key={t.id} t={t} invertido={i % 2 === 1} />
      ))}
      <ChamadaFinal />
    </>
  );
}
