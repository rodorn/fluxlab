import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";
import MapaProcesow from "@/components/MapaProcesow";

const TYTUL = "Mapa procesów do automatyzacji: co zautomatyzować najpierw | Fluxlab";
const OPIS =
  "Dodaj procesy firmy, a narzędzie oceni opłacalność i łatwość wdrożenia, ułoży je na macierzy i poda kolejność oraz oszczędność w godzinach i złotych.";

export const metadata: Metadata = {
  title: TYTUL,
  description: OPIS,
  alternates: { canonical: "/narzedzia/mapa-procesow" },
  openGraph: {
    title: TYTUL,
    description: OPIS,
    locale: "pl_PL",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Fluxlab, mapa procesów do automatyzacji" }],
  },
};

export default function Page() {
  return (
    <ProductLanding
      typ="narzedzie"
      slug="narzedzia/mapa-procesow"
      tool={<MapaProcesow />}
      breadcrumb="Mapa procesów"
      eyebrow="Automatyzacja"
      h1="Mapa procesów: od czego zacząć automatyzację w firmie"
      lead="Wpisujesz procesy, które ktoś w firmie robi ręcznie: ile razy w miesiącu, ile minut, ilu osobom, ile błędów i w ilu systemach. Dostajesz macierz opłacalności i łatwości, kolejność wdrożeń oraz oszczędność w godzinach i złotych."
      ctaLabel="Zbuduj mapę"
      ctaNote="Za darmo, bez rejestracji i bez maila"
      checks={[
        {
          title: "Opłacalność",
          desc: "Ile godzin miesięcznie zabiera proces razem z poprawianiem błędów i ile z tego zdejmie automat, przeliczone na złotówki według Twojego kosztu godziny.",
        },
        {
          title: "Łatwość wdrożenia",
          desc: "Im więcej systemów, osób i wyjątków w regułach, tym trudniej zautomatyzować proces. Odejmujemy za to punkty według jawnych zasad.",
        },
        {
          title: "Kolejność, nie tylko ranking",
          desc: "Procesy są w czterech ćwiartkach: zacznij tu, duże ale trudne, drobiazgi i zostaw ręcznie. Pierwsza fala to te, które dają dużo i są proste.",
        },
        {
          title: "Przesuwanie punktów",
          desc: "Przeciągnij punkt, żeby sprawdzić, co by było, gdyby proces dało się uprościć. Dane procesu zostają bez zmian.",
        },
      ]}
      powiazane={[
        {
          przed: "Gdy znasz już kolejność, sprawdź ",
          kotwica: "ile zwróci się wdrożenie i kiedy",
          href: "/narzedzia/koszt-recznej-pracy",
          po: ".",
        },
        {
          przed: "Jak wygląda sama praca: ",
          kotwica: "automatyzacja procesów biznesowych",
          href: "/automatyzacja-procesow-biznesowych",
          po: ".",
        },
      ]}
      pricing={[
        {
          name: "Mapa procesów",
          price: "0 zł",
          desc: "Dla każdej firmy, bez limitu procesów w jednej mapie.",
          features: [
            "macierz opłacalności i łatwości",
            "kolejność wdrożeń",
            "oszczędność w godzinach i złotych",
            "wydruk do PDF i link z Twoimi danymi",
          ],
          featured: true,
        },
      ]}
      faq={[
        {
          q: "Jakie procesy wpisać?",
          a: "Czynności powtarzane co tydzień lub częściej, przy których ktoś przepisuje dane, przesyła pliki albo klika to samo w kilku programach: faktury, zapytania ofertowe, raporty, przypomnienia o płatnościach, onboarding klienta.",
        },
        {
          q: "Co znaczy niska łatwość?",
          a: "Proces dotyka wielu systemów, robi go wiele osób na swój sposób albo decyzje zależą od człowieka. Taki proces da się zautomatyzować, ale najpierw warto ujednolicić zasady, bo inaczej automat powieli bałagan.",
        },
        {
          q: "Skąd wynik w złotych?",
          a: "Z liczby wykonań, minut, błędów i kosztu godziny, który wpisujesz w założeniach. Domyślne 60 zł za godzinę i 80 procent zdejmowanego czasu to wartości do zmiany, nie dane rynkowe.",
        },
        {
          q: "Dlaczego proces opłacalny jest niżej niż prosty?",
          a: "Kolejność liczymy z obu ocen naraz. Proces z oszczędnością 40 godzin, ale z pięcioma systemami i decyzjami człowieka, rzadko jest dobrym pierwszym wdrożeniem.",
        },
        {
          q: "Czy mogę zapisać mapę?",
          a: "Tak: przyciskiem Kopiuj link z danymi. W adresie są wszystkie procesy i założenia, więc po otwarciu linku mapa wygląda tak samo. Dane nie trafiają na nasz serwer.",
        },
        {
          q: "Co dalej po ułożeniu kolejności?",
          a: "Weź pierwszy proces z pierwszej fali i opisz go: kto zaczyna, jakie dane są potrzebne, kiedy kończy. Taki opis wystarcza do wyceny.",
        },
      ]}
      formId="tool_mapa_procesow"
      formHeading="Chcesz omówić swoją mapę?"
      formIntro="Napisz, który proces wyszedł na pierwszym miejscu i w jakich programach działa. Odpowiemy, jak go zautomatyzować i ile to mniej więcej potrwa."
      submitLabel="Wyślij zapytanie"
      microCopy="Mapa zostaje darmowa niezależnie od tego, czy odpiszesz."
      serviceName="Mapa procesów do automatyzacji"
      serviceDesc="Darmowe narzędzie: macierz opłacalności i łatwości procesów, kolejność wdrożeń i oszczędność w godzinach i złotych."
      serviceType="Analiza procesów do automatyzacji"
    />
  );
}
