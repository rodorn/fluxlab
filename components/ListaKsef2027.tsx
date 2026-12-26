"use client";

/**
 * Lista kontrolna na 1 stycznia 2027, kiedy koncza sie naraz wszystkie
 * przepisy przejsciowe KSeF. Pierwsze sprawdzenie na tej stronie mowi, od
 * kiedy obowiazek dziala. Ta lista mowi, co trzeba miec domkniete, zanim
 * pomylka zacznie kosztowac.
 *
 * Pytania, fakty i zalecenia stoja w HTML od razu, a nie dopiero po
 * kliknieciu, bo tego samego szuka asystent AI pytany "co sie zmienia w KSeF
 * w 2027". Klikniecia licza tylko podsumowanie i skladaja tekst do wyslania
 * ksiegowej, czyli powod, zeby ktos te liste podal dalej.
 */

import Link from "next/link";
import { useState } from "react";
import { zglosZdarzenie } from "@/lib/zdarzenie";
import FormularzKrotki from "@/components/FormularzKrotki";
import { zLinkami, type LinkWTekscie } from "@/lib/zLinkami";

type Punkt = {
  klucz: string;
  pytanie: string;
  zmiana: string;
  zrobic: string;
  linki?: LinkWTekscie[];
};

const PUNKTY: Punkt[] = [
  {
    klucz: "poza-ksef",
    linki: [
      {
        fraza: "zrobisz pliki XML do KSeF za darmo",
        href: "/faktury-z-excela-do-ksef#narzedzie",
      },
      {
        fraza: "limit 10 tys. zł brutto miesięcznie",
        href: "/strefa-wiedzy/limit-10-tys-poza-ksef",
      },
      {
        fraza: "każda faktura dla firmy",
        href: "/strefa-wiedzy/faktura-dla-osoby-prywatnej-ksef",
      },
    ],
    pytanie: "Czy wszystkie faktury dla firm wystawiacie już w KSeF?",
    zmiana:
      "1 stycznia 2027 znika limit 10 tys. zł brutto miesięcznie na faktury wystawiane poza KSeF. Od tego dnia każda faktura dla firmy musi przejść przez system.",
    zrobic:
      "Jeżeli choć część faktur powstaje w Wordzie, w Excelu albo w programie bez KSeF, przenieś je do programu do faktur z wysyłką do KSeF jeszcze w 2026, kiedy pomyłka nic nie kosztuje. Z arkusza Excela zrobisz pliki XML do KSeF za darmo.",
  },
  {
    klucz: "kasa",
    pytanie:
      "Czy masz ustalone, gdzie od stycznia powstanie faktura do sprzedaży z kasy?",
    zmiana:
      "Faktury wystawiane przy użyciu kasy rejestrującej, w tym paragony z NIP do 450 zł uznawane za faktury uproszczone, są poza KSeF tylko do 31 grudnia 2026.",
    zrobic:
      "Jeżeli sprzedajesz przez kasę, a klienci proszą o fakturę, wybierz program, w którym ta faktura powstanie od stycznia, i przećwicz to na jednym dokumencie. Jeżeli nie masz kasy, ten punkt Cię nie dotyczy.",
  },
  {
    klucz: "przelew",
    linki: [
      {
        fraza: "gotowy tytuł przelewu z numerem KSeF",
        href: "/strefa-wiedzy/numer-ksef-w-przelewie",
      },
      { fraza: "35-znakowy numer KSeF", href: "/numer-ksef" },
    ],
    pytanie:
      "Czy numer KSeF faktury kosztowej jest pod ręką, kiedy robisz przelew?",
    zmiana:
      "Od 1 stycznia 2027 przelew za fakturę z KSeF między czynnymi podatnikami VAT ma zawierać jej 35-znakowy numer KSeF. Przy zapłacie za wiele faktur jednego kontrahenta wystarczy jeden identyfikator zbiorczy wygenerowany w KSeF. Nie dotyczy to płatności kartą, BLIK-iem ani gotówką.",
    zrobic:
      "Sprawdź, czy numer KSeF trafia z programu księgowego do pliku przelewów albo do banku. Jeżeli przelewy robi ktoś, kto widzi tylko PDF faktury, numer będzie przepisywany ręcznie przy każdej płatności. Wtedy pomoże gotowy tytuł przelewu z numerem KSeF.",
  },
  {
    klucz: "koszty",
    linki: [
      { fraza: "podgląd faktury KSeF", href: "/podglad-faktury-ksef" },
      {
        fraza: "uznana za otrzymaną w dniu nadania jej numeru",
        href: "/strefa-wiedzy/kiedy-odliczyc-vat-z-faktury-ksef",
      },
      {
        fraza: "kto i jak często pobiera faktury zakupowe",
        href: "/strefa-wiedzy/faktury-z-ksef-po-zmianie-biura",
      },
    ],
    pytanie: "Czy ktoś regularnie pobiera faktury kosztowe z KSeF?",
    zmiana:
      "Faktura od dostawcy jest uznana za otrzymaną w dniu nadania jej numeru w KSeF. Dostawca nie musi już wysyłać jej mailem, więc termin płatności biegnie także wtedy, gdy nikt do systemu nie zajrzał.",
    zrobic:
      "Ustal, kto i jak często pobiera faktury zakupowe i dokąd one trafiają. Bez tego o fakturze dowiesz się dopiero z upomnienia dostawcy. Pojedynczy plik XML otworzy podgląd faktury KSeF.",
  },
  {
    klucz: "offline",
    linki: [
      {
        fraza: "sprawdź, czy KSeF działa",
        href: "/strefa-wiedzy/faktura-gdy-ksef-nie-dziala",
      },
      {
        fraza: "Gdy KSeF nie działa",
        href: "/strefa-wiedzy/faktura-gdy-ksef-nie-dziala",
      },
    ],
    pytanie: "Czy masz certyfikat KSeF do wystawiania faktur w trybie offline?",
    zmiana:
      "Gdy KSeF nie działa albo nie ma internetu, fakturę wystawia się w trybie offline i wysyła do systemu później. Taka faktura przekazana klientowi poza systemem musi mieć dwa kody QR, a drugiego nie da się wygenerować bez certyfikatu KSeF typu 2, ważnego 2 lata.",
    zrobic:
      "Wygeneruj certyfikat KSeF teraz, a nie w dniu awarii. Tokeny do logowania zostają: te sprzed 2027 roku działają do 30 listopada 2027 r. (Dz.U. 2026 poz. 1771), więc certyfikat to zapas na awarię i tryb offline. W razie kłopotów sprawdź, czy KSeF działa.",
  },
  {
    klucz: "numeracja",
    linki: [
      {
        fraza: "kodem błędu 440 „Duplikat faktury”",
        href: "/strefa-wiedzy/numeracja-faktur-ksef-2027",
      },
    ],
    pytanie:
      "Czy numer faktury wystawionej w styczniu 2027 nie powtórzy żadnego numeru z 2026?",
    zmiana:
      "KSeF odrzuca fakturę z kodem błędu 440 „Duplikat faktury”, jeśli ten sam NIP sprzedawcy wysłał już fakturę tego samego rodzaju z identycznym numerem. Porównuje z fakturami już przyjętymi w KSeF. Kto w 2026 wystawiał faktury w KSeF, zeruje numerację co roku i nie ma roku w numerze (FV 1, FV 2…), dostanie odrzucenie już pierwszej faktury w styczniu 2027, bo „FV 1” przeszła przez KSeF rok wcześniej.",
    zrobic:
      "Sprawdź wzór numeru w programie do faktur. Jeżeli nie ma w nim roku, dopisz go przed pierwszą fakturą w 2027, np. 1/01/2027. To samo przy zmianie programu: nowa seria nie może powtarzać numerów wysłanych ze starego.",
  },
  {
    klucz: "odrzucenia",
    linki: [
      {
        fraza: "Faktura odrzucona po cichu",
        href: "/strefa-wiedzy/blad-w-fakturze-ksef",
      },
    ],
    pytanie:
      "Czy widzisz, która faktura została odrzucona albo jeszcze nie wysłana?",
    zmiana:
      "Kary z art. 106ni ustawy o VAT, czyli do 100% kwoty VAT z faktury wystawionej poza KSeF albo do 18,7% kwoty należności przy fakturze bez VAT, będą nakładane dopiero od 1 stycznia 2028 (ustawa z 6 listopada 2026, Dz.U. 2026 poz. 1745). Sam obowiązek wystawiania faktur w KSeF nie jest zawieszony ani o jeden dzień, a brak automatycznej kary to nie brak konsekwencji: urząd widzi w JPK_V7 znaczniki faktur, które nie przeszły przez KSeF, i wzywa do wyjaśnienia, zanim w ogóle dojdzie do kary. Według założeń w 2027 urząd najpierw przypomina o obowiązku, a gdy firma nie zareaguje, sprawdza jej rozliczenia.",
    zrobic:
      "Program albo integracja muszą pokazywać stan każdej faktury: przyjęta z numerem KSeF, odrzucona albo czekająca na wysłanie po trybie offline. Faktura odrzucona po cichu wygląda w systemie tak samo jak wystawiona.",
  },
];

const ADRES = "https://fluxlab.pl/ksef-2027?utm_source=lista-ksef-2027";

type Odp = "tak" | "nie";

/** Usługi z cennika na konkretne braki, ceny netto. Reszta punktów to praca po stronie firmy. */
const USLUGI = [
  {
    braki: ["poza-ksef"],
    nazwa: "Faktury z Excela do KSeF",
    cena: "49 zł/mies., 14 dni za darmo",
    opis: "Wgrywasz arkusz, wystawiamy faktury w KSeF. Najpierw sprawdź swój plik za darmo.",
    href: "/faktury-z-excela-do-ksef#narzedzie",
  },
  {
    braki: ["koszty", "przelew"],
    nazwa: "Faktury kosztowe z KSeF na maila",
    cena: "29 zł/mies., 14 dni za darmo",
    opis: "Co rano nowe faktury od dostawców i zestawienie z numerami KSeF, które wpisujesz w przelewie.",
    href: "/faktury-kosztowe-z-ksef-na-mail#przyklad-maila",
  },
  {
    braki: ["odrzucenia"],
    nazwa: "Połączenie Twojego programu z KSeF",
    cena: "3 900 zł, wycena 0 zł",
    opis: "Wystawianie i odbiór faktur prosto z programu, którego już używasz. Sam odbiór od 1 900 zł.",
    href: "/ksef-integracja",
  },
];

export default function ListaKsef2027({
  naglowek = true,
}: {
  // Na /ksef-2027 H1 i pierwszy akapit mowia to samo, a na telefonie ten
  // naglowek spychal pierwszy przycisk ponizej pierwszego ekranu.
  naglowek?: boolean;
}) {
  const [odp, setOdp] = useState<Record<string, Odp>>({});
  const [skopiowano, setSkopiowano] = useState(false);

  function zaznacz(klucz: string, o: Odp) {
    if (Object.keys(odp).length === 0) {
      zglosZdarzenie("uruchomiono_liste_ksef_2027");
    }
    setOdp((p) => ({ ...p, [klucz]: o }));
    setSkopiowano(false);
  }

  const odpowiedziane = PUNKTY.filter((p) => odp[p.klucz]);
  const otwarte = PUNKTY.filter((p) => odp[p.klucz] === "nie");
  const uslugi = USLUGI.filter((u) =>
    otwarte.some((p) => u.braki.includes(p.klucz)),
  );
  const domkniete = PUNKTY.filter((p) => odp[p.klucz] === "tak").length;
  const wszystkie = odpowiedziane.length === PUNKTY.length;

  async function kopiuj() {
    const tekst = [
      "KSeF od 1 stycznia 2027, co mamy jeszcze do domknięcia:",
      "",
      ...otwarte.map((p, i) => `${i + 1}. ${p.pytanie}\n   ${p.zrobic}`),
      "",
      `Pełna lista z wyjaśnieniami: ${ADRES}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(tekst);
      setSkopiowano(true);
      zglosZdarzenie("skopiowano_liste_ksef_2027");
    } catch {
      setSkopiowano(false);
    }
  }

  return (
    <div
      id="lista-2027"
      className="mt-8 scroll-mt-24 rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 p-6 md:p-8"
    >
      {naglowek && (
        <>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Lista na 1 stycznia 2027: co musisz mieć domknięte
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Kary przesunięto na 2028 rok, ale obowiązki z tej listy zaczynają
            się w styczniu 2027. Przy każdym pytaniu zaznacz, czy masz to
            załatwione, a na końcu dostaniesz wykaz braków dla księgowej.
          </p>
        </>
      )}

      <ol className={`${naglowek ? "mt-6" : ""} space-y-4`}>
        {PUNKTY.map((p, i) => {
          const o = odp[p.klucz];
          return (
            <li
              key={p.klucz}
              className={`rounded-xl border p-4 ${
                o === "tak"
                  ? "border-emerald-500/60 bg-emerald-50 dark:bg-emerald-950/30"
                  : o === "nie"
                    ? "border-amber-500/60 bg-amber-50 dark:bg-amber-950/30"
                    : "border-gray-200/80 dark:border-gray-800/80"
              }`}
            >
              <p className="font-semibold text-gray-900 dark:text-white">
                {i + 1}. {p.pytanie}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {(
                  [
                    ["tak", "Mamy to"],
                    ["nie", "Nie albo nie wiem"],
                  ] as const
                ).map(([wartosc, etykieta]) => (
                  <button
                    key={wartosc}
                    type="button"
                    aria-pressed={o === wartosc}
                    onClick={() => zaznacz(p.klucz, wartosc)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      o === wartosc
                        ? "border-accent bg-accent-solid text-white"
                        : "border-gray-300 text-gray-700 hover:border-accent hover:text-accent dark:border-gray-700 dark:text-gray-300"
                    }`}
                  >
                    {etykieta}
                  </button>
                ))}
              </div>
              <details key={o} open={o === "nie"} className="mt-3">
                <summary className="cursor-pointer text-sm font-medium text-accent">
                  Co się zmienia i co zrobić
                </summary>
                <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                  <span className="font-semibold text-gray-900 dark:text-white">
                    Co się zmienia:
                  </span>{" "}
                  {zLinkami(p.zmiana, p.linki)}
                </p>
                <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                  <span className="font-semibold text-gray-900 dark:text-white">
                    Co zrobić:
                  </span>{" "}
                  {zLinkami(p.zrobic, p.linki)}
                </p>
              </details>
              {o === "nie" &&
                USLUGI.filter((u) => u.braki.includes(p.klucz)).map((u) => (
                  <Link
                    key={u.href}
                    href={u.href}
                    onClick={() => zglosZdarzenie("klik_przy_pytaniu")}
                    className="mt-3 block rounded-lg border border-accent/40 bg-white p-3 text-sm dark:bg-gray-900"
                  >
                    <span className="block text-gray-600 dark:text-gray-400">
                      Zrobimy to za Ciebie
                    </span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {u.nazwa}
                    </span>
                    ,{" "}
                    <span className="font-semibold text-accent">{u.cena}</span>
                  </Link>
                ))}
            </li>
          );
        })}
      </ol>

      {odpowiedziane.length > 0 && (
        <div
          aria-live="polite"
          className="mt-6 rounded-xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-950/50 p-5"
        >
          <p className="text-lg font-bold text-gray-900 dark:text-white">
            Domknięte {domkniete} z {PUNKTY.length}
            {!wszystkie &&
              `, bez odpowiedzi ${PUNKTY.length - odpowiedziane.length}`}
          </p>
          {otwarte.length === 0 ? (
            <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
              {wszystkie
                ? "Na koniec przepisów przejściowych masz wszystko przygotowane. Sprawdź to jeszcze na pierwszej styczniowej fakturze: czy dostała numer KSeF."
                : "Na razie nic nie zostało otwarte. Zaznacz pozostałe punkty, żeby mieć pełny obraz."}
            </p>
          ) : (
            <>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                Zostało do zrobienia:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-700 dark:text-gray-300">
                {otwarte.map((p) => (
                  <li key={p.klucz}>{p.pytanie}</li>
                ))}
              </ul>
              <button
                type="button"
                onClick={kopiuj}
                className="btn-primary mt-4"
              >
                {skopiowano
                  ? "Skopiowane, wklej w maila"
                  : "Skopiuj listę do wysłania"}
              </button>
              {uslugi.length > 0 && (
                <div className="mt-6">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    Te braki zamkniemy za Ciebie
                  </p>
                  <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                    Ceny netto.
                  </p>
                  <ul className="mt-3 grid gap-3">
                    {uslugi.map((u) => (
                      <li key={u.href}>
                        <Link
                          href={u.href}
                          onClick={() => zglosZdarzenie("klik_po_wyniku")}
                          className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-accent dark:border-gray-700 dark:bg-gray-900"
                        >
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {u.nazwa}
                          </span>
                          <span className="font-semibold text-accent">
                            {u.cena}
                          </span>
                          <span className="basis-full text-sm text-gray-600 dark:text-gray-400">
                            {u.opis}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <FormularzKrotki
                formId="lista_ksef_2027"
                zawsze
                bezTelefonu
                naglowek="Wyślij wynik, podpowiemy, od czego zacząć"
                opisPlaceholder="W czym dziś wystawiasz faktury?"
                przycisk="Wyślij wynik, odpowiedź za 0 zł"
                dolacz={() =>
                  `Lista KSeF 2027, braki: ${otwarte.map((p) => p.pytanie).join(" ")}`
                }
              />
            </>
          )}
        </div>
      )}

      <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
        Źródła: serwis Ministerstwa Finansów o{" "}
        <a
          href="https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/tryb-offline24/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-accent"
        >
          trybie offline24
        </a>{" "}
        i{" "}
        <a
          href="https://ksef.podatki.gov.pl/ponizej-10-000-zl/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-accent"
        >
          limicie 10 tys. zł
        </a>
        , ustawa o VAT w brzmieniu obowiązującym od 1 lutego 2026. To lista
        techniczna, nie porada podatkowa.
      </p>
    </div>
  );
}
