import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { hasLocalAccess, verifyAccessToken } from "@/lib/access";

export type AccessStatus = "checking" | "granted" | "denied";

/**
 * Gates a route behind Hotmart purchase confirmation. Access is granted once
 * per browser (localStorage) — either already present, or just confirmed via
 * the `hotmart_tx` param Hotmart appends when redirecting to our "página de
 * obrigado" after a completed purchase.
 */
export function useAccessGate(): AccessStatus {
  const [searchParams, setSearchParams] = useSearchParams();
  const [status, setStatus] = useState<AccessStatus>(() => (hasLocalAccess() ? "granted" : "checking"));

  useEffect(() => {
    if (hasLocalAccess()) {
      setStatus("granted");
      return;
    }
    const tx = searchParams.get("hotmart_tx");
    if (!tx) {
      setStatus("denied");
      return;
    }
    verifyAccessToken(tx).then((ok) => {
      setStatus(ok ? "granted" : "denied");
      if (ok) {
        searchParams.delete("hotmart_tx");
        setSearchParams(searchParams, { replace: true });
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return status;
}
