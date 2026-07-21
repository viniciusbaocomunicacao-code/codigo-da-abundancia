const STORAGE_KEY = "codigo-abundancia:acesso";

export function hasLocalAccess(): boolean {
  return localStorage.getItem(STORAGE_KEY) === "1";
}

function grantLocalAccess() {
  localStorage.setItem(STORAGE_KEY, "1");
}

/**
 * Confere junto ao backend se a transação da Hotmart (parâmetro `hotmart_tx`
 * na URL de "página de obrigado") foi aprovada. Em caso positivo, grava a
 * liberação no localStorage deste navegador — não expira, não precisa
 * repetir a cada visita.
 */
export async function verifyAccessToken(transaction: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/verificar-acesso?tx=${encodeURIComponent(transaction)}`);
    const data = (await res.json()) as { ok: boolean };
    if (data.ok) grantLocalAccess();
    return data.ok;
  } catch {
    return false;
  }
}
