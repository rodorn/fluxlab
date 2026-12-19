import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";
import GeneratorDokumentow from "@/components/GeneratorDokumentow";

const TYTUL = "Generator dokumentów dla małej firmy: umowy, NDA, checklisty | Fluxlab";
const OPIS =
  "Wypełnij pola, a obok powstaje gotowy wzór umowy, NDA lub pełnomocnictwa. Drukuj do PDF, kopiuj albo pobierz .doc. Dane zostają w przeglądarce. Za darmo.";

export const metadata: Metadata = {
  title: TYTUL,
  description: OPIS,
  alternates: { canonical: "/narzedzia/generator-dokumentow" },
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
        alt: "Fluxlab, generator dokumentów dla małej firmy",
      },
    ],
  },
};

export default function Page() {
  return (
    <ProductLanding
      typ="narzedzie"
      slug="narzedzia/generator-dokumentow"
      tool={<GeneratorDokumentow />}
      breadcrumb="Generator dokumentów"
      eyebrow="Dokumenty dla małej firmy"
      h1="Wzór umowy lub pisma w kilka minut, bez wysyłania danych na serwer"
      lead="Wybierasz dokument, wypełniasz pola, a obok na żywo powstaje kartka A4 z numerowanymi paragrafami. Klauzule włączasz i wyłączasz jednym kliknięciem. Gotowy wzór drukujesz do PDF, kopiujesz albo pobierasz jako plik .doc lub .txt. Są też trzy checklisty do odhaczania: onboarding, RODO i zamknięcie miesiąca."
      ctaLabel="Przygotuj dokument"
      ctaNote="Za darmo, bez rejestracji i bez maila"
      checks={[
        {
          title: "Dane zostają u Ciebie",
          desc: "Imiona, adresy, PESEL i kwoty nie opuszczają przeglądarki. Dokumenty nie są zapisywane nigdzie, więc po zamknięciu karty znikają. Zapamiętujemy tylko odhaczenia na checklistach.",
        },
        {
          title: "Podgląd tam, gdzie piszesz",
          desc: "Każda zmiana w polu od razu widać na kartce. Puste miejsca są zaznaczone, a pasek postępu pokazuje, ile pól jeszcze zostało.",
        },
        {
          title: "Klauzule do wyboru",
          desc: "Poufność, kary umowne, prawa autorskie czy wypowiedzenie włączasz checkboxem. Numeracja paragrafów i odwołania między nimi przeliczają się same.",
        },
        {
          title: "Czytelne ostrzeżenia",
          desc: "Narzędzie sprawdza sumy kontrolne PESEL i NIP, kolejność dat oraz kwoty i zapisuje je słownie. Błąd widać, zanim dokument trafi do druku.",
        },
      ]}
      powiazane={[
        {
          przed: "Umowy z klientami wymagają też porządku w danych. Zobacz, ",
          kotwica: "jak CRM trzyma historię współpracy",
          href: "/wlasny-crm",
          po: ".",
        },
        {
          przed: "Strona z formularzami potrzebuje zgód. Sprawdź ",
          kotwica: "baner cookies z archiwum zgód",
          href: "/baner-cookies",
          po: ".",
        },
      ]}
      pricing={[
        {
          name: "Generator dokumentów",
          price: "0 zł",
          desc: "Dla każdej firmy, bez limitu dokumentów.",
          features: [
            "9 wzorów dokumentów i 3 checklisty",
            "druk do PDF, kopiowanie, pliki .doc i .txt",
            "klauzule przełączane jednym kliknięciem",
            "bez wysyłania danych na serwer",
          ],
        },
        {
          name: "Automatyzacja dokumentów",
          price: "od 299 zł",
          desc: "Umowy i pisma generowane z Twojego CRM jednym przyciskiem.",
          features: [
            "szablony z Twoimi klauzulami",
            "dane klienta wstawiane z CRM",
            "numeracja i archiwum dokumentów",
            "wysyłka do podpisu",
          ],
          featured: true,
        },
      ]}
      faq={[
        {
          q: "Czy wygenerowany dokument jest gotowy do podpisania?",
          a: "To wzór informacyjny, a nie porada prawna. Przed podpisaniem sprawdź treść pod kątem swojej sytuacji, najlepiej z prawnikiem, zwłaszcza przy wyższych kwotach, prawach autorskich i karach umownych.",
        },
        {
          q: "Gdzie trafiają wpisane dane?",
          a: "Nigdzie poza Twoją przeglądarką. Podgląd, druk, kopiowanie i pliki powstają na Twoim urządzeniu. Dokumentów nie zapisujemy nawet lokalnie, bo zawierają dane osobowe. Zapamiętywane są tylko odhaczenia na checklistach, w localStorage tej przeglądarki.",
        },
        {
          q: "Jak zapisać dokument jako PDF?",
          a: "Kliknij Drukuj / PDF i wybierz w oknie drukowania zapis do PDF. Drukowana jest sama kartka, bez formularza i reszty strony. Plik .doc otworzysz w Wordzie i w LibreOffice, gdzie możesz go dalej edytować.",
        },
        {
          q: "Czym różni się umowa zlecenia od umowy o dzieło?",
          a: "Zlecenie dotyczy starannego działania, na przykład obsługi klienta czy prowadzenia profili. Umowa o dzieło dotyczy konkretnego, mierzalnego rezultatu, na przykład projektu graficznego czy raportu. Wybór wpływa na składki i odpowiedzialność, więc przy wątpliwościach zapytaj księgowego.",
        },
        {
          q: "Czy mogę zmienić treść wzoru?",
          a: "Tak. Skopiuj tekst albo pobierz plik .doc i edytuj go dowolnie. W samym narzędziu zmieniasz pola i przełączasz klauzule, a treść bazowa pozostaje stała.",
        },
        {
          q: "Czy checklisty zapisują się po zamknięciu strony?",
          a: "Tak, w tej samej przeglądarce i na tym samym urządzeniu. Możesz dodać własne punkty, wyczyścić odhaczenia i wydrukować listę z zaznaczonymi pozycjami.",
        },
      ]}
      formId="tool_generator_dokumentow"
      formHeading="Dokumenty zabierają Ci czas?"
      formIntro="Napisz, jakie umowy i pisma przygotowujesz najczęściej oraz w jakim systemie trzymasz dane klientów. Zaproponujemy, jak generować je automatycznie."
      submitLabel="Wyślij zapytanie"
      microCopy="Generator zostaje darmowy niezależnie od tego, czy odpiszesz."
      serviceName="Generator dokumentów dla małej firmy"
      serviceDesc="Darmowe narzędzie: wzory umów, NDA, pełnomocnictw i pism z podglądem A4, eksportem do PDF, .doc i .txt oraz interaktywne checklisty."
      serviceType="Generator dokumentów"
    />
  );
}
