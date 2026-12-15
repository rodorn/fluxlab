import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";
import { PodgladRaportu } from "@/components/RaportKontrahenta";

export const metadata: Metadata = {
  title: "Raport o kontrahencie w PDF, 19 zł | Fluxlab",
  description:
    "Wpisujesz NIP, a w kilka minut dostajesz PDF z 17 źródeł: biała lista VAT, pełna historia KRS, MSiG, sankcje, KNF, wyroki, media, przetargi, domena. Wskaźnik ryzyka i werdykt. 19 zł netto.",
  alternates: { canonical: "/raport-kontrahenta" },
  openGraph: {
    title: "Raport o kontrahencie w PDF, 19 zł | Fluxlab",
    description: "17 źródeł o firmie w jednym PDF: wskaźnik ryzyka, oś czasu zmian w KRS, sankcje, wyroki, media.",
    locale: "pl_PL",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Fluxlab, raport o kontrahencie w PDF" }],
  },
};

export default function Page() {
  return (
    <ProductLanding
      slug="raport-kontrahenta"
      tool={<PodgladRaportu />}
      typ="usluga"
      breadcrumb="Raport kontrahenta"
      h1="Sprawdź nowego kontrahenta, zanim podpiszesz umowę albo zapłacisz"
      lead="Podajesz NIP, a my sprawdzamy firmę w 17 źródłach: rejestrach, listach sankcyjnych, wyrokach, mediach i w jej domenie. Na pierwszej stronie PDF dostajesz werdykt, wskaźnik ryzyka od 0 do 100 i 3 rzeczy do sprawdzenia przed przelewem."
      podLeadem={
        <a href="/pobierz/przyklad-raport-kontrahenta.pdf" target="_blank" className="font-semibold text-accent underline underline-offset-2">
          Zobacz przykładowy raport: CD Projekt, PDF, 9 stron →
        </a>
      }
      poCenniku={
        <a href="/pobierz/przyklad-raport-kontrahenta.pdf" target="_blank" className="group mx-auto block max-w-sm">
          <img
            src="/pobierz/przyklad-raport-kontrahenta-1.webp"
            alt="Pierwsza strona przykładowego raportu: werdykt niskie ryzyko, wskaźnik 0 na 100, 3 rzeczy przed przelewem i tabela 17 źródeł"
            width={800}
            height={1131}
            loading="lazy"
            className="w-full rounded-xl border border-gray-200 shadow-md transition group-hover:shadow-lg dark:border-gray-700"
          />
          <span className="mt-3 block font-semibold text-accent underline underline-offset-2">Pierwsza strona przykładowego raportu. Otwórz cały PDF →</span>
        </a>
      }
      ctaLabel="Zamów raport"
      ctaNote="19 zł netto jednorazowo, płatność kartą"
      checks={[
        {
          title: "Werdykt i wskaźnik ryzyka",
          desc: "Zielony, żółty albo czerwony wynik od 0 do 100 z listą sygnałów, za które firma dostała punkty, i z tabelą, które źródła odpowiedziały.",
        },
        {
          title: "Oś czasu z całej historii KRS",
          desc: "Zmiany zarządu, siedziby, nazwy, kapitału i prokury, spóźnione sprawozdania finansowe i ogłoszenia w MSiG, ułożone według dat. Częste zmiany zarządu widać od razu.",
        },
        {
          title: "Ślady poza rejestrami",
          desc: "Listy sankcyjne UE, USA i MSWiA, ostrzeżenia KNF, wyroki sądów, wzmianki w mediach o upadłości lub prokuraturze, przetargi w TED, wiek domeny, poczta firmowa i siedziba na mapie.",
        },
      ]}
      pricing={[
        {
          name: "Raport kontrahenta",
          price: "19 zł",
          kup: "raport-kontrahenta",
          desc: "Netto, jednorazowo. Jeden NIP, jeden raport w PDF.",
          features: [
            "17 źródeł w jednym pliku, każde z linkiem do oryginału",
            "werdykt, wskaźnik ryzyka i oś czasu firmy",
            "PDF na Twój adres e-mail, zwykle w ciągu kilku minut",
            "zwrot pieniędzy, gdy NIP jest błędny albo firmy nie ma w wykazie",
          ],
          featured: true,
        },
      ]}
      faq={[
        {
          q: "Co dokładnie dostaniesz?",
          a: "PDF na kilka stron. Pierwsza: werdykt, wskaźnik ryzyka i 3 rzeczy do sprawdzenia przed przelewem. Dalej oś czasu firmy, a potem każde źródło osobno: wykaz VAT z rachunkami, pełna historia KRS, MSiG, listy sankcyjne UE, USA i MSWiA, ostrzeżenia KNF, orzeczenia sądów (SAOS), wzmianki w mediach, przetargi w TED, domena i poczta firmowa oraz mapa siedziby.",
        },
        {
          q: "Czy raport pokazuje członków zarządu?",
          a: "Nie. Podajemy tylko liczbę osób w organie i sposób reprezentacji. Danych osób fizycznych nie umieszczamy w raporcie.",
        },
        {
          q: "A jeśli firma nie jest w KRS?",
          a: "Jednoosobowa działalność nie ma wpisu w KRS. Raport zawiera wtedy dane z wykazu VAT, a części o KRS i MSiG nie ma.",
        },
        {
          q: "Czy raport obejmuje upadłość?",
          a: "Częściowo. Sprawdzamy ogłoszenia w MSiG, wpisy w KRS i media pod kątem upadłości i restrukturyzacji. Krajowy Rejestr Zadłużonych nie udostępnia danych automatom, więc w PDF jest link, pod którym sprawdzisz go ręcznie w minutę.",
        },
        {
          q: "Co jeśli wpiszę zły NIP?",
          a: "Gdy NIP jest błędny albo firmy nie ma w wykazie podatników VAT, zwracamy całą kwotę i dostajesz o tym maila.",
        },
        {
          q: "Czy raport jest opinią o wiarygodności firmy?",
          a: "Nie. Wskaźnik to suma punktów za sygnały znalezione w źródłach publicznych w dniu raportu, na przykład częste zmiany zarządu, spóźnione sprawozdania albo wzmianki o prokuraturze. To nie jest opinia prawna ani ocena uczciwości firmy.",
        },
      ]}
      formId="order_raport_kontrahenta"
      formHeading="Potrzebujesz raportów o wielu firmach?"
      formIntro="Napisz, ile kontrahentów sprawdzasz miesięcznie. Odpiszemy z propozycją."
      submitLabel="Wyślij zapytanie"
      microCopy="Odpisujemy codziennie w godz. 11–24."
      serviceName="Raport o kontrahencie w PDF"
      serviceDesc="Raport o firmie z 17 źródeł publicznych z werdyktem i wskaźnikiem ryzyka, w pliku PDF wysyłanym mailem, za 19 zł netto."
      serviceType="Weryfikacja kontrahenta"
    />
  );
}
