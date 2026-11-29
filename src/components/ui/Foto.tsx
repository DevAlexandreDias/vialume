import { fotos, fontesDaFoto, type FotoId } from "@/content/imagens";
import { MODO_DEMONSTRACAO } from "@/content/site";

type Props = {
  id: FotoId;
  sizes: string;
  className?: string;
  imgClassName?: string;
  prioridade?: boolean;
  graduada?: boolean;
  selo?: boolean;
  revelar?: boolean; // ativa a revelação por máscara no scroll
  parallax?: number; // intensidade sutil (ex.: 6 = 6%)
  maxLargura?: number;
};

/** Fotografia responsiva com srcSet, sem layout shift e com selo de imagem demonstrativa. */
export function Foto({
  id,
  sizes,
  className = "",
  imgClassName = "",
  prioridade = false,
  graduada = true,
  selo = true,
  revelar = false,
  parallax,
  maxLargura,
}: Props) {
  const foto = fotos[id];
  const { src, srcSet } = fontesDaFoto(foto, maxLargura);
  return (
    <div
      className={`foto ${graduada ? "foto-graduada" : ""} ${className}`}
      data-revelar-foto={revelar ? "" : undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={foto.alt}
        width={foto.largura}
        height={foto.altura}
        loading={prioridade ? "eager" : "lazy"}
        fetchPriority={prioridade ? "high" : "auto"}
        decoding="async"
        style={{ objectPosition: foto.foco }}
        className={`${parallax ? "scale-[1.12]" : ""} ${imgClassName}`}
        data-parallax={parallax}
      />
      {selo && MODO_DEMONSTRACAO && foto.demonstrativa && (
        <span className="selo-demo">Imagem demonstrativa</span>
      )}
    </div>
  );
}
