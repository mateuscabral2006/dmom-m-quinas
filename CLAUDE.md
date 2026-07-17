# DMOM Máquinas — Site Institucional

Site institucional da **DMOM Máquinas**, fabricante brasileira de **termoformadoras e envasadoras industriais** (fundada em 1986, sediada em Sales Oliveira/SP). O objetivo do site é transmitir **engenharia de ponta, robustez e inovação tecnológica** para um público **B2B** (indústrias de Alimentos e Bebidas, Cosméticos, Farmacêutica e Química).

## Stack

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS v4** (configuração via `@theme` em `src/app/globals.css` — NÃO existe `tailwind.config.js`)
- Estrutura em `src/app`, alias de import `@/*`

## Diretrizes visuais

Design premium, limpo, responsivo e com forte apelo tecnológico/industrial.

### Paleta de cores
- **Azul escuro industrial** (fundo principal / seções): `#0b1a2b` – `#0d2137` (tokens `steel-900/950`)
- **Cinza espacial / aço escovado** (superfícies, cards, bordas): tons de `slate/zinc` frios (`#1b2a3a`, `#334155`, `#94a3b8`)
- **Branco / off-white** (texto sobre fundo escuro, seções claras): `#ffffff` / `#f8fafc`
- **Azul de destaque tecnológico** (CTAs, detalhes, ícones): ciano/azul elétrico (`#38bdf8` / `#0ea5e9` — token `accent`)
- **Verde WhatsApp** apenas para o botão de contato via WhatsApp (`#25D366`)

Os tokens de cor estão definidos em `src/app/globals.css` no bloco `@theme`.

### Tipografia
- Fonte sans-serif moderna e limpa (Geist Sans, já configurada em `layout.tsx`).
- Títulos com peso forte (semibold/bold), tracking apertado (`tracking-tight`).
- Boa hierarquia e respiro; textos de corpo em cinza claro sobre fundo escuro.

### Princípios
- Layout amplo, com bastante espaçamento (whitespace) e grid consistente.
- Nada de texto "lorem ipsum"/latim e **nenhum depoimento falso**. Todo conteúdo em **português do Brasil**, profissional e verídico.
- Componentização e responsividade mobile-first.
- Acessibilidade: contraste adequado, `alt` em imagens, elementos semânticos.

## Conteúdo institucional (fatos)

- **Empresa:** DMOM Máquinas
- **Fundação:** 1986
- **Sede:** Sales Oliveira / SP
- **Produtos:** Termoformadoras, Envasadoras Lineares, Envasadoras Rotativas, Rotativas de Potes/Copos, Máquinas Manuais/Semi-automáticas e Projetos Especiais.
- **Segmentos atendidos:** Alimentos e Bebidas, Cosméticos, Farmacêutica e Química.

> ⚠️ Dados de contato (telefone, e-mail, WhatsApp) marcados com `// TODO` no código são **placeholders** e precisam ser substituídos pelas informações comerciais reais da DMOM antes de ir ao ar.

## Estado do trabalho

- ✅ Home (`src/app/page.tsx`) — página inicial premium.
- ⏳ Demais páginas (Equipamentos, Sobre, Contato) — **ainda não iniciadas** (aguardando avaliação do cliente).
