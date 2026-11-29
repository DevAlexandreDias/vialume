import { Hero } from "@/components/hero/Hero";
import { Introducao } from "@/components/home/Introducao";
import { VitrineTratamentos } from "@/components/home/VitrineTratamentos";
import { Experiencia } from "@/components/home/Experiencia";
import { Jornada } from "@/components/home/Jornada";
import { PerguntasFrequentes, Localizacao, ChamadaFinal } from "@/components/home/Secoes";

export default function Inicio() {
  return (
    <>
      <Hero />
      <Introducao />
      <VitrineTratamentos />
      <Experiencia />
      <Jornada />
      <PerguntasFrequentes />
      <Localizacao />
      <ChamadaFinal />
    </>
  );
}
