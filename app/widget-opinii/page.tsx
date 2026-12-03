import type { Metadata } from "next";
import KonfiguratorOpinii from "@/components/KonfiguratorOpinii";
import ProductLanding from "@/components/ProductLanding";

export const metadata: Metadata = {
  title:
    "Widget opinii na stronę, Google, Facebook, Booksy, 39 zł/mies. | Fluxlab",
  description:
    "Opinie z Google, Facebooka, Booksy, ZnanegoLekarza i innych w jednym widgecie na Twojej stronie. Każda opinia prowadzi do oryginału, średnia z Google odświeża się sama. 39 zł netto miesięcznie.",
  alternates: { canonical: "/widget-opinii" },
  openGraph: {
    title: "Widget opinii na stronę, 39 zł/mies. | Fluxlab",
    description:
      "Klikalne opinie z wielu źródeł, średnia z Google i przycisk „Wystaw opinię”. Ustawiasz wygląd w podglądzie i wklejasz jeden kod.",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, widget opinii na stronę",
      },
    ],
  },
};

export default function Page() {
  return (
    <ProductLanding
      slug="widget-opinii"
      breadcrumb="Widget opinii"
      eyebrow="Zaufanie na stronie"
      typ="usluga"
      tool={<KonfiguratorOpinii tryb="demo" />}
      h1="Opinie klientów z całego internetu w jednym miejscu na Twojej stronie"
      lead="Google, Facebook, Booksy, ZnanyLekarz, Allegro i inne w jednym widgecie. Odwiedzający klika opinię i widzi oryginał, a średnia z Google odświeża się sama. Wygląd ustawiasz poniżej i od razu widzisz efekt."
      ctaLabel="Ustaw swój widget"
      ctaNote="39 zł netto miesięcznie, 14 dni za darmo"
      checks={[
        {
          title: "Opinie z 11 źródeł",
          desc: "Google, Facebook, Booksy, ZnanyLekarz, Trustpilot, Allegro, Ceneo, Oferteo, Fixly, OLX i opinie z maili. Każda ma znak źródła i link do oryginału.",
        },
        {
          title: "Średnia z Google na żywo",
          desc: "Wybierasz swoją wizytówkę, a ocena i liczba opinii aktualizują się same. Przycisk „Wystaw opinię” otwiera formularz oceny w Google.",
        },
        {
          title: "Karuzela, siatka, lista lub plakietka",
          desc: "Kolory, zaokrąglenia, motyw jasny i ciemny, minimalna ocena, kolejność. Zmiany z panelu działają na stronie od razu.",
        },
      ]}
      pricing={[
        {
          name: "Widget opinii",
          price: "39 zł/mies.",
          kup: "lead-widget-opinii",
          desc: "Netto. Widget, panel i odświeżanie oceny z Google w cenie. 14 dni za darmo.",
          features: [
            "do 40 opinii z 11 źródeł, każda klikalna",
            "średnia i liczba opinii z Google odświeżane same",
            "4 układy, kolory i motyw do wyboru",
            "jeden kod do WordPressa, Wix, Webflow i każdej strony",
          ],
          featured: true,
        },
      ]}
      faq={[
        {
          q: "Jak dodać widget do strony?",
          a: "Po zakupie dostajesz mailem kod i link do panelu. Wklejasz go w miejscu, gdzie mają być opinie, na przykład w bloku „Własny HTML” w WordPressie. Widget sam dopasowuje wysokość.",
        },
        {
          q: "Czy opinie z Google wczytują się same?",
          a: "Średnia ocena i liczba opinii z Google odświeżają się same. Google nie udostępnia firmom pełnej listy opinii do wyświetlania, więc wybrane opinie wklejasz w panelu z linkiem do oryginału. Dodanie jednej zajmuje kilkanaście sekund, a kilkanaście naraz wkleisz listą.",
        },
        {
          q: "Czy mogę pokazać tylko dobre opinie?",
          a: "Możesz ustawić minimalną ocenę i kolejność. Każda opinia prowadzi do oryginału, więc odwiedzający może sprawdzić, że jest prawdziwa. Pokazuj opinie prawdziwych klientów, inaczej narażasz się na zarzut wprowadzania w błąd.",
        },
        {
          q: "Czy widget spowalnia stronę?",
          a: "Skrypt waży poniżej 2 KB i ładuje się asynchronicznie, a sam widget wczytuje się w osobnej ramce, więc nie blokuje Twojej strony ani nie miesza się z jej stylami.",
        },
        {
          q: "Jak zrezygnować?",
          a: "W dowolnym dniu w portalu płatności, link jest w potwierdzeniu płatności. Za niewykorzystane dni zwracamy pieniądze, a widget znika ze strony.",
        },
      ]}
      formId="order_widget_opinii"
      formHeading="Masz pytanie przed zakupem?"
      formIntro="Napisz, a odpowiemy w ciągu dnia roboczego."
      submitLabel="Wyślij pytanie"
      microCopy="Rezygnacja w dowolnym dniu, płacisz za dni korzystania."
      serviceName="Widget opinii na stronę"
      serviceDesc="Widget z opiniami klientów z Google, Facebooka, Booksy, ZnanegoLekarza i innych źródeł, z linkami do oryginałów i średnią z Google. 39 zł netto miesięcznie."
      serviceType="Widget opinii"
    />
  );
}
