import type { Metadata } from "next";
import Link from "next/link";
import ProductLanding from "@/components/ProductLanding";
import EDoreczeniaCheck from "@/components/EDoreczeniaCheck";
import { PODMIOTY } from "@/lib/terminy-e-doreczen";

export const metadata: Metadata = {
  title: "Od kiedy e-Doręczenia? Sprawdź termin swojej firmy | Fluxlab",
  description:
    "Od kiedy firma musi mieć adres do e-Doręczeń: spółka od 1.04.2025, JDG z CEIDG sprzed 2025 od 1.10.2026. Termin i odpis po KRS w 10 sekund.",
  alternates: { canonical: "/e-doreczenia-integracja" },
  openGraph: {
    title:
      "Od kiedy Twoja firma musi mieć adres do e-Doręczeń? Sprawdzenie w jednym kliknięciu",
    images: [
      "/og?t=Od%20kiedy%20Twoja%20firma%20musi%20mie%C4%87%20adres%20do%20e-Dor%C4%99cze%C5%84%3F%20Sprawdzenie%20w%20jednym%20klikni%C4%99ciu",
    ],
    description:
      "Wybierasz formę działalności, a wynik pokazuje termin obowiązku, ile dni zostało albo minęło i co zrobić dalej. Firmy z CEIDG wpisane przed 2025 mają obowiązek od 1 października 2026. Bez rejestracji.",
    locale: "pl_PL",
    type: "website",
  },
};

export default function EDoreczeniaIntegracja() {
  return (
    <ProductLanding
      slug="e-doreczenia-integracja"
      tool={
        <>
          <EDoreczeniaCheck />
          <section className="mt-10 max-w-3xl">
            <h2 className="h2-sekcji">
              Spółka z KRS bez adresu do e-Doręczeń: co to znaczy i jak{" "}
              <Link
                href="/strefa-wiedzy/czy-firma-ma-adres-do-e-doreczen"
                className="text-accent hover:underline"
              >
                sprawdzić
              </Link>
            </h2>
            <div className="mt-4 space-y-4 text-gray-600 dark:text-gray-300">
              <p>
                Spółka wpisana do KRS przed 2025 rokiem musi mieć adres od 1
                kwietnia 2025, później wpisana od dnia wpisu. Adres widać w
                odpisie KRS, w dziale 1. Gdy go tam nie ma, spółka adresu nie ma
                albo nie aktywowała skrzynki.
              </p>
              <p>
                5 października 2026 sprawdziliśmy tak 119 spółek: 27 z nich
                nadal nie ma adresu w bazie. Wpisz numer KRS w narzędziu
                powyżej, w trybie „Spółka: po numerze KRS”, a pokażemy, czy
                adres jest w odpisie.
              </p>
            </div>
          </section>
        </>
      }
      breadcrumb="Integracja z e-Doręczeniami"
      eyebrow="e-Doręczenia"
      h1="Integracja z e-Doręczeniami"
      lead="Skrzynka do e-Doręczeń jest obowiązkowa, ale nie musisz obsługiwać jej ręcznie w osobnym panelu. Spinamy ją z Twoim systemem: pisma i dowody doręczenia trafiają tam, gdzie pracujesz."
      ctaLabel="Sprawdź swój termin"
      ctaNote="Dwa kliknięcia, bez wpisywania czegokolwiek"
      krotkiZawsze={{
        naglowek: "Pisma z e-Doręczeń w Twoim systemie, 1 490 zł netto",
        opis: "Jaki system i ile pism miesięcznie?",
        przycisk: "Wyślij, odpiszemy z ceną",
        kanal: true,
        bezTelefonu: true,
      }}
      powiazane={[
        {
          przed: "Przed wpisaniem kontrahenta do systemu:",
          kotwica: "darmowe sprawdzenie NIP w wykazie VAT",
          href: "/sprawdzenie-nip",
          po: ".",
        },
      ]}
      checks={[
        {
          title: "Otwarty klient tego API, do obejrzenia przed decyzją",
          desc: "Kod leży publicznie na github.com/rodorn/edoreczenia-klient, na licencji MIT. Możesz go ocenić sami albo dać swojemu programiście.",
        },
        {
          title: "Pobieramy dowody doręczenia, nie tylko pisma",
          desc: "Dowody są osobnym zasobem. Bez nich integracja nie ma wartości dowodowej, a to jedyny powód, dla którego się ją robi.",
        },
        {
          title: "Pisma trafiają tam, gdzie już pracujesz",
          desc: (
            <>
              Do obiegu dokumentów, CRM, skrzynki albo{" "}
              <Link
                href="/automatyzacja-dla-biur-rachunkowych"
                className="text-accent hover:underline"
              >
                programu księgowego biura
              </Link>
              . Bez kolejnego panelu do sprawdzania.
            </>
          ),
        },
        {
          title: "Kiedy to się nie opłaca",
          desc: "Przy kilku pismach rocznie panel w zupełności wystarczy. Integracja ma sens, gdy ktoś pisma przepisuje albo pilnuje terminów od doręczenia.",
        },
      ]}
      pricing={[
        {
          name: "Rozpoznanie",
          price: "0 zł",
          href: "#zamow",
          cta: "Zapytaj o swój system",
          desc: "Zanim cokolwiek zlecisz.",
          features: [
            "Czy i czym da się spiąć Twój system",
            "Przy jakiej liczbie pism to się zwraca",
          ],
        },
        {
          name: "Odbiór pism",
          price: "1 490 zł",
          desc: "Pisma przychodzą do Twojego systemu.",
          features: [
            "Pisma i dowody doręczenia w Twoim systemie",
            "Powiadomienie o nowym piśmie",
            "Pierwszy miesiąc opieki w cenie",
            "Kod i dostępy zostają u ciebie",
          ],
          featured: true,
        },
        {
          name: "Instalacja w infrastrukturze firmy",
          price: "Wycena indywidualna",
          desc: "Po bezpłatnej diagnozie.",
          features: [
            "Serwer po Twojej stronie",
            "Przegląd bezpieczeństwa i dokumenty do oceny dostawcy",
            "Logowanie firmowe (SSO)",
            "Tysiące pism miesięcznie",
            "Utrzymanie z czasem reakcji",
          ],
          cta: "Umów diagnozę",
        },
      ]}
      faq={[
        {
          q: "Od kiedy firma musi mieć adres do e-Doręczeń?",
          a: PODMIOTY.map((p) => p.opis).join(" "),
          linki: [
            {
              fraza: "Przedsiębiorcy wpisani do CEIDG do 31 grudnia 2024",
              href: "/strefa-wiedzy/e-doreczenia-adres-prywatny-i-firmowy",
            },
          ],
        },
        {
          q: "Ile kosztuje adres do e-Doręczeń i co grozi za jego brak?",
          a: "Adres jest bezpłatny, wniosek składa się przez Biznes.gov.pl. Kary pieniężnej za brak nie ma. Ryzyko jest inne: pismo z urzędu nieodebrane w ciągu 14 dni uznaje się za doręczone.",
        },
        {
          q: "Po co komuś integracja, skoro jest panel dostawcy?",
          a: "Przy kilku pismach rocznie po nic. Ma sens, gdy ktoś codziennie loguje się do panelu, przepisuje z niego dane albo pilnuje terminów liczonych od doręczenia.",
        },
        {
          q: "Czy dane pism wychodzą poza naszą firmę?",
          a: "Nie muszą. Integrację stawiamy na Twoim serwerze i pisma idą tylko między usługą a Twoim systemem.",
        },
      ]}
      formId="edoreczenia"
      formHeading="Napisz, z jakiego systemu korzystasz"
      formIntro="Nazwa systemu i liczba pism miesięcznie wystarczą. Odpiszemy, czy integracja ma sens, czy panel wystarczy."
      submitLabel="Wyślij opis i sprawdź cenę"
      microCopy="Ustalenia prowadzimy mailowo. Telefon, jeśli tak ci wygodniej."
      serviceName="Integracja z e-Doręczeniami"
      serviceDesc="Spięcie skrzynki do doręczeń elektronicznych z systemem obiegu dokumentów, CRM albo inną aplikacją: odbiór pism i pobieranie dowodów doręczenia."
      serviceType="Integracja systemów informatycznych"
    />
  );
}
