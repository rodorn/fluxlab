"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/** Do końca 2026: token utworzony teraz działa dłużej niż ten z 2027 roku (Dz.U. 2026 poz. 1771). Potem znika sama. */
export default function NotaTokenKsef() {
  const [widac, setWidac] = useState(false);
  useEffect(() => {
    setWidac(Date.now() < Date.parse("2027-01-01T00:00:00+01:00"));
  }, []);
  if (!widac) return null;
  return (
    <p className="mx-auto max-w-xl rounded-xl border border-accent/30 bg-accent/5 px-4 py-3 text-left text-sm text-gray-800 dark:bg-accent/10 dark:text-gray-200">
      <b>Utwórz token KSeF do 31 grudnia.</b> Będzie działać do 30 listopada
      2027. Token z 2027 roku jest ważny najwyżej 365 dni, a bez ustawionego
      terminu 90 dni.{" "}
      <Link
        href="/strefa-wiedzy/token-ksef"
        className="font-semibold text-accent underline underline-offset-2"
      >
        Jak to działa
      </Link>
    </p>
  );
}
