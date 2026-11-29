"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { IconeWhatsapp } from "@/components/ui/Botao";
import { Assistente } from "@/components/assistente/Assistente";
import { linkWhatsapp } from "@/lib/whatsapp";

/** Barra discreta de agendamento no celular + botão de voltar ao topo. */
export function Flutuantes() {
  const pathname = usePathname() || "/";
  const [visivel, setVisivel] = useState(false);
  const [rodapeVisivel, setRodapeVisivel] = useState(false);
  const naPaginaAgendamento = pathname.startsWith("/agendamento");

  useEffect(() => {
    // na home o hero já tem os botões; nas demais páginas a barra aparece logo
    const naHome = pathname === "/" || pathname === "";
    const aoRolar = () => setVisivel(!naHome || window.scrollY > window.innerHeight * 0.7);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    const rodape = document.querySelector("footer");
    const io = rodape
      ? new IntersectionObserver(([e]) => setRodapeVisivel(e.isIntersecting), { threshold: 0 })
      : null;
    if (rodape && io) io.observe(rodape);
    return () => {
      window.removeEventListener("scroll", aoRolar);
      io?.disconnect();
    };
  }, [pathname]);

  const subir = () => {
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduzido ? "auto" : "smooth" });
    document.getElementById("conteudo")?.focus({ preventScroll: true });
  };

  const mostrarBarra = visivel && !naPaginaAgendamento && !rodapeVisivel;

  return (
    <>
      <div
        className={`fixed inset-x-3 bottom-3 z-40 transition-all duration-700 ease-[var(--ease-luz)] lg:hidden ${
          mostrarBarra ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[140%] opacity-0"
        }`}
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        aria-hidden={!mostrarBarra}
      >
        <div className="flex items-center gap-2 rounded-full bg-noite/92 p-1.5 shadow-[0_18px_40px_-18px_rgb(46_35_32/0.7)] backdrop-blur-md">
          <Link
            href="/agendamento/"
            tabIndex={mostrarBarra ? 0 : -1}
            className="flex h-12 flex-1 items-center justify-center rounded-full bg-marfim px-5 text-sm font-semibold text-noite"
          >
            Agendar atendimento
          </Link>
          <a
            href={linkWhatsapp()}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={mostrarBarra ? 0 : -1}
            aria-label="Conversar no WhatsApp (abre em nova aba)"
            className="flex h-12 w-12 items-center justify-center rounded-full text-marfim"
          >
            <IconeWhatsapp className="h-5 w-5" />
          </a>
        </div>
      </div>

      <button
        type="button"
        onClick={subir}
        aria-label="Voltar ao topo"
        tabIndex={visivel ? 0 : -1}
        className={`fixed bottom-24 right-6 z-40 hidden h-12 w-12 items-center justify-center rounded-full border border-tinta/15 bg-marfim/90 text-tinta shadow-[0_10px_30px_-14px_rgb(46_35_32/0.5)] backdrop-blur transition-all duration-700 ease-[var(--ease-luz)] hover:-translate-y-1 hover:border-tinta/40 lg:flex ${
          visivel && !rodapeVisivel ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </button>

      <Assistente elevado={mostrarBarra} />
    </>
  );
}

/** Cursor de luz: um halo quente que acompanha o ponteiro (só desktop, sem movimento reduzido). */
export function CursorLuz() {
  const ref = useRef<HTMLDivElement>(null);
  const anelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fino = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const halo = ref.current;
    const anel = anelRef.current;
    if (!fino || reduzido || !halo || !anel) return;
    halo.style.opacity = "1";
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let hx = x;
    let hy = y;
    let ax = x;
    let ay = y;
    let raf = 0;
    const mover = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const alvo = (e.target as HTMLElement | null)?.closest("a, button, [role='tab'], label, select");
      anel.dataset.ativo = alvo ? "true" : "false";
      anel.style.opacity = "1";
    };
    const sair = () => {
      anel.style.opacity = "0";
    };
    const loop = () => {
      hx += (x - hx) * 0.08;
      hy += (y - hy) * 0.08;
      ax += (x - ax) * 0.22;
      ay += (y - ay) * 0.22;
      halo.style.transform = `translate3d(${hx - 260}px, ${hy - 260}px, 0)`;
      anel.style.transform = `translate3d(${ax - 18}px, ${ay - 18}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", mover, { passive: true });
    document.addEventListener("pointerleave", sair);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", mover);
      document.removeEventListener("pointerleave", sair);
    };
  }, []);

  return (
    <>
      <div
        ref={ref}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[1] h-[520px] w-[520px] rounded-full opacity-0 transition-opacity duration-1000"
        style={{
          background:
            "radial-gradient(circle, rgb(255 244 232 / 0.55) 0%, rgb(232 205 185 / 0.18) 38%, transparent 68%)",
          mixBlendMode: "soft-light",
        }}
      />
      <div
        ref={anelRef}
        aria-hidden="true"
        data-ativo="false"
        className="pointer-events-none fixed left-0 top-0 z-[80] h-9 w-9 rounded-full border border-champagne opacity-0 transition-[opacity,scale,background-color] duration-500 data-[ativo=true]:scale-[1.6] data-[ativo=true]:bg-champagne/10"
      />
    </>
  );
}
