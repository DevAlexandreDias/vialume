/**
 * AVALIAÇÃO DO ASSISTENTE (evals)
 * Frases como as pessoas escrevem de verdade: sem acento, abreviadas, com erro de digitação.
 * Rodar: npm test
 */
import { describe, expect, it } from "vitest";
import { classificar, responderLocal } from "./motor";
import { normalizar } from "./normalizar";

const casos: [frase: string, intencaoEsperada: string, tratamento?: string][] = [
  // tratamentos
  ["Como funciona a depilação a laser?", "topico:depilacao-laser", "depilacao-laser"],
  ["vcs fazem depilaçao na virilha?", "topico:depilacao-laser", "depilacao-laser"],
  ["quero tirar os pelos da perna", "topico:depilacao-laser", "depilacao-laser"],
  ["depilasao a laser", "topico:depilacao-laser", "depilacao-laser"],
  ["tenho manchas no rosto", "topico:manchas-clareamento", "manchas-clareamento"],
  ["clareamento de axila", "topico:manchas-clareamento", "manchas-clareamento"],
  ["Quero saber sobre harmonização de glúteos", "topico:harmonizacao-gluteos", "harmonizacao-gluteos"],
  ["harmonizacao de bumbum", "topico:harmonizacao-gluteos", "harmonizacao-gluteos"],
  ["gluteo", "topico:harmonizacao-gluteos", "harmonizacao-gluteos"],
  ["Quais tratamentos vocês fazem?", "lista"],
  ["oq vcs oferecem", "lista"],
  // preço (nunca inventar valor)
  ["Quanto custa?", "preco"],
  ["qto custa a depilacao a laser", "preco", "depilacao-laser"],
  ["valor da harmonização de glúteos", "preco", "harmonizacao-gluteos"],
  ["parcela no cartão?", "preco"],
  ["aceita pix", "preco"],
  // sessões, dor, segurança, tons
  ["quantas sessoes preciso pra depilacao", "sessoes", "depilacao-laser"],
  ["o resultado é definitivo?", "sessoes"],
  ["doi muito?", "dor"],
  ["depilação a laser dói?", "dor", "depilacao-laser"],
  ["é seguro?", "seguranca"],
  ["tem efeito colateral a harmonizacao", "seguranca", "harmonizacao-gluteos"],
  ["funciona em pele negra?", "tons"],
  ["laser serve pra pele morena", "tons", "depilacao-laser"],
  // saúde → sempre avaliação, nunca orientação
  ["estou grávida, posso fazer laser?", "saude", "depilacao-laser"],
  ["tomo roacutan posso fazer clareamento", "saude", "manchas-clareamento"],
  ["sou diabetica posso fazer harmonizacao de gluteos", "saude", "harmonizacao-gluteos"],
  ["tenho alergia", "saude"],
  ["estou amamentando", "saude"],
  // agendamento, avaliação, horário, endereço, contato
  ["Como faço para agendar?", "agendar"],
  ["quero marcar um horario", "agendar"],
  ["tem vaga sabado?", "agendar"],
  ["como funciona a avaliação", "avaliacao"],
  ["que horas abre", "horario"],
  ["funciona domingo?", "horario"],
  ["Onde fica a clínica?", "endereco"],
  ["qual o endereço", "endereco"],
  ["tem estacionamento no shopping?", "endereco"],
  ["como chego ai", "endereco"],
  ["me passa o zap", "contato"],
  ["quero falar com um atendente", "contato"],
  ["qual o telefone", "contato"],
  // conversa
  ["oi", "saudacao"],
  ["bom dia", "saudacao"],
  ["oi, quanto custa?", "preco"],
  ["obrigada!", "agradecimento"],
  ["vlw", "agradecimento"],
  ["tchau", "despedida"],
  ["vc é um robô?", "ia"],
  ["atendem homens?", "publico"],
  ["quem é a vialume", "sobre"],
  // fora do escopo → não inventa
  ["qual a previsão do tempo amanhã", "nao-entendi"],
  ["vocês fazem botox?", "nao-entendi"],
  ["harmonização facial", "nao-entendi"],
  ["asdfgh", "nao-entendi"],
];

describe("normalização", () => {
  it("remove acentos e expande abreviações", () => {
    expect(normalizar("Vc faz DEPILAÇÃO? Qto custa??")).toBe("voce faz depilacao quanto custa");
    expect(normalizar("me passa o zap")).toBe("me passa o whatsapp");
  });
});

describe("intenções (frases reais)", () => {
  it.each(casos)("%s → %s", (frase, esperada, tratamento) => {
    const r = responderLocal(frase);
    expect(r.intencao).toBe(esperada);
    if (tratamento) expect(r.tratamento).toBe(tratamento);
  });

  it("acerta pelo menos 95% do conjunto", () => {
    const acertos = casos.filter(([f, e]) => responderLocal(f).intencao === e).length;
    expect(acertos / casos.length).toBeGreaterThanOrEqual(0.95);
  });
});

describe("contexto da conversa", () => {
  it("'e quanto custa?' depois de falar de glúteos continua no mesmo tratamento", () => {
    const r = responderLocal("e quanto custa?", { tratamento: "harmonizacao-gluteos" });
    expect(r.intencao).toBe("preco");
    expect(r.tratamento).toBe("harmonizacao-gluteos");
    expect(decodeURIComponent(r.acoes![0].href)).toContain("harmonização de glúteos");
  });
});

describe("regras de segurança e honestidade", () => {
  const todas = casos.map(([f]) => responderLocal(f));
  it("nunca cita preço em reais", () => {
    for (const r of todas) expect(r.texto.join(" ")).not.toMatch(/R\$\s?\d/);
  });
  it("nunca promete resultado garantido", () => {
    for (const r of todas) expect(r.texto.join(" ").toLowerCase()).not.toMatch(/garantid|100%|sem dor|indolor/);
  });
  it("perguntas de saúde sempre encaminham para avaliação e WhatsApp", () => {
    const r = responderLocal("estou gravida posso fazer depilacao a laser");
    expect(r.texto.join(" ")).toMatch(/avaliad|avaliação/);
    expect(r.acoes?.some((a) => a.tipo === "whatsapp")).toBe(true);
  });
  it("todos os links são internos, wa.me da ViaLume ou Google Maps", () => {
    for (const r of todas)
      for (const a of r.acoes ?? [])
        expect(a.href).toMatch(/^(\/[a-z-]*\/?(\?tratamento=[a-z-]+)?(#[a-z-]+)?|https:\/\/wa\.me\/5583991435710\?text=|https:\/\/www\.google\.com\/maps\/)/);
  });
  it("mensagem vazia ou gigante não quebra", () => {
    expect(responderLocal("   ").intencao).toBe("vazio");
    expect(() => responderLocal("laser ".repeat(5000))).not.toThrow();
  });
  it("classificar é rápido o bastante para digitar sem atraso", () => {
    const t0 = performance.now();
    for (let i = 0; i < 300; i++) classificar(casos[i % casos.length][0]);
    expect((performance.now() - t0) / 300).toBeLessThan(5);
  });
});
