/**
 * SOLICITAÇÃO DE AGENDAMENTO
 * ------------------------------------------------------------
 * Hoje a solicitação é enviada como mensagem de WhatsApp (wa.me).
 * NÃO existe agenda sincronizada nem confirmação automática.
 *
 * Integração futura: troque o corpo de `enviarSolicitacao` por uma chamada
 * à API do sistema administrativo/calendário (ex.: POST /api/solicitacoes)
 * mantendo o mesmo tipo `SolicitacaoAgendamento`.
 */
import { tratamentos } from "@/content/site";
import { linkWhatsapp } from "./whatsapp";

export type Periodo = "manha" | "tarde";

export type SolicitacaoAgendamento = {
  nome: string;
  telefone: string;
  tratamento: string; // id do tratamento ou "orientacao"
  data: string; // AAAA-MM-DD
  periodo: Periodo | "";
  observacoes: string;
  consentimento: boolean;
};

export const solicitacaoVazia: SolicitacaoAgendamento = {
  nome: "",
  telefone: "",
  tratamento: "",
  data: "",
  periodo: "",
  observacoes: "",
  consentimento: false,
};

export const opcoesTratamento = [
  ...tratamentos.map((t) => ({ valor: t.id, rotulo: t.nome })),
  { valor: "orientacao", rotulo: "Ainda não sei — quero orientação" },
];

export type Erros = Partial<Record<keyof SolicitacaoAgendamento, string>>;

export const apenasDigitos = (v: string) => v.replace(/\D/g, "");

/** (83) 99143-5710 enquanto digita. */
export function mascararTelefone(valor: string) {
  const d = apenasDigitos(valor).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function hojeISO(agora = new Date()) {
  const fuso = agora.getTimezoneOffset() * 60000;
  return new Date(agora.getTime() - fuso).toISOString().slice(0, 10);
}

export function validarCampo(
  campo: keyof SolicitacaoAgendamento,
  s: SolicitacaoAgendamento,
): string | undefined {
  switch (campo) {
    case "nome": {
      const nome = s.nome.trim();
      if (!nome) return "Conte para nós como você se chama.";
      if (nome.split(/\s+/).filter((p) => p.length > 1).length < 2)
        return "Informe nome e sobrenome.";
      return;
    }
    case "telefone": {
      const d = apenasDigitos(s.telefone);
      if (!d) return "Informe um telefone para contato.";
      if (d.length < 10 || d.length > 11) return "Use DDD + número, ex.: (83) 99999-9999.";
      return;
    }
    case "tratamento":
      return s.tratamento ? undefined : "Escolha um tratamento ou a opção de orientação.";
    case "data":
      if (!s.data) return "Escolha uma data de preferência.";
      if (s.data < hojeISO()) return "Escolha uma data a partir de hoje.";
      return;
    case "periodo":
      return s.periodo ? undefined : "Escolha manhã ou tarde.";
    case "consentimento":
      return s.consentimento ? undefined : "Precisamos da sua autorização para entrar em contato.";
    default:
      return;
  }
}

export const camposObrigatorios: (keyof SolicitacaoAgendamento)[] = [
  "nome",
  "telefone",
  "tratamento",
  "data",
  "periodo",
  "consentimento",
];

export function validar(s: SolicitacaoAgendamento): Erros {
  const erros: Erros = {};
  for (const campo of camposObrigatorios) {
    const e = validarCampo(campo, s);
    if (e) erros[campo] = e;
  }
  return erros;
}

export function formatarData(iso: string) {
  const [a, m, d] = iso.split("-").map(Number);
  const data = new Date(a, m - 1, d);
  return data.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
  });
}

export function montarMensagem(s: SolicitacaoAgendamento) {
  const tratamento =
    opcoesTratamento.find((o) => o.valor === s.tratamento)?.rotulo ?? s.tratamento;
  const linhas = [
    "Olá, ViaLume! Gostaria de solicitar um agendamento pelo site.",
    "",
    `*Nome:* ${s.nome.trim()}`,
    `*Telefone:* ${s.telefone}`,
    `*Tratamento de interesse:* ${tratamento}`,
    `*Data preferencial:* ${formatarData(s.data)}`,
    `*Período:* ${s.periodo === "manha" ? "Manhã" : "Tarde"}`,
  ];
  if (s.observacoes.trim()) linhas.push(`*Observações:* ${s.observacoes.trim()}`);
  linhas.push(
    "",
    "Sei que esta é uma solicitação e aguardo a confirmação do horário. Autorizo o contato por WhatsApp.",
  );
  return linhas.join("\n");
}

/** Ponto único de envio — troque aqui pela API quando houver sistema administrativo. */
export function enviarSolicitacao(s: SolicitacaoAgendamento) {
  const mensagem = montarMensagem(s);
  return { mensagem, url: linkWhatsapp(mensagem) };
}
