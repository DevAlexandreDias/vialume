/**
 * CONTEÚDO EDITÁVEL DA VIALUME
 * ------------------------------------------------------------
 * Tudo o que o site diz sobre a clínica está neste arquivo.
 *
 * - Dados CONFIRMADOS (fornecidos no briefing): nome, endereço e WhatsApp.
 * - Itens com `demonstrativo: true` são textos de proposta da KODEX e
 *   devem ser revisados/validados pela ViaLume antes da publicação oficial.
 * - Não incluir preços, tecnologias, equipamentos, certificações,
 *   profissionais ou resultados sem confirmação da clínica.
 */

export const MODO_DEMONSTRACAO = true; // mostra os avisos de "conteúdo demonstrativo"

export const empresa = {
  nome: "ViaLume",
  nomeCompleto: "ViaLume Depilação e Clareamento",
  segmento: "Depilação a laser, tratamento de manchas e harmonização de glúteos",
  whatsapp: "5583991435710",
  whatsappExibicao: "(83) 99143-5710",
  endereco: {
    local: "Shopping Pirâmide",
    rua: "Av. Antônio Lira, 300",
    complemento: "Piso 01, sala 102",
    bairro: "Tambaú",
    cidade: "João Pessoa",
    uf: "PB",
  },
  /** Horários: preencher SOMENTE quando a clínica confirmar. null = não exibir. */
  horarios: null as null | { dias: string; horas: string }[],
  /** Redes sociais: preencher quando confirmadas. */
  instagram: null as null | string,
};

export const enderecoLinha = `${empresa.endereco.rua}, ${empresa.endereco.complemento} · ${empresa.endereco.local}, ${empresa.endereco.bairro} · ${empresa.endereco.cidade} — ${empresa.endereco.uf}`;

const consultaMapa = encodeURIComponent(
  `${empresa.endereco.local}, ${empresa.endereco.rua}, ${empresa.endereco.bairro}, ${empresa.endereco.cidade} - ${empresa.endereco.uf}`,
);
export const mapa = {
  rota: `https://www.google.com/maps/dir/?api=1&destination=${consultaMapa}`,
  abrir: `https://www.google.com/maps/search/?api=1&query=${consultaMapa}`,
  embed: `https://www.google.com/maps?q=${consultaMapa}&z=16&output=embed`,
};

export const navegacao = [
  { href: "/", rotulo: "Início" },
  { href: "/tratamentos/", rotulo: "Tratamentos" },
  { href: "/essencia/", rotulo: "Nossa essência" },
  { href: "/contato/", rotulo: "Contato" },
] as const;

export type TratamentoId = "depilacao-laser" | "manchas-clareamento" | "harmonizacao-gluteos";

export type Tratamento = {
  id: TratamentoId;
  nome: string;
  nomeCurto: string;
  chamada: string;
  descricao: string;
  objetivo: string;
  informacoes: string[];
  faq: { pergunta: string; resposta: string }[];
  foto: import("./imagens").FotoId;
  tom: string; // cor de fundo usada no seletor
  mensagemWhatsapp: string;
  demonstrativo: boolean;
};

export const tratamentos: Tratamento[] = [
  {
    id: "depilacao-laser",
    nome: "Depilação a laser",
    nomeCurto: "Depilação a laser",
    chamada: "Menos pelos, mais leveza no dia a dia.",
    descricao:
      "A depilação a laser usa energia luminosa para atuar no folículo do pelo, diminuindo seu crescimento de forma progressiva. É um cuidado feito em sessões, com intervalos e regiões definidos para você.",
    objetivo:
      "Reduzir os pelos de forma gradual, trazendo mais praticidade e conforto para a rotina — e menos irritação causada por lâminas e cera.",
    informacoes: [
      "O número de sessões e o intervalo entre elas variam de pessoa para pessoa.",
      "Tipo de pele, tipo de pelo e região do corpo são considerados na avaliação.",
      "Orientações de preparo e de cuidados posteriores são passadas no atendimento.",
    ],
    faq: [
      {
        pergunta: "Preciso fazer avaliação antes de começar?",
        resposta:
          "Sim. A avaliação é o momento de entender sua pele, seu histórico e suas expectativas, para que a indicação seja feita com segurança.",
      },
      {
        pergunta: "Quantas sessões vou precisar?",
        resposta:
          "Depende de cada pessoa e de cada região. Na avaliação você recebe uma orientação individual sobre quantidade e intervalo de sessões.",
      },
      {
        pergunta: "Serve para qualquer tom de pele?",
        resposta:
          "A indicação depende de avaliação profissional, que considera o tom da pele e as características do pelo. Converse com a equipe para receber uma orientação personalizada.",
      },
    ],
    foto: "colo",
    tom: "#EFE4D9",
    mensagemWhatsapp:
      "Olá, ViaLume! Conheci os serviços pelo site e gostaria de saber mais sobre depilação a laser. Poderiam me orientar sobre o atendimento?",
    demonstrativo: true,
  },
  {
    id: "manchas-clareamento",
    nome: "Tratamento de manchas e clareamento",
    nomeCurto: "Manchas e clareamento",
    chamada: "Um tom mais uniforme, respeitando a sua pele.",
    descricao:
      "Cuidados voltados a manchas e irregularidades no tom da pele. A abordagem é escolhida depois de uma avaliação cuidadosa, de acordo com o tipo de mancha, a região e a sua rotina.",
    objetivo:
      "Ajudar a uniformizar o tom da pele e suavizar manchas, com um plano de cuidado pensado para você e acompanhamento ao longo do processo.",
    informacoes: [
      "As opções de tratamento são definidas pela clínica após a avaliação.",
      "Manchas têm causas diferentes; por isso, cada plano é individual.",
      "Proteção solar e cuidados em casa fazem parte do resultado.",
    ],
    faq: [
      {
        pergunta: "Todo tipo de mancha pode ser tratado?",
        resposta:
          "Cada mancha tem uma origem. Na avaliação, a equipe identifica as características da sua pele e indica o caminho mais adequado.",
      },
      {
        pergunta: "Quanto tempo leva para ver diferença?",
        resposta:
          "O tempo varia conforme a pele, o tipo de mancha e o cuidado em casa. Na avaliação você recebe uma orientação realista para o seu caso.",
      },
      {
        pergunta: "Posso fazer o tratamento em qualquer época do ano?",
        resposta:
          "A exposição ao sol influencia o cuidado com manchas. A equipe orienta o melhor momento e os cuidados necessários para você.",
      },
    ],
    foto: "sardas",
    tom: "#EBDDD3",
    mensagemWhatsapp:
      "Olá, ViaLume! Conheci os serviços pelo site e gostaria de saber mais sobre tratamento de manchas e clareamento. Poderiam me orientar sobre o atendimento?",
    demonstrativo: true,
  },
  {
    id: "harmonizacao-gluteos",
    nome: "Harmonização de glúteos",
    nomeCurto: "Harmonização de glúteos",
    chamada: "Contornos valorizados, com naturalidade.",
    descricao:
      "Procedimento estético voltado ao contorno da região dos glúteos, que pode trabalhar volume, projeção e firmeza em harmonia com as proporções do seu corpo. A técnica e os produtos são definidos somente após avaliação profissional.",
    objetivo:
      "Valorizar o contorno dos glúteos de forma equilibrada e natural, respeitando as características do seu corpo e as suas expectativas.",
    informacoes: [
      "A técnica, os produtos e o número de sessões são definidos pela clínica após a avaliação.",
      "Histórico de saúde, proporções do corpo e expectativas são considerados na indicação.",
      "Benefícios, riscos, cuidados antes e depois e tempo de recuperação são explicados no atendimento.",
    ],
    faq: [
      {
        pergunta: "Como saber se a harmonização de glúteos é indicada para mim?",
        resposta:
          "Somente com avaliação profissional. Nela, a equipe conversa sobre o que você deseja, avalia sua saúde e explica se o procedimento é adequado para o seu caso.",
      },
      {
        pergunta: "O resultado aparece logo depois?",
        resposta:
          "Depende da técnica indicada: algumas mostram mudanças mais rápidas, outras evoluem ao longo das semanas. A equipe explica o que esperar de forma realista.",
      },
      {
        pergunta: "Preciso de cuidados depois do procedimento?",
        resposta:
          "Sim. As orientações variam conforme a técnica e são passadas no atendimento, com acompanhamento da equipe durante a recuperação.",
      },
    ],
    foto: "contorno",
    tom: "#E8D8CC",
    mensagemWhatsapp:
      "Olá, ViaLume! Conheci os serviços pelo site e gostaria de saber mais sobre harmonização de glúteos. Poderiam me orientar sobre o atendimento?",
    demonstrativo: true,
  },
];

export const pilares = [
  {
    titulo: "Privacidade",
    texto: "Um ambiente reservado, para você se sentir à vontade do início ao fim.",
  },
  {
    titulo: "Conforto",
    texto: "Cada etapa explicada com calma, no ritmo de quem está sendo cuidado.",
  },
  {
    titulo: "Atenção",
    texto: "Escuta de verdade: seu histórico, suas dúvidas e o que você espera.",
  },
  {
    titulo: "Segurança",
    texto: "Indicação feita a partir de avaliação, nunca de uma receita pronta.",
  },
];

/** Etapas sugeridas pela KODEX — ajustar ao fluxo real da clínica. */
export const jornada = {
  demonstrativo: true,
  etapas: [
    {
      titulo: "Primeiro contato",
      texto: "Você envia uma mensagem pelo WhatsApp ou pelo formulário do site e conta o que procura.",
    },
    {
      titulo: "Avaliação",
      texto: "Um encontro para conhecer sua pele, seu histórico e tirar todas as dúvidas.",
    },
    {
      titulo: "Plano de cuidado",
      texto: "Você recebe uma indicação pensada para você, com etapas e orientações claras.",
    },
    {
      titulo: "Sessões",
      texto: "Atendimentos em ambiente reservado, com atenção ao seu conforto em cada momento.",
    },
    {
      titulo: "Acompanhamento",
      texto: "A equipe acompanha sua evolução e ajusta o cuidado quando for preciso.",
    },
  ],
};

export const faqGeral = [
  {
    pergunta: "Como faço para agendar?",
    resposta:
      "Você pode preencher a solicitação de agendamento no site ou falar direto pelo WhatsApp (83) 99143-5710. A equipe responde para combinar o melhor horário.",
  },
  {
    pergunta: "A solicitação pelo site já confirma meu horário?",
    resposta:
      "Não. O formulário envia uma solicitação com suas preferências. A confirmação de data e horário é feita pela equipe da ViaLume pelo WhatsApp.",
  },
  {
    pergunta: "Preciso de avaliação antes do tratamento?",
    resposta:
      "Sim. A indicação de qualquer cuidado depende de avaliação profissional, para respeitar as características da sua pele.",
  },
  {
    pergunta: "Onde a ViaLume fica?",
    resposta:
      "No Shopping Pirâmide, em Tambaú: Av. Antônio Lira, 300, piso 01, sala 102, João Pessoa — PB.",
  },
  {
    pergunta: "Posso tirar dúvidas sem preencher formulário?",
    resposta:
      "Claro. É só chamar no WhatsApp e contar o que você procura. Não é preciso preencher nada antes.",
  },
];

export const essencia = {
  demonstrativo: true,
  capitulos: [
    {
      id: "escuta",
      titulo: "Tudo começa pela escuta.",
      texto:
        "Antes de qualquer indicação, existe uma conversa. Sobre a sua pele, a sua rotina, o que te incomoda e o que você deseja. É assim que o cuidado deixa de ser padrão e passa a ser seu.",
      foto: "perfil" as const,
    },
    {
      id: "tempo",
      titulo: "Cada pele tem o seu tempo.",
      texto:
        "Não prometemos atalhos. Explicamos cada etapa, respeitamos os intervalos e acompanhamos a evolução com atenção — sem pressa e sem pressão.",
      foto: "janela" as const,
    },
    {
      id: "conforto",
      titulo: "Conforto também é cuidado.",
      texto:
        "Um espaço reservado, um atendimento tranquilo e a liberdade de perguntar o que quiser. Você se sente à vontade porque é tratada como pessoa, não como procedimento.",
      foto: "acolhimento" as const,
    },
    {
      id: "confianca",
      titulo: "Confiança se constrói com clareza.",
      texto:
        "Informação honesta sobre o que pode ser feito, o que esperar e quais cuidados ter em casa. Para que cada decisão seja sua, tomada com segurança.",
      foto: "maos" as const,
    },
  ],
};
