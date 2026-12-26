import type { Metadata } from "next";
import StronaOferty, { type Oferta } from "@/components/StronaOferty";
import CzyDomenaWolna from "@/components/CzyDomenaWolna";

const HREF = "/czy-domena-jest-wolna";
const TYTUL =
  "Czy domena jest wolna? Sprawdź .pl, .com.pl, .eu i .com naraz | Fluxlab";
const OPIS =
  "Wpisz nazwę i zobacz od razu, które końcówki są wolne. Przy zajętej .pl podajemy z rejestru datę wygaśnięcia i operatora. Za darmo, bez rejestracji.";

export const metadata: Metadata = {
  title: TYTUL,
  description: OPIS,
  alternates: { canonical: HREF },
  openGraph: {
    title: TYTUL,
    description: OPIS,
    locale: "pl_PL",
    type: "website",
    images: [`/og?t=${encodeURIComponent("Czy domena jest wolna?")}`],
  },
};

const OFERTA: Oferta = {
  href: HREF,
  okruszek: "Czy domena jest wolna",
  etykieta: "Sprawdzenie za darmo",
  h1: "Czy domena jest wolna? Sprawdź od razu",
  wstep:
    "Jedno wpisanie nazwy i masz odpowiedź dla .pl, .com.pl, .eu i .com. Gdy .pl jest zajęta, pokazujemy, do kiedy właściciel ją opłacił, i podpowiadamy wolne podobne adresy.",
  opis: OPIS,
  usluga: "Strona internetowa na nowej domenie",
  cena: "1050",
  karty: [
    {
      t: "Domena wolna, strona w 2 dni",
      liczba: "1 050 zł",
      o: "Strona do 5 podstron na Twojej domenie: projekt, teksty, formularz, hosting w cenie wdrożenia.",
      href: "/strona-internetowa-w-2-dni",
    },
    {
      t: "Domena zajęta, pilnowanie",
      liczba: "od 9 zł/mies.",
      o: "Codziennie sprawdzamy, czy wybrana domena nie wraca do puli, i dajemy znać od razu.",
      href: "/skaner-domen",
    },
  ],
  wCenie: [
    [
      "Cztery końcówki naraz",
      "Nie trzeba wpisywać nazwy cztery razy. Widzisz od razu, czy .pl jest wolna, a jeśli nie, czy zostaje .com.pl albo .eu.",
    ],
    [
      "Data z rejestru",
      "Przy zajętej .pl pokazujemy z rejestru NASK, do kiedy domena jest opłacona i u którego operatora. Wyszukiwarki operatorów tego nie podają.",
    ],
    [
      "Wolne podobne adresy",
      "Gdy nazwa jest zajęta, od razu sprawdzamy kilka bliskich wariantów i pokazujemy tylko te, które są wolne.",
    ],
    [
      "Domena na Ciebie",
      "Domenę kupujesz sam na swoją firmę, więc nikt poza Tobą nie decyduje o adresie i poczcie. My robimy na niej stronę.",
    ],
  ],
  faq: [
    {
      q: "Gdzie kupić wolną domenę .pl i ile to kosztuje?",
      a: "U dowolnego operatora, na przykład OVHcloud, home.pl, nazwa.pl czy cyber_Folks. Pierwszy rok bywa za kilka złotych, odnowienie kosztuje zwykle 50–150 zł rocznie. Przed zakupem porównaj cenę odnowienia, nie tylko pierwszego roku.",
    },
    {
      q: "Domena jest zajęta, ale pod adresem nie ma strony. Co dalej?",
      a: "Ktoś ją opłaca, choć z niej nie korzysta. Jeśli jej nie odnowi, po dacie wygaśnięcia i okresie ochronnym wraca do puli. Możesz też zapytać właściciela o odkupienie, ale cenę dyktuje on.",
    },
    {
      q: "Czy samo sprawdzenie może sprawić, że ktoś zajmie moją domenę?",
      a: "Nie. Sprawdzamy publiczny rejestr i serwery DNS, niczego nie zapisujemy. Jeśli nazwa jest dla Ciebie ważna, kup ją od razu, bo rejestracja działa według kolejności.",
    },
    {
      q: "Wybrać .pl czy .com?",
      a: "Dla firmy działającej w Polsce .pl, bo klienci wpisują ją z przyzwyczajenia i lepiej kojarzą z lokalną firmą. .com ma sens przy sprzedaży za granicę.",
    },
  ],
  form: {
    id: "strona_domena",
    heading: "Masz domenę? Zrobimy na niej stronę",
    intro:
      "Napisz, jaką firmę prowadzisz i jaki adres wybrałeś. Odpiszemy z terminem startu, codziennie w godz. 11–24.",
  },
};

export default function CzyDomenaJestWolnaPage() {
  return (
    <StronaOferty o={OFERTA} formularzGora={false}>
      <CzyDomenaWolna />
    </StronaOferty>
  );
}
