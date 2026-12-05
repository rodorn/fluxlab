import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";
import NarzedziaIntegratora from "@/components/NarzedziaIntegratora";

const TYTUL = "Narzędzia integratora: cron, JWT, JSON, HMAC | Fluxlab";
const OPIS =
  "Wyjaśnij wyrażenie cron, odczytaj token JWT, sprawdź JSON i podpis HMAC SHA-256 webhooka. Wszystko w przeglądarce, bez wysyłania danych na serwer.";

export const metadata: Metadata = {
  title: TYTUL,
  description: OPIS,
  alternates: { canonical: "/narzedzia/narzedzia-integratora" },
  openGraph: {
    title: TYTUL,
    description: OPIS,
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, narzędzia integratora: cron, JWT, JSON i HMAC",
      },
    ],
  },
};

export default function Page() {
  return (
    <ProductLanding
      slug="narzedzia/narzedzia-integratora"
      typ="narzedzie"
      tool={<NarzedziaIntegratora />}
      breadcrumb="Narzędzia integratora"
      eyebrow="Integracje i automatyzacje"
      h1="Cron, token, JSON i podpis webhooka w jednym miejscu"
      lead="Wklejasz wyrażenie cron, token JWT, JSON albo treść webhooka i od razu widzisz, co z tego wynika: kiedy ruszy zadanie, czy token wygasł, gdzie jest błąd w linii i czy podpis się zgadza. Nic nie opuszcza Twojej przeglądarki."
      ctaLabel="Otwórz narzędzia"
      ctaNote="Za darmo, bez rejestracji, dane zostają w przeglądarce"
      checks={[
        {
          title: "Cron po ludzku i następne uruchomienia",
          desc: "Wyrażenie zamieniamy na zdanie i podajemy pięć najbliższych terminów. Błędne pole jest wskazane z powodem, a kreator składa wyrażenie za Ciebie.",
        },
        {
          title: "Token JWT bez weryfikacji podpisu",
          desc: "Nagłówek i treść w czytelnej postaci, daty iat, nbf i exp jako zwykłe daty oraz oś czasu. Przypominamy, że odczyt nie jest dowodem prawdziwości tokenu.",
        },
        {
          title: "JSON z błędem w linii i kolumnie",
          desc: "Formatowanie, minifikacja i sortowanie kluczy. Gdy JSON jest zepsuty, widzisz miejsce błędu i najczęstszą przyczynę, na przykład przecinek na końcu.",
        },
        {
          title: "Podpis HMAC SHA-256 webhooka",
          desc: "Wyliczamy podpis z sekretu i surowej treści, także w wariancie ze znacznikiem czasu, i porównujemy go z tym z nagłówka (hex, base64, prefiks sha256=).",
        },
        {
          title: "Znaczniki czasu Unix",
          desc: "Sekundy lub milisekundy na datę w UTC, w Warszawie i w Twojej strefie, oraz w drugą stronę.",
        },
      ]}
      pricing={[
        {
          name: "Narzędzia integratora",
          price: "0 zł",
          desc: "Pięć narzędzi, bez limitu użyć.",
          features: [
            "cron, JWT, JSON, HMAC i czas w jednym oknie",
            "obliczenia tylko w przeglądarce",
            "stan zakładki i wyrażenia cron w adresie",
          ],
          featured: true,
        },
        {
          name: "Integracja systemów",
          price: "od 299 zł",
          desc: "Spięcie dwóch systemów przez API lub webhook, jednorazowo.",
          features: [
            "webhooki z weryfikacją podpisu",
            "harmonogramy i ponawianie nieudanych wywołań",
            "wycena po opisie Twoich systemów",
          ],
          href: "/integracje-api",
          cta: "Zobacz integracje API",
        },
      ]}
      faq={[
        {
          q: "Czy mój token lub sekret trafia na serwer?",
          a: "Nie. Dekodowanie, formatowanie i liczenie podpisu odbywa się w przeglądarce. Do adresu strony zapisujemy tylko aktywną zakładkę oraz wyrażenie cron i znacznik czasu. Token, JSON, sekret i treść webhooka nigdy tam nie trafiają.",
        },
        {
          q: "Czy dekoder potwierdza, że token JWT jest prawdziwy?",
          a: "Nie. Pokazujemy zawartość, ale bez klucza nie da się sprawdzić podpisu. Token można odczytać nawet wtedy, gdy ktoś go sfałszował, więc decyzję o dostępie zawsze podejmuje serwer po weryfikacji podpisu.",
        },
        {
          q: "W jakiej strefie czasowej liczone są uruchomienia crona?",
          a: "W strefie Twojej przeglądarki. Serwery zwykle chodzą w UTC, więc zadanie ustawione na 8:00 uruchomi się tam o 9:00 lub 10:00 czasu warszawskiego, zależnie od pory roku. Sprawdź ustawienia swojego harmonogramu.",
        },
        {
          q: "Dlaczego mój podpis HMAC się nie zgadza?",
          a: "Najczęściej dlatego, że treść została zmieniona przed liczeniem: JSON przeformatowany przez framework, inne białe znaki albo inne kodowanie. Podpis liczy się z surowych bajtów żądania. Część dostawców, na przykład Stripe, dodaje do podpisu znacznik czasu i do niego służy osobne pole.",
        },
        {
          q: "Jakie wyrażenia cron są obsługiwane?",
          a: "Standardowe pięć pól: minuta, godzina, dzień miesiąca, miesiąc i dzień tygodnia, z listami, zakresami i krokami. Działają też nazwy dni i miesięcy oraz skróty @daily, @hourly i podobne. Wyrażenia z sekundami lub rokiem nie są obsługiwane.",
        },
      ]}
      formId="tool_narzedzia_integratora"
      formHeading="Masz webhooki lub zadania, które nie działają?"
      formIntro="Napisz, które systemy chcesz połączyć i co dziś się psuje. Zaproponujemy rozwiązanie i podamy cenę."
      submitLabel="Wyślij zapytanie"
      microCopy="Narzędzia zostają darmowe niezależnie od tego, czy odpiszesz."
      serviceName="Integracje systemów, webhooki i harmonogramy"
      serviceDesc="Darmowe narzędzia w przeglądarce: wyjaśnianie wyrażeń cron, dekoder JWT, formatowanie i walidacja JSON, podpis HMAC SHA-256 webhooków oraz konwerter znaczników czasu."
      serviceType="Narzędzia dla integratorów"
    />
  );
}
