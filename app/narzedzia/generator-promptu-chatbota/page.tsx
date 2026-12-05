import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";
import GeneratorPromptuChatbota from "@/components/GeneratorPromptuChatbota";

const OPIS =
  "Wpisz dane firmy, a dostaniesz gotowy prompt systemowy dla czatu AI: rola, zasady, eskalacja, odmowy, RODO i przykłady. Z listą kontrolną braków.";

export const metadata: Metadata = {
  title: "Generator promptu dla chatbota firmowego za darmo | Fluxlab",
  description: OPIS,
  alternates: { canonical: "/narzedzia/generator-promptu-chatbota" },
  openGraph: {
    title: "Generator promptu dla chatbota firmowego za darmo | Fluxlab",
    description: OPIS,
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, generator promptu dla chatbota",
      },
    ],
  },
};

export default function Page() {
  return (
    <ProductLanding
      slug="narzedzia/generator-promptu-chatbota"
      typ="narzedzie"
      tool={<GeneratorPromptuChatbota />}
      breadcrumb="Generator promptu dla chatbota"
      eyebrow="Chatbot w firmie"
      h1="Prompt dla chatbota firmowego, który wie, kiedy oddać rozmowę człowiekowi"
      lead="Wpisujesz dane firmy, zakres, granice i warunki przekazania do człowieka. Dostajesz gotowy prompt systemowy z rolą, zasadami, formatem odpowiedzi, odmowami, ochroną danych i przykładowymi dialogami. Lista kontrolna pokazuje, czego brakuje, zanim bot trafi do klientów."
      ctaLabel="Zbuduj prompt"
      ctaNote="Za darmo, bez rejestracji. Dane zostają w przeglądarce."
      checks={[
        {
          title: "Eskalacja do człowieka",
          desc: "Sprawdzamy, czy są warunki przekazania rozmowy, kontakt i godziny pracy. Bez nich bot w trudnej sprawie improwizuje.",
        },
        {
          title: "Granice odpowiedzi",
          desc: "Lista tego, czego bot nie robi: ceny spoza bazy, porady prawne, obietnice, decyzje o reklamacjach. Każda pozycja trafia do sekcji odmów.",
        },
        {
          title: "Dane, których bot nie zbiera",
          desc: "PESEL, numery kart, dane o zdrowiu. Prompt mówi botowi, jak zareagować, gdy klient wpisze je sam.",
        },
        {
          title: "Luki w opisie firmy",
          desc: "Brakujące pola zostają w prompcie jako oznaczone miejsca do uzupełnienia, a wskaźnik kompletności pokazuje, ile jeszcze brakuje.",
        },
      ]}
      powiazane={[
        {
          przed: "Gotowy prompt trzeba jeszcze sprawdzić na rzeczywistych pytaniach: zobacz ",
          kotwica: "audyt chatbota",
          href: "/audyt-chatbota",
          po: ".",
        },
        {
          przed: "Jeśli czatu jeszcze nie masz, ",
          kotwica: "czat AI na stronę",
          href: "/czat-ai-na-strone",
          po: " wdrażamy z takim promptem od początku.",
        },
      ]}
      pricing={[
        {
          name: "Generator promptu",
          price: "0 zł",
          desc: "Dla każdej firmy, bez limitu użycia.",
          features: [
            "prompt z dziewięcioma sekcjami do skopiowania",
            "lista kontrolna z wykrywaniem braków",
            "link do formularza z zapisanym stanem",
            "wydruk i zapis do PDF",
          ],
          featured: true,
        },
      ]}
      faq={[
        {
          q: "Gdzie wkleić gotowy prompt?",
          a: "W pole instrukcji systemowej platformy czatu: w narzędziach typu GPT, w Claude, w kreatorach chatbotów na stronę. Sekcję „Baza wiedzy” na końcu uzupełnij cennikiem, FAQ i zasadami zwrotów.",
        },
        {
          q: "Czy prompt gwarantuje, że bot nie pomyli się w odpowiedzi?",
          a: "Nie. Prompt ogranicza ryzyko, ale nie zastępuje testów. Przed uruchomieniem sprawdź bota na kilkunastu trudnych pytaniach: o cenę spoza bazy, o reklamację, o dane osobowe.",
        },
        {
          q: "Co oznacza wskaźnik kompletności?",
          a: "To liczba punktów za wypełnione elementy: nazwa firmy, opis oferty, granice, eskalacja, kontakt, godziny i lista danych, których bot nie zbiera. Mierzy kompletność formularza, nie jakość samego tekstu.",
        },
        {
          q: "Czy dane z formularza są gdzieś zapisywane?",
          a: "Nie. Prompt składa się w przeglądarce. Jeśli skopiujesz link do formularza, stan jest zapisany w jego adresie, więc uważaj, komu go wysyłasz.",
        },
        {
          q: "Czy prompt wystarczy do zgodności z RODO?",
          a: "Nie. Sekcja o ochronie danych ogranicza to, co bot zbiera i jak reaguje na dane wrażliwe. Podstawa prawna, informacja o przetwarzaniu i umowa z dostawcą narzędzia AI to osobne sprawy.",
        },
      ]}
      formId="tool_generator_promptu_chatbota"
      formHeading="Chcesz chatbota, który naprawdę obsłuży klientów?"
      formIntro="Napisz, jakie pytania klientów powtarzają się najczęściej i na jakim kanale ich obsługujecie. Zaproponujemy zakres bota i sposób wdrożenia."
      submitLabel="Wyślij zapytanie"
      microCopy="Generator zostaje darmowy niezależnie od tego, czy odpiszesz."
      serviceName="Generator promptu dla chatbota firmowego"
      serviceDesc="Darmowe narzędzie: formularz składa prompt systemowy dla czatu AI z rolą, zasadami, eskalacją, odmowami i ochroną danych oraz listą kontrolną braków."
      serviceType="Generator promptu"
    />
  );
}
