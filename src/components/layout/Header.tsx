"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { IconeWhatsapp } from "@/components/ui/Botao";
import { empresa, navegacao, enderecoLinha } from "@/content/site";
import { linkWhatsapp } from "@/lib/whatsapp";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

const normalizar = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

export function Header() {
  const pathname = normalizar(usePathname() || "/");
  const [rolou, setRolou] = useState(false);
  const [oculto, setOculto] = useState(false);
  const [aberto, setAberto] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const botaoRef = useRef<HTMLButtonElement>(null);
  const ultimoY = useRef(0);

  // header discreto: some ao descer, volta ao subir
  useEffect(() => {
    const aoRolar = () => {
      const y = window.scrollY;
      setRolou(y > 24);
      setOculto(y > 320 && y > ultimoY.current + 4);
      if (y < ultimoY.current - 4 || y < 320) setOculto(false);
      ultimoY.current = y;
    };
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  const fechar = useCallback(() => {
    setAberto(false);
    botaoRef.current?.focus();
  }, []);

  // fecha o menu ao trocar de página
  useEffect(() => {
    setAberto(false);
  }, [pathname]);

  // trava o scroll, Esc fecha e o foco fica dentro do menu
  useEffect(() => {
    if (!aberto) return;
    const html = document.documentElement;
    const anterior = html.style.overflow;
    html.style.overflow = "hidden";
    const foco = () =>
      menuRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? [];
    foco()[0]?.focus();
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") return fechar();
      if (e.key !== "Tab") return;
      const itens = Array.from(foco());
      const primeiro = itens[0];
      const ultimo = itens[itens.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) {
        e.preventDefault();
        ultimo?.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primeiro?.focus();
      }
    };
    document.addEventListener("keydown", aoTeclar);
    return () => {
      html.style.overflow = anterior;
      document.removeEventListener("keydown", aoTeclar);
    };
  }, [aberto, fechar]);

  // abertura fluida do menu mobile: a luz se expande a partir do botão
  useGSAP(
    () => {
      const menu = menuRef.current;
      if (!menu) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        if (aberto) {
          gsap.fromTo(
            menu,
            { clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" },
            { clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)", duration: 0.9, ease: "power3.inOut" },
          );
          gsap.fromTo(
            menu.querySelectorAll("[data-item-menu]"),
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, stagger: 0.06, delay: 0.25, duration: 0.9 },
          );
        }
      });
      return () => mm.revert();
    },
    { dependencies: [aberto] },
  );

  const ativo = (href: string) => normalizar(href) === pathname;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[70] transition-[transform,background-color,box-shadow] duration-700 ease-[var(--ease-luz)] ${
          oculto && !aberto ? "-translate-y-full" : "translate-y-0"
        } ${rolou && !aberto ? "bg-marfim/85 shadow-[0_1px_0_rgb(68_52_47/0.08)] backdrop-blur-md" : ""}`}
      >
        <div className="container-vl flex h-[4.5rem] items-center justify-between gap-6 md:h-20">
          <Link
            href="/"
            className="intro-logo relative z-[70] rounded-sm"
            data-logo-header
          >
            <Logo className={aberto ? "text-marfim" : "text-tinta"} rotulo="ViaLume, página inicial" />
          </Link>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {navegacao.map((item) => (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    aria-current={ativo(item.href) ? "page" : undefined}
                    className="link-luz text-[0.9375rem] font-medium text-tinta"
                  >
                    {item.rotulo}
                  </Link>
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-3 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-champagne transition-all duration-500 ${
                      ativo(item.href) ? "scale-100 opacity-100" : "scale-0 opacity-0"
                    }`}
                  />
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/agendamento/"
              aria-current={ativo("/agendamento/") ? "page" : undefined}
              className={`btn btn-primario hidden !min-h-11 !px-5 !text-sm sm:inline-flex ${aberto ? "invisible" : ""}`}
            >
              Agendar atendimento
            </Link>
            <button
              ref={botaoRef}
              type="button"
              onClick={() => setAberto((v) => !v)}
              aria-expanded={aberto}
              aria-controls="menu-mobile"
              className={`relative z-[70] flex h-11 items-center gap-3 rounded-full pl-4 pr-3 text-sm font-semibold lg:hidden ${
                aberto ? "text-marfim" : "text-tinta"
              }`}
            >
              <span>{aberto ? "Fechar" : "Menu"}</span>
              <span className="relative block h-3 w-6" aria-hidden="true">
                <span
                  className={`absolute left-0 h-px w-6 bg-current transition-all duration-500 ${
                    aberto ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-px bg-current transition-all duration-500 ${
                    aberto ? "top-1.5 w-6 -rotate-45" : "top-3 w-4"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="menu-mobile"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!aberto}
        className="tema-noite fixed inset-0 z-[65] overflow-y-auto lg:hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-champagne/20 blur-3xl"
        />
        <div className="container-vl relative flex min-h-full flex-col pb-10 pt-28">
          <nav aria-label="Menu principal">
            <ul className="space-y-1">
              {[...navegacao, { href: "/agendamento/", rotulo: "Agendamento" }].map((item) => (
                <li key={item.href} className="overflow-hidden">
                  <Link
                    href={item.href}
                    data-item-menu
                    onClick={() => setAberto(false)}
                    aria-current={ativo(item.href) ? "page" : undefined}
                    className="group flex items-baseline gap-4 py-2 font-display text-[2.6rem] font-light leading-tight"
                  >
                    <span
                      className={`h-1.5 w-1.5 shrink-0 -translate-y-2 rounded-full bg-champagne transition-opacity ${
                        ativo(item.href) ? "opacity-100" : "opacity-0"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="group-hover:italic">{item.rotulo}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto space-y-6 pt-12" data-item-menu>
            <a
              href={linkWhatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-claro w-full"
            >
              <IconeWhatsapp />
              <span>Conversar no WhatsApp</span>
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
            <p className="text-sm leading-relaxed text-marfim/70">
              {enderecoLinha}
              <br />
              WhatsApp {empresa.whatsappExibicao}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
