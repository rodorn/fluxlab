"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  csvFaktur,
  csvPozycji,
  czytajFakture,
  NUMER_KSEF,
  type Podglad,
} from "@/lib/ksef-podglad";
import { xmlFaktury } from "@/lib/ksef-xml";
import { zglosZdarzenie } from "@/lib/zdarzenie";

const MAX = 100;

const PRZYKLAD = () =>
  xmlFaktury(
    {
      numer: "FV/1/01/2027",
      nabywca: "Twoja Firma Sp. z o.o.",
      pozycji: 2,
      netto: 0,
      brutto: 0,
      szczegoly: {
        wystawiona: "2027-01-04",
        termin: "2027-01-18",
        nip: "2222222222",
        ulica: "ul. Polna 1",
        miasto: "30-001 Kraków",
        podstawa: "",
        fp: false,
        pozycje: [
          {
            opis: "Usługa doradcza",
            ilosc: 10,
            jm: "godz",
            cena: 150,
            stawka: "23",
          },
          {
            opis: "Książka branżowa",
            ilosc: 2,
            jm: "szt",
            cena: 60,
            stawka: "5",
          },
        ],
      },
    },
    {
      nip: "1111111111",
      nazwa: "Przykładowy Dostawca Sp. z o.o.",
      adres1: "ul. Wiejska 4",
      adres2: "00-902 Warszawa",
      konto: "",
    },
  );

const zl = (n: number) => {
  const [c, g] = Math.abs(n).toFixed(2).split(".");
  return `${n < 0 ? "-" : ""}${c.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")},${g}`;
};

/** Podgląd faktur XML z KSeF bez wysyłania pliku: kartka, wydruk do PDF i zestawienie. */
export default function PodgladXmlKsef() {
  const [faktury, setFaktury] = useState<Podglad[]>([]);
  const [bledy, setBledy] = useState<string[]>([]);
  const [ktora, setKtora] = useState(0);
  const [nad, setNad] = useState(false);
  const ramka = useRef<HTMLIFrameElement>(null);

  async function wczytaj(pliki: File[], przyklad = false) {
    if (!pliki.length) return;
    zglosZdarzenie(przyklad ? "xml_ksef_przyklad" : "xml_ksef_plik");
    const ok: Podglad[] = [];
    const zle: string[] = [];
    if (pliki.length > MAX)
      zle.push(`Pokazujemy pierwsze ${MAX} z ${pliki.length} plików.`);
    for (const p of pliki.slice(0, MAX)) {
      try {
        ok.push(await czytajFakture(await p.arrayBuffer(), p.name));
      } catch (e) {
        zle.push(`${p.name}: ${(e as Error).message}`);
      }
    }
    setFaktury(ok);
    setBledy(zle);
    setKtora(0);
  }

  function dopasuj() {
    const r = ramka.current;
    const d = r?.contentDocument?.documentElement;
    if (r && d) {
      r.style.height = "0";
      r.style.height = `${d.scrollHeight + 2}px`;
    }
  }

  function zestawienie(pozycje: boolean) {
    zglosZdarzenie(pozycje ? "xml_ksef_csv_pozycje" : "xml_ksef_csv");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      pozycje ? csvPozycji(faktury) : csvFaktur(faktury),
    );
    a.download = pozycje ? "pozycje-faktur-ksef.csv" : "faktury-ksef.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
  }

  const f = faktury[ktora];
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-7">
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setNad(true);
        }}
        onDragLeave={() => setNad(false)}
        onDrop={(e) => {
          e.preventDefault();
          setNad(false);
          wczytaj([...e.dataTransfer.files]);
        }}
        className={`flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-4 text-center transition-colors focus-within:border-accent hover:border-accent ${
          nad
            ? "border-accent bg-accent/10"
            : "border-gray-300 dark:border-gray-600"
        }`}
      >
        <span className="font-semibold text-accent">
          Wybierz plik XML faktury
        </span>
        <span className="mt-1 text-xs text-gray-600 dark:text-gray-400">
          Jeden albo kilka naraz. Plik zostaje w Twojej przeglądarce.
        </span>
        <input
          type="file"
          multiple
          accept=".xml,text/xml,application/xml"
          className="sr-only"
          onChange={(e) => {
            wczytaj([...(e.target.files ?? [])]);
            e.target.value = "";
          }}
        />
      </label>
      <button
        type="button"
        onClick={() => wczytaj([new File([PRZYKLAD()], "przyklad.xml")], true)}
        className="mt-3 text-sm font-semibold text-accent underline underline-offset-2"
      >
        Pokaż na przykładzie
      </button>

      <div aria-live="polite">
        {bledy.length > 0 && (
          <ul
            role="alert"
            data-prywatne=""
            className="mt-4 space-y-1 text-sm text-red-700 dark:text-red-400"
          >
            {bledy.slice(0, 8).map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
        {f && (
          <div className="mt-5 border-t border-gray-200 pt-5 dark:border-gray-700">
            {faktury.length > 1 && (
              <label
                data-prywatne=""
                className="mb-4 block text-sm font-medium text-gray-900 dark:text-white"
              >
                Faktura {ktora + 1} z {faktury.length}
                <select
                  value={ktora}
                  onChange={(e) => setKtora(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-900 outline-none focus:border-accent dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                >
                  {faktury.map((a, i) => (
                    <option key={i} value={i}>
                      {a.numer}, {a.sprzedawca}, {zl(a.brutto)} {a.waluta}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  zglosZdarzenie("xml_ksef_druk");
                  ramka.current?.contentWindow?.print();
                }}
                className="btn-primary text-sm"
              >
                Drukuj albo zapisz PDF
              </button>
              <button
                type="button"
                onClick={() => zestawienie(false)}
                className="btn-secondary text-sm"
              >
                Faktury do Excela
              </button>
              <button
                type="button"
                onClick={() => zestawienie(true)}
                className="btn-secondary text-sm"
              >
                Pozycje do Excela
              </button>
            </div>
            {!f.numerKsef && (
              <label className="mt-4 block text-sm font-medium text-gray-900 dark:text-white">
                Numer KSeF pod kod QR
                <input
                  key={ktora}
                  data-prywatne=""
                  placeholder="np. 5260250274-20270104-0A1B2C3D4E5F-7A"
                  autoComplete="off"
                  onChange={(e) => {
                    const nr = NUMER_KSEF.exec(e.target.value)?.[0];
                    if (nr)
                      setFaktury((w) =>
                        w.map((a, i) =>
                          i === ktora
                            ? { ...a, numerKsef: nr.toUpperCase() }
                            : a,
                        ),
                      );
                  }}
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-900 outline-none focus:border-accent dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                />
                <span className="mt-1 block text-xs font-normal text-gray-600 dark:text-gray-400">
                  Potrzebny, gdy dajesz wydruk klientowi. W pliku XML go nie ma,
                  znajdziesz go w KSeF albo w UPO.
                </span>
              </label>
            )}
            <iframe
              ref={ramka}
              title={`Faktura ${f.numer}`}
              srcDoc={f.html(f.numerKsef)}
              sandbox="allow-same-origin allow-modals"
              onLoad={dopasuj}
              className="mt-4 w-full rounded-lg border border-gray-200 bg-white dark:border-gray-700"
            />
            <div className="mt-5 rounded-xl border border-accent/30 bg-accent/5 p-4 dark:bg-accent/10">
              <p className="font-semibold text-gray-900 dark:text-white">
                Nie chcesz pobierać każdej faktury z KSeF osobno?
              </p>
              <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
                Co rano przyślemy Ci nowe faktury od dostawców: PDF, XML i
                zestawienie. 29&nbsp;zł netto miesięcznie, 14 dni za darmo bez
                karty.
              </p>
              <Link
                href="/faktury-kosztowe-z-ksef-na-mail"
                data-cta="xml_ksef_na_mail"
                className="btn-primary mt-3 inline-block text-sm"
              >
                Faktury z KSeF na maila
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
