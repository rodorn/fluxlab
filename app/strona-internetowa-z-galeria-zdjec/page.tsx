import type { Metadata } from "next";
import StronaOferty, { type Oferta } from "@/components/StronaOferty";
import GaleriaZdjec from "@/components/GaleriaZdjec";

const HREF = "/strona-internetowa-z-galeria-zdjec";
const TYTUL =
  "Strona internetowa z galerią zdjęć, szybka na telefonie | Fluxlab";
const OPIS =
  "Wybierz swoje zdjęcia i zobacz galerię na telefonie oraz ile ważą po zmniejszeniu. Strona z galerią do 5 podstron w 2 dni za 1 050 zł netto.";

export const metadata: Metadata = {
  title: TYTUL,
  description: OPIS,
  alternates: { canonical: HREF },
  openGraph: {
    title: TYTUL,
    description: OPIS,
    locale: "pl_PL",
    type: "website",
    images: [`/og?t=${encodeURIComponent("Strona z galerią zdjęć")}`],
  },
};

const OFERTA: Oferta = {
  href: HREF,
  okruszek: "Strona z galerią zdjęć",
  etykieta: "Galeria realizacji",
  h1: "Strona internetowa z galerią zdjęć",
  wstep:
    "Zdjęcia realizacji sprzedają lepiej niż opis, ale tylko gdy otwierają się od razu. Wybierz swoje zdjęcia: pokażemy, jak wyglądają w galerii na telefonie i ile szybciej się ładują po zmniejszeniu.",
  opis: OPIS,
  usluga: "Strona internetowa z galerią zdjęć",
  cena: "1050",
  karty: [
    {
      t: "Strona z galerią w 2 dni",
      liczba: "1 050 zł",
      o: "Do 5 podstron, galeria realizacji, oferta i formularz kontaktu. Hosting w cenie wdrożenia.",
      href: "/strona-internetowa-w-2-dni",
    },
    {
      t: "Jedna strona z galerią",
      liczba: "490 zł",
      o: "Wizytówka one page do 7 sekcji, z galerią zdjęć jako jedną z nich.",
      href: "/strona-one-page",
    },
  ],
  wCenie: [
    [
      "Zdjęcia zmniejszone",
      "Każde zdjęcie dostajemy w pełnej jakości i zapisujemy w WebP w kilku rozmiarach. Telefon pobiera tylko ten, który mu wystarczy.",
    ],
    [
      "Powiększanie i przewijanie",
      "Zdjęcie otwiera się na cały ekran, a kolejne przewija się palcem. Galeria ładuje się dopiero, gdy klient do niej dojdzie.",
    ],
    [
      "Opisy pod Google",
      "Każde zdjęcie ma opis z nazwą usługi i miejscowością, więc pojawia się też w Grafice Google.",
    ],
  ],
  faq: [
    {
      q: "Ile zdjęć zmieści się w galerii?",
      a: "Zwykle 20–40 zdjęć podzielonych na kategorie, np. kuchnie, łazienki, elewacje. Przy większej liczbie ustalamy to przy wycenie.",
    },
    {
      q: "Czy duże zdjęcia spowolnią stronę?",
      a: "Nie. Zdjęcie z telefonu waży 3–5 MB, a na stronie ok. 150–300 kB. Galeria wczytuje zdjęcia dopiero przy przewinięciu.",
    },
    {
      q: "Czy sam dodam nowe zdjęcia?",
      a: "Strona za 1 050 zł nie ma panelu. Nowe zdjęcia dodajemy w ramach opieki od 300 zł miesięcznie.",
    },
    {
      q: "Co, jeśli zdjęcia są słabej jakości?",
      a: "Poprawiamy kadr, jasność i kolory. Gdy zdjęcia nie nadają się na stronę, mówimy o tym przed startem.",
    },
  ],
  form: {
    id: "strona_galeria",
    heading: "Zamów stronę z galerią",
    intro:
      "Napisz, czym się zajmujesz i ile masz zdjęć realizacji. Odpiszemy z terminem startu, codziennie w godz. 11–24.",
  },
};

export default function StronaZGaleriaPage() {
  return (
    <StronaOferty o={OFERTA}>
      <GaleriaZdjec />
    </StronaOferty>
  );
}
