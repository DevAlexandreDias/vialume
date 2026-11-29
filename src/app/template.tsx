"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/**
 * Transição entre páginas: um véu de luz se desfaz enquanto o conteúdo assenta.
 * (template.tsx é remontado a cada navegação no App Router.)
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const veu = useRef<HTMLDivElement>(null);
  const conteudo = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const primeiraCarga = !(window as Window & { __vlNavegou?: boolean }).__vlNavegou;
    (window as Window & { __vlNavegou?: boolean }).__vlNavegou = true;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      if (primeiraCarga) {
        gsap.set(veu.current, { autoAlpha: 0 });
        return;
      }
      gsap
        .timeline()
        .fromTo(
          veu.current,
          { autoAlpha: 1, clipPath: "inset(0% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "expo.inOut" },
        )
        .set(veu.current, { autoAlpha: 0 })
        .fromTo(conteudo.current, { y: 40, autoAlpha: 0.001 }, { y: 0, autoAlpha: 1, duration: 1.2, clearProps: "transform,opacity,visibility" }, 0.25);
    });
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(veu.current, { autoAlpha: 0 });
    });
    return () => mm.revert();
  });

  return (
    <>
      <div
        ref={veu}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[75] invisible"
        style={{
          background:
            "linear-gradient(180deg, #E9DED3 0%, #EFE4D9 55%, #F8F5F0 100%)",
        }}
      />
      <div ref={conteudo}>{children}</div>
    </>
  );
}
