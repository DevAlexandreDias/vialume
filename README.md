# ViaLume — experiência digital

Site da **ViaLume Depilação e Clareamento** (Shopping Pirâmide, Tambaú, João Pessoa — PB), proposta desenvolvida pela **KODEX Technology**.

Conceito visual **"Light Touch"**: a luz que percorre a pele, revela texturas e orienta o movimento.

## Páginas

| Rota | Conteúdo |
|------|----------|
| `/` | Hero com escultura 3D, introdução, tratamentos, experiência, jornada, FAQ, localização e chamada final |
| `/tratamentos/` | Seletor visual dos 3 tratamentos (depilação a laser, manchas e clareamento, harmonização de glúteos) + página editorial de cada cuidado |
| `/essencia/` | Narrativa institucional (sem inventar história, equipe ou credenciais) |
| `/agendamento/` | Solicitação de agendamento que gera a mensagem para o WhatsApp |
| `/contato/` | Endereço, rota no Google Maps, WhatsApp e mapa sob demanda |

## Tecnologias

Next.js 15 (App Router, export estático) · React 19 · TypeScript · Tailwind CSS 4 · GSAP + ScrollTrigger + SplitText · Three.js · Lucide.
Fontes Cormorant Garamond e Manrope servidas pelo próprio site (sem Google Fonts).

## Como rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # gera a pasta out/ (site estático)
```

Para publicar em um subcaminho (ex.: GitHub Pages em `/vialume`):

```bash
NEXT_PUBLIC_BASE_PATH=/vialume NEXT_PUBLIC_SITE_URL=https://devalexandredias.github.io/vialume npm run build
```

## Onde editar o conteúdo

- **`src/content/site.ts`** — todos os textos, dados da clínica, tratamentos, FAQ, jornada e horários.
  - `horarios: null` → os horários só aparecem quando forem preenchidos (dados confirmados pela clínica).
  - `MODO_DEMONSTRACAO = true` → exibe os avisos de "imagem demonstrativa" e "texto demonstrativo". Mude para `false` quando o conteúdo oficial estiver aprovado.
- **`src/content/imagens.ts`** — fotografias. Hoje são imagens **demonstrativas** do Unsplash (licença gratuita, créditos no rodapé). Para usar fotos oficiais, coloque os arquivos em `public/fotos/` e troque `src` por `"/fotos/nome.jpg"`.
- **`src/components/brand/Logo.tsx`** — logotipo conceitual. Substitua pelo logo oficial quando houver.

## Agendamento

`src/lib/agendamento.ts` monta a mensagem e abre `wa.me/5583991435710`. **É uma solicitação, não uma confirmação**: não há agenda sincronizada.
Para integrar um calendário ou sistema administrativo no futuro, troque apenas a função `enviarSolicitacao` por uma chamada à API, mantendo o tipo `SolicitacaoAgendamento`.

## Assistente virtual "Lume" (demonstrativo)

Chat no canto inferior direito de todas as páginas. Responde no próprio navegador, sem IA paga e sem enviar dados, **apenas com o conteúdo de `src/content/site.ts`**: tratamentos, preço (sempre "depende de avaliação"), sessões, saúde (sempre encaminha para avaliação), agendamento, horário, endereço e contato, com atalhos para o WhatsApp e para as páginas do site.

- Motor: `src/lib/assistente/motor.ts` · Interface: `src/components/assistente/Assistente.tsx`
- Testes com frases reais: `npm test`
- Como evoluir para um modelo de IA com segurança: `docs/assistente-ia.md`

## Acessibilidade e desempenho

- Navegação completa por teclado, foco visível, "pular para o conteúdo", menu mobile com foco preso e `Esc`.
- Todas as animações respeitam `prefers-reduced-motion`; o conteúdo continua acessível a leitores de tela durante as animações.
- A escultura 3D só carrega no navegador, pausa fora da tela e vira uma versão 2D em celulares modestos.
- Google Maps só é carregado quando a pessoa clica (sem cookies de terceiros antes disso).
- SEO local: metadados por página, dados estruturados `BeautySalon`, `sitemap.xml` e `robots.txt`.

## Informações que dependem da ViaLume

Não foram inventados: preços, horários, tecnologias ou equipamentos, certificações, profissionais, anos de experiência, avaliações de clientes nem resultados. Textos sobre tratamentos são gerais e marcados como demonstrativos até a validação da clínica.
