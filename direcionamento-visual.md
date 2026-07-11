# Código da Abundância — Direcionamento Visual da Marca

Fonte: identidade já implementada em `app/src/index.css` + referência visual
["Todo sobre numerología" — Mission 11:11, Behance](https://www.behance.net/gallery/164603151/Todo-sobre-numerologia-Visual-Identity)
(peças salvas em `design/referencias/behance-mission1111/`).
Guia de referência para o app, landing page, posts, carrosséis, reels e prompts de IA.

Direção escolhida: **dourado + cósmico violeta** — mantém o dourado como cor de
identidade (o produto se chama "Código da **Abundância**"), incorporando da
referência o fundo com glow cósmico granulado, a tipografia serifada com ligaduras,
os ícones de linha fina e os badges em cápsula.

---

## 1. Essência da marca

- **Tema:** Numerologia Cabalística aplicada à prosperidade financeira — místico, mas
  estratégico. Nada de estética "esotérica barata"; a referência é sofisticação editorial
  com um toque cósmico, não bola de cristal.
- **Leitura estratégica:** Acolhedora · Mística · Precisa
- Linguagem que trata autoconhecimento como ferramenta prática, não crença cega —
  precisão de "planilha financeira" com alma de mapa astral.

## 2. Paleta de cores

| Cor | Hex | Uso | Token no app |
|---|---|---|---|
| **Fundo Celestial** | `#0d0a1a` | Fundo principal, quase preto com base violeta | `--color-background` |
| **Card / Superfície** | `#17132a` | Cards, blocos de conteúdo | `--color-card` |
| **Secundário** | `#241c3d` | Blocos de destaque, faixas | `--color-secondary` |
| **Dourado (primária)** | `#d4af37` | CTAs, títulos-chave, ícones de destaque | `--color-primary` |
| **Dourado claro** | `#f0d78c` | Gradiente de texto (ponta clara) | `--color-gold-light` |
| **Dourado escuro** | `#a8842a` | Hover de botão, gradiente de texto (ponta escura) | `--color-gold-dark` |
| **Texto principal** | `#f5efe3` | Texto sobre fundo escuro | `--color-foreground` |
| **Texto secundário** | `#cfc6e8` | Parágrafos de apoio, lavanda suave | `--color-secondary-foreground` |
| **Borda** | `#332a54` | Bordas sutis de cards | `--color-border` |

**Incorporado da referência:** o "glow" cósmico — manchas radiais suaves
(violeta/dourado) sobre o fundo quase-preto, com granulado fino (film grain) por cima.
Já existe como `.bg-celestial` em `index.css`; reforçar o grão nas peças de redes
sociais (textura sutil, nunca lisa demais).

Regra geral: **fundo sempre escuro** (violeta quase-preto). O dourado nunca divide
protagonismo com outra cor de destaque — ele é a única cor "quente" no sistema.

## 3. Tipografia

| Papel | Fonte | Observações |
|---|---|---|
| **Títulos & números de destaque** | Cormorant Garamond (atual) — ou **Fraunces** (Google Fonts, variável) para mais proximidade com a referência | A referência usa uma serifada de alto contraste com ligaduras conectadas (ex. "nu**m**e" grudado) e caudas em itálico. Fraunces com eixo `SOFT` e tracking apertado chega perto desse efeito sem custo de licença. |
| **Frases de efeito / itálico** | Cormorant Garamond itálico / Fraunces itálico | Para citações e frases-âncora, no estilo "Nivel 1" da referência (itálico dentro de cápsula) |
| **Labels, tags, metadata** | Inter (atual) | SEMPRE EM CAIXA ALTA, tracking amplo — igual ao "TODO SOBRE" e "NUMEROLOGÍA BÁSICA" da referência |
| **Corpo de texto** | Inter / Marcellus (atual) | Parágrafos e descrições — priorizar Inter para legibilidade em telas pequenas |

Onde obter: Cormorant Garamond e Fraunces (Google Fonts, gratuitas).

> Nota: não temos acesso à fonte exata da referência (provavelmente licenciada tipo
> Canela/Reforma). Fraunces é a alternativa gratuita mais próxima visualmente — vale
> testar antes de trocar a fonte já em produção no app.

## 4. Logo

Ainda não existe um logo definitivo para o Código da Abundância (pendente).

**Direção sugerida pela referência:** símbolo circular simples que combine um elemento
numérico com um elemento celeste — ex. um "8" (infinito vertical, já citado no Cap. 14
do e-book como "regente máximo da gestão material") inscrito num círculo, ou uma
lua/estrela de quatro pontas dourada como assinatura gráfica (já usada como acento
solto ao lado de títulos, ver ícone `Sparkles` no app).

**Regras a manter quando o logo existir:**
- Logo sempre dourada sobre fundo escuro (nunca dourado sobre dourado)
- Área de respiro mínima: 1× a altura do símbolo
- Não aplicar sombras extras, gradientes adicionais ou rotação

## 5. Grafismos

- **Glow cósmico:** mancha radial que mistura violeta e dourado, mais concentrada e
  brilhante no centro, dissolvendo em preto nas bordas — com granulado sutil por cima.
  É o fundo-assinatura da marca (equivalente ao gradiente diagonal da referência, mas
  em radial e nas cores da marca). Já implementado em `.bg-celestial`.
- **Arco:** forma de arco (topo arredondado, base reta) contendo o glow, usado como
  moldura de destaque atrás de números ou headlines — elemento direto da referência
  (ver `fotografia-arco.jpg`).
- **Cápsula/pill:** badge em formato de cápsula com fundo translúcido dourado e borda
  fina, usado para tags curtas ("Numerologia Cabalística", "Ano Pessoal 8") — já em uso
  nos badges do app (`bg-primary/10 border border-primary/20 rounded-full`).
- **Estrela de quatro pontas:** acento pequeno ao lado de títulos-chave (já em uso via
  ícone `Sparkles`), no espírito do asterisco/estrela da referência ao lado de "TODO SOBRE".

## 6. Iconografia

- Ícones **de linha fina, peso único**, nunca preenchidos — estilo "outline" simples,
  sem serifas nem decoração (ver `icones-linha-e-logo.jpg`: laptop, lâmpada, play,
  documento, capelo de formatura).
- Paleta do ícone: dourado sobre fundo escuro, ou branco/creme quando sobre o glow.
- Temas recorrentes para este produto: números, cristais, luas/estrelas, chaves,
  mapas, ampulheta (tempo/ciclos) — evitar ícones "esotéricos clichê" (bola de cristal,
  mão com olho) em excesso; preferir vocabulário mais abstrato/geométrico.

## 7. Fotografia (quando aplicável)

- Se houver fotos de Margarete Faccioli ou de clientes: luz natural, tons quentes,
  cenas de introspecção/estudo (caderno, celular, mãos escrevendo) — como em
  `fotografia-arco.jpg`, mas com grading mais quente (dourado) em vez de frio (azul).
- Sempre com overlay escuro sutil quando o texto precisar ler por cima da foto.

## 8. Anatomia de tela/post (modelo)

Estrutura vista no app e a replicar em posts/carrosséis:

1. **Badge cápsula** no topo (categoria/contexto), dourado translúcido
2. **Título** em serifada com gradiente dourado (claro → escuro), frase curta
3. **Corpo** em Inter, tom lavanda/creme suave — 2 a 3 linhas
4. **Números de destaque** (quando houver) em serifada grande, cor sólida dourada
5. **CTA** em botão pílula dourado sólido, texto escuro (alto contraste)
6. Fundo sempre com o glow cósmico granulado por trás de tudo

## 9. Direção para prompts de IA (fundos e imagens)

Todo prompt de imagem para este produto deve pedir:
- Fundo quase-preto com base violeta, glow radial dourado e violeta ao centro
- Granulado fino (subtle film grain), nunca fundo liso
- Elementos místicos discretos: constelações finas, poeira dourada, geometria sagrada
  sutil — sem excesso de símbolos esotéricos óbvios
- Tipografia (se gerada in-image) serifada de alto contraste com ligaduras, nunca
  sans-serif genérica
- Espaço negativo amplo para texto sobrepor
- Estética editorial premium, mística mas não "new age barata"

## Referências

- Peças salvas em `design/referencias/behance-mission1111/`
- Projeto original: Mission 11:11 — "Todo sobre numerología" (Behance, Florencia D'Amario)
- Ver também `app/src/index.css` (implementação atual dos tokens de cor/fonte)
