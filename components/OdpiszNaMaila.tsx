"use client";

import { useEffect, useState } from "react";

/** Wejście z kampanii mailowej do firm: z adresu albo z początku tej samej wizyty. */
function zMaila() {
  const utm = new URLSearchParams(location.search).get("utm_source") ?? "";
  if (utm.startsWith("b2b")) return true;
  try {
    const w = JSON.parse(sessionStorage.getItem("fl_wejscie") ?? "{}");
    return String(w.zrodlo ?? "").startsWith("b2b");
  } catch {
    return false;
  }
}

/** Osoba z maila może odpisać zamiast wypełniać formularz. Link nie mówi, z której kampanii przyszła,
 *  więc bez „tak” i bez cen; te są tylko na /naprawa-strony, otwieranej z wynikiem audytu z maila. */
export default function OdpiszNaMaila({
  className = "",
}: {
  className?: string;
}) {
  const [widac, setWidac] = useState(false);
  useEffect(() => {
    setWidac(zMaila());
  }, []);
  if (!widac) return null;
  return (
    <p
      className={`rounded-xl border border-accent/30 bg-accent/5 px-4 py-3 text-left text-sm text-gray-800 dark:bg-accent/10 dark:text-gray-200 ${className}`}
    >
      Możesz też po prostu odpisać na naszego maila.
    </p>
  );
}
