import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";
import KalkulatorAutomatyzacji from "@/components/KalkulatorAutomatyzacji";

export const metadata: Metadata = {
  title: "Wdrożenie n8n: ile kosztuje? Od 790 zł, licencja 0 zł",
  description:
    "Wdrożenie n8n: licencja 0 zł, serwer 30 do 90 zł miesięcznie, praca od 790 zł za przepływ, opieka 190 zł miesięcznie. Policz koszt w kalkulatorze.",
  alternates: { canonical: "/wdrozenie-n8n-cena" },
  openGraph: {
    title: "Ile kosztuje n8n? Wdrożenie i cena | Fluxlab",
    description:
      "Licencja, serwer, praca i opieka rozbite na osobne pozycje, z widełkami. Bez zapytania ofertowego, żeby poznać rząd wielkości.",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, koszt wdrożenia n8n",
      },
    ],
  },
};

export default function WdrozenieN8nCena() {
  return (
    <>
      <ProductLanding
        krotkiZawsze={{
          naglowek: "Zapytaj o wdrożenie n8n",
          opis: "Co dziś robisz ręcznie?",
          przycisk: "Wyślij, odpiszemy z ceną",
          kanal: true,
          bezTelefonu: true,
        }}
        slug="wdrozenie-n8n-cena"
        breadcrumb="Wdrożenie n8n, cena"
        eyebrow="n8n"
        h1="n8n cena: ile kosztuje wdrożenie"
        lead="Cena n8n to cztery pozycje: licencja, serwer, praca i opieka. Każdą podajemy z widełkami, żeby budżet dało się oszacować bez zapytania ofertowego."
        ctaLabel="Policz swój koszt"
        ctaNote="Kalkulator niżej, bez rejestracji"
        tool={<KalkulatorAutomatyzacji />}
        checks={[
          {
            title: "Licencja: 0 zł na własnym serwerze",
            desc: "n8n Community jest darmowy także komercyjnie. Chmura n8n kosztuje od 20 euro miesięcznie (n8n.io, wrzesień 2026).",
          },
          {
            title: "Serwer: 30 do 90 zł miesięcznie",
            desc: "Zwykle wystarczy najmniejszy VPS z 2 GB pamięci. To koszt hostingu, nie nasz.",
          },
          {
            title: "Praca: od 790 zł za przepływ",
            desc: "Prosty przepływ to 790 do 1 500 zł, rozbudowany 1 500 do 3 500 zł. Komplet startowy z trzema przepływami: 2 400 zł.",
          },
          {
            title: "Opieka: 190 zł miesięcznie albo zero",
            desc: "Aktualizacje, alerty i poprawki po zmianach API. Nieobowiązkowa, bo dostajesz serwer i całą konfigurację.",
          },
          {
            title: "Kiedy się nie opłaca",
            desc: "Przy jednym prostym scenariuszu wystarczy darmowy plan Zapiera albo Make. n8n wygrywa przy dużym ruchu albo gdy dane muszą zostać u ciebie.",
          },
        ]}
        pricing={[
          {
            name: "Pojedynczy przepływ",
            price: "790 zł",
            kup: "n8n-przeplyw",
            desc: "Jedna uciążliwość rozwiązana na stałe.",
            features: [
              "przepływ od zdarzenia do zapisu",
              "obsługa błędów i powiadomienie",
              "przekazanie pliku, bez zamknięcia u nas",
            ],
          },
          {
            name: "Komplet startowy",
            price: "2 400 zł",
            desc: "Serwer, trzy przepływy i monitoring.",
            features: [
              "n8n na Twoim serwerze z kopiami zapasowymi",
              "trzy przepływy uzgodnione po rozmowie",
              "alert, gdy przepływ przestanie działać",
              "pierwszy miesiąc opieki w cenie",
            ],
            featured: true,
          },
          {
            name: "Opieka",
            price: "190 zł / mc",
            kup: "n8n-opieka",
            desc: "Gdy nie chcesz tego pilnować sam.",
            features: [
              "aktualizacje n8n i serwera",
              "poprawki po zmianach API",
              "rezygnacja w dowolnym dniu",
            ],
          },
        ]}
        faq={[
          {
            q: "Czy n8n jest darmowy?",
            a: "Wersja na własnym serwerze tak, także do użytku komercyjnego. Płacisz za serwer i za pracę.",
          },
          {
            q: "Ile trwa wdrożenie?",
            a: "Pojedynczy przepływ to dwa, trzy dni robocze od otrzymania dostępów. Komplet startowy: jeden do dwóch tygodni.",
          },
          {
            q: "Czym przepływ za 790 zł różni się od pierwszego kroku automatyzacji?",
            a: "Przepływ wyceniamy za jeden scenariusz w n8n: prosty 790 do 1 500 zł, rozbudowany 1 500 do 3 500 zł. Pierwszy krok automatyzacji to pakiet z diagnozą procesu przed wyceną: jeden etap za 900, 1 200 albo 1 500 zł netto, gotowy w 5 dni, diagnoza 0 zł.",
          },
          {
            q: "Co, jeśli zechcemy to przenieść gdzie indziej?",
            a: "Przepływy to pliki, które dostajesz razem z dostępem do serwera. Możesz je prowadzić sam albo oddać komuś innemu.",
          },
          {
            q: "Czym to się różni od Zapiera i Make?",
            a: "Zapier i Make liczą każdy krok, więc rachunek rośnie z ruchem. n8n na własnym serwerze ma koszt stały.",
          },
        ]}
        formId="wycena_n8n"
        formHeading="Opisz proces, odeślemy widełki"
        formIntro="Napisz, co dziś robisz ręcznie i co ma się stać na końcu. Odeślemy widełki."
        submitLabel="Sprawdź koszt wdrożenia"
        microCopy="Odpisujemy codziennie w godz. 11–24. Bez rozmowy telefonicznej, jeśli nie chcesz."
        serviceName="Wdrożenie n8n"
        serviceDesc="Postawienie n8n na własnym serwerze i zbudowanie przepływów automatyzujących obsługę leadów, synchronizację danych i raportowanie."
        serviceType="Automatyzacja procesów biznesowych"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Darmowy kalkulator kosztu Zapiera i Make wobec n8n",
            url: "https://fluxlab.pl/wdrozenie-n8n-cena",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Dowolna przeglądarka",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "PLN",
            },
            provider: { "@type": "Organization", name: "Fluxlab" },
          }),
        }}
      />
    </>
  );
}
