import type { Metadata } from "next";
import StronaOferty, { type Oferta } from "@/components/StronaOferty";
import StronaJdg from "@/components/StronaJdg";

const HREF = "/strona-internetowa-dla-jednoosobowej-dzialalnosci";
const TYTUL =
  "Strona internetowa dla jednoosobowej działalności od 490 zł | Fluxlab";
const OPIS =
  "Wpisz NIP i zobacz podgląd strony swojej firmy z danymi z rejestru. Policzymy też, ile strona kosztuje naprawdę po VAT, PIT i składce zdrowotnej.";

export const metadata: Metadata = {
  title: TYTUL,
  description: OPIS,
  alternates: { canonical: HREF },
  openGraph: {
    title: TYTUL,
    description: OPIS,
    locale: "pl_PL",
    type: "website",
    images: [
      `/og?t=${encodeURIComponent("Strona dla jednoosobowej działalności")}`,
    ],
  },
};

const OFERTA: Oferta = {
  href: HREF,
  okruszek: "Strona dla jednoosobowej działalności",
  etykieta: "Dla JDG",
  h1: "Strona internetowa dla jednoosobowej działalności",
  wstep:
    "Prowadzisz firmę sam i nie masz czasu na agencję. Wpisz NIP: pokażemy, jak wyglądałaby Twoja strona, czego prawo wymaga na niej podać i ile zapłacisz po odliczeniu podatku.",
  opis: OPIS,
  usluga: "Strona internetowa dla jednoosobowej działalności",
  cena: "1050",
  karty: [
    {
      t: "Strona do 5 podstron w 2 dni",
      liczba: "1 050 zł",
      o: "Oferta, cennik, galeria, kontakt i polityka prywatności. Projekt, teksty i formularz, hosting w cenie wdrożenia.",
      href: "/strona-internetowa-w-2-dni",
    },
    {
      t: "Jedna strona z sekcjami",
      liczba: "490 zł",
      o: "Wizytówka na jednym ekranie przewijania: do 7 sekcji, przycisk dzwonienia i formularz wyceny.",
      href: "/strona-one-page",
    },
  ],
  wCenie: [
    [
      "Dane z rejestru",
      "Nazwę, NIP i adres bierzemy z wykazu Ministerstwa Finansów, więc stopka strony jest zgodna z wpisem firmy i nic nie trzeba przepisywać.",
    ],
    [
      "Wymogi prawne",
      "Dane firmy i adres e-mail wymagane ustawą o świadczeniu usług drogą elektroniczną oraz polityka prywatności pod RODO są w cenie.",
    ],
    [
      "Faktura na firmę",
      "Fakturę z VAT wpiszesz w koszty od razu. Przy czynnym VAT odliczasz podatek, więc strona kosztuje kwotę netto minus PIT i składka.",
    ],
  ],
  faq: [
    {
      q: "Czy jednoosobowa działalność musi mieć stronę internetową?",
      a: "Nie musi. Jeśli jednak ją ma, musi podać na niej nazwę firmy, adres, NIP i e-mail do kontaktu, a przy formularzu politykę prywatności.",
    },
    {
      q: "Czy stronę można wpisać w koszty?",
      a: "Tak. Strona za mniej niż 10 000 zł netto to koszt w miesiącu zakupu. Przy czynnym VAT odliczasz też 23% VAT z faktury.",
    },
    {
      q: "Ile trwa zrobienie strony?",
      a: "Strona do 5 podstron jest gotowa w 2 dni robocze od otrzymania zdjęć i opisu usług. Wizytówka one page zwykle w 1 dzień.",
    },
    {
      q: "Co z domeną i hostingiem?",
      a: "Domenę kupujesz na siebie, kosztuje 50–150 zł rocznie, i pomagamy ją wybrać. Hosting jest w cenie wdrożenia.",
    },
  ],
  form: {
    id: "strona_jdg",
    heading: "Zamów stronę swojej działalności",
    intro:
      "Napisz, czym się zajmujesz i w jakim mieście. Odpiszemy z terminem startu, codziennie w godz. 11–24.",
  },
};

export default function StronaDlaJdgPage() {
  return (
    <StronaOferty o={OFERTA} formularzGora={false}>
      <StronaJdg />
    </StronaOferty>
  );
}
