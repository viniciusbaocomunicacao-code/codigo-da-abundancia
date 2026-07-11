# Código da Abundância — App

Calculadora numerológica interativa (quiz → resultado) + landing page de vendas do e-book,
baseada no guia "Código da Abundância" de Margarete Faccioli.

## Stack

React 19 + TypeScript + Vite + Tailwind CSS v4 + React Router.

## Rodando localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

- `/` — quiz de numerologia (nome + data de nascimento → mapa calculado)
- `/oferta` — landing page de vendas do e-book completo

## Estrutura

```
src/
  lib/
    numerology.ts          # motor de cálculo (Tabela Caldeu-Hebraica, dívidas/lições cármicas, ciclos)
    numerology-content.ts   # todos os textos interpretativos, extraídos do e-book
  components/               # passos do quiz (NameStep, DateStep, QuizQuestion...) e ResultsPanel
  components/ui/            # componentes base de UI (button, no estilo shadcn/ui)
  pages/
    Index.tsx               # fluxo do quiz
    Oferta.tsx               # landing page de vendas
```

## Próximos passos sugeridos

- Trocar `CHECKOUT_URL` em `src/pages/Oferta.tsx` pelo link real de checkout (Hotmart, Kiwify, Stripe...).
- Adicionar analytics/pixel de conversão na página de oferta.
- Revisar os textos gerados para números sem exemplo explícito no e-book original (marcados no `numerology-content.ts`).
- Deploy: Vercel ou Netlify funcionam bem com Vite (`npm run build` gera a pasta `dist/`).
