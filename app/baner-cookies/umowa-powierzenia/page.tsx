import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Umowa powierzenia przetwarzania danych: baner cookies | Fluxlab",
  description:
    "Umowa powierzenia (art. 28 RODO) dla usługi Baner cookies i Consent Mode v2: zakres danych w archiwum zgód, podprocesorzy, okres przechowywania, prawa audytu.",
  alternates: { canonical: "/baner-cookies/umowa-powierzenia" },
};

const H = "text-xl font-semibold text-gray-900 dark:text-white mb-3";

export default function UmowaPowierzenia() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-20">
        <div className="container-wide">
          <Breadcrumbs
            href="/baner-cookies/umowa-powierzenia"
            items={[{ label: "Baner cookies", href: "/baner-cookies" }, { label: "Umowa powierzenia" }]}
          />
          <h1 className="h1-strony mt-8 mb-2">Umowa powierzenia przetwarzania danych osobowych</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Usługa „Baner cookies i Consent Mode v2”. Wersja z 5 grudnia 2026.</p>
          <div className="mt-8 max-w-3xl space-y-8 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
            <section>
              <h2 className={H}>§1. Strony</h2>
              <p>
                Administratorem jest Klient, który zamówił usługę (dalej: Administrator). Podmiotem przetwarzającym jest Paweł Iwanek prowadzący działalność pod firmą FluxLab, ul. Żołnierska 10/36, 20-801 Lublin, NIP 7123336008, REGON 366862577, pawel@fluxlab.pl (dalej: Procesor). Umowa zawiera się z chwilą zamówienia usługi i obowiązuje razem z <Link href="/regulamin" className="text-accent hover:underline">Regulaminem</Link> w czasie świadczenia usługi oraz do usunięcia danych zgodnie z §7.
              </p>
            </section>
            <section>
              <h2 className={H}>§2. Przedmiot i cel</h2>
              <p>
                Administrator powierza Procesorowi przetwarzanie danych osób odwiedzających jego strony internetowe w zakresie prowadzenia archiwum zgód na pliki cookies, aby mógł wykazać udzielenie lub odmowę zgody (art. 7 ust. 1 RODO). Procesor przetwarza dane wyłącznie w tym celu i na udokumentowane polecenie Administratora, którym jest ta umowa oraz konfiguracja skryptu wklejonego na stronie.
              </p>
            </section>
            <section>
              <h2 className={H}>§3. Zakres danych</h2>
              <ul className="list-disc space-y-1 pl-6">
                <li>Osoby: odwiedzający strony Administratora, którzy dokonali wyboru w banerze.</li>
                <li>Dane zapisywane: losowy identyfikator przeglądarki, wybór (analityczne, marketingowe), rodzaj akcji, data i godzina, wersja baneru, domena i podstrona bez parametrów adresu.</li>
                <li>Adresu IP nie zapisujemy, nie zapisujemy też danych z formularzy ani nazwisk. Adres IP jest widoczny dla serwera jedynie technicznie w czasie połączenia.</li>
                <li>Operacje: zbieranie, przechowywanie, udostępnianie Administratorowi w panelu i pliku CSV, usuwanie.</li>
              </ul>
            </section>
            <section>
              <h2 className={H}>§4. Obowiązki Procesora</h2>
              <ul className="list-disc space-y-1 pl-6">
                <li>Przetwarza dane tylko na polecenie Administratora i zapewnia poufność osób, które mają do nich dostęp.</li>
                <li>Stosuje środki z art. 32 RODO: szyfrowanie transmisji (HTTPS), dostęp Administratora przez tajny adres panelu, ograniczony dostęp do bazy, limity zapytań.</li>
                <li>Pomaga Administratorowi w realizacji praw osób, których dane dotyczą, w zakresie, w jakim pozwala na to archiwum (identyfikator jest losowy, więc osobę można wskazać tylko na podstawie identyfikatora z jej przeglądarki).</li>
                <li>Zgłasza naruszenie ochrony danych Administratorowi bez zbędnej zwłoki, nie później niż w ciągu 48 godzin od stwierdzenia.</li>
                <li>Udostępnia informacje potrzebne do wykazania zgodności z art. 28 RODO i umożliwia audyt raz w roku, po zawiadomieniu z 14-dniowym wyprzedzeniem, na koszt Administratora.</li>
              </ul>
            </section>
            <section>
              <h2 className={H}>§5. Obowiązki Administratora</h2>
              <p>
                Administrator odpowiada za treść polityki cookies i informacji dla odwiedzających, za prawidłowe oznaczenie wszystkich skryptów wymagających zgody (atrybut data-fl-zgoda) oraz za to, że ma prawo korzystać z usługi na swojej stronie. Usługa jest narzędziem technicznym i nie stanowi porady prawnej.
              </p>
            </section>
            <section>
              <h2 className={H}>§6. Podprocesorzy</h2>
              <ul className="list-disc space-y-1 pl-6">
                <li>Vercel Inc. (USA): hosting aplikacji przyjmującej zgody. Przekazanie na podstawie EU-US Data Privacy Framework i standardowych klauzul umownych.</li>
                <li>OVH SAS (Francja), serwer w Polsce: baza danych, w której zapisujemy archiwum.</li>
              </ul>
              <p className="mt-2">
                Administrator wyraża ogólną zgodę na korzystanie z innych podprocesorów. O zmianie Procesor poinformuje z 14-dniowym wyprzedzeniem, a Administrator może wtedy zgłosić sprzeciw lub zrezygnować z usługi.
              </p>
            </section>
            <section>
              <h2 className={H}>§7. Czas i usunięcie danych</h2>
              <p>
                Wpisy w archiwum przechowujemy 3 lata od zapisu, potem usuwamy automatycznie. Po rezygnacji z usługi archiwum jest dostępne w panelu i w pliku CSV przez 30 dni, a po tym czasie Procesor usuwa je trwale. Administrator pobiera archiwum przed zakończeniem usługi, jeśli chce je zachować.
              </p>
            </section>
            <section>
              <h2 className={H}>§8. Przepisy końcowe</h2>
              <p>
                Umowa podlega prawu polskiemu. W sprawach nieuregulowanych stosuje się RODO i Regulamin. Pytania: pawel@fluxlab.pl.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
