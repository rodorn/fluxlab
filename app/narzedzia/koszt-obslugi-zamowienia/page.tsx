import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";
import KosztObslugiZamowienia from "@/components/KosztObslugiZamowienia";

const TYTUL = "Koszt obsługi zamówienia w sklepie: kalkulator | Fluxlab";
const OPIS =
  "Policz, ile kosztuje obsługa jednego zamówienia w sklepie online: praca, opakowanie, płatność, kurier i zwroty, a potem ile oszczędza automatyzacja kroków.";

export const metadata: Metadata = {
  title: TYTUL,
  description: OPIS,
  alternates: { canonical: "/narzedzia/koszt-obslugi-zamowienia" },
  openGraph: {
    title: TYTUL,
    description: OPIS,
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, kalkulator kosztu obsługi zamówienia w sklepie online",
      },
    ],
  },
};

export default function Page() {
  return (
    <ProductLanding
      slug="narzedzia/koszt-obslugi-zamowienia"
      typ="narzedzie"
      tool={<KosztObslugiZamowienia />}
      breadcrumb="Koszt obsługi zamówienia"
      eyebrow="Sklep online"
      h1="Ile naprawdę kosztuje Cię jedno zamówienie w sklepie"
      lead="Wpisujesz czas przyjęcia, pakowania, etykiety, faktury, kontaktu z klientem i zwrotów oraz stawkę, opakowanie, płatności, kuriera i odsetek zwrotów. Dostajesz koszt jednego zamówienia, marżę po kosztach, próg opłacalności w liczbie zamówień i oszczędność z automatyzacji wybranych kroków."
      ctaLabel="Policz koszt zamówienia"
      ctaNote="Za darmo, bez rejestracji, dane zostają w przeglądarce"
      checks={[
        {
          title: "Czas pracy przy każdym kroku",
          desc: "Przyjęcie, pakowanie, etykieta, faktura, kontakt z klientem i zwroty, każdy krok w minutach i po stawce godzinowej. Widzisz, który krok zjada najwięcej.",
        },
        {
          title: "Koszty poza pracą",
          desc: "Opakowanie, opłata za płatność online (procent i stała), prowizja platformy, kurier po dopłacie klienta oraz przesyłki zwrotne z odsetkiem zwrotów.",
        },
        {
          title: "Marża po kosztach obsługi",
          desc: "Z marży na towarze odejmujemy koszt obsługi, więc widzisz, ile z zamówienia zostaje naprawdę, w złotych i w procentach wartości.",
        },
        {
          title: "Automatyzacja krok po kroku",
          desc: "Przełącznik przy każdym kroku pokazuje, ile kosztu znika po automatyzacji i od ilu zamówień w miesiącu opłaca się jej utrzymanie. Zakładany pozostały czas możesz zmienić.",
        },
        {
          title: "Próg opłacalności",
          desc: "Liczba zamówień w miesiącu, od której marża po kosztach pokrywa koszty stałe sklepu, osobno bez automatyzacji i z nią.",
        },
      ]}
      pricing={[
        {
          name: "Kalkulator kosztu zamówienia",
          price: "0 zł",
          desc: "Dla każdego sklepu, bez limitu obliczeń.",
          features: [
            "sześć kroków obsługi z własnymi czasami",
            "wykres struktury kosztu i progu opłacalności",
            "wynik w adresie strony, do wysłania dalej",
            "wydruk do PDF",
          ],
          featured: true,
        },
        {
          name: "Automatyzacja zamówień",
          price: "od 299 zł",
          desc: "Spięcie sklepu z fakturami, kurierem lub magazynem, jednorazowo.",
          features: [
            "zamówienie ze sklepu do faktury bez przepisywania",
            "etykieta i numer przesyłki do klienta",
            "wycena po opisie Twojego sklepu",
          ],
          href: "/integracje-api",
          cta: "Zobacz integracje API",
        },
      ]}
      faq={[
        {
          q: "Skąd wziąć czas poszczególnych kroków?",
          a: "Zmierz stoperem pięć zamówień z rzędu i weź średnią. Wartości na starcie są przykładowe, więc wynik jest orientacyjny, dopóki ich nie podmienisz na własne.",
        },
        {
          q: "Co oznacza pole „Czasu zostaje”?",
          a: "To założenie, ile pracy człowieka zostaje po automatyzacji kroku, na przykład na sprawdzenie wyjątków. Faktura wystawiana automatycznie to zwykle ułamek minuty kontroli, ale pakowania paczki skrypt nie zastąpi. Każdą wartość możesz zmienić.",
        },
        {
          q: "Jak liczony jest koszt zwrotów?",
          a: "Koszt zwrotu to czas obsługi razy odsetek zwrotów oraz przesyłka zwrotna, jeśli płaci ją sklep. Zakładamy, że zwrócony towar wraca na półkę, więc utraconej marży z nieudanej sprzedaży nie liczymy osobno.",
        },
        {
          q: "Czy wartość zamówienia to kwota z VAT?",
          a: "Wpisz wartość netto. Procentowe opłaty za płatność i prowizję liczymy od tej kwoty, więc jeśli operator nalicza je od kwoty brutto, podnieś odpowiednio procent w polu.",
        },
        {
          q: "Co to jest próg opłacalności w tym kalkulatorze?",
          a: "Liczba zamówień w miesiącu, przy której suma marż po kosztach obsługi równa się kosztom stałym sklepu. Osobno pokazujemy, od ilu zamówień automatyzacja zwraca swój miesięczny koszt.",
        },
        {
          q: "Czy dane z pól są gdzieś wysyłane?",
          a: "Nie. Liczenie odbywa się w Twojej przeglądarce. Wpisane wartości trafiają tylko do adresu strony, jeśli chcesz wysłać wynik dalej.",
        },
      ]}
      formId="tool_koszt_obslugi_zamowienia"
      formHeading="Chcesz, żeby zamówienia obsługiwały się same?"
      formIntro="Napisz, z jakiego sklepu i kuriera korzystasz oraz jaki program do faktur masz. Zaproponujemy, które kroki da się zautomatyzować i ile to kosztuje."
      submitLabel="Wyślij zapytanie"
      microCopy="Kalkulator zostaje darmowy niezależnie od tego, czy odpiszesz."
      serviceName="Automatyzacja obsługi zamówień w sklepie online"
      serviceDesc="Darmowy kalkulator kosztu obsługi jednego zamówienia: czas pracy, opakowanie, płatności, kurier, zwroty, marża po kosztach, próg opłacalności i oszczędność z automatyzacji."
      serviceType="Kalkulator kosztu obsługi zamówienia"
    />
  );
}
