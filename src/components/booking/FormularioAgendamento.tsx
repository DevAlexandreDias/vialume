"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Check, Copy, Sun, Sunrise, RotateCcw } from "lucide-react";
import { IconeWhatsapp } from "@/components/ui/Botao";
import {
  camposObrigatorios,
  enviarSolicitacao,
  formatarData,
  hojeISO,
  mascararTelefone,
  opcoesTratamento,
  solicitacaoVazia,
  validar,
  validarCampo,
  type Erros,
  type SolicitacaoAgendamento,
} from "@/lib/agendamento";

const CHAVE_RASCUNHO = "vialume:rascunho-agendamento";
type Estado = "preenchendo" | "enviando" | "sucesso";

export function FormularioAgendamento() {
  const params = useSearchParams();
  const [dados, setDados] = useState<SolicitacaoAgendamento>(solicitacaoVazia);
  const [tocados, setTocados] = useState<Partial<Record<keyof SolicitacaoAgendamento, boolean>>>({});
  const [erros, setErros] = useState<Erros>({});
  const [estado, setEstado] = useState<Estado>("preenchendo");
  const [resultado, setResultado] = useState<{ mensagem: string; url: string } | null>(null);
  const [copiado, setCopiado] = useState(false);
  const [aviso, setAviso] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const sucessoRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const hoje = useMemo(() => hojeISO(), []);

  // pré-seleciona o tratamento vindo da página de tratamentos e recupera rascunho
  useEffect(() => {
    let inicial = { ...solicitacaoVazia };
    try {
      const salvo = localStorage.getItem(CHAVE_RASCUNHO);
      if (salvo) inicial = { ...inicial, ...JSON.parse(salvo), consentimento: false };
    } catch {}
    const t = params.get("tratamento");
    if (t && opcoesTratamento.some((o) => o.valor === t)) inicial.tratamento = t;
    if (inicial.data && inicial.data < hojeISO()) inicial.data = "";
    setDados(inicial);
  }, [params]);

  useEffect(() => {
    if (estado !== "preenchendo") return;
    try {
      const { consentimento: _c, ...resto } = dados;
      void _c;
      localStorage.setItem(CHAVE_RASCUNHO, JSON.stringify(resto));
    } catch {}
  }, [dados, estado]);

  const atualizar = <K extends keyof SolicitacaoAgendamento>(campo: K, valor: SolicitacaoAgendamento[K]) => {
    setDados((anterior) => {
      const novo = { ...anterior, [campo]: valor };
      if (tocados[campo] || erros[campo]) setErros((e) => ({ ...e, [campo]: validarCampo(campo, novo) }));
      return novo;
    });
  };

  const tocar = (campo: keyof SolicitacaoAgendamento) => {
    setTocados((t) => ({ ...t, [campo]: true }));
    setErros((e) => ({ ...e, [campo]: validarCampo(campo, dados) }));
  };

  const validos = camposObrigatorios.filter((c) => !validarCampo(c, dados)).length;
  const progresso = Math.round((validos / camposObrigatorios.length) * 100);

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    const encontrados = validar(dados);
    setErros(encontrados);
    setTocados(Object.fromEntries(camposObrigatorios.map((c) => [c, true])));
    const chaves = Object.keys(encontrados) as (keyof SolicitacaoAgendamento)[];
    if (chaves.length) {
      setAviso(
        chaves.length === 1
          ? "Falta um detalhe: revise o campo destacado."
          : `Faltam ${chaves.length} detalhes: revise os campos destacados.`,
      );
      const primeiro = formRef.current?.querySelector<HTMLElement>(`[data-campo="${chaves[0]}"]`);
      primeiro?.focus();
      return;
    }
    setAviso("");
    setEstado("enviando");
    const r = enviarSolicitacao(dados);
    setResultado(r);
    // abre o WhatsApp no mesmo gesto do clique (evita bloqueio de pop-up)
    window.open(r.url, "_blank", "noopener,noreferrer");
    window.setTimeout(() => {
      setEstado("sucesso");
      try {
        localStorage.removeItem(CHAVE_RASCUNHO);
      } catch {}
    }, 900);
  };

  useEffect(() => {
    if (estado === "sucesso") sucessoRef.current?.focus();
  }, [estado]);

  const copiar = async () => {
    if (!resultado) return;
    try {
      await navigator.clipboard.writeText(resultado.mensagem);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2500);
    } catch {
      setCopiado(false);
    }
  };

  const recomecar = () => {
    setDados(solicitacaoVazia);
    setTocados({});
    setErros({});
    setResultado(null);
    setEstado("preenchendo");
  };

  const erro = (c: keyof SolicitacaoAgendamento) => (tocados[c] ? erros[c] : undefined);
  const ok = (c: keyof SolicitacaoAgendamento) => tocados[c] && !validarCampo(c, dados);

  if (estado === "sucesso" && resultado) {
    return (
      <div
        ref={sucessoRef}
        tabIndex={-1}
        role="status"
        className="rounded-[3px] border border-champagne/60 bg-porcelana/60 p-7 outline-none md:p-10"
      >
        <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-sucesso/15 text-sucesso">
          <Check className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="font-display text-display-sm font-light">Sua solicitação está pronta.</h2>
        <p className="texto-suave mt-4 max-w-lg leading-relaxed">
          Abrimos o WhatsApp com a mensagem preenchida. É só tocar em <strong>enviar</strong> por
          lá. Lembre-se: isto é uma solicitação — a equipe da ViaLume confirma a data e o horário
          com você.
        </p>
        <pre className="mt-8 max-h-72 overflow-auto whitespace-pre-wrap rounded-[3px] bg-areia/60 p-5 font-sans text-sm leading-relaxed text-tinta">
          {resultado.mensagem.replace(/\*/g, "")}
        </pre>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={resultado.url} target="_blank" rel="noopener noreferrer" className="btn btn-primario">
            <IconeWhatsapp />
            <span>O WhatsApp não abriu? Abrir agora</span>
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <button type="button" onClick={copiar} className="btn btn-secundario">
            {copiado ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            <span>{copiado ? "Mensagem copiada" : "Copiar mensagem"}</span>
          </button>
        </div>
        <button
          type="button"
          onClick={recomecar}
          className="link-luz mt-8 inline-flex items-center gap-2 text-sm font-semibold"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Fazer outra solicitação
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={enviar} noValidate aria-describedby={`${uid}-ajuda`} className="relative">
      {/* progresso do preenchimento */}
      <div className="mb-12">
        <div className="mb-3 flex items-center justify-between text-xs font-medium text-tinta-suave">
          <span id={`${uid}-ajuda`}>Campos com * são obrigatórios.</span>
          <span aria-hidden="true">{progresso}% preenchido</span>
        </div>
        <div
          className="h-px w-full bg-tinta/15"
          role="progressbar"
          aria-label="Preenchimento do formulário"
          aria-valuenow={progresso}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-[2px] -translate-y-px bg-gradient-to-r from-champagne to-cacau transition-[width] duration-700 ease-[var(--ease-luz)]"
            style={{ width: `${progresso}%` }}
          />
        </div>
      </div>

      <Grupo titulo="Seus dados" numero={1}>
        <div className="grid gap-8 md:grid-cols-2">
          <Campo id={`${uid}-nome`} rotulo="Nome completo" erro={erro("nome")} ok={ok("nome")} obrigatorio>
            <input
              id={`${uid}-nome`}
              data-campo="nome"
              className="campo"
              type="text"
              autoComplete="name"
              value={dados.nome}
              onChange={(e) => atualizar("nome", e.target.value)}
              onBlur={() => tocar("nome")}
              aria-invalid={!!erro("nome")}
              aria-describedby={erro("nome") ? `${uid}-nome-erro` : undefined}
              placeholder="Como você se chama"
            />
          </Campo>
          <Campo id={`${uid}-telefone`} rotulo="Telefone / WhatsApp" erro={erro("telefone")} ok={ok("telefone")} obrigatorio>
            <input
              id={`${uid}-telefone`}
              data-campo="telefone"
              className="campo"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              value={dados.telefone}
              onChange={(e) => atualizar("telefone", mascararTelefone(e.target.value))}
              onBlur={() => tocar("telefone")}
              aria-invalid={!!erro("telefone")}
              aria-describedby={erro("telefone") ? `${uid}-telefone-erro` : undefined}
              placeholder="(83) 99999-9999"
              maxLength={16}
            />
          </Campo>
        </div>
      </Grupo>

      <Grupo titulo="Suas preferências" numero={2}>
        <fieldset className="mb-10" aria-describedby={erro("tratamento") ? `${uid}-trat-erro` : undefined}>
          <legend className="mb-4 text-sm font-semibold">
            Tratamento de interesse <span aria-hidden="true" className="text-bronze">*</span>
          </legend>
          <div className="flex flex-wrap gap-3">
            {opcoesTratamento.map((o, i) => (
              <label key={o.valor} className="cursor-pointer">
                <input
                  type="radio"
                  name="tratamento"
                  value={o.valor}
                  checked={dados.tratamento === o.valor}
                  onChange={() => {
                    atualizar("tratamento", o.valor);
                    setTocados((t) => ({ ...t, tratamento: true }));
                  }}
                  data-campo={i === 0 ? "tratamento" : undefined}
                  className="peer sr-only"
                />
                <span className="flex min-h-12 items-center gap-2 rounded-full border border-tinta/25 px-5 py-2.5 text-[0.9375rem] transition-all duration-300 hover:border-tinta/60 peer-checked:border-cacau peer-checked:bg-cacau peer-checked:text-marfim peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bronze">
                  {o.rotulo}
                </span>
              </label>
            ))}
          </div>
          <MensagemErro id={`${uid}-trat-erro`} texto={erro("tratamento")} />
        </fieldset>

        <div className="grid gap-8 md:grid-cols-2">
          <Campo id={`${uid}-data`} rotulo="Data preferencial" erro={erro("data")} ok={ok("data")} obrigatorio>
            <input
              id={`${uid}-data`}
              data-campo="data"
              className="campo"
              type="date"
              min={hoje}
              value={dados.data}
              onChange={(e) => atualizar("data", e.target.value)}
              onBlur={() => tocar("data")}
              aria-invalid={!!erro("data")}
              aria-describedby={`${uid}-data-dica${erro("data") ? ` ${uid}-data-erro` : ""}`}
            />
            <p id={`${uid}-data-dica`} className="mt-2 min-h-5 text-xs text-tinta-suave">
              {dados.data && !validarCampo("data", dados)
                ? `Preferência: ${formatarData(dados.data)}`
                : "A data será confirmada pela equipe."}
            </p>
          </Campo>

          <fieldset aria-describedby={erro("periodo") ? `${uid}-periodo-erro` : undefined}>
            <legend className="mb-3 text-sm font-semibold">
              Período preferencial <span aria-hidden="true" className="text-bronze">*</span>
            </legend>
            <div className="grid grid-cols-2 gap-3">
              {(
                [
                  ["manha", "Manhã", <Sunrise key="m" className="h-5 w-5" aria-hidden="true" />],
                  ["tarde", "Tarde", <Sun key="t" className="h-5 w-5" aria-hidden="true" />],
                ] as const
              ).map(([valor, rotulo, icone], i) => (
                <label key={valor} className="cursor-pointer">
                  <input
                    type="radio"
                    name="periodo"
                    value={valor}
                    checked={dados.periodo === valor}
                    onChange={() => {
                      atualizar("periodo", valor);
                      setTocados((t) => ({ ...t, periodo: true }));
                    }}
                    data-campo={i === 0 ? "periodo" : undefined}
                    className="peer sr-only"
                  />
                  <span className="flex h-16 items-center justify-center gap-3 rounded-[3px] border border-tinta/25 text-[0.9375rem] font-medium transition-all duration-300 hover:border-tinta/60 peer-checked:border-cacau peer-checked:bg-cacau peer-checked:text-marfim peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bronze">
                    {icone}
                    {rotulo}
                  </span>
                </label>
              ))}
            </div>
            <MensagemErro id={`${uid}-periodo-erro`} texto={erro("periodo")} />
          </fieldset>
        </div>

        <div className="mt-10">
          <Campo id={`${uid}-obs`} rotulo="Observações (opcional)">
            <textarea
              id={`${uid}-obs`}
              className="campo min-h-28 resize-y"
              rows={3}
              maxLength={500}
              value={dados.observacoes}
              onChange={(e) => atualizar("observacoes", e.target.value)}
              aria-describedby={`${uid}-obs-cont`}
              placeholder="Alguma dúvida, região de interesse ou informação que queira adiantar?"
            />
            <p id={`${uid}-obs-cont`} className="mt-2 text-right text-xs text-tinta-suave">
              {dados.observacoes.length}/500
            </p>
          </Campo>
        </div>
      </Grupo>

      <Grupo titulo="Envio pelo WhatsApp" numero={3}>
        <label className="flex cursor-pointer items-start gap-4">
          <input
            type="checkbox"
            data-campo="consentimento"
            checked={dados.consentimento}
            onChange={(e) => {
              atualizar("consentimento", e.target.checked);
              setTocados((t) => ({ ...t, consentimento: true }));
            }}
            aria-invalid={!!erro("consentimento")}
            aria-describedby={erro("consentimento") ? `${uid}-cons-erro` : undefined}
            className="peer sr-only"
          />
          <span
            aria-hidden="true"
            className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[4px] border border-tinta/40 text-marfim transition-all peer-checked:border-cacau peer-checked:bg-cacau peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bronze [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100"
          >
            <Check className="h-4 w-4" />
          </span>
          <span className="text-[0.9375rem] leading-relaxed">
            Autorizo a ViaLume a entrar em contato comigo pelo telefone e WhatsApp informados para
            tratar desta solicitação. <span aria-hidden="true" className="text-bronze">*</span>
          </span>
        </label>
        <MensagemErro id={`${uid}-cons-erro`} texto={erro("consentimento")} />

        <div className="mt-10 rounded-[3px] bg-areia/55 p-5 text-sm leading-relaxed text-tinta-suave">
          <strong className="font-semibold text-tinta">Importante:</strong> esta é uma{" "}
          <em>solicitação</em> de agendamento, não uma confirmação automática. A equipe da ViaLume
          responde pelo WhatsApp para confirmar data e horário disponíveis.
        </div>

        <p aria-live="assertive" className="mt-6 min-h-6 text-sm font-medium text-erro">
          {aviso}
        </p>

        <button
          type="submit"
          disabled={estado === "enviando"}
          className="btn btn-primario mt-2 w-full !min-h-14 text-base sm:w-auto disabled:cursor-wait disabled:opacity-90"
        >
          {estado === "enviando" ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-marfim/30 border-t-marfim" aria-hidden="true" />
              <span>Preparando sua mensagem…</span>
            </>
          ) : (
            <>
              <IconeWhatsapp className="h-5 w-5" />
              <span>Solicitar pelo WhatsApp</span>
            </>
          )}
        </button>
        <p className="mt-4 text-xs text-tinta-suave">
          Seus dados são usados apenas para montar a mensagem; nada é armazenado em servidor.
        </p>
      </Grupo>
    </form>
  );
}

function Grupo({ titulo, numero, children }: { titulo: string; numero: number; children: ReactNode }) {
  return (
    <div className="mb-14 grid gap-6 md:grid-cols-[3rem_1fr] md:gap-8">
      <span
        aria-hidden="true"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-tinta/20 font-display text-xl italic"
      >
        {numero}
      </span>
      <div>
        <h2 className="mb-8 font-display text-display-sm font-light">{titulo}</h2>
        {children}
      </div>
    </div>
  );
}

function Campo({
  id,
  rotulo,
  erro,
  ok,
  obrigatorio,
  children,
}: {
  id: string;
  rotulo: string;
  erro?: string;
  ok?: boolean;
  obrigatorio?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-center justify-between text-sm font-semibold">
        <span>
          {rotulo} {obrigatorio && <span aria-hidden="true" className="text-bronze">*</span>}
        </span>
        <span
          aria-hidden="true"
          className={`flex h-5 w-5 items-center justify-center rounded-full bg-sucesso/15 text-sucesso transition-all duration-500 ${
            ok ? "scale-100 opacity-100" : "scale-50 opacity-0"
          }`}
        >
          <Check className="h-3 w-3" />
        </span>
      </label>
      <div className="campo-wrap" data-erro={!!erro}>
        {Array.isArray(children) ? children[0] : children}
      </div>
      {Array.isArray(children) && children.slice(1)}
      <MensagemErro id={`${id}-erro`} texto={erro} />
    </div>
  );
}

function MensagemErro({ id, texto }: { id: string; texto?: string }) {
  if (!texto) return null;
  return (
    <p id={id} className="mt-2 text-sm text-erro">
      {texto}
    </p>
  );
}

