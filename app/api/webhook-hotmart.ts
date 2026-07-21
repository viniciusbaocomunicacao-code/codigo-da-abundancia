export const config = { runtime: "edge" };

// Eventos da Hotmart que liberam e revogam acesso.
// Referência: https://developers.hotmart.com/docs/pt-BR/webhooks/
const GRANT_EVENTS = new Set(["PURCHASE_APPROVED", "PURCHASE_COMPLETE"]);
const REVOKE_EVENTS = new Set([
  "PURCHASE_CANCELED",
  "PURCHASE_REFUNDED",
  "PURCHASE_CHARGEBACK",
  "PURCHASE_EXPIRED",
  "PURCHASE_PROTEST",
]);

async function kvSet(key: string, value: string) {
  const url = `${process.env.KV_URL}/set/${encodeURIComponent(key)}/${encodeURIComponent(value)}`;
  await fetch(url, { headers: { Authorization: `Bearer ${process.env.KV_TOKEN}` } });
}

async function kvDel(key: string) {
  const url = `${process.env.KV_URL}/del/${encodeURIComponent(key)}`;
  await fetch(url, { headers: { Authorization: `Bearer ${process.env.KV_TOKEN}` } });
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const hottok = req.headers.get("x-hotmart-hottok");
  if (!process.env.HOTMART_HOTTOK || hottok !== process.env.HOTMART_HOTTOK) {
    return new Response("Unauthorized", { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return new Response("Invalid payload", { status: 400 });
  }

  const payload = body as {
    event?: string;
    data?: { purchase?: { transaction?: string } };
  };
  const event = payload.event;
  const transaction = payload.data?.purchase?.transaction;

  if (!transaction || !event) {
    return new Response("Missing event/transaction", { status: 400 });
  }

  if (!process.env.KV_URL || !process.env.KV_TOKEN) {
    // Banco ainda não configurado — falha de forma visível em vez de silenciosa.
    return new Response("KV not configured", { status: 500 });
  }

  if (GRANT_EVENTS.has(event)) {
    await kvSet(`access:${transaction}`, "1");
  } else if (REVOKE_EVENTS.has(event)) {
    await kvDel(`access:${transaction}`);
  }

  return new Response("OK", { status: 200 });
}
