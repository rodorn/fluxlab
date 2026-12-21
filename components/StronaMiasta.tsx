import type { Metadata } from "next";
import Link from "next/link";
import StronaOferty, { type Oferta } from "@/components/StronaOferty";
import PodgladWGoogle from "@/components/PodgladWGoogle";
import { MIASTA } from "@/lib/miasta";

const dane = (slug: string) => {
  const m = MIASTA.find((x) => x.slug === slug)!;
  const w = m.wMiescie[0].toLowerCase() + m.wMiescie.slice(1);
  const href = `/projektowanie-stron-internetowych-${m.slug}`;
  const tytul = `Projektowanie stron internetowych ${m.nazwa}, od 1 050 zł | Fluxlab`;
  const opis = `Strony internetowe dla firm ${w}: projekt pod telefon, teksty pod frazy z Twojej dzielnicy, formularz. Do 5 podstron w 2 dni za 1 050 zł netto.`;
  return { m, w, href, tytul, opis };
};

export const MIASTA_W_INDEKSIE = new Set([
  "krakow",
  "wroclaw",
  "lodz",
  "poznan",
  "gdansk",
  "szczecin",
  "bydgoszcz",
  "lublin",
  "bialystok",
  "katowice",
  "gdynia",
]);

export function metaMiasta(slug: string): Metadata {
  const { m, href, tytul, opis } = dane(slug);
  return {
    title: tytul,
    description: opis,
    alternates: { canonical: href },
    ...(MIASTA_W_INDEKSIE.has(slug)
      ? {}
      : { robots: { index: false, follow: true } }),
    openGraph: {
      title: tytul,
      description: opis,
      locale: "pl_PL",
      type: "website",
      images: [
        `/og?t=${encodeURIComponent(`Projektowanie stron internetowych ${m.nazwa}`)}`,
      ],
    },
  };
}

export default function StronaMiasta({ slug }: { slug: string }) {
  const { m, w, href, opis } = dane(slug);
  const o: Oferta = {
    href,
    okruszek: `Strony internetowe ${m.nazwa}`,
    etykieta: `${m.nazwa} i okolice`,
    h1: `Projektowanie stron internetowych ${w} od 1 050 zł netto`,
    wstep: m.wstep,
    opis,
    usluga: `Projektowanie stron internetowych ${m.nazwa}`,
    cena: "1050",
    karty: [
      {
        t: "Strona do 5 podstron",
        liczba: "1 050 zł",
        o: "Projekt, teksty pod frazy lokalne, formularz, mapa dojazdu, hosting w cenie wdrożenia.",
      },
      {
        t: "Większa strona z CMS",
        liczba: "od 3 900 zł",
        o: "Panel do samodzielnej edycji, blog, więcej podstron i usług.",
        href: "/strony-www",
      },
    ],
    wCenie: [
      [
        "Frazy z dzielnicą",
        `Tytuły i opisy pod to, co wpisują klienci: usługa, dzielnica, ${m.nazwa}. Każda usługa na osobnej podstronie.`,
      ],
      [
        "Okolice też",
        `Ludzie z okolic (${m.okolice}) szukają z nazwą swojej miejscowości. Dopisujemy ją tam, gdzie dojeżdżasz.`,
      ],
      [
        "Wizytówka Google i mapa",
        "Dane firmy na stronie zgodne z wizytówką Google, mapa dojazdu i godziny otwarcia.",
      ],
      [
        "Teksty piszemy my",
        "Po 15 minutach rozmowy piszemy opis usług, nagłówki i dane kontaktowe. Formularz wysyła zapytania na maila.",
      ],
    ],
    faq: [
      {
        q: `Ile kosztuje strona internetowa ${w}?`,
        a: `U nas 1 050 zł netto za stronę do 5 podstron, landing od 490 zł, strona z panelem edycji od 3 900 zł. ${m.agencje}`,
      },
      {
        q: `Czy musimy się spotkać ${w}?`,
        a: "Nie. Wystarczy 15 minut rozmowy przez telefon albo wideo. Podgląd strony dostajesz linkiem jeszcze tego samego dnia.",
      },
      {
        q: "Czy strona pomoże mi w Google w mojej dzielnicy?",
        a: "Tak. Piszemy tytuły i opisy pod frazy z dzielnicą, dodajemy mapę i dane zgodne z wizytówką Google. Zgłaszamy stronę do Google w dniu startu.",
      },
      {
        q: "Jak płacę?",
        a: "Przez Useme albo fakturą z góry. Przez Useme pieniądze trafiają do nas dopiero po odbiorze strony.",
      },
    ],
    form: {
      id: `strona_${m.slug}`,
      heading: "Napisz, jaką firmę prowadzisz i w której dzielnicy",
      intro: "Odpiszemy z terminem startu, codziennie w godz. 11–24.",
    },
  };
  return (
    <StronaOferty o={o}>
      <PodgladWGoogle
        miasto={m.nazwa}
        wMiescie={m.wMiescie}
        dzielnice={m.dzielnice}
        przyklad={m.przyklad}
        zdarzenie={m.zdarzenie}
      />
      <section className="container-wide -mt-6 pb-14 md:pb-20">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Strony dla firm z innych miast:{" "}
          {[["warszawa", "Warszawa"], ...MIASTA.map((x) => [x.slug, x.nazwa])]
            .filter(([s]) => s !== m.slug)
            .map(([s, n], i) => (
              <span key={s}>
                {i ? ", " : ""}
                <Link
                  href={`/projektowanie-stron-internetowych-${s}`}
                  className="font-semibold text-accent underline underline-offset-2"
                >
                  {n}
                </Link>
              </span>
            ))}
          .
        </p>
      </section>
    </StronaOferty>
  );
}
