import type { Metadata } from "next";
import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Tabs from "@/components/Tabs";
import { CLARITY_ID } from "@/lib/clarity";

export const metadata: Metadata = {
  title: "Polityka prywatności | Fluxlab",
  description:
    "Polityka prywatności serwisu fluxlab.pl. Dowiedz się, jak przetwarzamy Twoje dane osobowe zgodnie z RODO.",
  openGraph: {
    title: "Polityka prywatności | Fluxlab",
    description:
      "Polityka prywatności serwisu fluxlab.pl. Dowiedz się, jak przetwarzamy Twoje dane osobowe zgodnie z RODO.",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, Automatyzacja leadów, CRM i raportowania dla firm B2B",
      },
    ],
  },
  alternates: {
    canonical: "/polityka-prywatnosci",
  },
};

export default function PolitykaPrywatnosci() {
  return (
    <>
      <Header />
      <main>
        {/* Hero, kompaktowy */}
        <section className="pt-24 pb-12">
          <div className="container-wide">
            <Breadcrumbs
              href="/polityka-prywatnosci"
              items={[{ label: "Polityka prywatności" }]}
            />

            <h1 className="h1-strony mt-8 mb-4">Polityka prywatności</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Ostatnia aktualizacja: 3 grudnia 2026
            </p>
          </div>
        </section>

        {/* Treść prawna w zakładkach, nic nie wycięte, podzielone wg sekcji */}
        <div id="sekcje" className="scroll-mt-20 container-wide pb-20">
          <Tabs
            ariaLabel="Sekcje polityki prywatności"
            tabs={[
              {
                label: "§1–3 · Dane i cele",
                content: (
                  <div className="py-10 lg:py-12">
                    <div className="prose prose-gray dark:prose-invert max-w-none space-y-10 text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                      {/* 1 */}
                      <section>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                          1. Administrator danych
                        </h2>
                        <p>
                          Administratorem danych osobowych jest Fluxlab z
                          siedzibą w Polsce, prowadzący serwis internetowy pod
                          adresem{" "}
                          <Link
                            href="/"
                            className="text-accent hover:underline"
                          >
                            fluxlab.pl
                          </Link>{" "}
                          (dalej: „Serwis"). W sprawach związanych z ochroną
                          danych osobowych można kontaktować się za
                          pośrednictwem formularza kontaktowego dostępnego w
                          Serwisie.
                        </p>
                      </section>

                      {/* 2 */}
                      <section>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                          2. Zakres zbieranych danych
                        </h2>
                        <p>
                          W ramach korzystania z Serwisu możemy zbierać
                          następujące dane:
                        </p>
                        <ul className="list-disc pl-6 mt-2 space-y-1">
                          <li>
                            <strong>Formularz kontaktowy</strong> – imię, adres
                            e-mail, nazwa firmy oraz treść wiadomości przesłanej
                            przez użytkownika.
                          </li>
                          <li>
                            <strong>Dane analityczne</strong> – anonimowe dane
                            dotyczące odwiedzin strony zbierane przez Vercel
                            Analytics (np. kraj, przeglądarka, typ urządzenia,
                            odwiedzane podstrony). Vercel Analytics nie
                            wykorzystuje plików cookie i nie zbiera danych
                            umożliwiających identyfikację użytkownika.
                          </li>
                          <li>
                            <strong>Dane techniczne</strong> – adres IP, typ
                            przeglądarki, system operacyjny, dostawca internetu
                            , przetwarzane automatycznie przez serwer w ramach
                            logów systemowych.
                          </li>
                        </ul>
                      </section>

                      {/* Bramka e-mail w narzędziach */}
                      <section id="bramka" className="scroll-mt-24">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                          Pełny wynik narzędzia na e-mail
                        </h2>
                        <p>
                          W wybranych narzędziach (sprawdzenie numeru KSeF,
                          kalkulator podatkowy, audyt strony) możesz poprosić o
                          pełny wynik na e-mail. Podanie adresu jest dobrowolne,
                          a wynik skrócony widzisz na ekranie bez niego. Gdy
                          podasz adres i zaznaczysz zgodę, zapisujemy: adres
                          e-mail, nazwę narzędzia, datę, treść zgody, stronę, z
                          której przyszło zgłoszenie, i odpowiedź na pytanie o
                          firmę, jeśli ją wpiszesz.
                        </p>
                        <p className="mt-2">
                          Cel: wysłanie wyniku i trzech maili z poradami do
                          niego. Podstawa: Twoja zgoda (art. 6 ust. 1 lit. a
                          RODO). Zgodę wycofujesz w każdej chwili jednym
                          kliknięciem w link „Wypisz mnie” w każdej wiadomości
                          albo pisząc na pawel@fluxlab.pl. Po wycofaniu nie
                          wysyłamy już nic, a sam zapis zgody z datą wycofania
                          przechowujemy do 3 lat jako dowód, że wysyłka była
                          zgodna z prawem. Dane nie są sprzedawane ani
                          przekazywane innym firmom poza dostawcą wysyłki poczty
                          (Resend) i serwerem w OVH (Polska).
                        </p>
                        <p className="mt-2">
                          Odpowiedź na pytanie o firmę możesz wysłać także bez
                          adresu e-mail. Wtedy trafia do nas jako anonimowa
                          wskazówka i nie da się jej powiązać z Tobą.
                        </p>
                      </section>
                      <section id="pobranie" className="scroll-mt-24">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                          Porady na e-mail po pobraniu materiału
                        </h2>
                        <p>
                          Materiały PDF ze strony /materialy pobierasz bez
                          podawania adresu. Po pobraniu możesz dobrowolnie
                          wpisać e-mail i zaznaczyć zgodę. Wtedy zapisujemy:
                          adres e-mail, nazwę pobranego pliku, datę, treść zgody
                          i stronę, z której przyszło zgłoszenie.
                        </p>
                        <p className="mt-2">
                          Cel: wysłanie trzech maili z poradami do pobranego
                          materiału i piątkowego newslettera FluxLab. Podstawa:
                          Twoja zgoda (art. 6 ust. 1 lit. a RODO). Zgodę
                          wycofujesz w każdej chwili jednym kliknięciem w link
                          „Wypisz mnie” w każdej wiadomości albo pisząc na
                          pawel@fluxlab.pl. Maile wysyłamy przez skrzynkę Zoho
                          (pawel@fluxlab.pl), zapis zgody leży na serwerze w OVH
                          (Polska). Po wycofaniu zapis zgody z datą wycofania
                          przechowujemy do 3 lat jako dowód.
                        </p>
                      </section>
                      <section id="google-api" className="scroll-mt-24">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                          Automaty z dostępem do Gmaila i Dysku Google
                        </h2>
                        <p>
                          Niektóre automaty (na przykład faktury z maila na
                          Dysk, załączniki z maila do folderów) działają dopiero
                          po połączeniu konta Google na stronie /polacz-google.
                          Google pyta wtedy o zgodę na: odczyt wiadomości Gmail
                          (gmail.readonly), dostęp tylko do plików utworzonych
                          przez automat na Dysku (drive.file) i adres e-mail
                          konta.
                        </p>
                        <p className="mt-2">
                          Dane z Gmaila i Dysku przetwarzamy wyłącznie po to, by
                          wykonać kupiony automat. Nie używamy ich do reklam,
                          nie sprzedajemy ich, nie przekazujemy innym podmiotom
                          poza wykonaniem usługi i nie czytamy ich ręcznie,
                          chyba że o to poprosisz, wymaga tego bezpieczeństwo
                          albo prawo. Token dostępu przechowujemy zaszyfrowany
                          (AES-GCM). Dostęp cofasz w każdej chwili w
                          ustawieniach konta Google
                          (myaccount.google.com/permissions) albo pisząc na
                          pawel@fluxlab.pl.
                        </p>
                        <p className="mt-2">
                          Korzystanie przez FluxLab z informacji otrzymanych z
                          interfejsów API Google i ich przekazywanie do innych
                          aplikacji jest zgodne z{" "}
                          <a
                            href="https://developers.google.com/terms/api-services-user-data-policy"
                            className="text-accent underline"
                            rel="noopener"
                          >
                            Google API Services User Data Policy
                          </a>
                          , w tym z wymogami Limited Use.
                        </p>
                      </section>
                      <section
                        id="logowanie-formularz"
                        className="scroll-mt-24"
                      >
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                          Logowanie przez Google lub Facebook w formularzach
                        </h2>
                        <p>
                          Przy każdym zgłoszeniu z formularza zapisujemy adres
                          IP i nazwę przeglądarki, żeby blokować nadużycia.
                          Zgłoszenie z wulgaryzmami, groźbami albo spamem
                          zostanie wysłane dopiero po zalogowaniu przez Google
                          lub Facebook. Wtedy zapisujemy imię, adres e-mail,
                          identyfikator konta i zdjęcie profilowe, wyłącznie
                          jako potwierdzenie tożsamości nadawcy dla firmy, do
                          której trafia zgłoszenie. Nie publikujemy niczego na
                          koncie i nie używamy tych danych do reklam.
                        </p>
                        <p className="mt-2">
                          Usunięcie danych: napisz na kontakt@fluxlab.com.pl z
                          adresu, którym się logowałeś, albo podaj identyfikator
                          konta. Usuniemy zgłoszenie i dane logowania w ciągu 30
                          dni i potwierdzimy to mailem. Dostęp aplikacji cofasz
                          też sam w ustawieniach konta Google lub Facebooka
                          (Aplikacje i witryny).
                        </p>
                      </section>

                      {/* 3 */}
                      <section>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                          3. Cele i podstawy przetwarzania danych
                        </h2>
                        <p>Dane osobowe przetwarzamy w następujących celach:</p>
                        <ul className="list-disc pl-6 mt-2 space-y-1">
                          <li>
                            Odpowiedź na zapytanie przesłane przez formularz
                            kontaktowy, na podstawie art. 6 ust. 1 lit. b) RODO
                            (działania na żądanie osoby, której dane dotyczą,
                            przed zawarciem umowy) oraz lit. f) (prawnie
                            uzasadniony interes administratora).
                          </li>
                          <li>
                            Analiza ruchu na stronie w celu poprawy jakości
                            usług, na podstawie art. 6 ust. 1 lit. f) RODO
                            (prawnie uzasadniony interes administratora).
                          </li>
                          <li>
                            Zapewnienie prawidłowego działania i bezpieczeństwa
                            Serwisu, na podstawie art. 6 ust. 1 lit. f) RODO.
                          </li>
                        </ul>
                      </section>
                    </div>
                  </div>
                ),
              },
              {
                label: "§4–6 · Cookie i przechowywanie",
                content: (
                  <div className="py-10 lg:py-12">
                    <div className="prose prose-gray dark:prose-invert max-w-none space-y-10 text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                      {/* 4 */}
                      <section>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                          4. Pliki cookie
                        </h2>
                        <p>
                          Vercel Analytics działa bez plików cookie i nie
                          identyfikuje użytkowników. Własny licznik Serwisu,
                          także bez plików cookie, zapisuje anonimowo odsłony,
                          kliknięcia w elementy strony, przewijanie, położenie
                          kursora i czas oglądania sekcji, żeby poprawiać
                          czytelność Serwisu. Nie zapisuje treści wpisywanej w
                          pola ani adresu IP, a losowy identyfikator wizyty
                          znika po zamknięciu karty. Google Analytics oraz
                          pomiar skuteczności reklam Google Ads (zliczanie
                          wysłanych zgłoszeń i kliknięć w numer telefonu)
                          zapisują pliki cookie wyłącznie po kliknięciu
                          „Akceptuj” w oknie zgody. Bez zgody oba narzędzia
                          działają w trybie zaawansowanym Consent Mode: wysyłają
                          do Google tylko sygnały bez plików cookie i bez
                          identyfikatorów reklamowych (na przykład, że wysłano
                          zgłoszenie), a Google szacuje z nich konwersje
                          zbiorczo. Identyfikator kliknięcia reklamy może wtedy
                          przechodzić między podstronami w adresie zamiast w
                          pliku cookie. Zgoda obejmuje także reklamy dopasowane:
                          Google może wtedy pokazywać reklamy Fluxlab osobom,
                          które odwiedziły Serwis (remarketing). Po wysłaniu
                          formularza, wyłącznie przy tej zgodzie, adres e-mail i
                          numer telefonu z formularza trafiają do Google Ads w
                          postaci zaszyfrowanej skrótem (SHA-256) do dopasowania
                          konwersji (konwersje rozszerzone). Bez zgody reklamy
                          dopasowane i konwersje rozszerzone są wyłączone.
                          Piksel Meta (Facebook, Instagram) ładuje się wyłącznie
                          po kliknięciu „Akceptuj”: zlicza odwiedziny i wysłane
                          zgłoszenia z reklam Meta oraz pozwala Meta pokazywać
                          reklamy Fluxlab osobom, które odwiedziły Serwis. Bez
                          zgody skrypt Meta nie jest wczytywany.
                          {CLARITY_ID &&
                            " Microsoft Clarity ładuje się również wyłącznie po kliknięciu „Akceptuj”: zapisuje przebieg wizyty (kliknięcia, przewijanie, ruch kursora) i mapy cieplne, z ukrytą treścią wpisywaną w pola formularzy, żeby poprawiać czytelność Serwisu. Nie działa w panelu klienta."}{" "}
                          Wybór można zmienić, czyszcząc dane strony w
                          przeglądarce. Poza tym pliki cookie służą wyłącznie
                          prawidłowemu działaniu Serwisu (pliki techniczne).
                        </p>
                      </section>

                      {/* 5 */}
                      <section>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                          5. Udostępnianie danych
                        </h2>
                        <p>
                          Dane osobowe mogą być udostępniane następującym
                          podmiotom:
                        </p>
                        <ul className="list-disc pl-6 mt-2 space-y-1">
                          <li>
                            <strong>Vercel Inc.</strong> – dostawca hostingu
                            oraz narzędzi analitycznych (Vercel Analytics, Speed
                            Insights). Dane mogą być przetwarzane na serwerach
                            zlokalizowanych poza Europejskim Obszarem
                            Gospodarczym, z zachowaniem odpowiednich
                            zabezpieczeń (standardowe klauzule umowne).
                          </li>
                          <li>
                            <strong>Google Ireland Limited</strong> – Google
                            Analytics i Google Ads, w zakresie opisanym w §4.
                          </li>
                          <li>
                            <strong>Meta Platforms Ireland Limited</strong> –
                            piksel Meta, wyłącznie po zgodzie w oknie cookie
                            (§4).
                          </li>
                          {CLARITY_ID && (
                            <li>
                              <strong>
                                Microsoft Ireland Operations Limited
                              </strong>{" "}
                              – Microsoft Clarity, wyłącznie po zgodzie w oknie
                              cookie (§4).
                            </li>
                          )}
                          <li>
                            Podmiotom uprawnionym na podstawie obowiązujących
                            przepisów prawa.
                          </li>
                        </ul>
                      </section>

                      {/* 6 */}
                      <section>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                          6. Okres przechowywania danych
                        </h2>
                        <p>
                          Dane z formularza kontaktowego przechowujemy przez
                          okres niezbędny do obsługi zapytania, nie dłużej niż
                          12 miesięcy od ostatniego kontaktu, chyba że dłuższe
                          przechowywanie jest uzasadnione realizacją umowy lub
                          obowiązkiem prawnym. Logi systemowe serwera
                          przechowywane są przez okres do 30 dni.
                        </p>
                      </section>
                    </div>
                  </div>
                ),
              },
              {
                label: "§7–8 · Prawa i zmiany",
                content: (
                  <div className="py-10 lg:py-12">
                    <div className="prose prose-gray dark:prose-invert max-w-none space-y-10 text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                      {/* 7 */}
                      <section>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                          7. Prawa użytkownika
                        </h2>
                        <p>Zgodnie z RODO przysługują Ci następujące prawa:</p>
                        <ul className="list-disc pl-6 mt-2 space-y-1">
                          <li>Prawo dostępu do swoich danych osobowych.</li>
                          <li>Prawo do sprostowania (poprawiania) danych.</li>
                          <li>
                            Prawo do usunięcia danych („prawo do bycia
                            zapomnianym").
                          </li>
                          <li>Prawo do ograniczenia przetwarzania.</li>
                          <li>Prawo do przenoszenia danych.</li>
                          <li>
                            Prawo do wniesienia sprzeciwu wobec przetwarzania
                            opartego na prawnie uzasadnionym interesie
                            administratora.
                          </li>
                          <li>
                            Prawo do wniesienia skargi do organu nadzorczego,
                            Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki
                            2, 00-193 Warszawa).
                          </li>
                        </ul>
                        <p className="mt-2">
                          Aby skorzystać z powyższych praw, skontaktuj się z
                          nami za pośrednictwem formularza kontaktowego w
                          Serwisie.
                        </p>
                      </section>

                      {/* 8 */}
                      <section>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                          8. Zmiany polityki prywatności
                        </h2>
                        <p>
                          Administrator zastrzega sobie prawo do wprowadzania
                          zmian w niniejszej Polityce prywatności. O istotnych
                          zmianach użytkownicy zostaną poinformowani za
                          pośrednictwem Serwisu. Aktualna wersja Polityki
                          prywatności jest zawsze dostępna pod adresem{" "}
                          <Link
                            href="/polityka-prywatnosci"
                            className="text-accent hover:underline"
                          >
                            fluxlab.pl/polityka-prywatnosci
                          </Link>
                          .
                        </p>
                      </section>
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
