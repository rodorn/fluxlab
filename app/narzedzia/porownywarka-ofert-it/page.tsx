import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";
import PorownywarkaOfertIt from "@/components/PorownywarkaOfertIt";

const HREF = "/narzedzia/porownywarka-ofert-it";
const TYTUL = "Porównywarka ofert IT: ukryte koszty i luki w ofercie | Fluxlab";
const OPIS =
  "Wpisz lub wklej 2 do 4 ofert na system, stronę lub aplikację. Policzymy koszt na 12 i 36 miesięcy, wskażemy luki i ukryte koszty oraz ułożymy ranking.";

export const metadata: Metadata = {
  title: TYTUL,
  description: OPIS,
  alternates: { canonical: HREF },
  openGraph: {
    title: TYTUL,
    description: OPIS,
    url: HREF,
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, porównywarka ofert IT",
      },
    ],
  },
};

export default function Page() {
  return (
    <ProductLanding
      slug="narzedzia/porownywarka-ofert-it"
      tool={<PorownywarkaOfertIt />}
      typ="narzedzie"
      breadcrumb="Porównywarka ofert IT"
      h1="Porównywarka ofert IT: która oferta jest naprawdę najtańsza"
      lead="Najniższa cena na pierwszej stronie oferty rzadko oznacza najniższy koszt. Wpisujesz lub wklejasz oferty, a dostajesz koszt na 12 i 36 miesięcy, listę braków i ukrytych kosztów oraz ranking z uzasadnieniem."
      ctaLabel="Porównaj oferty"
      ctaNote="Za darmo, bez rejestracji i bez maila"
      checks={[
        {
          title: "Koszt całkowity, nie cena z nagłówka",
          desc: "Do ceny projektu doliczamy opłaty miesięczne, godziny zmian po stawce z oferty i bufor na brakujące pozycje. Wynik widzisz po 12 i 36 miesiącach oraz na wykresie w czasie.",
        },
        {
          title: "Lista kontrolna 14 pozycji",
          desc: "Zakres, harmonogram, prawa autorskie, kod źródłowy, gwarancja, odbiór, utrzymanie, hosting, płatności, wyłączenia, stawka za zmiany, szkolenie, RODO i ważność oferty. Pozycje krytyczne mają największą wagę.",
        },
        {
          title: "Wklejanie treści oferty",
          desc: "Wklejasz tekst, a narzędzie podpowiada cenę, termin, gwarancję, zaliczkę i zaznaczenia na liście. Wszystko możesz poprawić ręcznie, bo rozpoznawanie opiera się na słowach kluczowych.",
        },
        {
          title: "Pytania do wykonawcy",
          desc: "Dla każdej oferty dostajesz gotową listę pytań o to, czego w niej brakuje. Kopiujesz ją jednym kliknięciem i wysyłasz przed decyzją.",
        },
        {
          title: "Moment, w którym tania oferta przestaje być tania",
          desc: "Wykres pokazuje, od którego miesiąca zmienia się lider. Przeciągasz uchwyt i widzisz, jak horyzont zmienia kolejność ofert.",
        },
      ]}
      powiazane={[
        {
          przed: "Porównujesz też formy współpracy? Zobacz ",
          kotwica: "kalkulator etat, B2B czy outsourcing",
          href: "/narzedzia/etat-b2b-outsourcing",
          po: ".",
        },
      ]}
      pricing={[
        {
          name: "Porównywarka ofert IT",
          price: "0 zł",
          desc: "Dla każdej firmy, bez limitu porównań.",
          features: [
            "2 do 4 ofert w jednym widoku",
            "koszt na 12 i 36 miesięcy",
            "luki, ukryte koszty i pytania do wykonawcy",
            "bez rejestracji i bez maila",
          ],
          featured: true,
        },
        {
          name: "Przegląd ofert przez eksperta",
          price: "Wycena indywidualna",
          desc: "Czytamy oferty razem z Tobą i wskazujemy zapisy, które warto zmienić, zanim podpiszesz.",
          features: [
            "analiza zapisów i zakresu",
            "lista pytań i zmian do negocjacji",
            "ocena ryzyka uzależnienia od wykonawcy",
          ],
          href: "#zamow",
        },
      ]}
      faq={[
        {
          q: "Dlaczego najtańsza oferta nie zawsze jest najtańsza?",
          a: "Bo cena projektu to tylko początek. Opłata miesięczna, stawka za zmiany, hosting na koncie wykonawcy czy brak przekazania kodu pojawiają się później i po kilku latach potrafią kosztować tyle co projekt.",
        },
        {
          q: "Jak liczony jest koszt na 12 i 36 miesięcy?",
          a: "Cena projektu plus opłaty miesięczne razy liczba miesięcy, plus godziny zmian po stawce z oferty rozłożone na miesiące, plus bufor na brakujące pozycje krytyczne. Godziny zmian i bufor ustawiasz w założeniach.",
        },
        {
          q: "Co jeśli oferta nie podaje stawki za prace dodatkowe?",
          a: "Narzędzie użyje najwyższej stawki z pozostałych ofert i oznaczy to w wyniku. Lepiej zapytać wykonawcę, bo brak stawki to zwykle brak ograniczenia kosztu zmian.",
        },
        {
          q: "Czy wklejony tekst oferty jest gdzieś wysyłany?",
          a: "Nie. Rozpoznawanie odbywa się w Twojej przeglądarce. W adresie strony zapisują się tylko pola, które wpisałeś, jeśli chcesz wysłać wynik dalej.",
        },
        {
          q: "Czy ranking zastępuje ocenę prawnika?",
          a: "Nie. To narzędzie porządkuje oferty i pokazuje, o co zapytać. Zapisy o prawach autorskich, odpowiedzialności i danych osobowych przy większych projektach warto sprawdzić z prawnikiem.",
        },
      ]}
      formId="tool_porownywarka_ofert_it"
      formHeading="Masz oferty na system lub aplikację i nie wiesz, którą wybrać?"
      formIntro="Opisz krótko, czego potrzebujesz, i dołącz oferty. Wskażemy, o co dopytać wykonawców, zanim podejmiesz decyzję."
      submitLabel="Wyślij zapytanie"
      microCopy="Porównywarka zostaje darmowa niezależnie od tego, czy odpiszesz."
      serviceName="Porównywarka ofert IT"
      serviceDesc="Darmowe narzędzie: porównanie 2 do 4 ofert na projekt IT, koszt na 12 i 36 miesięcy, luki i ukryte koszty oraz ranking."
      serviceType="Porównywarka ofert IT"
    />
  );
}
