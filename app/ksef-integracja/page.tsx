import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";
import KsefCheck from "@/components/KsefCheck";
import ListaKsef2027 from "@/components/ListaKsef2027";
import { PODATNICY } from "@/lib/terminy-ksef";

export const metadata: Metadata = {
  title: "Integracja z KSeF od 1 900 zł netto, wycena 0 zł | Fluxlab",
  description:
    "Spinamy Twój system z KSeF: odbiór faktur kosztowych od 1 900 zł netto, wystawianie i odbiór 3 900 zł netto. Wycena 0 zł, wdrożenie w kilka tygodni.",
  alternates: { canonical: "/ksef-integracja" },
  openGraph: {
    title:
      "Od kiedy KSeF obowiązuje Twoją firmę? Sprawdzenie w dwóch kliknięciach",
    images: [
      "/og?t=Od%20kiedy%20KSeF%20obowi%C4%85zuje%20Twoj%C4%85%20firm%C4%99%3F%20Sprawdzenie%20w%20dw%C3%B3ch%20klikni%C4%99ciach",
    ],
    description:
      "Wybierasz rodzaj sprzedaży i sposób wystawiania faktur, a wynik pokazuje termin, liczbę dni do 1 stycznia 2027 i co zrobić przy Twoim programie. Bez rejestracji.",
    locale: "pl_PL",
    type: "website",
  },
};

export default function KsefIntegracja() {
  return (
    <ProductLanding
      slug="ksef-integracja"
      tool={
        <>
          <KsefCheck />
          <ListaKsef2027 />
        </>
      }
      breadcrumb="Integracja z KSeF"
      eyebrow="KSeF"
      h1="Integracja KSeF z Twoim programem"
      h1Reklama="Integracja KSeF z Twoim systemem od 1 900 zł netto"
      cenyReklama={[
        { nazwa: "rozpoznanie", cena: "0 zł" },
        { nazwa: "odbiór faktur kosztowych", cena: "1 900 zł" },
        { nazwa: "wystawianie i odbiór", cena: "3 900 zł" },
      ]}
      ctaReklama="Sprawdzimy Twój system za 0 zł"
      krotkiTelefon={{
        naglowek: "Zostaw numer, oddzwonimy w godzinach pracy",
        przycisk: "Oddzwońcie do mnie",
        pytanie: "W czym wystawiasz faktury",
        opcje: ["ERP", "sklep internetowy", "własny program", "inne"],
      }}
      krotkiZawsze={{
        naglowek: "Odbiór faktur z KSeF 1 900 zł, z wystawianiem 3 900 zł netto",
        opis: "W czym dziś wystawiasz faktury?",
        przycisk: "Wyślij, odpiszemy z ceną",
        kanal: true,
        bezTelefonu: true,
      }}
      lead="KSeF jest obowiązkowy, ale faktur nie trzeba przeklejać ręcznie. Spinamy z nim system, którego już używasz: wystawiasz faktury i odbierasz je w jednym miejscu, a numer KSeF i UPO zapisują się przy dokumencie."
      ctaLabel="Sprawdź, co cię obowiązuje"
      ctaZamow="Bezpłatna wycena, odpisujemy w godz. 11–24"
      ctaNote="Dwa kliknięcia, bez wpisywania czegokolwiek"
      powiazane={[
        {
          przed:
            "Biuro rachunkowe, które pobiera faktury KSeF dla wielu klientów, łączy to z OCR i przypomnieniami w ramach",
          kotwica: "automatyzacji dla biur rachunkowych",
          href: "/automatyzacja-dla-biur-rachunkowych",
          po: ".",
        },
        {
          przed:
            "Literówka w NIP nabywcy wysyła fakturę do cudzej firmy. Numer sprawdzisz przez",
          kotwica: "sprawdzenie NIP w wykazie VAT",
          href: "/sprawdzenie-nip",
          po: ".",
        },
        {
          przed:
            "Jednoosobowe firmy, które przy okazji KSeF liczą na nowo koszty, porównują formy opodatkowania w",
          kotwica: "kalkulatorze JDG 2026 (ryczałt, liniowy, skala z ZUS)",
          href: "/kalkulator-podatkowy",
          po: ".",
        },
      ]}
      checks={[
        {
          title: "Dokumentacja API otwarta bez logowania",
          desc: "Opis wszystkich punktów końcowych naszej instancji FluxKSeF (ksef.fluxlab.pl/docs, specyfikacja OpenAPI w ksef.fluxlab.pl/openapi.json) przeczyta Twój programista przed rozmową z nami, bez konta i bez umowy.",
        },
        {
          title: "Kod klienta API jest publiczny",
          desc: "Klient KSeF API v2 z wysyłką faktur FA(3) i pobieraniem UPO leży na github.com/rodorn/fluxlab-ksef-integracja. Działa w trybie demo i na produkcji KSeF, więc ocenisz go przed rozmową z nami.",
        },
        {
          title: "Sprawdzone na własnej firmie",
          desc: "2 listopada 2026 FluxLab wystawił w KSeF 3 faktury z tego samego mechanizmu: wszystkie przyjęte, z numerem KSeF i UPO przy dokumencie. 25 października wysłał z niego JPK_V7K za III kwartał, każdy plik z UPO Ministerstwa Finansów. Przy kontroli i przy płatności dowody masz więc w jednym miejscu, zamiast szukać ich w skrzynce.",
        },
        {
          title: "Numer KSeF i UPO zapisane przy dokumencie",
          desc: "Bez nich nie wykażesz, że faktura została przyjęta. Od 1 stycznia 2027 numer KSeF trzeba też podawać przy płatności.",
        },
        {
          title: "Odrzucona faktura nie przejdzie po cichu",
          desc: "Budujemy kolejkę z ponowieniami i widokiem stanu każdej faktury. Odrzucenie widać od razu, a nie przy zamknięciu miesiąca.",
        },
        {
          title: "Kiedy to się nie opłaca",
          desc: "Przy kilku fakturach miesięcznie wystarczy program do faktur, który ma już wysyłkę do KSeF. Integracja ma sens, gdy ktoś dziś przenosi faktury ręcznie.",
        },
      ]}
      pricing={[
        {
          name: "Rozpoznanie",
          price: "0 zł",
          href: "#zamow",
          cta: "Zapytaj o swój system",
          desc: "Zanim cokolwiek zlecisz.",
          features: [
            "Sprawdzamy, czy Twój system da się z tym spiąć i czym",
            "Informacja, czy wystarczy Ci gotowy program zamiast wdrożenia",
            "Gotowy klient API do uruchomienia u siebie, publicznie",
          ],
        },
        {
          name: "Odbiór faktur kosztowych",
          price: "1 900 zł",
          desc: "Gdy na razie wystarczy samo odbieranie.",
          features: [
            "Faktury zakupowe pobierane z KSeF automatycznie",
            "Trafiają do księgowości, obiegu dokumentów albo arkusza",
            "Numer KSeF i UPO zapisane przy każdym dokumencie",
            "Kod i dostępy zostają u ciebie",
          ],
        },
        {
          name: "Wystawianie i odbiór",
          price: "3 900 zł",
          desc: "Faktury wystawiasz i odbierasz w jednym miejscu.",
          featured: true,
          features: [
            "Wszystko z wariantu podstawowego",
            "Wysyłka w schemacie FA(3), z walidacją przed wysłaniem",
            "Kolejka ponowień i widok stanu każdej faktury",
            "Rozdzielenie sprzedaży dla firm i dla osób prywatnych",
            "Pierwszy miesiąc opieki w cenie",
          ],
        },
      ]}
      poCenniku={
        <>
          Wersja w abonamencie:{" "}
          <a href="https://ksef.fluxlab.pl/cennik" className="font-semibold text-accent underline">
            cennik FluxKSeF
          </a>
        </>
      }
      faq={[
        {
          q: "Od kiedy KSeF jest obowiązkowy?",
          a: `${PODATNICY.map((p) => p.opis).join(" ")} Odbierać faktury w KSeF muszą wszyscy od 1 lutego 2026. Kary za błędy przesunięto na 1 stycznia 2028, ale od 1 stycznia 2027 numer KSeF trzeba podawać przy płatności.`,
        },
        {
          tytul: "Zmiany od 1 stycznia 2027",
          a: "Kończą się przepisy przejściowe: znika limit 10 tys. zł miesięcznie na faktury poza KSeF, a faktury z kas też muszą przechodzić przez system. Kary z art. 106ni zostały przesunięte na 1 stycznia 2028 (nowelizację podpisał prezydent 16 grudnia 2026), ale sam obowiązek wystawiania faktur w KSeF zostaje bez zmian.",
        },
        {
          q: "Mamy program księgowy, który obsługuje KSeF. Po co nam integracja?",
          a: "Najpewniej po nic i tak powiemy. Integracja ma sens, gdy faktury powstają poza programem księgowym, np. w sklepie albo CRM, albo gdy faktury kosztowe trzeba pobierać ręcznie.",
          linki: [
            {
              fraza: "faktury kosztowe trzeba pobierać ręcznie",
              href: "/strefa-wiedzy/faktury-kosztowe-z-ksef",
            },
          ],
        },
        {
          q: "Ile kosztuje integracja z KSeF?",
          a: "Rozpoznanie jest bezpłatne, odpowiedź z wyceną wysyłamy codziennie w godz. 11–24. Wdrożenie kosztuje od 1 900 zł netto. Gdy wystarczy gotowe narzędzie, faktury kosztowe na maila kosztują 29 zł, a wystawianie faktur z Excela 49 zł netto miesięcznie. Czy zostaje Ci jeszcze coś dla OCR, wyjaśnia tekst OCR a KSeF.",
          linki: [
            { fraza: "faktury kosztowe na maila", href: "/faktury-kosztowe-z-ksef-na-mail" },
            { fraza: "wystawianie faktur z Excela", href: "/faktury-z-excela-do-ksef" },
            { fraza: "OCR a KSeF", href: "/strefa-wiedzy/ocr-a-ksef" },
          ],
        },
        {
          q: "Zdążymy przed 1 stycznia 2027?",
          a: "Połączenie Twojego programu z KSeF zajmuje kilka tygodni, więc przed 1 stycznia już nie. Od ręki włączysz za to wystawianie faktur z Excela (49 zł netto miesięcznie) i faktury kosztowe na maila (29 zł netto miesięcznie). Oba możesz zostawić tylko na czas wdrożenia i zrezygnować w dowolnym dniu.",
          linki: [
            { fraza: "wystawianie faktur z Excela", href: "/faktury-z-excela-do-ksef" },
            { fraza: "faktury kosztowe na maila", href: "/faktury-kosztowe-z-ksef-na-mail" },
          ],
        },
      ]}
      formId="ksef"
      formHeading="Napisz, w czym dziś wystawiasz faktury"
      formIntro="Nazwa programu i liczba faktur miesięcznie wystarczą. Odpiszemy, czy integracja ma sens."
      submitLabel="Wyślij opis i sprawdź cenę"
      microCopy="Ustalenia prowadzimy mailowo. Telefon, jeśli tak Ci wygodniej."
      serviceName="Integracja z KSeF"
      serviceDesc="Spięcie systemu sprzedażowego, ERP albo programu księgowego z Krajowym Systemem e-Faktur: wysyłka faktur w schemacie FA(3) przez API v2, zapis numeru KSeF i UPO, pobieranie faktur kosztowych."
      serviceType="Integracja systemów informatycznych"
    />
  );
}
