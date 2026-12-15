import type { Metadata } from "next";
import GeneratorBaneru from "@/components/GeneratorBaneru";
import ProductLanding from "@/components/ProductLanding";

export const metadata: Metadata = {
  title: "Baner cookies i Consent Mode v2, 29 zł/mies. | Fluxlab",
  description:
    "Lekki baner cookies: Consent Mode v2, blokowanie Google Analytics i pikseli do czasu zgody, równorzędne przyciski. Poniżej 6 KB, 29 zł netto miesięcznie.",
  alternates: { canonical: "/baner-cookies" },
  openGraph: {
    title: "Baner cookies i Consent Mode v2, 29 zł/mies. | Fluxlab",
    description:
      "Baner zgody poniżej 6 KB z Consent Mode v2 i blokowaniem skryptów do czasu zgody. Ustawiasz wygląd w podglądzie i wklejasz jeden kod.",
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
      lead="Skrypt poniżej 6 KB zamiast kilkudziesięciu. Google Analytics, Google Ads i piksele czekają na zgodę, przyciski „Akceptuję” i „Odrzucam” wyglądają tak samo, a cena nie zależy od liczby odsłon. Wygląd ustawiasz poniżej i od razu widzisz efekt."
      podLeadem={
        <>
          Na fluxlab.pl, na takim samym banerze, w 30 dni do 15.12.2026 wybór
          zgody zapisano 302 razy: 59% to „Akceptuję”, 41% to „Odrzucam”.
        </>
      }
      ctaLabel="Ustaw swój baner"
      ctaNote="29 zł netto miesięcznie, 14 dni za darmo"
      checks={[
        {
          title: "Zgoda przed zapisem, Consent Mode v2",
          desc: "Przed wyborem ad_storage, analytics_storage, ad_user_data i ad_personalization mają wartość denied. Skrypt oznaczony data-fl-zgoda uruchamia się dopiero po zgodzie na swoją kategorię, więc Google Analytics, Meta Pixel czy Hotjar nie ruszają bez zgody (art. 399 Prawa komunikacji elektronicznej, art. 6 RODO).",
        },
        {
          title: "Odmowa równie łatwa jak zgoda",
          desc: "„Akceptuję wszystkie” i „Odrzucam wszystkie” są na pierwszej warstwie, tej samej wielkości i koloru. Pola wyboru są domyślnie puste, a odmowa niczego na stronie nie blokuje.",
        },
        {
          title: "Informacja dla odwiedzającego",
          desc: "Baner podaje administratora i link do polityki, a ustawienia szczegółowe pokazują dla każdej kategorii usługi, dostawców, cele i pliki cookies z czasem ich przechowywania (art. 13 RODO).",
        },
        {
          title: "Wycofanie zgody w każdej chwili",
          desc: "Przycisk „Ustawienia cookies” zostaje na stronie po wyborze, a link z atrybutem data-fl-cookies-otworz możesz dodać w stopce. Cofnięcie zgody usuwa cookies analityczne i marketingowe zapisane przez Twoją stronę.",
        },
        {
          title: "Archiwum zgód jako dowód",
          desc: "Każdy wybór trafia do archiwum: losowy identyfikator przeglądarki, wybór, data i godzina, wersja baneru, domena i podstrona, bez adresu IP. W panelu przeglądasz wpisy i pobierasz CSV (art. 7 ust. 1 RODO). Wpisy przechowujemy 3 lata.",
        },
        {
          title: "Ponowne pytanie po zmianie",
          desc: "Wybór ważny jest 12 miesięcy. Gdy dodasz nową usługę albo kategorię, baner pyta jeszcze raz, bo stara zgoda jej nie obejmuje.",
        },
        {
          title: "Polityka cookies i umowa powierzenia",
          desc: "Generator przygotuje gotową politykę cookies z tabelą wybranych usług i informacją o dowodzie zgody. Archiwum prowadzimy na podstawie umowy powierzenia z art. 28 RODO, którą akceptujesz przy zamówieniu.",
        },
        {
          title: "Poniżej 6 KB, bez styli strony",
          desc: "Jeden plik bez bibliotek, a poza nim tylko sprawdzenie subskrypcji raz na dobę i zapis wyboru. Wygląd siedzi w osobnej warstwie (Shadow DOM), więc nie psuje się od CSS motywu.",
        },
        {
          title: "Czego baner nie robi",
          desc: "Nie skanuje strony i sam nie wykrywa skryptów: oznaczasz je ty, a kontrolę sprawdzisz w /kontrola-banera-cookies. Listę usług do polityki wybierasz w generatorze, a politykę z faktycznego skanu strony zrobimy za 49 zł na /polityka-cookies.",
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
            "archiwum zgód z eksportem CSV",
            "generator polityki cookies",
            "umowa powierzenia (art. 28 RODO)",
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
          a: "Dla typowej strony firmowej tak: baner, Consent Mode v2, blokowanie skryptów, lista usług z plikami cookies, archiwum zgód i generator polityki. Cookiebot ma ponadto automatyczny skan strony, którego tu nie ma. Skan robimy osobno, a deklarację usług wybierasz w generatorze.",
        },
        {
          q: "Czy jest zgodny z prawem?",
          a: "Baner realizuje wymogi, które zwykle badają UODO i UOKiK: zgoda przed zapisem, odmowa równie łatwa jak zgoda, puste pola wyboru, informacja o usługach, wycofanie w każdej chwili i dowód zgody. Zgodność strony zależy jeszcze od tego, czy oznaczysz wszystkie skrypty i opublikujesz politykę, dlatego sprawdź stronę w /kontrola-banera-cookies. Nie jest to porada prawna.",
        },
        {
          q: "Co z Google Analytics bez zgody?",
          a: "Najbezpieczniej oznacz skrypt Google jako data-fl-zgoda, wtedy do czasu zgody nie wysyła nic (tryb podstawowy). Jeśli wczytasz tagi Google bez blokowania, w trybie zaawansowanym wysyłają one bez cookies anonimowe sygnały, co część prawników uważa za wymagające zgody.",
        },
        {
          q: "Kto administruje danymi w archiwum zgód?",
          a: "Ty jesteś administratorem, a my podmiotem przetwarzającym na podstawie umowy powierzenia (adres w stopce tej strony). Zapisujemy tylko losowy identyfikator, wybór, czas, wersję baneru, domenę i podstronę, bez adresu IP. Po rezygnacji pobierzesz archiwum w ciągu 30 dni.",
        },
        {
          q: "Co się dzieje po rezygnacji?",
          a: "Baner przestaje się wyświetlać, a oznaczone skrypty zostają zablokowane, więc strona nie zbiera danych bez zgody. Zdejmij wtedy kod ze strony albo podmień na inny baner. Archiwum zgód pobierzesz w panelu przez 30 dni.",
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
