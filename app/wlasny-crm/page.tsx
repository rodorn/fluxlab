import type { Metadata } from "next";
import Link from "next/link";
import ProductLanding from "@/components/ProductLanding";
import KalkulatorLeadow from "@/components/KalkulatorLeadow";
import KonfiguratorCrm from "@/components/KonfiguratorCrm";
import PodgladCrm from "@/components/PodgladCrm";

export const metadata: Metadata = {
  title: "Gotowy CRM dla firmy: 499 zł/mies. za 3 osoby | Fluxlab",
  description:
    "Własny CRM: lead z formularza, telefonu i poczty sam trafia do handlowca. Wdrożenie 1 zł, abonament od 499 zł miesięcznie za 3 osoby.",
  alternates: { canonical: "/wlasny-crm" },
  openGraph: {
    title: "Gotowy CRM dla firmy: 499 zł/mies. za 3 osoby | Fluxlab",
    description:
      "Lead z każdego źródła trafia sam do opiekuna z zadaniem na 15 minut. Pierwsza wersja w 3 tygodnie, pełne wdrożenie 4⁠–⁠8 tygodni, dane zawsze Twoje.",
    locale: "pl_PL",
    type: "website",
    images: [
      "/og?t=Gotowy%20CRM%20dla%20firmy%3A%20499%20z%C5%82%2Fmies.%20za%203%20osoby%20%7C%20Fluxlab",
    ],
  },
};

export default function WlasnyCrm() {
  return (
    <ProductLanding
      slug="wlasny-crm"
      typ="usluga"
      narzedzieWyzej
      tool={
        <>
          <PodgladCrm />
          <p className="mt-6 text-center">
            <a href="#zamow" className="btn-primary">
              Chcę przetestować 14 dni
            </a>
          </p>
          <KonfiguratorCrm />
          <details data-poza-reklama="" className="mx-auto mt-12 max-w-3xl">
            <summary className="cursor-pointer text-center font-semibold text-accent hover:underline">
              Policz, ile kosztują Cię zgubione leady
            </summary>
            <div className="mt-8">
              <KalkulatorLeadow />
            </div>
          </details>
        </>
      }
      cena="Wdrożenie 1 zł, abonament od 499 zł miesięcznie, ceny netto"
      krotkiZawsze={{
        naglowek: "Zostaw kontakt, odpiszemy z ceną",
        opis: "Czego potrzebujesz?",
        przycisk: "Wyślij, odpiszemy z ceną",
        kanal: true,
        bezTelefonu: true,
      }}
      breadcrumb="Własny CRM"
      eyebrow="FluxCRM"
      h1="Gotowy CRM dla firmy: 499 zł miesięcznie za 3 osoby"
      start1zl
      krotkiPierwszyEkranTel
      linkPodFormularzem={{ href: "#kup", tekst: "Policz abonament dla swojego zespołu ↓" }}
      punktyHero={["14 dni testu", "Wdrożenie 1 zł", "Bez umowy na czas określony"]}
      lead="Zapytanie z formularza, telefonu i maila trafia do handlowca z zadaniem „oddzwoń w 15 minut”. 14 dni testu na Twoich leadach, rezygnujesz jednym mailem."
      podLeadem={
        <>
          Pośrednik kredytowy?{" "}
          <Link
            href="/crm-dla-posrednikow-kredytowych"
            className="font-semibold text-accent hover:underline"
          >
            Umów 30 minut demo FluxCRM
          </Link>
          {" "}
          Potrzebujesz tylko formularza wpiętego w CRM?{" "}
          <Link
            href="/pakiet-formularz-crm-mail"
            className="font-semibold text-accent hover:underline"
          >
            Pakiet za 1 200 zł, 5 dni
          </Link>
        </>
      }
      ctaLabel="Wypróbuj panel na przykładzie"
      bezNazwyNarzedzia
      checks={[
        {
          title: "Żaden lead nie ginie",
          desc: "Każde zgłoszenie dostaje źródło i opiekuna. Gdy nikt nie odezwie się w 30 minut, sprawa idzie do kierownika.",
        },
        {
          title: "Cała historia w jednej karcie",
          desc: "Rozmowy, SMS, maile i dokumenty klienta w jednym miejscu, także kilka wniosków w jednej sprawie.",
        },
        {
          title: "Wspólna skrzynka odpowiedzi",
          desc: "Odpowiedzi klientów trafiają do jednej skrzynki zespołu. Rozmowę przypisujesz opiekunowi, a filtry „Moje” i „Bez opiekuna” pokazują, co czeka na przydział.",
        },
        {
          title: "Telefony z Twojej centrali",
          desc: "Centrala (Twilio, CloudTalk, Cisco albo inna z webhookiem) przekazuje każdą rozmowę do CRM. Rozmowa trafia do leada po numerze, a nieodebrane połączenie daje opiekunowi zadanie „Oddzwonić”.",
        },
        {
          title: "Kalendarz zespołu",
          desc: "Zadania zespołu na dzień i tydzień w siatce godzin, z przeciąganiem na komputerze. Odpowiedź klienta na zaproszenie z Kalendarza Google sama trafia na kartę leada razem z linkiem do Meet.",
        },
        {
          title: "Własny landing, import leadów i reguły",
          desc: "Landing z własnymi pytaniami, także krok po kroku, i wybór lejka dla nowego leada. Leady z TikToka i LinkedIna wgrywasz z CSV, kontakty z innego CRM kreatorem importu (CSV, XLSX, JSON). Reguły automatyczne przenoszą leada do innego lejka i powiadamiają opiekuna.",
        },
        {
          title: "WhatsApp, Messenger i Instagram",
          desc: "WhatsApp Business (Cloud API Meta) podłączasz sam w Ustawieniach, w zakładce Kanały. Odpowiedź do klienta wychodzi dopiero po akceptacji człowieka. Messengera i Instagrama konfigurujemy przy wdrożeniu.",
        },
        {
          title: "Planer postów i pulpit opinii",
          desc: "W Marketingu planujesz posty na Facebooka i Instagrama: kalendarz, szkice i statusy. CRM niczego sam nie publikuje. Opinie z Google i Facebooka wpisujesz ręcznie, a pulpit pokazuje średnią, rozkład ocen i źródła.",
        },
        {
          title: "Dostęp tylko do wybranych lejków",
          desc: "W Uprawnieniach do danych ustawiasz, że rola albo konto widzi tylko wybrane lejki, na przykład handlowiec tylko Leasing. Szanse z innych lejków znikają mu z list i raportów, a CRM blokuje ich zmianę, przeniesienie do obcego lejka i import poza zakresem. Działa razem z ustawieniem „tylko swoje szanse”.",
        },
        {
          title: "Otwarte API i konfiguracja bez kodu",
          desc: "Publiczna dokumentacja REST API (OpenAPI), webhooki na każde ważne zdarzenie, z podpisem HMAC i dziennikiem dostaw, integracja z Zapier, Make i n8n przez webhooki (bez gotowej aplikacji w katalogu), webhook przychodzący z tokenem dodaje szansę. API filtruje i sortuje szanse także po polach własnych, na przykład segmencie albo budżecie, i zwraca tylko wybrane pola. Własne pola, etapy, role i reguły ustawiasz w panelu, a dane eksportujesz do JSON albo CSV.",
        },
        {
          title: "Lejki i etapy zmieniasz sam",
          desc: "W Ustawieniach zmieniasz nazwy lejków i etapów, ich kolejność i rolę etapu, dodajesz nowe etapy i lejki, a puste usuwasz. Zmiana działa bez edycji plików i bez restartu. Etapu ani lejka z szansami nie da się usunąć, najpierw przenosisz szanse. Każda zmiana trafia do dziennika audytu, a to samo zrobisz przez API. Nowe kolumny na tablicy Kanban widać po odświeżeniu panelu.",
        },
        {
          title: "Zmiany na zamówienie z wyceną",
          desc: "Pomysł na zmianę zgłaszasz w CRM przyciskiem „Zgłoś problem”, rodzaj „Pomysł”. Wycenę z kwotą netto i terminem w dniach roboczych dostajesz w panelu i klikasz „Akceptuję wycenę” albo „Odrzucam”. Obie strony dostają powiadomienie, a całą ścieżkę opisuje Pomoc, w części Wsparcie.",
        },
        {
          title: "Własne raporty z zapisanych widoków",
          desc: "Zapisujesz widok listy szans z filtrami, sortowaniem i wybranymi kolumnami. Filtrujesz także po polach własnych, takich jak lista wyboru, tak/nie, tekst, liczba, kwota i zakres dat. Tabelę grupujesz po źródle albo opiekunie, z liczbą szans i sumą ofert w każdej grupie. Raport z widoku powstaje sam codziennie, w wybrany dzień tygodnia albo miesiąca i czeka w CRM z powiadomieniem. Eksport do CSV, XLSX albo PDF.",
        },
        {
          title: "Procedura oceny rozmowy",
          desc: "Ustawiasz kroki rozmowy (nazwa, waga, frazy kluczowe, do 30 kroków), a system sprawdza w transkrypcji, czy doradca je spełnił. Potwierdzenie przez AI z cytatem jest opcjonalne i domyślnie wyłączone, włączasz je sam.",
        },
        {
          title: "Oferta zaakceptowana podpisem online",
          desc: "Klient otwiera ofertę z linku bez logowania i akceptuje ją podpisem narysowanym palcem. Szansa przechodzi na etap „umowa”, a CRM tworzy szkic umowy z kwotą z oferty. Nic nie wychodzi do klienta bez akceptacji człowieka.",
        },
        {
          title: "Kiedy to się nie opłaca",
          desc: "Przy kilku leadach miesięcznie wystarczy gotowy Pipedrive. Taki też wdrażamy.",
        },
      ]}
      pricing={[
        {
          name: "Gotowy CRM",
          price: "499 zł / mies.",
          href: "#kup-pilotaz",
          cta: "Kup online",
          desc: "Wdrożenie 1 zł. Abonament obejmuje 3 konta, każde kolejne 99 zł miesięcznie.",
          features: [
            "Gotowy lejek, leady z formularza i poczty",
            "Aplikacja na komputer i telefon",
            "Import kontaktów z arkusza",
          ],
        },
        {
          name: "Z integracjami",
          price: "1 490 zł / mies.",
          href: "#kup-integracje",
          cta: "Kup online",
          desc: "Wdrożenie 1 zł. Integracje i automatyzacje dokładamy co miesiąc w abonamencie. 3 konta, każde kolejne 99 zł.",
          features: [
            "Dowolne integracje i automatyzacje, jakich potrzebujesz",
            "Lejek pod Twoją branżę, także leady z telefonu",
            "Przydział opiekuna i eskalacja po 30 minutach",
            "Szkolenie zespołu",
          ],
          featured: true,
        },
        {
          name: "Moduły AI",
          price: "od 99 zł / mies.",
          desc: "Dokładasz do dowolnego wariantu i wyłączasz w każdej chwili.",
          features: [
            "Ocena handlowców przez AI z notatek, SMS-ów, maili i rozmów: 199 zł/mies.",
            "Szkice maili i SMS-ów dopasowane do sytuacji klienta: 99 zł/mies.",
          ],
        },
      ]}
      faq={[
        {
          q: "Ile kosztuje własny CRM?",
          a: "Wdrożenie 1 zł, płacisz tylko abonament za 3 konta i 99 zł za każde kolejne: gotowy CRM 499 zł miesięcznie, z dowolnymi integracjami i automatyzacjami 1 490 zł, do każdego wariantu możesz dołożyć moduły AI: ocenę handlowców za 199 zł i szkice maili i SMS-ów za 99 zł miesięcznie. Ceny netto. W abonamencie są serwer w UE, kopie, aktualizacje i rozwój.",
        },
        {
          q: "Czym to się różni od Pipedrive?",
          a: "Pipedrive to gotowe narzędzie z licencją za każdą osobę, takie samo dla wszystkich. Własny CRM ma lejek ułożony pod Twoją branżę, kilka wniosków w jednej sprawie i rozliczenie prowizji.",
        },
        {
          q: "Czego brakuje w systemie, a my tego potrzebujemy?",
          a: "Opisz to w formularzu własnymi słowami. Odpiszemy, czy da się to zrobić, w jakim zakresie i za ile, zanim cokolwiek zapłacisz. Integracje i automatyzacje dokładamy w abonamencie Z integracjami co miesiąc, a pola, etapy i reguły ustawiasz sam w panelu.",
        },
        {
          q: "Co się stanie, gdy zrezygnujemy?",
          a: "Rezygnujesz w dowolnym dniu i płacisz tylko za dni korzystania. Dane i ich eksport zostają u ciebie.",
        },
      ]}
      formularzWyzej
      opisFormularza={{
        placeholder: "Jedno zdanie, np. „5 handlowców, leady z formularza i telefonu”",
        podpowiedzi: [
          "Test 14 dni",
          "Leady z formularza",
          "Leady z telefonu",
          "Import z arkusza",
          "Zmiana z innego CRM",
        ],
      }}
      formId="wlasny_crm"
      formHeading="Napisz, skąd dziś przychodzą Twoje leady"
      formIntro="Formularz, telefon, poczta, polecenia. Odpiszemy z zakresem i ceną."
      submitLabel="Wyślij opis i sprawdź cenę"
      microCopy="Ustalenia prowadzimy mailowo."
      serviceName="Własny CRM (FluxCRM)"
      serviceDesc="Własny system CRM w abonamencie, bez opłaty za wdrożenie, na osobnym serwerze w UE: przydział leadów z formularza, telefonu i poczty, karta klienta z historią rozmów i dokumentów, aplikacja na komputer i telefon."
      serviceType="Wdrożenie systemu CRM"
    />
  );
}
