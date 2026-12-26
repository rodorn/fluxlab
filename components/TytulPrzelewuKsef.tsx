"use client";

import Link from "next/link";
import { useState } from "react";
import { crc8 } from "@/components/NumerKsefCheck";
import { nipPoprawny } from "@/lib/rejestry-publiczne";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const POLE =
  "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-900 outline-none focus:border-accent dark:border-gray-700 dark:bg-gray-950 dark:text-white";
const ETYKIETA = "block text-sm font-medium text-gray-900 dark:text-white";

const NUMER = /^(\d{10})-(\d{8})-([0-9A-F]{12})-([0-9A-F]{2})$/;
const ZBIORCZY = /^\d{10}-IZ\d{6}-[0-9A-F]{12}-[0-9A-F]{2}$/;

function Kopiuj({ etykieta, tekst }: { etykieta: string; tekst: string }) {
  const [ok, setOk] = useState(false);
  return (
    <div className="flex items-start justify-between gap-3 border-t border-gray-200 py-3 first:border-0 dark:border-gray-700">
      <div className="min-w-0">
        <p className="text-xs text-gray-600 dark:text-gray-400">{etykieta}</p>
        <p
          data-prywatne=""
          className="break-all font-mono text-sm text-gray-900 dark:text-white"
        >
          {tekst}
        </p>
      </div>
      <button
        type="button"
        onClick={async () => {
          await navigator.clipboard.writeText(tekst);
          setOk(true);
          setTimeout(() => setOk(false), 2000);
        }}
        className="shrink-0 py-1 text-sm font-semibold text-accent underline underline-offset-2"
      >
        {ok ? "Skopiowano" : "Kopiuj"}
      </button>
    </div>
  );
}

/** Gotowy tytuł przelewu z numerem KSeF, także komunikat podzielonej płatności. Bez wysyłania danych. */
export default function TytulPrzelewuKsef() {
  const [numer, setNumer] = useState("");
  const [mpp, setMpp] = useState(false);
  const [vat, setVat] = useState("");
  const [nip, setNip] = useState("");

  const wpis = numer.toUpperCase();
  // Wklejony cały opis faktury albo maila: bierzemy z niego sam numer.
  const n =
    /\d{10}-(?:\d{8}|IZ\d{6})-[0-9A-F]{12}-[0-9A-F]{2}/.exec(wpis)?.[0] ??
    wpis.replace(/\s/g, "");
  const zbiorczy = ZBIORCZY.test(n);
  const czesci = NUMER.exec(n);
  const literowka = czesci && crc8(n.slice(0, 32)) !== czesci[4];
  const ok = zbiorczy || (czesci && !literowka);
  // W numerze faktury NIP należy do sprzedawcy. Identyfikator zbiorczy może wygenerować też nabywca.
  const sprzedawca = czesci ? czesci[1] : nip.replace(/\D/g, "");
  const kwota = Number(vat.replace(/\s/g, "").replace(",", "."));
  const kwotaOk = vat.trim() !== "" && Number.isFinite(kwota) && kwota > 0;

  let blad = "";
  if (n.length >= 35 && !ok)
    blad = literowka
      ? "W numerze jest literówka, suma kontrolna się nie zgadza."
      : "To nie wygląda na numer KSeF ani identyfikator zbiorczy.";
  else if (n && n.length < 35) blad = `Numer ma 35 znaków, jest ${n.length}.`;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 text-left shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-7">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
        Gotowy tytuł przelewu
      </h2>
      <label className={`mt-4 ${ETYKIETA}`}>
        Numer KSeF faktury albo identyfikator zbiorczy
        <input
          value={numer}
          onChange={(e) => {
            if (!numer) zglosZdarzenie("tytul_przelewu_start");
            setNumer(e.target.value);
          }}
          placeholder="5260250274-20270104-0A1B2C3D4E5F-7A"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          className={POLE}
        />
      </label>
      <label className="mt-3 flex cursor-pointer items-center gap-3 text-sm text-gray-900 dark:text-white">
        <input
          type="checkbox"
          checked={mpp}
          onChange={(e) => setMpp(e.target.checked)}
          className="h-5 w-5 shrink-0"
        />
        Płacę w podzielonej płatności (MPP)
      </label>
      {mpp && (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className={ETYKIETA}>
            Kwota VAT
            <input
              value={vat}
              onChange={(e) => setVat(e.target.value)}
              inputMode="decimal"
              placeholder="230,00"
              autoComplete="off"
              className={POLE}
            />
          </label>
          {zbiorczy && (
            <label className={ETYKIETA}>
              NIP sprzedawcy
              <input
                value={nip}
                onChange={(e) => setNip(e.target.value)}
                inputMode="numeric"
                autoComplete="off"
                className={POLE}
              />
            </label>
          )}
        </div>
      )}
      <div aria-live="polite">
        {blad && (
          <p className="mt-3 text-sm text-red-700 dark:text-red-400">{blad}</p>
        )}
        {ok && (
          <div className="mt-4 rounded-xl border border-accent/30 bg-accent/5 px-4 py-1 dark:bg-accent/10">
            {!mpp ? (
              <Kopiuj etykieta="Tytuł przelewu" tekst={n} />
            ) : !kwotaOk ? (
              <p className="py-3 text-sm text-gray-800 dark:text-gray-200">
                Podaj kwotę VAT z faktury.
              </p>
            ) : !nipPoprawny(sprzedawca) ? (
              <p className="py-3 text-sm text-gray-800 dark:text-gray-200">
                Podaj poprawny NIP sprzedawcy.
              </p>
            ) : (
              <>
                <Kopiuj etykieta="Numer faktury" tekst={n} />
                <Kopiuj etykieta="NIP sprzedawcy" tekst={sprzedawca} />
                <Kopiuj
                  etykieta="Cały komunikat, do importu paczki przelewów"
                  tekst={`/VAT/${kwota.toFixed(2).replace(".", ",")}/IDC/${sprzedawca}/INV/${n}/TXT/`}
                />
              </>
            )}
          </div>
        )}
        {ok && (
          <p className="mt-4 text-sm text-gray-700 dark:text-gray-300">
            Nie chcesz szukać numerów w KSeF?{" "}
            <Link
              href="/faktury-kosztowe-z-ksef-na-mail"
              data-cta="tytul_przelewu_na_mail"
              className="font-semibold text-accent underline underline-offset-2"
            >
              Co rano przyślemy je na maila razem z kontem i kwotą
            </Link>
            , 19&nbsp;zł netto miesięcznie.
          </p>
        )}
      </div>
      <p className="mt-3 text-xs text-gray-600 dark:text-gray-400">
        Liczymy w Twojej przeglądarce, danych nie wysyłamy.
      </p>
    </div>
  );
}
