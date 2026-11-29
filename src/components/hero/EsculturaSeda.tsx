"use client";

import { useEffect, useRef, useState } from "react";
import { SedaEstatica } from "./SedaEstatica";

/**
 * ESCULTURA "VIA DE LUZ"
 * Duas fitas de seda acetinadas e translúcidas, geradas proceduralmente em Three.js.
 * - torcem lentamente (movimento contínuo e calmo)
 * - inclinam-se na direção do cursor
 * - a luz principal acompanha o ponteiro, mudando a incidência sobre a superfície
 * - pausam fora da tela / aba oculta; versão estática com movimento reduzido
 * - celulares modestos recebem a alternativa 2D (SVG), igualmente elegante
 */
export function EsculturaSeda({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [modo, setModo] = useState<"carregando" | "3d" | "2d">("carregando");

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const toque = window.matchMedia("(pointer: coarse)").matches;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    const modesto =
      (toque && (navigator.hardwareConcurrency || 4) <= 4) ||
      nav.connection?.saveData === true ||
      (nav.deviceMemory !== undefined && nav.deviceMemory < 3);
    if (modesto) {
      setModo("2d");
      return;
    }

    let descartado = false;
    let limpar = () => {};

    (async () => {
      // espera o navegador ficar livre: o 3D não disputa com a primeira pintura
      await new Promise<void>((ok) =>
        "requestIdleCallback" in window
          ? window.requestIdleCallback(() => ok(), { timeout: 1200 })
          : setTimeout(ok, 300),
      );
      if (descartado) return;
      const THREE = await import("three");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (descartado) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        setModo("2d");
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, toque ? 1.25 : 1.75));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.domElement.setAttribute("aria-hidden", "true");
      renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
      host.appendChild(renderer.domElement);

      const cena = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const ambiente = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      cena.environment = ambiente;
      cena.environmentIntensity = 0.85;

      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
      camera.position.set(0, 0, 9.5);

      const luzChave = new THREE.DirectionalLight("#fff0e2", 2.4);
      luzChave.position.set(2, 3, 4);
      const luzContra = new THREE.DirectionalLight("#c6a58d", 1.6);
      luzContra.position.set(-4, -1, -3);
      const luzPonto = new THREE.PointLight("#ffd9c2", 6, 12, 1.6);
      luzPonto.position.set(0, 0, 3);
      cena.add(luzChave, luzContra, luzPonto, new THREE.HemisphereLight("#fffaf4", "#d7b8a8", 0.5));

      const grupo = new THREE.Group();
      grupo.rotation.z = -0.38;
      cena.add(grupo);

      // ---------- geometria procedural da fita ----------
      const SEG_U = toque ? 150 : 260;
      const SEG_V = toque ? 14 : 26;

      type Fita = {
        malha: import("three").Mesh;
        geo: import("three").BufferGeometry;
        largura: number;
        fase: number;
        escalaY: number;
        deslocZ: number;
      };

      const criarFita = (opcoes: {
        cor: string;
        opacidade: number;
        largura: number;
        fase: number;
        escalaY: number;
        deslocZ: number;
        brilho: string;
      }): Fita => {
        const geo = new THREE.PlaneGeometry(1, 1, SEG_U, SEG_V);
        const material = new THREE.MeshPhysicalMaterial({
          color: opcoes.cor,
          roughness: 0.3,
          metalness: 0.04,
          sheen: 1,
          sheenRoughness: 0.32,
          sheenColor: new THREE.Color(opcoes.brilho),
          clearcoat: 0.85,
          clearcoatRoughness: 0.16,
          iridescence: 0.3,
          iridescenceIOR: 1.28,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: opcoes.opacidade,
          depthWrite: opcoes.opacidade > 0.9,
        });
        const malha = new THREE.Mesh(geo, material);
        grupo.add(malha);
        return { malha, geo, ...opcoes };
      };

      const fitas = [
        criarFita({ cor: "#ecd5c7", opacidade: 0.95, largura: 0.62, fase: 0, escalaY: 1, deslocZ: 0, brilho: "#fff3ea" }),
        criarFita({ cor: "#d9bba9", opacidade: 0.42, largura: 0.32, fase: 2.1, escalaY: 0.78, deslocZ: -0.55, brilho: "#f6e2d3" }),
      ];

      const C = new THREE.Vector3();
      const C2 = new THREE.Vector3();
      const T = new THREE.Vector3();
      const N = new THREE.Vector3();
      const B = new THREE.Vector3();
      const W = new THREE.Vector3();
      const S = new THREE.Vector3();
      const CIMA = new THREE.Vector3(0, 1, 0.25).normalize();
      const COMPRIMENTO = 7.2;

      const centro = (u: number, t: number, f: Fita, alvo: import("three").Vector3) => {
        const a = f.fase;
        alvo.set(
          (u - 0.5) * COMPRIMENTO,
          (Math.sin(u * Math.PI * 1.35 + t * 0.34 + a) * 0.95 * (0.55 + 0.45 * u)) * f.escalaY,
          Math.cos(u * Math.PI * 1.1 + t * 0.26 + a * 0.7) * 0.75 + f.deslocZ,
        );
        return alvo;
      };

      const atualizarFita = (f: Fita, t: number, amp: number) => {
        const pos = f.geo.attributes.position as import("three").BufferAttribute;
        const arr = pos.array as Float32Array;
        let i = 0;
        for (let iv = 0; iv <= SEG_V; iv++) {
          const v = (iv / SEG_V) * 2 - 1; // -1..1 (largura)
          for (let iu = 0; iu <= SEG_U; iu++) {
            const u = iu / SEG_U;
            centro(u, t * amp, f, C);
            centro(Math.min(u + 0.002, 1), t * amp, f, C2);
            T.subVectors(C2, C).normalize();
            if (u >= 0.999) T.set(1, 0, 0);
            N.crossVectors(T, CIMA).normalize();
            B.crossVectors(N, T).normalize();
            const torcao = u * Math.PI * 1.4 + Math.sin(t * 0.3 * amp + u * 3 + f.fase) * 0.45;
            W.copy(N).multiplyScalar(Math.cos(torcao)).addScaledVector(B, Math.sin(torcao));
            // gota alongada: afina nas pontas
            const perfil = Math.pow(Math.sin(Math.PI * u), 0.62) * f.largura + 0.015;
            S.crossVectors(T, W);
            const ondulacao = Math.sin(v * 2.6 + u * 9 + t * 0.9 * amp) * 0.035 * amp;
            arr[i++] = C.x + W.x * v * perfil + S.x * ondulacao;
            arr[i++] = C.y + W.y * v * perfil + S.y * ondulacao;
            arr[i++] = C.z + W.z * v * perfil + S.z * ondulacao;
          }
        }
        pos.needsUpdate = true;
        f.geo.computeVertexNormals();
      };

      // ---------- interação ----------
      let px = 0;
      let py = 0;
      let rx = 0;
      let ry = 0;
      let lx = 2;
      let ly = 3;
      const aoMover = (e: PointerEvent) => {
        px = (e.clientX / window.innerWidth) * 2 - 1;
        py = (e.clientY / window.innerHeight) * 2 - 1;
      };
      if (!reduzido) window.addEventListener("pointermove", aoMover, { passive: true });

      const redimensionar = () => {
        const { width, height } = host.getBoundingClientRect();
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.position.z = camera.aspect < 0.9 ? 11.5 : 9.5;
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(redimensionar);
      ro.observe(host);
      redimensionar();

      let visivel = true;
      const io = new IntersectionObserver(([e]) => (visivel = e.isIntersecting), { threshold: 0 });
      io.observe(host);

      const relogio = new THREE.Timer();
      const inicio = performance.now();
      let raf = 0;
      let primeiro = true;

      const quadro = () => {
        raf = requestAnimationFrame(quadro);
        if (!visivel || document.hidden) return;
        relogio.update();
        const t = reduzido ? 2.4 : 2.4 + relogio.getElapsed();
        // o movimento "acorda" devagar depois que a página carrega
        const amp = reduzido ? 1 : Math.min(1, (performance.now() - inicio) / 2600);
        const ampSuave = amp * amp * (3 - 2 * amp);

        rx += (-py * 0.22 - rx) * 0.045;
        ry += (px * 0.38 - ry) * 0.045;
        grupo.rotation.x = rx;
        grupo.rotation.y = ry;
        lx += (px * 4.5 - lx) * 0.06;
        ly += (-py * 3.5 + 1.5 - ly) * 0.06;
        luzChave.position.set(lx, ly, 4);
        luzPonto.position.set(lx * 0.6, ly * 0.6, 2.6);

        for (const f of fitas) atualizarFita(f, t, reduzido ? 1 : 0.25 + 0.75 * ampSuave);
        renderer.render(cena, camera);

        if (primeiro) {
          primeiro = false;
          setModo("3d");
          window.dispatchEvent(new Event("vialume:escultura-pronta"));
        }
        if (reduzido) cancelAnimationFrame(raf); // um único quadro estático
      };
      relogio.update();
      raf = requestAnimationFrame(quadro);

      limpar = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("pointermove", aoMover);
        ro.disconnect();
        io.disconnect();
        fitas.forEach((f) => {
          f.geo.dispose();
          (f.malha.material as import("three").Material).dispose();
        });
        ambiente.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch(() => setModo("2d"));

    return () => {
      descartado = true;
      limpar();
    };
  }, []);

  return (
    <div className={`relative ${className}`} data-escultura data-modo={modo}>
      <div ref={hostRef} className="absolute inset-0" />
      {modo === "2d" && <SedaEstatica className="absolute inset-0 h-full w-full" />}
    </div>
  );
}
