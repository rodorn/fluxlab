"use client";

import { useSciezka } from "@/lib/use-sciezka";
import TrackedCTA from "@/components/TrackedCTA";
import FormularzKrotki from "@/components/FormularzKrotki";
import LandingForm from "@/components/LandingForm";
import OddzwonTelefon from "@/components/OddzwonTelefon";

interface CTAProps {
  naglowek?: string;
  opis?: React.ReactNode;
  etykieta?: string;
  href?: string;
}

/**
 * Jeden końcowy blok CTA dla całej strony. Na /kontakt zamiast bloku
 * renderuje pełny formularz diagnozy (tę stronę wywołuje `<CTA />` bez propsów).
 */
export default function CTA({
  naglowek = "Nie wiesz, od czego zacząć?",
  opis = "Zostaw kontakt i jedno zdanie o sprawie. Odpiszemy, co da się zrobić, za ile i w jakim terminie. Bez zobowiązań.",
  etykieta = "Bezpłatna diagnoza",
  href = "/kontakt",
}: CTAProps = {}) {
  const pathname = useSciezka();
  if (pathname === "/kontakt") return <CTAFormularz />;
  return (
    <section id="formularz" className="scroll-mt-20 py-4 lg:py-7" aria-label="Kontakt">
      <div className="container-wide">
        <div className="cta-koncowe">
          <h2 className="h2-sekcji">{naglowek}</h2>
          <p className="mt-3 text-gray-600 dark:text-gray-300">{opis}</p>
          <FormularzKrotki
            formId="cta_koncowe"
            zawsze
            bezTelefonu
            opisOpcjonalny
            naglowek={
              href === "/kontakt" ? etykieta : "Zapytaj o swój przypadek"
            }
            opisPlaceholder="Czego potrzebujesz?"
            przycisk="Wyślij, odpiszemy z ceną"
          />
          {href !== "/kontakt" && (
            <TrackedCTA
              href={href}
              location="cta_koncowe"
              className="btn-secondary mt-4"
            >
              {etykieta}
            </TrackedCTA>
          )}
        </div>
      </div>
    </section>
  );
}

function CTAFormularz() {
  return (
    <section id="kontakt" className="scroll-mt-16 py-4 lg:py-7">
      <div className="container-wide">
        <LandingForm
          formId="kontakt"
          h1
          heading="Napisz, czego potrzebujesz"
          intro="Odpiszemy mailem z ceną i terminem, codziennie w godz. 11–24, bez rozmowy."
          opis={{
            placeholder: "Jedno zdanie, np. „strona dla firmy budowlanej”",
            podpowiedzi: [
              "Rozmawialiśmy już na Useme",
              "Piszę po mailu od Was",
              "Nowa strona",
              "Sklep internetowy",
              "Automatyzacja",
              "Nie wiem, doradźcie",
            ],
          }}
        />
        <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-gray-600 dark:text-gray-400">
          Wolisz zadzwonić? Odbieramy w godzinach pracy:{" "}
          <a
            href="tel:+48665466565"
            className="font-semibold text-accent hover:underline"
          >
            665 466 565
          </a>
          , ten sam numer na{" "}
          <a
            href="https://wa.me/48665466565?text=Dzie%C5%84%20dobry%2C%20pisz%C4%99%20ze%20strony%20fluxlab.pl.%20"
            target="_blank"
            rel="noopener"
            className="font-semibold text-accent hover:underline"
          >
            WhatsApp
          </a>
          , albo napisz na{" "}
          <a
            href="mailto:pawel@fluxlab.pl"
            className="font-semibold text-accent hover:underline"
          >
            pawel@fluxlab.pl
          </a>
        </p>
        <div className="mx-auto mt-6 max-w-xl">
          <OddzwonTelefon formId="kontakt" />
        </div>
      </div>
    </section>
  );
}
