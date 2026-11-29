/**
 * FOTOGRAFIAS
 * ------------------------------------------------------------
 * Todas as imagens abaixo são DEMONSTRATIVAS (Unsplash, licença gratuita)
 * e NÃO retratam a ViaLume, sua equipe ou suas clientes.
 * Para trocar por fotos oficiais: substitua `src` por um caminho local
 * (ex.: "/fotos/hero.jpg" dentro de /public) e ajuste `alt` e `credito`.
 */

export type Foto = {
  src: string; // URL base (Unsplash) ou caminho local em /public
  alt: string;
  largura: number;
  altura: number;
  foco?: string; // object-position
  credito: string;
  link: string;
  demonstrativa: boolean;
};

const u = (id: string) => `https://images.unsplash.com/${id}`;

export const fotos = {
  hero: {
    src: u("photo-1569826643995-2442ce6bf97e"),
    alt: "Retrato de mulher com feixes de luz natural atravessando o rosto e os ombros",
    largura: 5472,
    altura: 3545,
    foco: "28% 40%",
    credito: "Nicola König",
    link: "https://unsplash.com/photos/ctgklTvHn9c",
    demonstrativa: true,
  },
  perfil: {
    src: u("photo-1688681637923-ecd02b7ce81b"),
    alt: "Perfil de mulher de cabelos longos, com luz suave e clara ao fundo",
    largura: 6000,
    altura: 3375,
    foco: "35% 50%",
    credito: "Christian Gafenesch",
    link: "https://unsplash.com/photos/6KMAbT1w7MQ",
    demonstrativa: true,
  },
  colo: {
    src: u("photo-1692776092941-b45565a5075f"),
    alt: "Detalhe de pele com gotas de água sobre o colo, em luz lateral suave",
    largura: 4000,
    altura: 5336,
    foco: "50% 45%",
    credito: "Alexandra Leru",
    link: "https://unsplash.com/photos/TQivHkg290M",
    demonstrativa: true,
  },
  sardas: {
    src: u("photo-1759354087621-37d6dd79886a"),
    alt: "Retrato de mulher com sardas naturais e lenço claro, em luz de janela",
    largura: 4000,
    altura: 6000,
    foco: "50% 30%",
    credito: "mohammad haghani",
    link: "https://unsplash.com/photos/d8Z0vWr0JN0",
    demonstrativa: true,
  },
  acolhimento: {
    src: u("photo-1535588706069-af8f2d837332"),
    alt: "Mulher de tranças sorrindo de olhos fechados, com o rosto apoiado no ombro",
    largura: 3648,
    altura: 5472,
    foco: "50% 35%",
    credito: "Leighann Blackwood",
    link: "https://unsplash.com/photos/EUedgXxvTAs",
    demonstrativa: true,
  },
  janela: {
    src: u("photo-1518705850304-79dfe47825fd"),
    alt: "Mulher olhando pela janela em fotografia preto e branco, ombros à mostra",
    largura: 5184,
    altura: 3456,
    foco: "60% 40%",
    credito: "Jacky Zeng",
    link: "https://unsplash.com/photos/nu53vVzHJ0Y",
    demonstrativa: true,
  },
  maos: {
    src: u("photo-1662580946467-9279de61ed99"),
    alt: "Duas mãos em gesto delicado sobre fundo escuro",
    largura: 4000,
    altura: 4000,
    foco: "50% 50%",
    credito: "Jocelyn Morales",
    link: "https://unsplash.com/photos/AuYlpcx8piI",
    demonstrativa: true,
  },
  contorno: {
    src: u("photo-1652181821085-7f1d4904eb9f"),
    alt: "Silhueta de mulher de costas, em body preto, com luz suave e fundo bege",
    largura: 4000,
    altura: 6000,
    foco: "50% 62%",
    credito: "Yuliia Tretynychenko",
    link: "https://unsplash.com/photos/SEoXViX9bLA",
    demonstrativa: true,
  },
  tecido: {
    src: u("photo-1756068785746-8aa1a82d2d1d"),
    alt: "Dobras suaves de tecido claro",
    largura: 4000,
    altura: 6000,
    foco: "50% 50%",
    credito: "Pawel Czerwinski",
    link: "https://unsplash.com/photos/FCB0X2y19M8",
    demonstrativa: true,
  },
  luz: {
    src: u("photo-1760783320682-760eb46774f3"),
    alt: "Luz de fim de tarde entrando por uma janela e iluminando uma planta",
    largura: 4000,
    altura: 5333,
    foco: "45% 50%",
    credito: "Philipp Hubert",
    link: "https://unsplash.com/photos/mX_f_idW_Ms",
    demonstrativa: true,
  },
} satisfies Record<string, Foto>;

export type FotoId = keyof typeof fotos;

const LARGURAS = [480, 768, 1080, 1440, 1920, 2400];

/** Gera src/srcSet otimizados (Unsplash entrega WebP/AVIF automaticamente). */
export function fontesDaFoto(foto: Foto, maxLargura = 2400) {
  if (!foto.src.startsWith("http")) {
    const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
    return { src: base + foto.src, srcSet: undefined };
  }
  const larguras = LARGURAS.filter((w) => w <= maxLargura);
  const url = (w: number) => `${foto.src}?auto=format&fit=crop&q=72&w=${w}`;
  return {
    src: url(larguras[Math.min(2, larguras.length - 1)]),
    srcSet: larguras.map((w) => `${url(w)} ${w}w`).join(", "),
  };
}
