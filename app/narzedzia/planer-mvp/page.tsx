import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";
import PlanerMvp from "@/components/PlanerMvp";

const OPIS =
  "Wpisz funkcje z wartością i dniami, oznacz Must, Should, Could, Won't, a planer wyliczy zakres MVP w budżecie, harmonogram, widełki kosztu i ryzyka.";

export const metadata: Metadata = {
  title: "Planer MVP: zakres, koszt i harmonogram za darmo | Fluxlab",
  description: OPIS,
  alternates: { canonical: "/narzedzia/planer-mvp" },
  openGraph: {
    title: "Planer MVP: zakres, koszt i harmonogram za darmo | Fluxlab",
    description: OPIS,
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, planer MVP",
      },
    ],
  },
};

export default function Page() {
  return (
    <ProductLanding
      slug="narzedzia/planer-mvp"
      typ="narzedzie"
      tool={<PlanerMvp />}
      breadcrumb="Planer MVP"
      eyebrow="Start produktu"
      h1="Planer MVP: co zbudować najpierw, ile to kosztuje i ile potrwa"
      lead="Wpisujesz funkcje z wartością od 1 do 5 i liczbą dni, oznaczasz je metodą MoSCoW, podajesz zespół, stawkę i budżet. Dostajesz zakres, który mieści się w pieniądzach, harmonogram w tygodniach, widełki kosztu z założeniami, listę rzeczy odłożonych i ryzyka."
      ctaLabel="Zaplanuj MVP"
      ctaNote="Za darmo, bez rejestracji. Dane zostają w przeglądarce."
      checks={[
        {
          title: "Zakres w budżecie",
          desc: "Must wchodzi zawsze. Should i Could dokładamy według stosunku wartości do dni, aż skończy się budżet. Resztę widzisz na liście „nie robimy teraz”.",
        },
        {
          title: "Widełki zamiast jednej kwoty",
          desc: "Koszt ma dolną i górną widełkę z buforem niepewności. Wszystkie założenia, od udziału testów po stawkę, widzisz i zmieniasz.",
        },
        {
          title: "Harmonogram w tygodniach",
          desc: "Oś czasu pokazuje fundament, funkcje rozłożone na osoby z zespołu, testy i bufor, więc widzisz, co się opóźni przy mniejszym zespole.",
        },
        {
          title: "Ryzyka planu",
          desc: "Planer wskazuje m.in. zbyt wiele funkcji Must, duże niepodzielone funkcje, integracje z zewnętrznymi usługami i zespół o jednej osobie.",
        },
      ]}
      pricing={[
        {
          name: "Planer MVP",
          price: "0 zł",
          desc: "Dla każdego zespołu, bez limitu planów.",
          features: [
            "do 40 funkcji z podziałem MoSCoW",
            "zakres dopasowany do budżetu",
            "oś czasu, widełki kosztu i ryzyka",
            "link do planu i wydruk do PDF",
          ],
          featured: true,
        },
      ]}
      faq={[
        {
          q: "Skąd planer zna koszt mojego projektu?",
          a: "Nie zna. Liczy z danych, które wpisujesz: dni na funkcję, stawka i udziały testów, projektu i koordynacji. To szacunek porządkujący decyzję o zakresie, a nie wycena wykonawcy.",
        },
        {
          q: "Czym się różnią Must, Should, Could i Won't?",
          a: "Must to funkcje, bez których produkt nie działa. Should są ważne, ale da się je obejść. Could dokładasz, jeśli starczy budżetu. Won't to rzeczy świadomie odłożone na później.",
        },
        {
          q: "Co oznacza dolna i górna widełka kosztu?",
          a: "Dolna to dni z narzutami na testy, projekt i koordynację. Górna dodaje bufor na niepewność szacunków. Domyślnie zakres dopasowujemy do budżetu według górnej widełki, żeby nie przekroczyć go przy pierwszym opóźnieniu.",
        },
        {
          q: "Czy mogę wysłać plan wykonawcy lub inwestorowi?",
          a: "Tak. Skopiuj link do planu albo podsumowanie tekstowe, albo zapisz stronę jako PDF. Link zawiera stan formularza w adresie, więc uważaj, komu go wysyłasz.",
        },
        {
          q: "Dlaczego funkcja Should nie weszła, a Could weszła?",
          a: "Funkcje dobieramy po kolei według priorytetu, ale pomijamy tę, która się nie mieści. Mniejsza funkcja niższego priorytetu może wypełnić resztę budżetu.",
        },
      ]}
      formId="tool_planer_mvp"
      formHeading="Masz plan MVP i szukasz wykonawcy?"
      formIntro="Wklej listę funkcji i budżet. Odpiszemy, co da się zbudować w tym zakresie i jak zorganizować pracę."
      submitLabel="Wyślij zapytanie"
      microCopy="Planer zostaje darmowy niezależnie od tego, czy odpiszesz."
      serviceName="Planer MVP"
      serviceDesc="Darmowe narzędzie: lista funkcji z podziałem MoSCoW zamieniana na zakres MVP w budżecie, harmonogram w tygodniach, widełki kosztu i ryzyka."
      serviceType="Planer MVP"
    />
  );
}
