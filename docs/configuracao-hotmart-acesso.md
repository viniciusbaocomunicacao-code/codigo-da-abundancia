# Configurar Hotmart + acesso pago (checklist)

O código já está pronto e no ar. Faltam só as configurações do lado da
Hotmart e da Vercel, que só você consegue fazer (contas/senhas suas).

Funil: **anúncio → `/oferta` (livre) → checkout Hotmart → produto liberado
(`/` com o quiz e `/estudo` com o material, ambos atrás do mesmo bloqueio)**.

## Como funciona (resumo técnico)

1. Alguém compra na Hotmart.
2. A Hotmart chama nosso `/api/webhook-hotmart` (server a server) avisando
   que a compra foi aprovada — a gente confirma que é legítimo e marca essa
   transação como "liberada" num banco de dados pequeno (Redis).
3. A Hotmart redireciona o navegador do comprador pra "página de obrigado"
   que você configurar — que vai ser o nosso app, com o código da transação
   na URL.
4. O app confere no banco de dados se aquela transação foi mesmo aprovada
   pelo webhook e, se sim, libera o acesso permanentemente naquele
   navegador (não precisa repetir a cada visita).

## Passo 1 — Criar o banco de dados (Vercel)

1. Acesse o [painel da Vercel](https://vercel.com/dashboard) → seu projeto
   `codigo-da-abundancia` → aba **Storage**.
2. Clique em **Create Database** → escolha a opção de **Redis** (via
   Upstash, é a integração nativa da Vercel — tem plano gratuito).
3. Depois de criar, a Vercel mostra duas informações: uma **URL REST** e um
   **Token REST** (os nomes exatos podem variar — algo como
   `KV_REST_API_URL` / `KV_REST_API_TOKEN` ou `UPSTASH_REDIS_REST_URL` /
   `..._TOKEN`).
4. Vá em **Settings → Environment Variables** do projeto e crie (ou
   confirme que já foram criadas automaticamente) estas duas variáveis
   **com esses nomes exatos**:
   - `KV_URL` → cole o valor da URL REST
   - `KV_TOKEN` → cole o valor do token REST
   (Se a Vercel já criou variáveis com outro nome, é só duplicar o valor
   nessas duas novas, ou me avisar o nome exato que eu ajusto o código.)

## Passo 2 — Criar o produto na Hotmart

1. Entre em [Hotmart](https://app.hotmart.com) → **Produtos** → **Adicionar produto**.
2. Nome: "Código da Abundância". Preço: **R$ 27,90**. Tipo: produto digital/e-book.
3. Salve e ative o produto.
4. Anote o **link de checkout** que a Hotmart gera (algo como
   `https://pay.hotmart.com/XXXXXXXX`) — me envie esse link.

## Passo 3 — Configurar o Webhook

1. No produto, vá em **Ferramentas do produtor → Webhook** (ou
   **Configurações → Webhook**, o nome muda um pouco conforme a versão do
   painel).
2. URL do webhook:
   `https://codigo-da-abundancia-lyart.vercel.app/api/webhook-hotmart`
3. Marque pelo menos os eventos: **Compra aprovada**, **Compra completa**,
   **Compra cancelada/reembolsada/chargeback**.
4. A Hotmart vai mostrar um **token de segurança do webhook (Hottok)** —
   copie e me envie (ou você mesmo adiciona na Vercel, veja abaixo).
5. Em **Settings → Environment Variables** na Vercel, crie:
   - `HOTMART_HOTTOK` → cole o token

## Passo 4 — Configurar a "página de obrigado"

1. No produto, procure **Página de obrigado** / **URL de redirecionamento
   pós-compra**.
2. Configure para:
   `https://codigo-da-abundancia-lyart.vercel.app/?hotmart_tx=TRANSACAO`
   — substituindo `TRANSACAO` pela variável/placeholder que o painel da
   Hotmart oferecer para o código da transação (pode aparecer como
   `{transacao}`, `{codigo_transacao}` ou nome parecido — **me manda um
   print de quais placeholders aparecem ali** que eu confirmo qual usar
   e ajusto o código se o nome do parâmetro na URL for diferente de
   `hotmart_tx`).

## Passo 5 — Depois de ter tudo isso

Me envie:
- [ ] Link de checkout do produto
- [ ] O nome exato das variáveis de ambiente da Redis (Passo 1)
- [ ] O Hottok do webhook (Passo 3), se preferir que eu configure na Vercel
- [ ] Print dos placeholders disponíveis na página de obrigado (Passo 4)

Com isso eu:
1. Atualizo `HOTMART_CHECKOUT_URL` no código com o link real
2. Confirmo/ajusto as variáveis de ambiente na Vercel
3. Ajusto o nome do parâmetro da URL se precisar
4. Faço o teste de ponta a ponta (compra de teste da Hotmart → verifico se
   o acesso libera de verdade)
