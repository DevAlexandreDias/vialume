"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, ArrowRight, RotateCcw, Send, X } from "lucide-react";
import { SimboloLume } from "@/components/brand/Logo";
import { IconeWhatsapp } from "@/components/ui/Botao";
import {
  provedorLocal,
  SUGESTOES_INICIAIS,
  type Acao,
  type Contexto,
  type ProvedorAssistente,
} from "@/lib/assistente/motor";
import { linkWhatsapp } from "@/lib/whatsapp";

type Mensagem = {
  id: number;
  autor: "lume" | "voce";
  texto: string[];
  acoes?: Acao[];
  sugestoes?: string[];
};

const BOAS_VINDAS: Omit<Mensagem, "id"> = {
  autor: "lume",
  texto: [
    "Olá! Eu sou a Lume, assistente virtual da ViaLume.",
    "Posso explicar os tratamentos, como funciona o agendamento e onde a clínica fica. Sobre o que você quer saber?",
  ],
  sugestoes: SUGESTOES_INICIAIS,
};

const LIMITE = 300;

/**
 * Chat demonstrativo "Lume". Nada é enviado a servidores: as respostas são geradas
 * no navegador a partir do conteúdo do site (ver src/lib/assistente/motor.ts).
 */
export function Assistente({
  elevado = false,
  provedor = provedorLocal,
}: {
  elevado?: boolean;
  provedor?: ProvedorAssistente;
}) {
  const [aberto, setAberto] = useState(false);
  const [mensagens, setMensagens] = useState<Mensagem[]>([{ id: 0, ...BOAS_VINDAS }]);
  const [entrada, setEntrada] = useState("");
  const [digitando, setDigitando] = useState(false);
  const contexto = useRef<Contexto>({});
  const proximoId = useRef(1);
  const lanc = useRef<HTMLButtonElement>(null);
  const campo = useRef<HTMLInputElement>(null);
  const lista = useRef<HTMLDivElement>(null);
  const painel = useRef<HTMLDivElement>(null);
  const uid = useId();
  const [celular, setCelular] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const aplicar = () => setCelular(mq.matches);
    aplicar();
    mq.addEventListener("change", aplicar);
    return () => mq.removeEventListener("change", aplicar);
  }, []);

  const fechar = useCallback(() => {
    setAberto(false);
    requestAnimationFrame(() => lanc.current?.focus());
  }, []);

  // foco no campo ao abrir; Esc fecha; no celular o chat ocupa a tela e trava o fundo
  useEffect(() => {
    if (!aberto) return;
    const t = setTimeout(() => campo.current?.focus({ preventScroll: true }), 60);
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar();
      if (e.key === "Tab" && celular && painel.current) {
        const itens = Array.from(
          painel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input:not([disabled])"),
        );
        const primeiro = itens[0];
        const ultimo = itens[itens.length - 1];
        if (e.shiftKey && document.activeElement === primeiro) {
          e.preventDefault();
          ultimo?.focus();
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault();
          primeiro?.focus();
        }
      }
    };
    document.addEventListener("keydown", aoTeclar);
    const html = document.documentElement;
    const anterior = html.style.overflow;
    if (celular) html.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", aoTeclar);
      html.style.overflow = anterior;
    };
  }, [aberto, celular, fechar]);

  // rola para a última mensagem
  useEffect(() => {
    const el = lista.current;
    if (!el) return;
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ top: el.scrollHeight, behavior: reduzido ? "auto" : "smooth" });
  }, [mensagens, digitando, aberto]);

  const enviar = async (texto: string) => {
    const limpo = texto.trim().slice(0, LIMITE);
    if (!limpo || digitando) return;
    setEntrada("");
    setMensagens((m) => [...m, { id: proximoId.current++, autor: "voce", texto: [limpo] }]);
    setDigitando(true);
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const espera = reduzido ? 0 : 450 + Math.min(700, limpo.length * 10);
    try {
      const [resposta] = await Promise.all([
        provedor.responder(limpo, contexto.current),
        new Promise((r) => setTimeout(r, espera)),
      ]);
      if (resposta.tratamento) contexto.current = { tratamento: resposta.tratamento };
      setMensagens((m) => [
        ...m,
        {
          id: proximoId.current++,
          autor: "lume",
          texto: resposta.texto,
          acoes: resposta.acoes,
          sugestoes: resposta.sugestoes,
        },
      ]);
    } catch {
      setMensagens((m) => [
        ...m,
        {
          id: proximoId.current++,
          autor: "lume",
          texto: ["Não consegui responder agora. Você pode falar direto com a equipe pelo WhatsApp."],
          acoes: [{ rotulo: "Abrir WhatsApp", href: linkWhatsapp(), tipo: "whatsapp" }],
        },
      ]);
    } finally {
      setDigitando(false);
      campo.current?.focus({ preventScroll: true });
    }
  };

  const aoEnviar = (e: FormEvent) => {
    e.preventDefault();
    void enviar(entrada);
  };

  const recomecar = () => {
    contexto.current = {};
    setMensagens([{ id: proximoId.current++, ...BOAS_VINDAS }]);
    setEntrada("");
    campo.current?.focus();
  };

  const ultimaDaLume = [...mensagens].reverse().find((m) => m.autor === "lume");

  return (
    <>
      {/* botão que abre o chat */}
      <button
        ref={lanc}
        type="button"
        onClick={() => setAberto(true)}
        aria-expanded={aberto}
        aria-controls={`${uid}-painel`}
        aria-label="Tire suas dúvidas com a Lume, assistente virtual"
        className={`group fixed right-4 z-[45] flex h-14 items-center gap-3 rounded-full bg-noite pl-2 pr-2 text-marfim shadow-[0_18px_40px_-16px_rgb(46_35_32/0.75)] transition-[bottom,transform,opacity] duration-700 ease-[var(--ease-luz)] hover:-translate-y-0.5 sm:pr-5 lg:bottom-6 lg:right-6 ${
          elevado ? "bottom-[5.5rem]" : "bottom-4"
        } ${aberto ? "pointer-events-none scale-90 opacity-0" : "scale-100 opacity-100"}`}
      >
        <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-marfim/10">
          <SimboloLume className="h-7 w-7 text-marfim" />
          <span
            aria-hidden="true"
            className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full border-2 border-noite bg-champagne"
          />
        </span>
        <span className="hidden text-sm font-semibold sm:inline">Tire suas dúvidas</span>
      </button>

      {aberto && (
        <div
          ref={painel}
          id={`${uid}-painel`}
          role="dialog"
          aria-modal={celular}
          aria-labelledby={`${uid}-titulo`}
          aria-describedby={`${uid}-aviso`}
          className="fixed inset-0 z-[85] flex flex-col overflow-hidden bg-marfim motion-safe:animate-[chat-entrar_0.5s_var(--ease-luz)] sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(40rem,calc(100svh-3rem))] sm:w-[25rem] sm:rounded-[1.25rem] sm:shadow-[0_40px_90px_-30px_rgb(46_35_32/0.6)] sm:ring-1 sm:ring-tinta/10"
          style={{ transformOrigin: "bottom right" }}
        >
          {/* cabeçalho */}
          <div className="tema-noite flex items-center gap-3 px-4 py-3.5" style={{ paddingTop: "max(0.875rem, env(safe-area-inset-top))" }}>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-marfim/10">
              <SimboloLume className="h-7 w-7" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 id={`${uid}-titulo`} className="flex items-center gap-2 font-display text-2xl leading-none">
                Lume
                <span className="rounded-full border border-champagne/50 px-2 py-0.5 font-sans text-[0.6875rem] font-semibold tracking-wide text-champagne">
                  Demonstração
                </span>
              </h2>
              <p className="mt-1 truncate text-xs text-marfim/70">Assistente virtual da ViaLume</p>
            </div>
            <button
              type="button"
              onClick={recomecar}
              aria-label="Começar nova conversa"
              title="Nova conversa"
              className="flex h-11 w-11 items-center justify-center rounded-full text-marfim/80 transition hover:bg-marfim/10 hover:text-marfim"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={fechar}
              aria-label="Fechar assistente"
              className="flex h-11 w-11 items-center justify-center rounded-full text-marfim/80 transition hover:bg-marfim/10 hover:text-marfim"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <p id={`${uid}-aviso`} className="border-b border-tinta/10 bg-areia/60 px-4 py-2.5 text-xs leading-relaxed text-tinta-suave">
            Assistente automático de demonstração: as respostas são gerais e não substituem a
            avaliação profissional. Não envie dados pessoais ou de saúde por aqui.
          </p>

          {/* conversa */}
          <div
            ref={lista}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            aria-busy={digitando}
            aria-label="Conversa com a Lume"
            className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-5"
          >
            {mensagens.map((m) => (
              <div key={m.id} className={`flex flex-col ${m.autor === "voce" ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[88%] space-y-2 px-4 py-3 text-[0.9375rem] leading-relaxed ${
                    m.autor === "voce"
                      ? "rounded-[1.1rem] rounded-tr-[0.3rem] bg-cacau text-marfim"
                      : "rounded-[1.1rem] rounded-tl-[0.3rem] border border-tinta/10 bg-porcelana text-tinta"
                  }`}
                >
                  <span className="sr-only">{m.autor === "voce" ? "Você disse:" : "Lume disse:"}</span>
                  {m.texto.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                {m.acoes && m.acoes.length > 0 && (
                  <div className="mt-2 flex max-w-[92%] flex-wrap gap-2">
                    {m.acoes.map((a) => (
                      <BotaoAcao key={a.href + a.rotulo} acao={a} aoNavegar={() => celular && setAberto(false)} />
                    ))}
                  </div>
                )}

                {m.sugestoes && m === ultimaDaLume && !digitando && (
                  <div className="mt-3 flex flex-wrap gap-2" aria-label="Sugestões de perguntas">
                    {m.sugestoes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => void enviar(s)}
                        className="min-h-10 rounded-full border border-tinta/20 bg-marfim px-3.5 py-2 text-left text-[0.8125rem] font-medium text-tinta transition hover:border-cacau hover:bg-cacau hover:text-marfim"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {digitando && (
              <div className="flex items-start">
                <div className="flex items-center gap-1.5 rounded-[1.1rem] rounded-tl-[0.3rem] border border-tinta/10 bg-porcelana px-4 py-4">
                  <span className="sr-only">A Lume está digitando</span>
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-tinta/50 motion-safe:animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* envio */}
          <div className="border-t border-tinta/10 bg-marfim px-4 pb-3 pt-3" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
            <form onSubmit={aoEnviar} className="flex items-center gap-2">
              <label htmlFor={`${uid}-campo`} className="sr-only">
                Escreva sua pergunta
              </label>
              <input
                ref={campo}
                id={`${uid}-campo`}
                type="text"
                value={entrada}
                onChange={(e) => setEntrada(e.target.value)}
                maxLength={LIMITE}
                autoComplete="off"
                enterKeyHint="send"
                placeholder="Escreva sua pergunta…"
                className="h-12 min-w-0 flex-1 rounded-full border border-tinta/20 bg-porcelana px-4 text-base text-tinta placeholder:text-tinta-suave/80 focus:border-cacau focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze/40"
              />
              <button
                type="submit"
                disabled={!entrada.trim() || digitando}
                aria-label="Enviar pergunta"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cacau text-marfim transition hover:bg-noite disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
            <a
              href={linkWhatsapp("Olá, ViaLume! Vim pelo site e gostaria de falar com a equipe.")}
              target="_blank"
              rel="noopener noreferrer"
              className="link-luz mx-auto mt-2.5 flex w-fit items-center gap-1.5 text-xs font-semibold text-tinta"
            >
              <IconeWhatsapp className="h-3.5 w-3.5" /> Prefere falar com uma pessoa? WhatsApp
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}

function BotaoAcao({ acao, aoNavegar }: { acao: Acao; aoNavegar: () => void }) {
  const classe =
    "inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 text-[0.8125rem] font-semibold transition";
  if (acao.tipo === "interno") {
    return (
      <Link href={acao.href} onClick={aoNavegar} className={`${classe} bg-cacau text-marfim hover:bg-noite`}>
        {acao.rotulo}
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    );
  }
  const whats = acao.tipo === "whatsapp";
  return (
    <a
      href={acao.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${classe} border border-tinta/25 bg-marfim text-tinta hover:border-cacau`}
    >
      {whats ? <IconeWhatsapp className="h-3.5 w-3.5" /> : null}
      {acao.rotulo}
      {!whats && <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}
