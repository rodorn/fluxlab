"use client";

import { useRef, useState } from "react";
import { porownajUstalenia } from "@/lib/audyt-kolejnosc";
import { dniRoboczych, dwaTerminy, zdanieTerminu, type Terminy } from "@/lib/audyt-termin";
import { OFERTA } from "@/lib/sprzedaz";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { readUtm } from "@/lib/zrodlo";
import { zglosFormularz, zglosZdarzenie } from "@/lib/zdarzenie";

type Waga = "krytyczne" | "wazne" | "drobne";

const KOLOR: Record<Waga, string> = {
  krytyczne: "bg-red-600",
  wazne: "bg-amber-500",
  drobne: "bg-gray-400",
};

export default function AudytCoDalej({
  domena,
  punkty,
  ustalenia,
  pakiet,
  terminy,
  wstepna,
  crm,
  sklep,
}: {
  domena: string;
  punkty: number | null;
  ustalenia: { klucz?: string; obszar?: string; koszt?: number; waga: Waga; tytul: string; skutek: string }[];
  pakiet: number;
  terminy: Terminy;
  /** Pomiar w przeglądarce jeszcze trwa i może dodać poprawki. */
  wstepna: boolean;
  /** Formularz idzie do skrzynki: osobna propozycja, poza ceną naprawy. */
  crm: boolean;
  sklep: boolean;
}) {
  const router = useRouter();
  const [blad, setBlad] = useState<string | null>(null);
  const [wysylka, setWysylka] = useState(false);
  const zaczete = useRef(false);

  const top = [...ustalenia]
    .sort(porownajUstalenia)
    .slice(0, 3);
  const slaba = punkty !== null && punkty < 50;
  if (!top.length && pakiet <= 0) return null;

  function poczatek() {
    if (zaczete.current) return;
    zaczete.current = true;
    zglosZdarzenie("audyt_codalej_start");
  }

  async function wyslij(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const wejscie = f.elements.namedItem("kontakt") as HTMLInputElement;
    const kontakt = wejscie.value.trim();
    const maEmail = kontakt.includes("@");
    setBlad(null);
    if (!maEmail && kontakt.replace(/\D/g, "").length < 9) {
      wejscie.setAttribute("aria-invalid", "true");
      wejscie.focus();
      setBlad("Wpisz numer telefonu albo adres e-mail.");
      return;
    }
    if (maEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(kontakt)) {
      wejscie.setAttribute("aria-invalid", "true");
      wejscie.focus();
      setBlad("Sprawdź adres e-mail, wygląda na niepełny.");
      return;
    }
    const website = (
      (f.elements.namedItem("website") as HTMLInputElement | null)?.value ?? ""
    ).trim();
    const ile = (w: Waga) => ustalenia.filter((u) => u.waga === w).length;
    const dane = {
      imie: "",
      email: maEmail ? kontakt : "",
      company: domena,
      problemType:
        pakiet > 0
          ? `Naprawa strony po audycie, ${pakiet} zł netto`
          : "Naprawa strony po audycie",
      problemScale: "nie-wiemy",
      message:
        `Audyt ${sklep ? "sklepu" : "strony"} ${domena}: wynik ${punkty ?? "brak"}/100, krytyczne ${ile("krytyczne")}, ważne ${ile("wazne")}, drobne ${ile("drobne")}.` +
        (pakiet > 0
          ? ` Wycena naprawy${wstepna ? " (wstępna, przed końcem pomiaru)" : ""} ${pakiet} zł netto. Termin od dostępów: ${zdanieTerminu(terminy)}.`
          : "") +
        (top.length
          ? ` Najważniejsze: ${top.map((u) => u.tytul).join("; ")}.`
          : ""),
      contactPref: maEmail ? "email" : "phone",
      phone: maEmail ? "" : kontakt,
      website,
      krotki: true,
      skad: "",
      powod: "",
      ...readUtm(),
    };
    setWysylka(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dane),
      });
      if (res.ok) {
        if (!website) {
          zglosZdarzenie("audyt_codalej_wyslany");
          zglosZdarzenie("klik_po_wyniku");
          zglosFormularz("audyt_co_dalej");
        }
        router.push(
          `/dziekuje?${new URLSearchParams({ type: dane.problemType, scale: dane.problemScale })}`,
        );
        return;
      }
      const odp = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;
      setBlad(
        odp?.error ?? "Nie udało się wysłać. Napisz na pawel@fluxlab.pl.",
      );
    } catch {
      setBlad(
        "Problem z połączeniem. Spróbuj ponownie albo napisz na pawel@fluxlab.pl.",
      );
    }
    setWysylka(false);
  }

  const pole =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 outline-none focus:border-accent aria-[invalid=true]:border-red-600 dark:border-gray-600 dark:bg-gray-950 dark:text-white";

  return (
    <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white/85 text-left shadow-xl shadow-accent/10 backdrop-blur-xl before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-accent-solid dark:border-gray-700 dark:bg-gray-800/85">
      <style>{`
        @keyframes acd-w{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
        .acd-w{animation:acd-w .45s ease-out both}
        @media (prefers-reduced-motion:reduce){.acd-w{animation:none!important}}
      `}</style>
      {top.length > 0 && (
        <div className="p-5 sm:p-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            {top.length === 1
              ? "Najważniejsze do poprawy"
              : `${top.length} rzeczy, które kosztują Cię klientów`}
          </h3>
          <ol className="mt-4 space-y-3">
            {top.map((u, i) => (
              <li
                key={u.tytul}
                className="acd-w flex gap-3"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${KOLOR[u.waga]}`}
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {u.tytul}
                  </p>
                  <p className="mt-0.5 text-sm text-gray-600 dark:text-gray-400">
                    {u.skutek}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          {ustalenia.length > top.length && (
            <a
              href="#audyt-ustalenia"
              onClick={() => zglosZdarzenie("audyt_codalej_wszystkie")}
              className="mt-4 inline-block text-sm font-semibold text-accent hover:underline"
            >
              Zobacz wszystkie {ustalenia.length} ustaleń
            </a>
          )}
        </div>
      )}

      <form
        onSubmit={wyslij}
        noValidate
        className="border-t border-gray-200 bg-accent/5 p-5 dark:border-gray-700 sm:p-6"
      >
        <p className="text-base font-bold text-gray-900 dark:text-white">
          {pakiet > 0 ? (
            <>
              Naprawimy to za{" "}
              <span className="whitespace-nowrap text-2xl font-extrabold">
                {pakiet} zł
              </span>{" "}
              netto
            </>
          ) : (
            "Naprawimy to za Ciebie"
          )}
        </p>
        {pakiet > 0 && (
          <>
            <dl className="mt-3 grid grid-cols-2 gap-2">
              {(dwaTerminy(terminy)
                ? [
                    ["Krytyczne i ważne", terminy.dniWazne],
                    ["Całość, z drobnymi", terminy.dniRobocze],
                  ] as const
                : [["Całość", terminy.dniRobocze]] as const
              ).map(([n, d]) => (
                <div
                  key={n}
                  className="rounded-lg border border-gray-200 bg-white p-3 dark:border-gray-700 dark:bg-gray-900"
                >
                  <dt className="text-xs text-gray-600 dark:text-gray-400">{n}</dt>
                  <dd className="mt-0.5 font-bold text-gray-900 dark:text-white">
                    {terminy.dniWazne === undefined && "około "}
                    {dniRoboczych(d)}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-1.5 text-xs text-gray-600 dark:text-gray-400">
              Licząc od otrzymania dostępu do strony.
              {wstepna &&
                " Cena i terminy są wstępne: pomiar szybkości i kontrastu jeszcze trwa i może dodać poprawki."}
            </p>
          </>
        )}
        <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
          Zostaw numer albo e-mail. Odpiszemy z planem naprawy {domena}.
        </p>
        <label className="sr-only" htmlFor="acd-kontakt">
          Telefon albo e-mail (wymagane)
        </label>
        <input
          id="acd-kontakt"
          name="kontakt"
          type="text"
          inputMode="email"
          autoComplete="email"
          placeholder="Telefon albo e-mail *"
          className={`${pole} mt-3`}
          onFocus={poczatek}
        />
        <div className="hidden" aria-hidden>
          <label htmlFor="acd-website">Nie wypełniaj tego pola</label>
          <input
            id="acd-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            defaultValue=""
          />
        </div>
        <div data-zgody-kontener="" className="text-left" />
        <button
          type="submit"
          disabled={wysylka}
          className="btn-primary mt-3 w-full py-3.5 text-base disabled:opacity-60"
        >
          {wysylka
            ? "Wysyłam..."
            : pakiet > 0
              ? `Chcę naprawę za ${pakiet} zł`
              : "Chcę naprawę"}
        </button>
        {blad && (
          <p
            role="alert"
            className="mt-2 text-sm text-red-700 dark:text-red-400"
          >
            {blad}
          </p>
        )}
        <p className="mt-2 text-center text-xs text-gray-600 dark:text-gray-400">
          Odpiszemy w dniu roboczym. Nie dzwonimy bez Twojej zgody.
        </p>
        {crm && (
          <p className="mt-4 border-t border-gray-200 pt-4 text-sm text-gray-700 dark:border-gray-700 dark:text-gray-300">
            Osobno, poza naprawą strony: zapytania z formularza mogą trafiać
            prosto do Twojego CRM, {OFERTA["wpiecie-formularza-crm"].netto} zł netto.{" "}
            <Link
              href="/integracje-api?utm_source=audyt-strony&utm_campaign=crm"
              className="font-semibold text-accent hover:underline"
            >
              Zobacz wpięcie w CRM
            </Link>
          </p>
        )}
        {slaba && !sklep && (
          <p className="mt-4 border-t border-gray-200 pt-4 text-sm text-gray-700 dark:border-gray-700 dark:text-gray-300">
            Przy takim wyniku prościej bywa postawić nową stronę: do 5 podstron w 2 dni za 1 050 zł netto.{" "}
            <Link
              href="/strony-www?utm_source=audyt-strony&utm_campaign=slaby-wynik"
              onClick={() => zglosZdarzenie("audyt_codalej_nowa_strona")}
              className="font-semibold text-accent hover:underline"
            >
              Zobacz nową stronę
            </Link>
          </p>
        )}
      </form>
    </div>
  );
}
