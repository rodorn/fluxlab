import type { Metadata } from "next";
import DemoRama from "@/components/DemoRama";

export const metadata: Metadata = {
  title: "Przykład: mini-audyt strony głównej uczelni",
  robots: { index: false, follow: false },
  alternates: { canonical: "/demo/audyt-strony-uczelni" },
};

const POMIARY = [
  { nazwa: "Wynik wydajności (telefon)", wartosc: "46–52 / 100", cel: "powyżej 90", zle: true },
  { nazwa: "LCP, czas pokazania głównego elementu", wartosc: "5,0–7,1 s", cel: "do 2,5 s", zle: true },
  { nazwa: "CLS, przesunięcia układu", wartosc: "0,12", cel: "do 0,1", zle: true },
  { nazwa: "TBT, blokada przez skrypty", wartosc: "750–810 ms", cel: "do 200 ms", zle: true },
  { nazwa: "Waga strony głównej (wszystko)", wartosc: "ok. 4,0 MB", cel: "do ok. 1,5 MB", zle: true },
  { nazwa: "Sam kod HTML strony głównej", wartosc: "1,5 MB (228 KB po kompresji)", cel: "poniżej 0,2 MB", zle: true },
  { nazwa: "Elementów na stronie (DOM)", wartosc: "2 700–3 350", cel: "poniżej 1 500", zle: true },
  { nazwa: "Odpowiedź serwera", wartosc: "ok. 0,4 s", cel: "do 0,6 s", zle: false },
];

const POPRAWKI = [
  {
    t: "Główny obraz promocyjny pokazuje się za późno",
    o: "Elementem, który wyznacza LCP, jest baner promocyjny na górze strony. LCP wynosi 5–7 s przy celu 2,5 s. Obraz powinien mieć najwyższy priorytet pobierania i wersję dopasowaną do telefonu.",
    w: "Największy zysk w odczuciu odwiedzającego: strona pokazuje się o kilka sekund szybciej.",
  },
  {
    t: "Ok. 685 KB kodu JavaScript nie jest używane na tej stronie",
    o: "Jeden plik aplikacji (244 KB) jest w ok. 99% nieużywany na stronie głównej, a skrypty reklamowe i analityczne dokładają kolejne ok. 290 KB nieużytego kodu. Kod ładowany tylko tam, gdzie jest potrzebny, odciąży telefon.",
    w: "Mniej pracy procesora: TBT spada z ok. 780 ms w stronę celu 200 ms.",
  },
  {
    t: "Skrypty zewnętrzne blokują stronę przez ok. 620 ms",
    o: "Menedżer tagów (ok. 370 ms), baner zgód (ok. 170 ms) i czat z formularzami (ok. 90 ms blokady i ok. 560 KB pobrania) ładują się od razu. Czat i formularze można uruchamiać dopiero po pierwszej interakcji.",
    w: "Szybsza reakcja strony na pierwsze dotknięcie i ok. 560 KB mniej na starcie.",
  },
  {
    t: "Strona przesuwa się w trakcie wczytywania",
    o: "Wykryte jest jedno przesunięcie układu o wartości 0,12, powyżej progu 0,1. Elementom ładowanym później (obrazy, banery) trzeba zarezerwować miejsce.",
    w: "Mniej skaczącej treści, lepszy wynik w ocenie Google.",
  },
  {
    t: "Zbyt ciężki kod i obrazy",
    o: "Sam kod HTML ma 1,5 MB, a na stronie jest ponad 2 700 elementów. Obrazy w starszych formatach i za dużych rozmiarach to dodatkowe ok. 140 KB do odzyskania (93 KB format, 51 KB rozmiar).",
    w: "Lżejsza strona na słabszym łączu i szybsze działanie na starszych telefonach.",
  },
];

export default function Page() {
  return (
    <DemoRama
      tytul="Mini-audyt strony głównej uczelni na telefonie"
      podtytul="Prawdziwe pomiary strony głównej i pięć poprawek z wpływem."
      stopka="Pomiar: Lighthouse 12.8.2, telefon z symulowanym łączem 4G, 3 przebiegi 30.11.2026 (zakresy to wartości z przebiegów). Wynik z laboratorium, nie dane od realnych użytkowników."
    >
      <div className="rounded-2xl border border-gray-200/80 dark:border-gray-800/80 bg-white/70 dark:bg-gray-900/50 p-4 sm:p-6">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">Pomiary</h2>
        <ul className="mt-3 divide-y divide-gray-200 dark:divide-gray-800">
          {POMIARY.map((p) => (
            <li key={p.nazwa} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-2.5 text-sm">
              <span className="text-gray-700 dark:text-gray-300">{p.nazwa}</span>
              <span className="text-right">
                <span
                  className={`font-bold ${p.zle ? "text-red-700 dark:text-red-400" : "text-emerald-700 dark:text-emerald-400"}`}
                >
                  {p.wartosc}
                </span>
                <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">cel: {p.cel}</span>
              </span>
            </li>
          ))}
        </ul>

        <h2 className="mt-8 text-lg font-bold text-gray-900 dark:text-white">Pięć poprawek</h2>
        <ol className="mt-3 space-y-4">
          {POPRAWKI.map((p, i) => (
            <li key={p.t} className="rounded-xl border border-gray-300 dark:border-gray-700 p-4">
              <p className="font-bold text-gray-900 dark:text-white">
                {i + 1}. {p.t}
              </p>
              <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">{p.o}</p>
              <p className="mt-2 text-sm font-semibold text-emerald-800 dark:text-emerald-300">Wpływ: {p.w}</p>
            </li>
          ))}
        </ol>

        <p className="mt-6 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 p-4 text-sm font-semibold text-gray-900 dark:text-white">
          Wdrożenie tych poprawek, pomiar po zmianach i pilnowanie wyniku to jedna pozycja: w ramach opieki za 335 zł
          miesięcznie.
        </p>
      </div>
    </DemoRama>
  );
}
