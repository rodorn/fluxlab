import type { Metadata } from "next";
import GeneratorBaneru from "@/components/GeneratorBaneru";
import ProductLanding from "@/components/ProductLanding";

export const metadata: Metadata = {
  title: "Baner cookies i Consent Mode v2, 29 zł/mies. | Fluxlab",
  description:
    "Lekki baner zgody na cookies: Consent Mode v2, blokowanie Google Analytics i pikseli do czasu zgody, równorzędne przyciski. Poniżej 4 KB, bez limitu odsłon, 29 zł netto miesięcznie.",
  alternates: { canonical: "/baner-cookies" },
  openGraph: {
    title: "Baner cookies i Consent Mode v2, 29 zł/mies. | Fluxlab",
    description:
      "Baner zgody poniżej 4 KB z Consent Mode v2 i blokowaniem skryptów do czasu zgody. Ustawiasz wygląd w podglądzie i wklejasz jeden kod.",
    locale: "pl_PL",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Fluxlab, baner cookies" }],
  },
};

export default function Page() {
  return (
    <ProductLanding
      slug="baner-cookies"
      breadcrumb="Baner cookies"
      eyebrow="Zgody na stronie"
      typ="usluga"
      tool={<GeneratorBaneru />}
      h1="Baner cookies z Consent Mode v2, który nie spowalnia strony"
      lead="Skrypt poniżej 4 KB zamiast kilkudziesięciu. Google Analytics, Google Ads i piksele czekają na zgodę, przyciski „Akceptuję” i „Odrzucam” wyglądają tak samo, a cena nie zależy od liczby odsłon. Wygląd ustawiasz poniżej i od razu widzisz efekt."
      ctaLabel="Ustaw swój baner"
      ctaNote="29 zł netto miesięcznie, 14 dni za darmo"
      checks={[
        {
          title: "Consent Mode v2 z odmową domyślną",
          desc: "Przed wyborem ad_storage, analytics_storage, ad_user_data i ad_personalization mają wartość denied. Po zgodzie baner wysyła aktualizację do Google, więc tagi Google działają w trybie zgodnym z wymogami.",
        },
        {
          title: "Skrypty czekają na zgodę",
          desc: "Skrypt oznaczony data-fl-zgoda uruchamia się dopiero po zgodzie na swoją kategorię: statystyki albo marketing. Bez zgody Meta Pixel czy Hotjar nie ruszają.",
        },
        {
          title: "Równorzędne przyciski",
          desc: "„Akceptuję wszystkie” i „Odrzucam wszystkie” są tej samej wielkości i koloru, bo odrzucenie ukryte w ustawieniach to częsty zarzut przy kontroli. Odmowa niczego na stronie nie blokuje.",
        },
        {
          title: "Poniżej 4 KB, bez styli strony",
          desc: "Jeden plik bez bibliotek, wczytywany bez zewnętrznych zapytań poza sprawdzeniem subskrypcji raz na dobę. Wygląd siedzi w osobnej warstwie (Shadow DOM), więc nie psuje się od CSS motywu.",
        },
        {
          title: "Zmiana wyboru w każdej chwili",
          desc: "Link „Ustawienia cookies” w stopce (atrybut data-fl-cookies-otworz) otwiera baner ponownie. Wybór ważny jest 12 miesięcy, potem baner pyta jeszcze raz.",
        },
        {
          title: "Czego baner nie robi",
          desc: "Nie skanuje strony i nie tworzy polityki cookies. Tabelę narzędzi z dostawcami przygotujemy osobno ze skanu strony (/polityka-cookies), a to, czy każdy skrypt jest oznaczony, sprawdzisz w raporcie z /kontrola-banera-cookies.",
        },
      ]}
      pricing={[
        {
          name: "Baner cookies",
          price: "29 zł/mies.",
          kup: "lead-cookies",
          desc: "Netto. Skrypt, aktualizacje i pomoc przy wdrożeniu w cenie. 14 dni za darmo.",
          features: [
            "Consent Mode v2 z odmową domyślną",
            "blokowanie skryptów do czasu zgody",
            "bez limitu odsłon i podstron",
            "jeden kod do WordPressa, Wix, Webflow i każdej strony",
          ],
          featured: true,
        },
      ]}
      faq={[
        {
          q: "Jak dodać baner do strony?",
          a: "Po zakupie dostajesz mailem kod z Twoim tokenem. Wklejasz go jako pierwszy skrypt w sekcji head, przed Google Analytics, bez atrybutów async i defer. W WordPressie możesz użyć wtyczki do wstawiania kodu w nagłówku.",
        },
        {
          q: "Czy to zastępuje Cookiebota?",
          a: "Dla typowej strony firmowej tak: baner, Consent Mode v2 i blokowanie skryptów. Cookiebot ma ponadto automatyczny skan i archiwum zgód, a tego nie obiecujemy. Skan robimy osobno, a archiwum zgód nie jest częścią tej usługi.",
        },
        {
          q: "Czy jest zgodny z prawem?",
          a: "Spełnia techniczne wymogi: zgoda przed zapisem cookies analitycznych i reklamowych, równorzędne przyciski, możliwość wycofania. Ostateczna zgodność zależy też od treści polityki prywatności i od tego, czy oznaczysz wszystkie skrypty. Nie jest to porada prawna.",
        },
        {
          q: "Co się dzieje po rezygnacji?",
          a: "Po anulowaniu subskrypcji baner przestaje się wyświetlać, a oznaczone skrypty zostają zablokowane, więc strona nie zbiera danych bez zgody. Zdejmij wtedy kod ze strony albo podmień na inny baner.",
        },
        {
          q: "Jak zrezygnować?",
          a: "W dowolnym dniu w portalu płatności, link jest w potwierdzeniu płatności. Za niewykorzystane dni zwracamy pieniądze.",
        },
      ]}
      formId="order_baner_cookies"
      formHeading="Masz pytanie przed zakupem?"
      formIntro="Napisz, a odpowiemy w ciągu dnia roboczego."
      submitLabel="Wyślij pytanie"
      microCopy="Rezygnacja w dowolnym dniu, płacisz za dni korzystania."
      serviceName="Baner cookies i Consent Mode v2"
      serviceDesc="Lekki baner zgody na cookies z Consent Mode v2 i blokowaniem skryptów do czasu zgody. 29 zł netto miesięcznie."
      serviceType="Baner cookies"
    />
  );
}
