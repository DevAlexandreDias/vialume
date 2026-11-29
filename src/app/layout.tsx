import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Flutuantes, CursorLuz } from "@/components/layout/Flutuantes";
import { MotionInit } from "@/components/layout/MotionInit";
import { empresa } from "@/content/site";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://devalexandredias.github.io/vialume";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL.endsWith("/") ? SITE_URL : `${SITE_URL}/`),
  title: {
    default: "ViaLume · Depilação a laser, manchas e harmonização de glúteos em João Pessoa",
    template: "%s · ViaLume Depilação e Clareamento",
  },
  description:
    "Depilação a laser, tratamento de manchas e harmonização de glúteos em Tambaú, João Pessoa (PB). Atendimento personalizado e reservado no Shopping Pirâmide. Solicite seu agendamento pelo WhatsApp.",
  keywords: [
    "depilação a laser João Pessoa",
    "tratamento de manchas João Pessoa",
    "clareamento de manchas",
    "harmonização de glúteos João Pessoa",
    "harmonização glútea",
    "estética Tambaú",
    "Shopping Pirâmide",
    "ViaLume",
  ],
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: empresa.nomeCompleto,
    title: "ViaLume · Sua pele, no seu tempo.",
    description:
      "Depilação a laser, tratamento de manchas e harmonização de glúteos em Tambaú, João Pessoa. Atendimento personalizado e reservado.",
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#F8F5F0",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: empresa.nomeCompleto,
  description: "Depilação a laser, tratamento de manchas e harmonização de glúteos em João Pessoa (PB).",
  url: SITE_URL,
  telephone: "+55 83 99143-5710",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Antônio Lira, 300, Shopping Pirâmide, piso 01, sala 102",
    addressLocality: "João Pessoa",
    addressRegion: "PB",
    addressCountry: "BR",
    postalCode: undefined,
  },
  areaServed: "João Pessoa",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" id="topo" suppressHydrationWarning>
      <head>
        {/* marca que o JS está ativo antes da pintura (evita "flash" da animação de entrada) */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a
          href="#conteudo"
          className="fixed left-4 top-3 z-[90] -translate-y-24 rounded-full bg-cacau px-5 py-3 text-sm font-semibold text-marfim transition-transform focus:translate-y-0"
        >
          Pular para o conteúdo
        </a>
        <CursorLuz />
        <Header />
        <main id="conteudo" tabIndex={-1} className="relative z-[2] outline-none">
          {children}
        </main>
        <Footer />
        <Flutuantes />
        <MotionInit />
      </body>
    </html>
  );
}
