import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";
import NotaTokenKsef from "@/components/NotaTokenKsef";
import SprawdzArkuszKsef from "@/components/SprawdzArkuszKsef";

export const metadata: Metadata = {
  title: "Faktury z Excela do KSeF: plik XML FA(3) za darmo | Fluxlab",
  description:
    "Excel na XML do KSeF za darmo: wgrywasz arkusz i pobierasz pliki FA(3). Możemy też wysyłać faktury za Ciebie: 14 dni za darmo, potem 49 zł netto/mies.",
  alternates: { canonical: "/faktury-z-excela-do-ksef" },
  openGraph: {
    title: "Faktury z Excela do KSeF: plik XML FA(3) za darmo | Fluxlab",
    description: "Excel na XML do KSeF za darmo: wgrywasz arkusz i pobierasz pliki FA(3). Możemy też wysyłać faktury za Ciebie: 14 dni za darmo, potem 49 zł netto/mies.",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Fluxlab, faktury z Excela do KSeF" }],
  },
};

export default function Page() {
  return (
    <ProductLanding
      slug="faktury-z-excela-do-ksef"
      breadcrumb="Faktury z Excela do KSeF"
      eyebrow="KSeF dla firm"
      h1="Wyślij faktury z Excela do KSeF"
      lead="Bez programu do faktur i bez przepisywania. Wgrywasz arkusz, my robimy z niego pliki XML FA(3), wystawiamy faktury w KSeF Twoim tokenem i odsyłamy numery KSeF na maila. 14 dni za darmo, bez podawania karty."
      tool={<SprawdzArkuszKsef />}
      typ="usluga"
      narzedzieWyzej
      bezNazwyNarzedzia
      ctaLabel="Sprawdź swój arkusz za darmo"
      ctaZamow="Włącz wystawianie z Excela, 49 zł/mies."
      ctaNote="Potem 49 zł netto miesięcznie, rezygnacja w dowolnym dniu"
      powiazane={[
        {
          przed: "Klient nie zapłacił w terminie? Pomogą",
          kotwica: "przypomnienia o płatnościach faktur",
          href: "/przypomnienia-o-platnosciach",
          po: ".",
        },
        {
          przed: "Chcesz też dostawać faktury od dostawców? Zobacz",
          kotwica: "faktury kosztowe z KSeF na maila",
          href: "/faktury-kosztowe-z-ksef-na-mail",
          po: ".",
        },
        {
          przed: "Nie wiesz, czy firma jest gotowa na KSeF? Zrób",
          kotwica: "test gotowości na KSeF 2027",
          href: "/ksef-2027",
          po: ".",
        },
      ]}
      checks={[
        {
          title: "Import z Excela: do 200 faktur naraz",
          desc: "Jeden wiersz to jedna pozycja, a wiersze o tym samym numerze tworzą jedną fakturę. Plik XML do KSeF powstaje z Excela sam, możesz go też pobrać za darmo i wczytać samodzielnie. Plik może być w formacie Excela albo CSV, a darmowy szablon Excel z kolumnami do KSeF pobierzesz na tej stronie.",
        },
        {
          title: "Błąd w pliku nie wystawia nic",
          desc: "Zanim cokolwiek trafi do KSeF, sprawdzamy cały plik. Jeśli któryś wiersz jest błędny, nie wystawiamy żadnej faktury, a w mailu dostajesz listę wierszy do poprawy. Faktury w KSeF nie da się usunąć, dlatego wolimy zatrzymać całą partię.",
        },
        {
          title: "Numery wracają do Ciebie",
          desc: "Po wystawieniu przychodzi mail z zestawieniem CSV: numer faktury, nabywca, kwota brutto i numer KSeF. Dopisujesz je do swojego arkusza.",
        },
      ]}
      poCenniku={<NotaTokenKsef />}
      pricing={[
        {
          name: "Faktury z Excela do KSeF",
          price: "49 zł/mies.",
          kup: "faktury-z-excela",
          desc: "Netto. Jedna firma, jeden NIP, dowolna liczba plików w miesiącu.",
          features: [
            "wystawianie faktur FA(3) w KSeF z pliku Excela lub CSV",
            "kontrola całego pliku przed wysyłką",
            "mail z numerami KSeF po wystawieniu",
            "rezygnacja w dowolnym dniu",
          ],
          featured: true,
        },
      ]}
      faq={[
        {
          q: "Ile to kosztuje?",
          a: "49 zł netto miesięcznie, bez opłaty na start i bez umowy na czas określony. Rezygnujesz w dowolnym dniu. Więcej o tym, co zmienia KSeF, piszemy w artykułach o KSeF.",
          linki: [{ fraza: "artykułach o KSeF", href: "/strefa-wiedzy/kategoria/ksef" }],
        },
        {
          q: "Skąd wziąć token KSeF?",
          a: "W Aplikacji Podatnika KSeF, w zakładce Tokeny, wybierz Generuj token i zaznacz uprawnienia do wystawiania i przeglądania faktur. Zaraz po zamówieniu, przy polu na token, znajdziesz krótką instrukcję. Token sprzed 2027 roku działa do 30 listopada 2027 r., a gdy przestanie działać, dostaniesz od nas maila.",
        },
        {
          q: "Jakie dane muszą być w pliku?",
          a: "Numer faktury, nabywca, opis pozycji i cena netto są obowiązkowe. Reszta ma wartości domyślne: ilość 1, jednostka szt., VAT 23%, data wystawienia dzisiejsza. Dla osoby bez NIP zostaw pole NIP puste.",
        },
        {
          tytul: "Korekty i waluty",
          a: "Na razie wystawiamy zwykłe faktury VAT w złotych. Korekty i faktury walutowe wystawisz w Aplikacji Podatnika KSeF.",
        },
        {
          q: "Kiedy faktury trafią do KSeF?",
          a: "W ciągu godziny od wgrania pliku. Mail z numerami KSeF przychodzi zaraz po wystawieniu.",
        },
        {
          tytul: "Odrzucona faktura",
          a: "Gdy plik przejdzie naszą kontrolę, a KSeF mimo to odrzuci fakturę, pozostałe zostają wystawione, a w zestawieniu dostajesz opis powodu przy odrzuconej. Poprawiasz tylko ten wiersz i wgrywasz go ponownie.",
        },
        {
          tytul: "Dane po rezygnacji",
          a: "Token i dane firmy usuwamy przy najbliższym przebiegu po anulowaniu subskrypcji. Wgrany plik kasujemy po wystawieniu faktur.",
        },
        {
          tytul: "Rezygnacja",
          a: "W dowolnym dniu, odpisując na mail z zestawieniem. Za niewykorzystane dni zwracamy pieniądze.",
        },
      ]}
      formId="order_faktury_z_excela"
      formHeading="Włącz wystawianie z Excela"
      formIntro="Zaraz po zamówieniu podasz dane firmy, token KSeF i wgrasz plik."
      submitLabel="Włącz wystawianie"
      microCopy="Rezygnacja w dowolnym dniu, płacisz za dni korzystania."
      serviceName="Faktury z Excela do KSeF"
      serviceDesc="Faktury FA(3) wystawiane w KSeF z pliku Excela, z mailem z numerami KSeF. 49 zł netto miesięcznie."
      serviceType="Automatyzacja księgowości"
    />
  );
}
