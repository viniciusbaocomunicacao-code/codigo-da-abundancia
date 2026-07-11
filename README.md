# Código da Abundância

Infoproduto de Numerologia Cabalística (com toques de Feng Shui e cristais) baseado no
guia de Margarete Faccioli. Entregáveis:

1. **App** (`app/`) — o produto em si: quiz que calcula o mapa numerológico da pessoa
   (Motivação, Impressão, Expressão, Destino, Missão, Ciclos, Ano/Mês Pessoal, Dívidas e
   Lições Cármicas) **+** o e-book inteiro em formato de estudo interativo (rota `/estudo`),
   com sumário, progresso salvo e checklist de aplicação prática.
2. **Landing page de vendas** (`app/src/pages/Oferta.tsx`) — apresenta o produto.
3. **E-book em PDF** (`conteudo/ebook-final/`) — mesmo conteúdo do `/estudo`, em formato
   PDF para download/impressão.
4. **Criativos para redes sociais** (`conteudo/redes-sociais/`) — 8 posts estáticos e
   2 carrosséis completos, prontos para publicar.

## Estrutura de pastas

```
app/                     Projeto React (Vite + TS + Tailwind) — o produto em si
conteudo/
  ebook-original/        O .docx original e o texto já extraído em .txt
  ebook-final/           O e-book diagramado: PDF final + HTML-fonte (editável)
  copy-vendas/           (livre para rascunhos de copy adicionais — e-mails, anúncios)
  redes-sociais/
    posts-estaticos/     8 posts prontos (1080x1350) + fonte HTML editável
    carrossel-01-dividas-carmicas/   6 slides
    carrossel-02-numero-destino/     6 slides
design/
  marca/                 (livre — logo definitivo quando houver)
  fontes/                Os 5 arquivos .woff2 usados em todas as peças (Fraunces,
                         Cormorant Garamond, Inter) — reuso direto em novas peças
  referencias/           Prints da referência Behance (Mission 11:11)
docs/                    Anotações e decisões de produto
marketing/               Plano de lançamento, calendário de conteúdo, funil
financeiro/              Precificação, projeções, custos de plataforma/checkout
legal/                   Termos de uso, política de privacidade, direitos autorais
lovable-import/          Arquivo original exportado do Lovable (referência histórica)
direcionamento-visual.md Guia de identidade visual (paleta, tipografia, grafismos)
```

## Estado atual

- **Motor de cálculo numerológico** implementado e validado contra o exemplo do e-book
  (15/03/1985 → Destino 5).
- **Quiz completo**: boas-vindas → 2 perguntas → nome → data → cálculo → resultado.
  Resultado mostra números principais, ciclos, dívidas/lições cármicas, tendências
  ocultas, cores/cristais e afirmação do dia.
- **Identidade visual final aplicada**: tipografia Fraunces + Cormorant Garamond (itálico
  de citação), grão de textura real, arco/cápsula/estrela consistentes em todo o app,
  landing page e criativos — ver `direcionamento-visual.md`.
- **Landing page de vendas** completa: hero, mockup de capa, o que você recebe, sobre a
  autora, garantia, FAQ — os CTAs levam direto para `/estudo` (sem checkout/paywall ainda).
- **Estudo interativo** (`/estudo`, `app/src/pages/Estudo.tsx`): todo o conteúdo do e-book
  (intro, 22 capítulos nas 5 partes, fechamento, 3 bônus — dados em
  `app/src/lib/ebook-content.ts`) navegável por sumário lateral, com barra de progresso,
  botões Anterior/Próximo e caixas de "Aplicação Prática" que a pessoa pode marcar como
  concluídas. Progresso salvo em `localStorage` (sem login/backend).
- **E-book em PDF** (56 páginas, 9MB): mesmo conteúdo do `/estudo`, diagramado para
  download/impressão — capa, mensagem da autora, 5 partes, 22 capítulos, fechamento,
  3 bônus e contracapa.
- **8 posts estáticos + 2 carrosséis** (6 slides cada) prontos para publicar, cobrindo
  hooks, educativo, dívidas cármicas, cálculo de Destino, afirmação e CTA.
- Tudo testado no navegador (Playwright), sem erros de console.

## Próximos passos

- Se/quando decidir monetizar o acesso: definir plataforma de checkout (Hotmart/Kiwify/
  Stripe) e colocar `/estudo` atrás de autenticação ou de um link de acesso pós-compra —
  hoje não há paywall, qualquer pessoa que abra `/estudo` vê tudo.
- Definir logo definitivo (hoje há só o mockup de capa em CSS/estrela como placeholder).
- Revisar os textos interpretativos gerados para números sem exemplo explícito no
  e-book original (estão sinalizados em `app/src/lib/numerology-content.ts`).
- Ideias futuras para o `/estudo` (ainda não construídas): personalizar capítulos com os
  números já calculados do lead no quiz, marcar capítulo como concluído automaticamente
  ao rolar até o fim (hoje só marca ao clicar "Próximo"), busca dentro do conteúdo.
- Decidir hospedagem do app (Vercel/Netlify) e domínio.
- Definir preço e mexer no texto de garantia/oferta se o modelo de preço mudar.
