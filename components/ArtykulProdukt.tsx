"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ARTYKUL_PRODUKT, ARTYKUL_USLUGA, PASEK_PRODUKT, PASEK_USLUGA } from "@/lib/artykul-produkt";
import { OFERTA } from "@/lib/sprzedaz";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import { zl } from "@/lib/wycena";

function produktArtykulu(sciezka: string, pasek: boolean) {
  const artykul = /^\/strefa-wiedzy\/([^/]+)\/?$/.exec(sciezka)?.[1] ?? "";
  if (ARTYKUL_USLUGA[artykul]) return ARTYKUL_USLUGA[artykul];
  if (pasek && PASEK_USLUGA[artykul]) return PASEK_USLUGA[artykul];
  const id = (pasek && PASEK_PRODUKT[artykul]) || ARTYKUL_PRODUKT[artykul] || "";
  // Tylko pasek (render w przeglądarce): najpierw darmowe sprawdzenie arkusza, potem cena.
  if (pasek && id === "faktury-z-excela")
    return {
      id,
      nazwa: "Czy Twój Excel jest gotowy na KSeF?",
      cena: "wystawianie faktur 49 zł netto mies.",
      strona: "/faktury-z-excela-do-ksef#narzedzie",
    };
  const o = OFERTA[id];
  return o ? { id, nazwa: o.nazwa, cena: cena(o.netto, o.miesiecznie), strona: o.strona } : null;
}

const cena = (netto: number, miesiecznie: boolean) =>
  `${zl(netto)} netto${miesiecznie ? " mies." : ""}`;

/** gora: jedna linia z linkiem do produktu pod okruszkami, przed nagłówkiem.
 *  pasek: pływający przycisk z ceną, pojawia się po przewinięciu jednej czwartej artykułu. */
export default function ArtykulProdukt({ wariant }: { wariant: "gora" | "pasek" }) {
  const sciezka = usePathname();
  const p = produktArtykulu(sciezka, wariant === "pasek");
  const [widoczny, setWidoczny] = useState(false);
  const [ukryty, setUkryty] = useState(false);

  useEffect(() => {
    if (wariant !== "pasek") return;
    const f = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const formularz = [...document.querySelectorAll("main form")].some((e) => {
        const r = e.getBoundingClientRect();
        return r.height > 0 && r.top < window.innerHeight && r.bottom > 0;
      });
      setWidoczny(max > 0 && window.scrollY / max > 0.25 && !formularz);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, [wariant]);

  const pokazany = wariant === "pasek" && !!p && widoczny && !ukryty;
  useEffect(() => {
    document.body.toggleAttribute("data-pasek-produktu", pokazany);
    return () => document.body.removeAttribute("data-pasek-produktu");
  }, [pokazany]);

  if (!p) return null;

  if (wariant === "gora") {
    return (
      <p className="container-wide max-w-3xl mx-auto px-4 pt-3 text-center text-sm text-gray-600 dark:text-gray-400">
        Zrobimy to za Ciebie:{" "}
        <Link
          href={p.strona}
          onClick={() => zglosZdarzenie(`art_gora_${p.id}`.slice(0, 40))}
          className="font-semibold text-accent underline underline-offset-2"
        >
          {p.nazwa}, {p.cena}
        </Link>
      </p>
    );
  }

  if (!pokazany) return null;
  return (
    <div
      role="complementary"
      aria-label="Powiązany produkt"
      className="pasek-produktu fixed inset-x-3 z-40 mx-auto flex max-w-xl items-center gap-3 rounded-2xl border border-accent/30 bg-white p-3 shadow-lg dark:bg-gray-800"
    >
      <p className="min-w-0 flex-1 text-sm font-semibold text-gray-900 dark:text-white">
        <span className="block text-xs font-normal text-gray-600 dark:text-gray-300">
          {p.strona.endsWith("#narzedzie")
            ? "Darmowe sprawdzenie"
            : "Zrobimy to za Ciebie"}
        </span>
        <span className="block line-clamp-2">{p.nazwa}</span>
        <span className="font-normal text-gray-600 dark:text-gray-300">
          {p.cena}
        </span>
      </p>
      <Link
        href={p.strona}
        onClick={() => zglosZdarzenie(`art_kup_${p.id}`.slice(0, 40))}
        className="btn-primary shrink-0 text-center"
      >
        Zobacz
      </Link>
      <button
        type="button"
        aria-label="Zamknij"
        onClick={() => setUkryty(true)}
        className="shrink-0 px-1 text-xl leading-none text-gray-500 dark:text-gray-400"
      >
        ×
      </button>
    </div>
  );
}
