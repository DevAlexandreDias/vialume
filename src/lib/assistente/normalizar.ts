/**
 * Normalização de texto em português do dia a dia:
 * sem acentos, minúsculas, sem pontuação e com abreviações comuns expandidas
 * ("vc" → "voce", "qto" → "quanto", "zap" → "whatsapp").
 */

const ABREVIACOES: Record<string, string> = {
  vc: "voce",
  vcs: "voces",
  voceis: "voces",
  pq: "porque",
  q: "que",
  oq: "o que",
  tb: "tambem",
  tbm: "tambem",
  qto: "quanto",
  qnto: "quanto",
  qt: "quanto",
  qnt: "quanto",
  hj: "hoje",
  td: "tudo",
  blz: "beleza",
  obg: "obrigado",
  obgd: "obrigado",
  obgda: "obrigada",
  vlw: "valeu",
  msg: "mensagem",
  zap: "whatsapp",
  zapzap: "whatsapp",
  wpp: "whatsapp",
  whats: "whatsapp",
  wts: "whatsapp",
  tel: "telefone",
  end: "endereco",
  sab: "sabado",
  dom: "domingo",
  agd: "agendar",
  info: "informacao",
  infos: "informacoes",
  bumbum: "gluteos",
  bunda: "gluteos",
  gluteo: "gluteos",
};

export function normalizar(texto: string): string {
  const base = texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return base
    .split(" ")
    .map((t) => ABREVIACOES[t] ?? t)
    .join(" ");
}

export function tokens(textoNormalizado: string): string[] {
  return textoNormalizado.split(" ").filter(Boolean);
}

/** Distância de edição com limite (para tolerar erros de digitação). */
export function distancia(a: string, b: string, limite = 2): number {
  if (Math.abs(a.length - b.length) > limite) return limite + 1;
  const anterior = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const atual = [i];
    let menor = i;
    for (let j = 1; j <= b.length; j++) {
      const custo = a[i - 1] === b[j - 1] ? 0 : 1;
      atual[j] = Math.min(anterior[j] + 1, atual[j - 1] + 1, anterior[j - 1] + custo);
      menor = Math.min(menor, atual[j]);
    }
    if (menor > limite) return limite + 1;
    anterior.splice(0, anterior.length, ...atual);
  }
  return anterior[b.length];
}
