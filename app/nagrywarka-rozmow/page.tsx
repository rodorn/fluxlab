import type { Metadata } from "next";
import type { ReactNode } from "react";

import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const WERSJA = "1.4";
const SHA256 = "1e574ac9432941811154d1470ce98491222bd8aed4e211a0cee56b1c57610696";

export const metadata: Metadata = {
  title: "Nagrywarka rozmów na Androida, za darmo | Fluxlab",
  description:
    "Darmowa aplikacja na Androida 11 i nowsze, która nagrywa zwykłe rozmowy telefoniczne. Obie strony rozmowy w Wi-Fi, nagrania zostają na telefonie.",
  alternates: { canonical: "/nagrywarka-rozmow" },
};

const sciezka = "font-semibold text-gray-900 dark:text-white";

function Krok({ nr, tytul, children }: { nr: number; tytul: string; children: ReactNode }) {
  return (
    <li className="relative rounded-2xl border border-gray-200 bg-white p-4 pl-14 dark:border-gray-800 dark:bg-gray-900">
      <span className="absolute left-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-700 text-sm font-bold text-white">
        {nr}
      </span>
      <b className="mb-1 block text-lg text-gray-900 dark:text-white">{tytul}</b>
      <div className="text-gray-700 dark:text-gray-300">{children}</div>
    </li>
  );
}

function Uwaga({ children }: { children: ReactNode }) {
  return (
    <div className="mt-2 rounded-xl bg-amber-50 px-3 py-2 text-[15px] text-gray-800 dark:bg-amber-950/40 dark:text-amber-100">
      {children}
    </div>
  );
}

export default function NagrywarkaRozmow() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-2xl px-4 pb-20 pt-28 md:pt-32">
        <Breadcrumbs href="/nagrywarka-rozmow" items={[{ label: "Nagrywarka rozmów" }]} />
        <h1 className="h1-strony mt-6">Nagrywarka rozmów na Androida</h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
          Darmowa aplikacja, która sama nagrywa każdą zwykłą rozmowę telefoniczną, przychodzącą i wychodzącą. Nagrania
          zostają na Twoim telefonie. Nie ma konta, logowania ani reklam.
        </p>

        <a
          href="/pobierz/nagrywarka-rozmow.apk"
          download
          className="mt-8 block rounded-2xl bg-emerald-700 px-4 py-4 text-center text-lg font-semibold text-white hover:bg-emerald-800"
        >
          Pobierz Nagrywarkę (APK, wersja {WERSJA}, 18 MB)
        </a>
        <p className="mt-2 text-center text-sm text-gray-500 dark:text-gray-400">
          Otwórz tę stronę na telefonie z Androidem, w Chrome.
        </p>

        <h2 className="mt-12 text-2xl font-bold text-gray-900 dark:text-white">Zanim pobierzesz</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-gray-700 dark:text-gray-300">
          <li>
            <b>Obie strony rozmowy tylko w Wi-Fi.</b> Na LTE albo 5G nagranie też powstaje, ale słychać na nim głównie
            Ciebie. Po powrocie do Wi-Fi aplikacja sama łączy się ponownie.
          </li>
          <li>
            <b>Potrzebne są opcje programisty</b> i jednorazowe sparowanie z debugowaniem bezprzewodowym. Android nie
            pozwala zwykłej aplikacji nagrać rozmówcy, więc Nagrywarka łączy się sama ze sobą przez debugowanie
            bezprzewodowe. Trwa to około 3 minut.
          </li>
          <li>
            <b>Aplikacji nie ma w Sklepie Play.</b> Google nie przyjmuje tam nagrywarek rozmów, więc instalujesz plik APK.
            Telefon poprosi o zgodę na instalację z Chrome, a Play Protect może ostrzec, że aplikacja jest nieznana.
          </li>
          <li>
            <b>Android 11 albo nowszy.</b> Na iPhone nie działa.
          </li>
          <li>
            <b>Telefony różnych producentów zachowują się inaczej.</b> Sprawdziliśmy ją na Honorze Magic 6 Pro oraz na
            Androidzie 15 i 17 w emulatorze. Na innym telefonie może nagrać tylko Ciebie albo nie nagrać nic. Daj nam
            znać przyciskiem „Wyślij raport” w aplikacji.
          </li>
        </ul>

        <h2 className="mt-12 text-2xl font-bold text-gray-900 dark:text-white">Instalacja</h2>
        <ol className="mt-4 space-y-3">
          <Krok nr={1} tytul="Pobierz plik">
            Dotknij zielonego przycisku. Jeśli Chrome zapyta, czy pobrać plik, wybierz <span className={sciezka}>Pobierz</span>.
          </Krok>
          <Krok nr={2} tytul="Zezwól na instalację z Chrome">
            Otwórz pobrany plik (z paska powiadomień albo w Chrome: ⋮, Pobrane). Telefon napisze, że nie może instalować
            aplikacji z tego źródła: dotknij <span className={sciezka}>Ustawienia</span>, włącz{" "}
            <span className={sciezka}>Zezwalaj z tego źródła</span> i wróć strzałką.
          </Krok>
          <Krok nr={3} tytul="Zainstaluj">
            Dotknij <span className={sciezka}>Zainstaluj</span>. Jeśli Play Protect ostrzeże, że aplikacja jest nieznana,
            wybierz <span className={sciezka}>Więcej szczegółów</span>, a potem{" "}
            <span className={sciezka}>Zainstaluj mimo to</span>.
          </Krok>
        </ol>

        <h2 className="mt-12 text-2xl font-bold text-gray-900 dark:text-white">Ustawienia (raz)</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          Otwórz Nagrywarkę. Na górze jest lista „Do włączenia” z przyciskiem przy każdym kroku. Gotowy krok dostaje
          zielony znaczek.
        </p>
        <ol className="mt-4 space-y-3">
          <Krok nr={4} tytul="Ułatwienia dostępu">
            Dotknij <span className={sciezka}>Ułatwienia dostępu</span>, znajdź <span className={sciezka}>Nagrywarka</span>{" "}
            (bywa w sekcji Pobrane aplikacje albo Zainstalowane usługi) i włącz. Aplikacja nie czyta ekranu, ta zgoda
            pozwala jej tylko wystartować nagrywanie w tle.
            <Uwaga>
              Przełącznik szary albo komunikat „Ustawienie z ograniczeniami”: w Nagrywarce dotknij{" "}
              <span className={sciezka}>Informacje o aplikacji</span>, potem ⋮ w prawym górnym rogu i{" "}
              <span className={sciezka}>Zezwól na ustawienia z ograniczeniami</span>. Potem włącz Ułatwienia dostępu
              jeszcze raz.
            </Uwaga>
          </Krok>
          <Krok nr={5} tytul="Mikrofon i powiadomienia">
            Dotknij przycisku w aplikacji i zezwól na mikrofon oraz powiadomienia.
          </Krok>
          <Krok nr={6} tytul="Bateria bez ograniczeń">
            Dotknij przycisku w aplikacji i wybierz <span className={sciezka}>Zezwalaj</span>.
            <Uwaga>
              Honor, Xiaomi, Oppo i Vivo usypiają aplikacje także po swojemu. Poszukaj w ustawieniach baterii
              Nagrywarki i zezwól na automatyczne uruchamianie i działanie w tle.
            </Uwaga>
          </Krok>
          <Krok nr={7} tytul="Opcje programisty">
            <span className={sciezka}>Ustawienia, Informacje o telefonie</span>, dotknij 7 razy{" "}
            <span className={sciezka}>Numer kompilacji</span> (telefon poprosi o PIN). Pojawi się komunikat, że jesteś
            programistą. To zwykła opcja Androida, nic się przez nią nie psuje.
          </Krok>
          <Krok nr={8} tytul="Obie strony rozmowy: parowanie">
            Telefon musi być w Wi-Fi.
            <ol className="mt-2 list-decimal space-y-1 pl-5">
              <li>
                W Nagrywarce dotknij <span className={sciezka}>Sparuj</span>. Otworzą się Opcje programisty i przyjdzie
                powiadomienie Nagrywarki „Parowanie z debugowaniem bezprzewodowym”.
              </li>
              <li>
                Wejdź w <span className={sciezka}>Debugowanie bezprzewodowe</span> (dotknij nazwy, nie tylko
                przełącznika), włącz je i potwierdź sieć Wi-Fi.
              </li>
              <li>
                Dotknij <span className={sciezka}>Sparuj urządzenie za pomocą kodu parowania</span>. Pojawi się kod z 6
                cyfr. Nie zamykaj tego okna.
              </li>
              <li>
                W powiadomieniu Nagrywarki dotknij <span className={sciezka}>Wpisz kod</span>, wpisz 6 cyfr i wyślij.
              </li>
              <li>Po chwili przyjdzie powiadomienie „Sparowano”. Robisz to tylko raz.</li>
            </ol>
          </Krok>
          <Krok nr={9} tytul="Test">
            Zadzwoń do kogoś na 20-30 sekund i rozłącz się. Nagranie pojawi się w aplikacji z opisem „Obie strony”.
            Odsłuchaj je przyciskiem <span className={sciezka}>Odtwórz</span>.
          </Krok>
        </ol>

        <h2 className="mt-12 text-2xl font-bold text-gray-900 dark:text-white">Prywatność i prawo</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-gray-700 dark:text-gray-300">
          <li>
            Nagrania zostają tylko na telefonie. Zapiszesz je albo wyślesz przyciskiem „Udostępnij”. Usunięcie aplikacji
            usuwa też nagrania.
          </li>
          <li>
            Aplikacja nie wysyła nagrań ani numerów. Wysyła tylko raport, gdy sam naciśniesz „Wyślij raport”: model
            telefonu, wersję Androida i wynik ostatniego nagrania.
          </li>
          <li>
            Za to, jak używasz nagrań, odpowiadasz Ty. Firma, która nagrywa rozmowy z klientami, musi ich o tym
            poinformować zgodnie z RODO.
          </li>
        </ul>

        <p className="mt-12 break-all text-xs text-gray-400">
          SHA-256 pliku: {SHA256}
        </p>
      </main>
      <Footer />
    </>
  );
}
