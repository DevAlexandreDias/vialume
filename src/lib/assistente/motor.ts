/**
 * ASSISTENTE "LUME" — MOTOR DE RESPOSTAS (DEMONSTRATIVO)
 * ------------------------------------------------------------
 * Funciona 100% no navegador, sem chamar nenhuma API de IA:
 *  - o site é estático (GitHub Pages) e uma chave de API não pode ficar no navegador;
 *  - respostas vêm SÓ do conteúdo de src/content/site.ts (nada é inventado);
 *  - perguntas de saúde nunca recebem orientação: sempre avaliação profissional;
 *  - não pede nem guarda dados pessoais.
 *
 * Para trocar por um modelo de linguagem no futuro, implemente outro
 * `ProvedorAssistente` (ver docs/assistente-ia.md) e mantenha a interface.
 */
import { empresa, enderecoLinha, mapa, tratamentos, type Tratamento, type TratamentoId } from "@/content/site";
import { linkWhatsapp } from "@/lib/whatsapp";
import { distancia, normalizar, tokens } from "./normalizar";

export type Acao = { rotulo: string; href: string; tipo: "interno" | "whatsapp" | "externo" };

export type Resposta = {
  intencao: string;
  texto: string[];
  acoes?: Acao[];
  sugestoes?: string[];
  tratamento?: TratamentoId;
};

export type Contexto = { tratamento?: TratamentoId };

export interface ProvedorAssistente {
  responder(mensagem: string, contexto: Contexto): Promise<Resposta>;
}

export const SUGESTOES_INICIAIS = [
  "Quais tratamentos vocês fazem?",
  "Como funciona a depilação a laser?",
  "Quero saber sobre harmonização de glúteos",
  "Quanto custa?",
  "Onde fica a clínica?",
  "Como faço para agendar?",
];

// ---------------------------------------------------------------------------
// Intenções: termos já normalizados (sem acento). Frases com espaço contam mais.
// ---------------------------------------------------------------------------
type Intencao = { id: string; termos: string[] };

const TOPICOS: Record<TratamentoId, string[]> = {
  "depilacao-laser": [
    "!depilacao", "!depilar", "!laser", "pelos", "pelinhos", "axila", "axilas", "virilha",
    "buco", "perna", "pernas", "foliculite", "encravado", "encravados", "barba", "lamina", "cera",
  ],
  "manchas-clareamento": [
    "!mancha", "!manchas", "manchinha", "!clareamento", "!clarear", "clareia", "uniformizar", "pigmentacao",
    "!melasma", "sarda", "sardas", "escurecida", "escurecimento", "virilha escura", "axila escura", "tom da pele",
  ],
  "harmonizacao-gluteos": [
    "!gluteos", "!glutea", "gluteas", "harmonizacao", "harmonizar", "harmonizacao de gluteos",
    "levantar o gluteos", "volume", "empinar", "contorno",
  ],
};

const ASPECTOS: Intencao[] = [
  {
    id: "saude",
    termos: [
      "gravida", "gravidez", "gestante", "gestacao", "amamentando", "amamentacao", "lactante",
      "remedio", "remedios", "medicamento", "medicamentos", "roacutan", "isotretinoina", "antibiotico",
      "doenca", "diabetes", "diabetica", "cancer", "quimioterapia", "hipertensao", "alergia", "alergica",
      "alergico", "lupus", "vitiligo", "queloide", "herpes", "anticoagulante", "cirurgia", "operei",
      "operada", "infeccao", "ferida", "machucado", "irritada", "irritacao", "inflamada",
    ],
  },
  {
    id: "preco",
    termos: [
      "preco", "precos", "valor", "valores", "quanto custa", "quanto e", "quanto fica", "quanto sai",
      "custa", "custo", "orcamento", "pagamento", "pagar", "parcela", "parcelar", "parcelado", "pix",
      "cartao", "promocao", "desconto", "pacote", "barato", "caro",
    ],
  },
  {
    id: "sessoes",
    termos: [
      "sessao", "sessoes", "quantas vezes", "quantas sessoes", "quanto tempo", "demora", "resultado",
      "resultados", "definitivo", "definitiva", "dura", "duracao", "intervalo", "quando vejo", "permanente",
    ],
  },
  {
    id: "dor",
    termos: ["doi", "dor", "doer", "dolorido", "dolorosa", "machuca", "incomoda", "desconforto", "anestesia", "arde", "ardencia"],
  },
  {
    id: "seguranca",
    termos: ["seguro", "segura", "risco", "riscos", "perigoso", "perigosa", "efeito colateral", "efeitos colaterais", "contraindicacao", "contraindicacoes", "queimar", "queimadura", "cuidados depois", "pos procedimento", "recuperacao"],
  },
  {
    id: "tons",
    termos: ["pele negra", "pele escura", "pele morena", "morena", "negra", "tom de pele", "pele clara", "pelo branco", "pelos brancos", "pelo loiro", "pelos loiros", "fototipo"],
  },
  {
    id: "avaliacao",
    termos: ["avaliacao", "avaliar", "consulta", "primeira vez", "como funciona o atendimento", "como e o atendimento"],
  },
  {
    id: "agendar",
    termos: [
      "agendar", "agendamento", "marcar", "agenda", "horario disponivel", "horarios disponiveis",
      "vaga", "vagas", "reservar", "reserva", "disponibilidade", "quero fazer", "quero comecar",
    ],
  },
  {
    id: "horario",
    termos: ["horario", "horarios", "funciona hoje", "funciona sabado", "funciona domingo", "dias funciona", "funcionamento", "abre", "fecha", "aberto", "aberta", "sabado", "domingo", "feriado", "que horas"],
  },
  {
    id: "endereco",
    termos: [
      "onde", "endereco", "localizacao", "local", "fica", "chegar", "como chego", "shopping", "piramide",
      "tambau", "mapa", "rota", "estacionamento", "estacionar", "joao pessoa",
    ],
  },
  {
    id: "contato",
    termos: ["whatsapp", "telefone", "contato", "ligar", "falar com", "atendente", "humano", "pessoa", "numero", "instagram"],
  },
  {
    id: "lista",
    termos: [
      "tratamentos", "tratamento", "servicos", "servico", "procedimentos", "procedimento", "o que voces fazem",
      "o que voces oferecem", "oferecem", "opcoes", "cuidados",
    ],
  },
  {
    id: "publico",
    termos: ["homem", "homens", "masculino", "masculina", "crianca", "criancas", "menor de idade", "adolescente", "idade", "idosa", "idoso"],
  },
  { id: "sobre", termos: ["quem sao", "sobre a vialume", "sobre voces", "a clinica", "vialume", "essencia", "equipe"] },
  { id: "ia", termos: ["robo", "bot", "chatbot", "inteligencia artificial", "voce e real", "voce e humano", "chatgpt", "ia"] },
  { id: "agradecimento", termos: ["obrigado", "obrigada", "valeu", "agradeco", "muito obrigado", "show", "perfeito", "otimo", "beleza"] },
  { id: "despedida", termos: ["tchau", "ate mais", "ate logo", "falou", "bye"] },
  { id: "saudacao", termos: ["oi", "ola", "oie", "bom dia", "boa tarde", "boa noite", "opa", "eai", "e ai", "hey", "hello"] },
];

// pesos de desempate: segurança primeiro, conversa social por último
const PRIORIDADE: Record<string, number> = {
  saude: 100, publico: 9, preco: 9, sessoes: 8, dor: 8, seguranca: 8, tons: 8, avaliacao: 7, agendar: 7,
  horario: 6, endereco: 6, contato: 5, ia: 5, lista: 4, sobre: 3, agradecimento: 2, despedida: 2, saudacao: 1,
};

/**
 * Pontuação: cada palavra da mensagem conta no máximo uma vez por intenção
 * (o melhor termo que ela casar); frases inteiras somam à parte.
 * Termos com "!" são os nomes principais de um tratamento e valem mais no desempate.
 */
function pontuar(texto: string, palavras: string[], termos: string[]): number {
  let pontos = 0;
  const simples: { termo: string; peso: number }[] = [];
  for (const bruto of termos) {
    const principal = bruto.startsWith("!");
    const termo = principal ? bruto.slice(1) : bruto;
    const peso = principal ? 1.5 : 1;
    if (termo.includes(" ")) {
      if (` ${texto} `.includes(` ${termo} `)) pontos += 2 * peso;
    } else simples.push({ termo, peso });
  }
  for (const p of new Set(palavras)) {
    let melhor = 0;
    for (const { termo, peso } of simples) {
      if (p === termo) melhor = Math.max(melhor, 1.2 * peso);
      else if (termo.length >= 5 && p.length >= 5 && distancia(p, termo, 1) <= 1)
        melhor = Math.max(melhor, 0.8 * peso); // erro de digitação de uma letra
    }
    pontos += melhor;
  }
  return pontos;
}

export function classificar(mensagem: string) {
  const texto = normalizar(mensagem);
  const palavras = tokens(texto);

  let topico: TratamentoId | undefined;
  let melhorTopico = 0;
  for (const [id, termos] of Object.entries(TOPICOS) as [TratamentoId, string[]][]) {
    const p = pontuar(texto, palavras, termos);
    if (p > melhorTopico) {
      melhorTopico = p;
      topico = id;
    }
  }

  const aspectos = ASPECTOS.map((i) => ({ id: i.id, pontos: pontuar(texto, palavras, i.termos) }))
    .filter((a) => a.pontos >= 0.8)
    .sort((a, b) => (PRIORIDADE[b.id] ?? 0) - (PRIORIDADE[a.id] ?? 0) || b.pontos - a.pontos);

  // conversa social só vence se não houver outra pergunta na mesma mensagem
  const relevantes = aspectos.filter((a) => !["saudacao", "agradecimento", "despedida"].includes(a.id));
  let aspecto: string | undefined = (relevantes[0] ?? aspectos[0])?.id;
  // "lista" (tratamentos) perde para um tratamento específico citado
  if (aspecto === "lista" && topico) aspecto = undefined;
  // "harmonização" sozinha (ex.: "harmonização facial") só conta se não for outra região
  if (topico === "harmonizacao-gluteos" && /facial|rosto|labio|labios|olheira/.test(texto)) topico = undefined;

  return { texto, topico: melhorTopico >= 0.8 ? topico : undefined, aspecto, saudou: aspectos.some((a) => a.id === "saudacao") };
}

// ---------------------------------------------------------------------------
// Respostas (somente com informações do site)
// ---------------------------------------------------------------------------
const porId = (id?: TratamentoId) => tratamentos.find((t) => t.id === id);

const acaoWhats = (mensagem: string, rotulo = "Falar com a equipe no WhatsApp"): Acao => ({
  rotulo,
  href: linkWhatsapp(mensagem),
  tipo: "whatsapp",
});
const acaoAgendar = (t?: Tratamento): Acao => ({
  rotulo: "Solicitar agendamento",
  href: t ? `/agendamento/?tratamento=${t.id}` : "/agendamento/",
  tipo: "interno",
});
const acaoTratamento = (t: Tratamento): Acao => ({
  rotulo: `Ver ${t.nomeCurto.toLowerCase()}`,
  href: `/tratamentos/#${t.id}`,
  tipo: "interno",
});
const sobreTratamento = (t?: Tratamento) => (t ? ` sobre ${t.nome.toLowerCase()}` : "");
const deTratamento = (t?: Tratamento) => (t ? ` de ${t.nome.toLowerCase()}` : "");
const paraTratamento = (t?: Tratamento) => (t ? ` para ${t.nome.toLowerCase()}` : "");

function responderTopico(t: Tratamento): Resposta {
  return {
    intencao: `topico:${t.id}`,
    tratamento: t.id,
    texto: [t.descricao, `O objetivo é: ${t.objetivo.charAt(0).toLowerCase()}${t.objetivo.slice(1)}`, "A indicação depende sempre de uma avaliação profissional."],
    acoes: [acaoTratamento(t), acaoAgendar(t), acaoWhats(t.mensagemWhatsapp, "Tirar dúvidas no WhatsApp")],
    sugestoes: ["Quantas sessões são necessárias?", "Quanto custa?", "Dói?"],
  };
}

function responderAspecto(aspecto: string, t: Tratamento | undefined, texto: string): Resposta | undefined {
  const msgWhats = `Olá, ViaLume! Vim pelo assistente do site e tenho uma dúvida${sobreTratamento(t)}.`;
  switch (aspecto) {
    case "saude":
      return {
        intencao: "saude",
        tratamento: t?.id,
        texto: [
          "Essa é uma questão de saúde, e por aqui eu não consigo orientar com segurança. Gravidez, uso de medicamentos, alergias, doenças ou cirurgias recentes precisam ser avaliados por um profissional antes de qualquer procedimento.",
          "Conte isso à equipe da ViaLume: eles vão te orientar no atendimento de avaliação.",
        ],
        acoes: [acaoWhats(`Olá, ViaLume! Tenho uma dúvida de saúde${sobreTratamento(t)} e gostaria de orientação na avaliação.`), acaoAgendar(t)],
      };
    case "preco":
      return {
        intencao: "preco",
        tratamento: t?.id,
        texto: [
          `Os valores${deTratamento(t)} dependem da avaliação: região, número de sessões e o plano indicado para você.`,
          "A equipe informa valores e formas de pagamento pelo WhatsApp, sem compromisso.",
        ],
        acoes: [acaoWhats(`Olá, ViaLume! Gostaria de saber os valores${deTratamento(t)}.`, "Pedir valores no WhatsApp")],
        sugestoes: t ? ["Quantas sessões são necessárias?", "Como faço para agendar?"] : ["Quais tratamentos vocês fazem?"],
      };
    case "sessoes":
      return {
        intencao: "sessoes",
        tratamento: t?.id,
        texto: [
          t
            ? t.informacoes[0]
            : "O número de sessões e o tempo para ver diferença variam de pessoa para pessoa e de tratamento para tratamento.",
          "Na avaliação você recebe uma orientação realista para o seu caso — sem promessas de resultado.",
        ],
        acoes: [t ? acaoTratamento(t) : acaoAgendar(), acaoWhats(msgWhats)],
      };
    case "dor":
      return {
        intencao: "dor",
        tratamento: t?.id,
        texto: [
          "A sensação varia de pessoa para pessoa e de acordo com a região e o procedimento.",
          "No atendimento a equipe explica o que esperar e os cuidados para o seu conforto, antes de começar.",
        ],
        acoes: [acaoWhats(`Olá, ViaLume! Queria entender como é a sensação durante o procedimento${deTratamento(t)}.`)],
      };
    case "seguranca":
      return {
        intencao: "seguranca",
        tratamento: t?.id,
        texto: [
          "Todo procedimento estético tem indicações, cuidados e possíveis efeitos. Por isso a ViaLume faz uma avaliação antes, para entender sua pele, seu histórico e o que é adequado para você.",
          "Benefícios, riscos e cuidados antes e depois são explicados no atendimento.",
        ],
        acoes: [acaoAgendar(t), acaoWhats(msgWhats)],
      };
    case "tons":
      return {
        intencao: "tons",
        tratamento: t?.id ?? "depilacao-laser",
        texto: [
          "A indicação depende de avaliação profissional, que considera o tom da pele e as características do pelo.",
          "Converse com a equipe para receber uma orientação personalizada para você.",
        ],
        acoes: [acaoWhats(`Olá, ViaLume! Queria saber se${t ? ` ${t.nome.toLowerCase()}` : " o tratamento"} é indicado para o meu tom de pele.`), acaoAgendar(t)],
      };
    case "avaliacao":
      return {
        intencao: "avaliacao",
        tratamento: t?.id,
        texto: [
          "A avaliação é o primeiro passo: uma conversa para conhecer sua pele, seu histórico e o que você deseja, e tirar todas as dúvidas.",
          "Depois dela você recebe uma indicação pensada para você.",
        ],
        acoes: [acaoAgendar(t), acaoWhats(msgWhats)],
      };
    case "agendar":
      return {
        intencao: "agendar",
        tratamento: t?.id,
        texto: [
          "Você pode preencher a solicitação de agendamento no site, com o tratamento, a data e o período de preferência, ou chamar direto no WhatsApp.",
          "É uma solicitação: a equipe confirma data e horário com você pelo WhatsApp.",
        ],
        acoes: [acaoAgendar(t), acaoWhats(`Olá, ViaLume! Gostaria de agendar um atendimento${paraTratamento(t)}.`, "Agendar pelo WhatsApp")],
      };
    case "horario":
      return {
        intencao: "horario",
        texto: empresa.horarios
          ? [`Horários de atendimento: ${empresa.horarios.map((h) => `${h.dias}, ${h.horas}`).join("; ")}.`]
          : ["Os horários de atendimento são combinados com a equipe. Chame no WhatsApp para saber os horários disponíveis."],
        acoes: [acaoWhats("Olá, ViaLume! Quais são os horários de atendimento?", "Perguntar horários")],
      };
    case "endereco":
      return {
        intencao: "endereco",
        texto: [
          `A ViaLume fica no ${empresa.endereco.local}: ${enderecoLinha}.`,
          /estacion/.test(texto) ? "Sobre estacionamento, a equipe confirma as opções pelo WhatsApp." : "",
        ].filter(Boolean),
        acoes: [
          { rotulo: "Como chegar", href: mapa.rota, tipo: "externo" },
          { rotulo: "Ver contato e mapa", href: "/contato/", tipo: "interno" },
        ],
      };
    case "contato":
      return {
        intencao: "contato",
        texto: [`Claro! O WhatsApp da ViaLume é ${empresa.whatsappExibicao}. A equipe responde por lá.`],
        acoes: [acaoWhats(msgWhats, "Abrir conversa no WhatsApp")],
      };
    case "lista":
      return {
        intencao: "lista",
        texto: [
          `A ViaLume oferece ${tratamentos.length} cuidados: ${tratamentos.map((t) => t.nome.toLowerCase()).join(", ").replace(/, ([^,]*)$/, " e $1")}.`,
          "Sobre qual você quer saber mais?",
        ],
        sugestoes: tratamentos.map((t) => t.nomeCurto),
      };
    case "publico":
      return {
        intencao: "publico",
        tratamento: t?.id,
        texto: [
          "Cada indicação é feita depois de uma avaliação individual, que considera quem você é, sua pele e seu histórico.",
          "Pergunte à equipe sobre o atendimento para o seu caso.",
        ],
        acoes: [acaoWhats(`Olá, ViaLume! Gostaria de saber se vocês atendem o meu caso${paraTratamento(t)}.`)],
      };
    case "sobre":
      return {
        intencao: "sobre",
        texto: [
          `A ViaLume é uma clínica de ${empresa.segmento.toLowerCase()} em Tambaú, João Pessoa. O atendimento é personalizado e reservado, e cada indicação vem depois de uma avaliação.`,
        ],
        acoes: [{ rotulo: "Conhecer a essência da ViaLume", href: "/essencia/", tipo: "interno" }],
        sugestoes: ["Quais tratamentos vocês fazem?", "Onde fica a clínica?"],
      };
    case "ia":
      return {
        intencao: "ia",
        texto: [
          "Sou a Lume, um assistente automático de demonstração. Respondo com as informações do site sobre tratamentos, agendamento e localização.",
          "Para qualquer outra dúvida, uma pessoa da equipe te atende no WhatsApp.",
        ],
        acoes: [acaoWhats("Olá, ViaLume! Gostaria de falar com a equipe.", "Falar com uma pessoa")],
      };
    case "agradecimento":
      return { intencao: "agradecimento", texto: ["Por nada! Se quiser, posso te ajudar com mais alguma dúvida."], sugestoes: ["Como faço para agendar?", "Onde fica a clínica?"] };
    case "despedida":
      return { intencao: "despedida", texto: ["Até logo! Quando quiser, é só chamar."] };
    case "saudacao":
      return {
        intencao: "saudacao",
        texto: ["Olá! Eu sou a Lume, assistente da ViaLume. Posso explicar os tratamentos, como funciona o agendamento ou onde a clínica fica."],
        sugestoes: SUGESTOES_INICIAIS.slice(0, 4),
      };
  }
  return undefined;
}

export function responderLocal(mensagem: string, contexto: Contexto = {}): Resposta {
  const limpa = mensagem.trim().slice(0, 400);
  if (!limpa) return { intencao: "vazio", texto: ["Pode escrever sua dúvida."] };

  const { texto, topico, aspecto } = classificar(limpa);
  // continua no assunto da conversa ("e quanto custa?" depois de falar de laser)
  const t = porId(topico) ?? (aspecto && aspecto !== "lista" ? porId(contexto.tratamento) : undefined);

  if (aspecto && aspecto !== "saudacao" && aspecto !== "agradecimento" && aspecto !== "despedida") {
    const r = responderAspecto(aspecto, t, texto);
    if (r) return r;
  }
  if (topico) return responderTopico(porId(topico)!);
  if (aspecto) {
    const r = responderAspecto(aspecto, t, texto);
    if (r) return r;
  }
  return {
    intencao: "nao-entendi",
    texto: [
      "Essa eu não sei responder por aqui. Sou um assistente de demonstração e respondo sobre os tratamentos, o agendamento e a localização da ViaLume.",
      "Você pode escolher uma das opções abaixo ou falar com a equipe no WhatsApp.",
    ],
    acoes: [acaoWhats(`Olá, ViaLume! Vim pelo site e tenho uma dúvida: ${limpa.slice(0, 200)}`, "Perguntar à equipe")],
    sugestoes: SUGESTOES_INICIAIS.slice(0, 4),
  };
}

/** Provedor atual: regras locais, sem custo e sem enviar dados a terceiros. */
export const provedorLocal: ProvedorAssistente = {
  async responder(mensagem, contexto) {
    return responderLocal(mensagem, contexto);
  },
};
