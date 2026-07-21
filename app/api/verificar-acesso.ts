export const config = { runtime: "edge" };

export default async function handler(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const tx = url.searchParams.get("tx");

  const jsonHeaders = { "content-type": "application/json" };

  if (!tx) {
    return new Response(JSON.stringify({ ok: false, reason: "missing-tx" }), { headers: jsonHeaders });
  }
  if (!process.env.KV_URL || !process.env.KV_TOKEN) {
    return new Response(JSON.stringify({ ok: false, reason: "kv-not-configured" }), { status: 500, headers: jsonHeaders });
  }

  try {
    const res = await fetch(`${process.env.KV_URL}/get/${encodeURIComponent(`access:${tx}`)}`, {
      headers: { Authorization: `Bearer ${process.env.KV_TOKEN}` },
    });
    const data = (await res.json()) as { result?: string | number | null };
    const ok = data.result === "1" || data.result === 1;
    return new Response(JSON.stringify({ ok }), { headers: jsonHeaders });
  } catch {
    return new Response(JSON.stringify({ ok: false, reason: "kv-error" }), { status: 502, headers: jsonHeaders });
  }
}
