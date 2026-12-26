import type { Metadata } from "next";
import AsystentDemo from "@/components/AsystentDemo";
import ProductLanding from "@/components/ProductLanding";

export const metadata: Metadata = {
  title: "Asystent AI dla firmy: wdrożenie od 790 zł | Fluxlab",
  description:
    "Asystent AI dla firmy odpowiada z Twojego cennika i regulaminu, nie z listy FAQ. Wdrożenie od 790 zł, opieka 190 zł/mc, audyt bota 69 zł.",
  alternates: { canonical: "/asystent-ai-na-stronie" },
  openGraph: {
    title: "Asystent AI dla firmy na stronę: co robi, ile kosztuje",
    description:
      "Czym asystent AI różni się od chatbota z FAQ, ile kosztuje wdrożenie i jak sprawdzić, co mówi klientom.",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fluxlab, asystent AI na stronie",
      },
    ],
  },
};

export default function Page() {
  return (
    <ProductLanding
      krotkiZawsze={{
        naglowek: "Zapytaj o wdrożenie asystenta",
        opis: "Adres strony i o co pytają klienci",
        przycisk: "Wyślij, odpiszemy z ceną",
        kanal: true,
        bezTelefonu: true,
      }}
      slug="asystent-ai-na-stronie"
      breadcrumb="Asystent AI na stronie"
      typ="usluga"
      tool={<AsystentDemo />}
      narzedzieWyzej
      bezNazwyNarzedzia
      h1="Asystent AI dla firmy na stronie"
      lead="Asystent AI dla firmy to program, który odpowiada klientom z Twojego cennika i regulaminu, np. „ile kosztuje dostawa?”. Wpisz niżej adres swojej strony i od razu z nim porozmawiaj."
      cena="Wdrożenie od 790 zł netto"
      ctaLabel="Wypróbuj na swojej stronie"
      ctaNote="Odpisujemy codziennie w godz. 11–24"
      checks={[
        {
          title: "Co to jest",
          desc: "Chatbot z FAQ wybiera jedną z gotowych odpowiedzi. Asystent AI czyta Twoje dokumenty i składa odpowiedź na pytanie zadane własnymi słowami.",
        },
        {
          title: "Ile kosztuje",
          desc: "Wdrożenie jako przepływ w n8n: od 790 zł, rozbudowany 1 500 do 3 500 zł. Opieka 190 zł miesięcznie albo zero, jeśli prowadzisz go sam.",
        },
        {
          title: "Od czego zacząć",
          desc: "Masz już bota? Zacznij od audytu: 150 pytań klienta zderzonych z cennikiem i regulaminem za 69 zł. Nie masz, opisz nam, o co najczęściej pytają klienci.",
        },
      ]}
      powiazane={[
        {
          przed: "Sprawdź, czy",
          kotwica: "asystenci AI widzą Twoją stronę",
          href: "/widocznosc-w-ai",
          po: ", zanim zaczniesz odpowiadać w ich imieniu.",
        },
        {
          przed: "Rozbicie kosztów n8n:",
          kotwica: "wdrożenie n8n i jego cena",
          href: "/wdrozenie-n8n-cena",
          po: ".",
        },
      ]}
      pricing={[
        {
          name: "Audyt asystenta",
          price: "69 zł",
          desc: "Dla bota, który już działa.",
          features: [
            "150 realnych pytań klienta",
            "odpowiedzi zderzone z cennikiem i regulaminem",
            "raport w 48 godzin",
          ],
          href: "/audyt-chatbota",
          cta: "Zobacz audyt",
        },
        {
          name: "Wdrożenie asystenta",
          price: "od 790 zł",
          desc: "Przepływ w n8n na Twoich dokumentach.",
          features: [
            "odpowiedzi z cennika, regulaminu i oferty",
            "przekazanie rozmowy człowiekowi",
            "opieka 190 zł miesięcznie albo zero",
          ],
          featured: true,
        },
      ]}
      faq={[
        {
          q: "Czym asystent AI na stronę różni się od chatbota?",
          a: "Chatbot z drzewkiem albo FAQ zna tylko wpisane odpowiedzi. Asystent AI rozumie pytanie i odpowiada z dokumentów firmy, więc trzeba sprawdzić, czy nie zmyśla.",
        },
        {
          q: "Ile kosztuje asystent AI na stronę?",
          a: "U nas wdrożenie od 790 zł, rozbudowane 1 500 do 3 500 zł, opieka 190 zł miesięcznie albo zero. Do tego opłata za model językowy zależna od liczby rozmów.",
        },
        {
          q: "Jak sprawdzić, co asystent AI mówi klientom?",
          a: "Audytem: zadajemy botowi 150 realnych pytań klienta i porównujemy odpowiedzi z cennikiem i regulaminem. Raport dostajesz w 48 godzin, koszt 69 zł.",
        },
        {
          q: "Co się dzieje, gdy asystent nie zna odpowiedzi?",
          a: "Przekazuje rozmowę człowiekowi zamiast zgadywać. Ustalamy, kto w firmie odbiera takie rozmowy i jakim kanałem.",
        },
      ]}
      formId="order_asystent_ai"
      formHeading="Zapytaj o asystenta AI"
      formIntro="Podaj adres strony i napisz, o co najczęściej pytają klienci."
      submitLabel="Wyślij zapytanie"
      microCopy="Odpisujemy codziennie w godz. 11–24. Ustalenia prowadzimy mailowo."
      serviceName="Asystent AI na stronie"
      serviceDesc="Wdrożenie asystenta AI odpowiadającego z cennika, regulaminu i oferty firmy jako przepływ w n8n. Od 790 zł, opieka 190 zł miesięcznie."
      serviceType="Wdrożenie asystenta AI"
    />
  );
}
