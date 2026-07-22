# Código da Abundância

Infoproduto de Numerologia Cabalística (com toques de Feng Shui e cristais) baseado no
guia de Margarete Faccioli. Preço: **R$ 27,90**. Funil: anúncio → `/oferta` (landing,
gratuita) → checkout Hotmart → produto liberado (quiz + estudo).

1. **App** (`app/`) — o produto pago: quiz que calcula o mapa numerológico da pessoa
   (Motivação, Impressão, Expressão, Destino, Missão, Ciclos, Ano/Mês Pessoal, Dívidas e
   Lições Cármicas) **+** o e-book inteiro em formato de estudo interativo (rota
   `/estudo`), com sumário, progresso salvo e checklist de aplicação prática. Ambos
   ficam atrás do mesmo bloqueio de acesso — não há versão gratuita do quiz.
2. **Landing page de vendas** (`app/src/pages/Oferta.tsx`, rota `/oferta`) — única
   página pública/gratuita, apresenta o produto e leva ao checkout.
3. **E-book em PDF** (`conteudo/ebook-final/`) — mesmo conteúdo do `/estudo`, em formato
   PDF para download/impressão.
4. **Criativos orgânicos** (`conteudo/redes-sociais/`) — 8 posts estáticos e 2 carrosséis.
5. **Criativos de anúncio** (`conteudo/redes-sociais/anuncios/`) — 8 variações completas
   (5 estáticos + 3 carrosséis), com fotos geradas por IA (Kairogen/Flux) + copy
   (`conteudo/copy-vendas/anuncios-8-variacoes.md`), prontas para subir no gerenciador de anúncios.
6. **Estratégia de conteúdo PEDAL** (`conteudo/estrategia-pedal-numerologia.md`) — as 50
   cartas do método PEDAL 2.0 (Felipe Chiaramonte) adaptadas ao nicho, com 2 carrosséis
   e 1 post novos já produzidos a partir dela (Mitos sobre Numerologia, Glossário Rápido,
   post de engajamento).

## Estrutura de pastas

```
app/                     Projeto React (Vite + TS + Tailwind) — o produto em si
  api/                   Funções serverless da Vercel (webhook Hotmart, verificação de acesso)
conteudo/
  ebook-original/        O .docx original e o texto já extraído em .txt
  ebook-final/           O e-book diagramado: PDF final + HTML-fonte (editável)
  copy-vendas/           Copy de anúncios e vendas
  redes-sociais/
    posts-estaticos/     8 posts orgânicos prontos (1080x1350) + fonte HTML editável
    carrossel-01-dividas-carmicas/   6 slides (orgânico)
    carrossel-02-numero-destino/     6 slides (orgânico)
    anuncios/            8 variações de anúncio (5 estáticos + 3 carrosséis), fotos IA
                         em _fotos-geradas-ia/ + fonte HTML editável
    carrossel-03-mitos-numerologia/    6 slides (orgânico, novo)
    carrossel-04-glossario/            6 slides (orgânico, novo)
    posts-estaticos-pedal/             posts novos a partir da matriz PEDAL
  estrategia-pedal-numerologia.md      as 50 cartas do PEDAL 2.0 adaptadas ao nicho
  02. PEDAL 2.0 ECards....pdf          material de referência original (Felipe Chiaramonte)
design/
  marca/                 (livre — logo definitivo quando houver)
  fontes/                Os 5 arquivos .woff2 usados em todas as peças (Fraunces,
                         Cormorant Garamond, Inter) — reuso direto em novas peças
  referencias/           Prints da referência Behance (Mission 11:11)
docs/                    Anotações e decisões de produto, checklist de configuração Hotmart
marketing/               Plano de lançamento, calendário de conteúdo, funil
financeiro/              Precificação, projeções, custos de plataforma/checkout
legal/                   Termos de uso, política de privacidade, direitos autorais
lovable-import/          Arquivo original exportado do Lovable (referência histórica)
direcionamento-visual.md Guia de identidade visual (paleta, tipografia, grafismos)
```

## Estado atual

- **Motor de cálculo numerológico** implementado e validado contra o exemplo do e-book
  (15/03/1985 → Destino 5). Todos os números 1-9 (+ mestres) completos em todas as
  categorias — Motivação, Impressão, Expressão, Destino, Dívidas Cármicas.
- **Quiz completo**: boas-vindas → 2 perguntas → nome → data → cálculo → resultado.
- **Estudo interativo** (`/estudo`): todo o conteúdo do e-book (intro, 22 capítulos nas
  5 partes, fechamento, 3 bônus — dados em `app/src/lib/ebook-content.ts`) navegável por
  sumário lateral, com barra de progresso, botões Anterior/Próximo e caixas de
  "Aplicação Prática" marcáveis. Progresso salvo em `localStorage`.
- **E-book em PDF** (56 páginas): mesmo conteúdo do `/estudo`, diagramado para
  download/impressão.
- **Identidade visual final aplicada**: tipografia Fraunces + Cormorant Garamond (itálico
  de citação), grão de textura real, arco/cápsula/estrela consistentes em todo o app,
  landing page e criativos — ver `direcionamento-visual.md`.
- **Controle de acesso pago** (`/` e `/estudo` bloqueados, `/oferta` livre):
  - `app/api/webhook-hotmart.ts` — recebe a notificação da Hotmart na compra aprovada,
    valida o token (`HOTMART_HOTTOK`) e marca a transação como liberada num Redis.
  - `app/api/verificar-acesso.ts` — confere se uma transação foi liberada.
  - `app/src/lib/useAccessGate.ts` + `app/src/lib/access.ts` — checam acesso local
    (localStorage) ou via parâmetro `?hotmart_tx=` na URL (a "página de obrigado" da
    Hotmart), liberando o app naquele navegador permanentemente após a primeira checagem.
  - `app/src/components/study/AccessGate.tsx` — tela de bloqueio para quem não comprou.
  - **Ainda não configurado em produção** — falta criar o produto na Hotmart, o banco
    Redis na Vercel e ligar as variáveis de ambiente. Checklist completo em
    `docs/configuracao-hotmart-acesso.md`.
- **8 posts estáticos + 2 carrosséis orgânicos**, prontos.
- **8 variações de anúncio** (5 estáticos + 3 carrosséis, 20 peças no total) com fotos
  geradas por IA (Kairogen, modelo Flux 2 Pro) compostas com a copy e a identidade
  visual da marca — prontas para subir no Meta Ads/Instagram Ads.
- **Estratégia PEDAL**: as 50 cartas (Promoção, Entretenimento, Debate, Aprendizado,
  Ligação) adaptadas ao nicho, com recomendação de cadência (cenário "Iniciante") e
  mix de funil (DIVO). 2 carrosséis + 1 post novos já produzidos a partir dela.
- Tudo testado no navegador (Playwright), sem erros de console.

## Próximos passos

1. Seguir o checklist em `docs/configuracao-hotmart-acesso.md`: criar produto na
   Hotmart (R$ 27,90), banco Redis na Vercel, webhook, página de obrigado.
2. Depois de configurado: atualizar `HOTMART_CHECKOUT_URL` em `app/src/lib/config.ts`
   com o link real de checkout.
3. Definir logo definitivo (hoje há só o mockup de capa em CSS/estrela como placeholder).
4. Revisar os textos interpretativos gerados para números sem exemplo explícito no
   e-book original (estão sinalizados em `app/src/lib/numerology-content.ts`).
5. Domínio próprio (opcional) — por ora, mantido em `codigo-da-abundancia-lyart.vercel.app`.
