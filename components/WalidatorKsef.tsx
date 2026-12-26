"use client";

import Link from "next/link";
import { useState } from "react";
import { xmlFaktury } from "@/lib/ksef-xml";
import { waliduj, type WynikWalidacji } from "@/lib/ksef-walidator";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const MAX = 50;
type Plik = { nazwa: string } & (WynikWalidacji | { blad: string });

/** Przykład z trzema typowymi błędami: zła stawka, NIP z literówką i data z przyszłości. */
const PRZYKLAD = () =>
  xmlFaktury(
    {
      numer: "FV/1/01/2027",
      nabywca: "Twoja Firma Sp. z o.o.",
      pozycji: 1,
      netto: 0,
      brutto: 0,
      szczegoly: {
        wystawiona: "2099-01-04",
        termin: "",
        nip: "5260250275",
        ulica: "ul. Polna 1",
        miasto: "30-001 Kraków",
        podstawa: "",
        fp: false,
        pozycje: [
          { opis: "Usługa", ilosc: 1, jm: "szt", cena: 100, stawka: "23" },
        ],
      },
    },
    {
      nip: "5260250274",
      nazwa: "Przykładowy Dostawca Sp. z o.o.",
      adres1: "ul. Wiejska 4",
      adres2: "00-902 Warszawa",
      konto: "",
    },
  ).replace("<P_12>23</P_12>", "<P_12>19</P_12>");

/** Sprawdzenie pliku XML przed wysłaniem do KSeF, w całości w przeglądarce. */
export default function WalidatorKsef() {
  const [pliki, setPliki] = useState<Plik[]>([]);
  const [trwa, setTrwa] = useState(false);
  const [nad, setNad] = useState(false);

  async function sprawdz(lista: File[], przyklad = false) {
    if (!lista.length || trwa) return;
    setTrwa(true);
    setPliki([]);
    const w: Plik[] = [];
    for (const p of lista.slice(0, MAX)) {
      try {
        w.push({ nazwa: p.name, ...(await waliduj(await p.arrayBuffer())) });
      } catch {
        w.push({
          nazwa: p.name,
          blad: "Nie udało się sprawdzić pliku. Odśwież stronę i spróbuj ponownie.",
        });
      }
    }
    setPliki(w);
    setTrwa(false);
    const zle = w.some((x) => "problemy" in x && x.problemy.length);
    zglosZdarzenie(
      przyklad
        ? "walidator_ksef_przyklad"
        : zle
          ? "walidator_ksef_bledy"
          : "walidator_ksef_ok",
    );
  }

  const zBledami = pliki.some((p) => "problemy" in p && p.problemy.length > 0);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 text-left shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-7">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
        Sprawdź plik XML przed wysłaniem do KSeF
      </h2>
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setNad(true);
        }}
        onDragLeave={() => setNad(false)}
        onDrop={(e) => {
          e.preventDefault();
          setNad(false);
          sprawdz([...e.dataTransfer.files]);
        }}
        className={`mt-4 flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-4 text-center transition-colors focus-within:border-accent hover:border-accent ${
          nad
            ? "border-accent bg-accent/10"
            : "border-gray-300 dark:border-gray-600"
        }`}
      >
        <span className="font-semibold text-accent">
          Wybierz plik XML faktury
        </span>
        <span className="mt-1 text-xs text-gray-600 dark:text-gray-400">
          Do {MAX} naraz. Pliki zostają w Twojej przeglądarce.
        </span>
        <input
          type="file"
          multiple
          accept=".xml,text/xml,application/xml"
          className="sr-only"
          onChange={(e) => {
            sprawdz([...(e.target.files ?? [])]);
            e.target.value = "";
          }}
        />
      </label>
      <button
        type="button"
        onClick={() => sprawdz([new File([PRZYKLAD()], "przyklad.xml")], true)}
        className="mt-3 text-sm font-semibold text-accent underline underline-offset-2"
      >
        Pokaż na przykładzie z błędami
      </button>

      <div aria-live="polite">
        {trwa && (
          <p className="mt-4 text-sm text-gray-700 dark:text-gray-300">
            Sprawdzamy…
          </p>
        )}
        {pliki.map((p, i) => (
          <section
            key={i}
            data-prywatne=""
            className="mt-5 border-t border-gray-200 pt-4 dark:border-gray-700"
          >
            <p className="break-all text-xs text-gray-600 dark:text-gray-400">
              {p.nazwa}
            </p>
            {"blad" in p ? (
              <p className="mt-1 text-red-700 dark:text-red-400">{p.blad}</p>
            ) : (
              <>
                <p className="mt-1 flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white">
                  <span
                    aria-hidden
                    className={`h-3 w-3 shrink-0 rounded-full ${p.problemy.length ? "bg-red-500" : p.uwagi.length ? "bg-amber-500" : "bg-emerald-500"}`}
                  />
                  {p.problemy.length
                    ? `KSeF odrzuci ten plik, do poprawy: ${p.problemy.length}`
                    : p.uwagi.length
                      ? "Schemat się zgadza, ale sprawdź uwagi"
                      : "Nie znaleźliśmy błędów"}
                </p>
                <ul className="mt-3 space-y-3">
                  {p.problemy.slice(0, 20).map((x) => (
                    <li key={x.tytul} className="text-sm">
                      <b className="block break-words text-gray-900 dark:text-white">
                        {x.tytul}
                      </b>
                      <span className="break-words text-gray-700 dark:text-gray-300">
                        {x.opis}
                      </span>
                    </li>
                  ))}
                  {p.uwagi.map((x) => (
                    <li
                      key={x.tytul}
                      className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
                    >
                      <b className="block">{x.tytul}</b>
                      {x.opis}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>
        ))}
        {pliki.length > 0 && (
          <>
            <p className="mt-4 text-xs text-gray-600 dark:text-gray-400">
              Sprawdzamy schemat FA(3), kodowanie, datę, sumę kontrolną NIP i
              rozmiar. Duplikatu numeru ani uprawnień nie widać w pliku, to
              zobaczy dopiero KSeF.
            </p>
            <div className="mt-5 rounded-xl border border-accent/30 bg-accent/5 p-4 dark:bg-accent/10">
              <p className="font-semibold text-gray-900 dark:text-white">
                {zBledami
                  ? "Program tworzy błędne pliki?"
                  : "Chcesz wysyłać faktury bez ręcznego wgrywania plików?"}
              </p>
              <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
                Połączymy Twój program z KSeF, wycena jest bezpłatna. Prowadzisz
                faktury w Excelu? Wystawimy je z arkusza za 49&nbsp;zł netto
                miesięcznie.
              </p>
              <p className="mt-3 flex flex-wrap gap-3">
                <Link
                  href="/ksef-integracja"
                  data-cta="walidator_integracja"
                  className="btn-primary text-sm"
                >
                  Zapytaj o połączenie
                </Link>
                <Link
                  href="/faktury-z-excela-do-ksef"
                  data-cta="walidator_excel"
                  className="btn-secondary text-sm"
                >
                  Faktury z Excela
                </Link>
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
