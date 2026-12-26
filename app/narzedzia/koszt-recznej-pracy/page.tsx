import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";
import KosztRecznejPracy from "@/components/KosztRecznejPracy";

const TYTUL = "Koszt ręcznej pracy i zwrot z automatyzacji | Fluxlab";
const OPIS =
  "Policz, ile rocznie kosztuje ręczna praca, ile da automatyzacja, jaki będzie ROI i po ilu miesiącach zwróci się wdrożenie. Wykres zysku i założenia do zmiany.";

export const metadata: Metadata = {
  title: TYTUL,
  description: OPIS,
  alternates: { canonical: "/narzedzia/koszt-recznej-pracy" },
  openGraph: {
    title: TYTUL,
    description: OPIS,
    locale: "pl_PL",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Fluxlab, koszt ręcznej pracy i zwrot z automatyzacji" }],
  },
};

export default function Page() {
  return (
    <ProductLanding
      typ="narzedzie"
      slug="narzedzia/koszt-recznej-pracy"
      tool={<KosztRecznejPracy />}
      breadcrumb="Koszt ręcznej pracy"
      eyebrow="Automatyzacja"
      h1="Ile kosztuje ręczna praca i kiedy zwróci się automatyzacja"
      lead="Wpisujesz, ile razy w miesiącu robisz coś ręcznie i ile to trwa. Dostajesz koszt rocznie, oszczędność po automatyzacji, ROI i miesiąc, w którym wdrożenie się zwraca, razem z wykresem. Wszystkie założenia możesz zmienić."
      ctaLabel="Policz koszt"
      ctaNote="Za darmo, bez rejestracji i bez maila"
      checks={[
        {
          title: "Pełny koszt godziny",
          desc: "Z pensji brutto i narzutów pracodawcy liczymy, ile naprawdę kosztuje godzina pracownika, albo wpisujesz własną stawkę.",
        },
        {
          title: "Czas i błędy",
          desc: "Liczymy nie tylko minuty przy zadaniu, ale i koszt poprawiania pomyłek, bo często to on przesądza o opłacalności.",
        },
        {
          title: "Utrzymanie, nie tylko wdrożenie",
          desc: "Od oszczędności odejmujemy miesięczny koszt licencji i opieki nad automatem. Bez tego zwrot wychodzi zbyt optymistycznie.",
        },
        {
          title: "Zwrot na wykresie",
          desc: "Skumulowany zysk pokazuje, kiedy linia przekracza zero i ile zostaje po roku, dwóch i trzech latach.",
        },
      ]}
      powiazane={[
        {
          przed: "Nie wiesz, który proces automatyzować najpierw? ",
          kotwica: "Zobacz, jak wygląda automatyzacja procesów biznesowych",
          href: "/automatyzacja-procesow-biznesowych",
          po: ".",
        },
        {
          przed: "Raporty składane w arkuszu ręcznie to częsty kandydat: ",
          kotwica: "automatyzacja raportowania",
          href: "/automatyzacja-raportowania",
          po: ".",
        },
        {
          przed: "Zapytania od klientów obsługiwane ręcznie? ",
          kotwica: "automatyzacja obsługi klienta",
          href: "/strefa-wiedzy/automatyzacja-obslugi-klienta",
          po: ".",
        },
      ]}
      pricing={[
        {
          name: "Kalkulator",
          price: "0 zł",
          desc: "Dla każdej firmy, bez limitu obliczeń.",
          features: [
            "koszt godziny z pensji i narzutów",
            "koszt rocznie, oszczędność, ROI i czas zwrotu",
            "wykres skumulowanego zysku",
            "wydruk do PDF i link z Twoimi danymi",
          ],
          featured: true,
        },
      ]}
      faq={[
        {
          q: "Skąd mam wziąć liczbę wykonań i czas jednego wykonania?",
          a: "Najlepiej z jednego zwykłego tygodnia: zapisz, ile razy zadanie się pojawia i zmierz kilka wykonań stoperem. Mierzony czas jest zwykle dłuższy niż ten, który pamiętasz, bo dochodzi szukanie danych i przełączanie okien.",
        },
        {
          q: "Co wpisać jako koszt wdrożenia?",
          a: "Kwotę z oferty wykonawcy albo własne godziny pomnożone przez koszt godziny. Jeśli jeszcze nie masz wyceny, policz kilka wariantów i zobacz, przy jakiej cenie zwrot nadal mieści się w roku.",
        },
        {
          q: "Dlaczego automatyzacja nie zdejmuje 100 procent czasu?",
          a: "Wyjątki, nietypowe przypadki i kontrola wyników zostają człowiekowi. Domyślnie przyjmujemy 80 procent czasu i 70 procent błędów, ale to założenia do zmiany, nie wynik pomiaru.",
        },
        {
          tytul: "Narzuty 20,48 procent",
          a: "To orientacyjna suma składek pracodawcy w 2026 roku bez PPK, z podstawową stawką wypadkową. Przy umowie zlecenia, B2B albo innej składce wypadkowej wartość będzie inna, więc wpisz własną albo użyj opcji z gotową stawką godziny.",
        },
        {
          q: "Czy to jest wycena wdrożenia?",
          a: "Nie. Kalkulator mówi, ile możesz wydać, żeby się opłacało, a nie ile kosztuje wykonanie. Wycenę dla konkretnego procesu przygotujemy po krótkim opisie.",
        },
        {
          tytul: "Dane zostają u Ciebie",
          a: "Rachunek dzieje się w Twojej przeglądarce, a dane trafiają tylko do adresu strony, żebyś mógł wysłać wynik dalej.",
        },
      ]}
      formId="tool_koszt_recznej_pracy"
      formHeading="Chcesz sprawdzić to na swoim procesie?"
      formIntro="Napisz, co robisz ręcznie, ile razy w miesiącu i w jakich programach. Odpowiemy, czy da się to zautomatyzować i ile mniej więcej kosztowałoby wdrożenie."
      submitLabel="Wyślij zapytanie"
      microCopy="Kalkulator zostaje darmowy niezależnie od tego, czy odpiszesz."
      serviceName="Kalkulator kosztu ręcznej pracy i zwrotu z automatyzacji"
      serviceDesc="Darmowy kalkulator: koszt ręcznej pracy rocznie, oszczędność po automatyzacji, ROI i czas zwrotu z wykresem."
      serviceType="Kalkulator ROI automatyzacji"
    />
  );
}
