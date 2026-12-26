"use client";

import Link from "next/link";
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

/** Najkrótsza droga dla osoby z maila: odpowiedź na wiadomość zamiast formularza. Inni jej nie widzą. */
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
      <b>Możesz też po prostu odpisać na naszego maila,</b> wystarczy „tak”.
      Odeślemy listę poprawek z ceną. Jedna naprawa kosztuje 150, 290 albo
      490&nbsp;zł netto i trwa zwykle do następnego dnia.{" "}
      <Link
        href="/realizacje"
        className="font-semibold text-accent underline underline-offset-2"
      >
        Nasza realizacja: nowa strona finreal.pl, audyt 45 → 97
      </Link>
    </p>
  );
}
