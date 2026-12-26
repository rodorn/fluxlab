import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";
import NotaTokenKsef from "@/components/NotaTokenKsef";
import PrzykladMailaKsef from "@/components/PrzykladMailaKsef";

export const metadata: Metadata = {
  title: "Powiadomienia z KSeF na maila o nowych fakturach | Fluxlab",
  description:
    "Powiadomienia o nowych fakturach z KSeF na maila, codziennie rano, z PDF, XML i zestawieniem do Excela. Bez logowania. 14 dni za darmo, potem 19 zł netto/mies.",
  alternates: { canonical: "/faktury-kosztowe-z-ksef-na-mail" },
  openGraph: {
    title: "Powiadomienia z KSeF na maila o nowych fakturach | Fluxlab",
    description: "Powiadomienia o nowych fakturach z KSeF na maila, codziennie rano, z PDF, XML i zestawieniem do Excela. Bez logowania. 14 dni za darmo, potem 19 zł netto/mies.",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Fluxlab, faktury kosztowe z KSeF na maila" }],
  },
};

export default function Page() {
  return (
    <ProductLanding
      slug="faktury-kosztowe-z-ksef-na-mail"
      breadcrumb="Faktury kosztowe z KSeF na maila"
      eyebrow="KSeF dla firm"
      h1="Faktury z KSeF na maila, codziennie rano"
      lead="KSeF nie wysyła powiadomień o nowych fakturach, my tak. Podajesz NIP i token, a rano dostajesz nowe faktury od dostawców jako PDF i XML, z danymi do przelewu i zestawieniem do Excela. Bez logowania do KSeF. 14 dni za darmo, bez podawania karty."
      ctaLabel="Włącz faktury na maila"
      ctaZamow="Włącz faktury na maila, 19 zł/mies."
      ctaNote="19 zł netto miesięcznie, rezygnacja w dowolnym dniu"
      powiazane={[
        {
          przed: "Masz już plik XML i chcesz go tylko przeczytać? Otwórz",
          kotwica: "podgląd faktury KSeF",
          href: "/podglad-faktury-ksef",
          po: ", za darmo.",
        },
        {
          przed: "Księgowa woli raz w miesiącu komplet? Zobacz",
          kotwica: "paczkę miesięczną dla biura",
          href: "/paczka-miesieczna-dla-biura",
          po: ".",
        },
        {
          przed: "Nie wiesz, czy firma jest gotowa na KSeF? Zrób",
          kotwica: "test gotowości na KSeF 2027",
          href: "/ksef-2027",
          po: ".",
        },
      ]}
      podNaglowkiem={<PrzykladMailaKsef />}
      checks={[
        {
          title: "Powiadomienia z KSeF tylko wtedy, gdy jest nowa faktura",
          desc: "Rano dostajesz powiadomienie na maila, jeśli w ciągu poprzedniej doby w KSeF pojawiła się faktura kosztowa. Bez nowych faktur nie wysyłamy nic.",
        },
        {
          title: "Dane do przelewu od razu w mailu",
          desc: "Przy każdej fakturze widzisz odbiorcę, konto, kwotę, termin i numer KSeF, który od 1 stycznia 2027 podaje się w przelewie między czynnymi podatnikami VAT.",
        },
        {
          title: "Pliki gotowe do księgowania",
          desc: "W załączniku ZIP: XML z KSeF i PDF każdej faktury oraz zestawienie CSV z numerami, kontrahentami i kwotami, do otwarcia w Excelu.",
        },
        {
          title: "Token tylko do odczytu faktur, usuwany po rezygnacji",
          desc: "Token zapisujemy zaszyfrowany i używamy wyłącznie do pobrania faktur. Po anulowaniu subskrypcji usuwamy go przy najbliższym przebiegu.",
        },
      ]}
      poCenniku={<NotaTokenKsef />}
      pricing={[
        {
          name: "Faktury kosztowe codziennie",
          price: "19 zł/mies.",
          kup: "faktury-kosztowe",
          desc: "Netto. Jedna firma, jeden NIP, jeden adres e-mail i opcjonalnie drugi, na przykład księgowej.",
          features: [
            "nowe faktury kosztowe z KSeF co rano",
            "dane do przelewu w treści: konto, kwota, termin, numer KSeF",
            "XML, PDF i zestawienie CSV",
            "pierwszy mail od razu, z fakturami z ostatnich 7 dni",
            "rezygnacja w dowolnym dniu",
          ],
          featured: true,
        },
      ]}
      faq={[
        {
          q: "Ile to kosztuje?",
          a: "19 zł netto miesięcznie, bez opłaty na start i bez umowy na czas określony. Rezygnujesz w dowolnym dniu. Więcej o tym, co zmienia KSeF, piszemy w artykułach o KSeF.",
          linki: [{ fraza: "artykułach o KSeF", href: "/strefa-wiedzy/kategoria/ksef" }],
        },
        {
          q: "Skąd wziąć token KSeF?",
          a: "W Aplikacji Podatnika KSeF, w zakładce Tokeny, wybierz Generuj token i zaznacz uprawnienie do przeglądania faktur. Zaraz po zamówieniu, przy polu na token, znajdziesz krótką instrukcję. Token sprzed 2027 roku działa do 30 listopada 2027 r., a gdy przestanie działać, dostaniesz od nas maila.",
        },
        {
          q: "O której przychodzą faktury?",
          a: "Rano, po siódmej. Wiadomość zawiera faktury, które pojawiły się w KSeF od poprzedniego maila.",
        },
        {
          tytul: "Gdy token przestanie działać",
          a: "Wyślemy Ci wiadomość z linkiem do formularza, w którym podasz nowy token. Faktury z czasu przerwy dojdą po jego podaniu.",
        },
        {
          tytul: "Dane po rezygnacji",
          a: "NIP i token usuwamy przy najbliższym przebiegu po anulowaniu subskrypcji. Wysłane maile zostają w skrzynkach ich odbiorców.",
        },
        {
          q: "Jak zrezygnować?",
          a: "W dowolnym dniu, odpisując na mail z fakturami. Za niewykorzystane dni zwracamy pieniądze.",
        },
      ]}
      formId="order_faktury_kosztowe"
      formHeading="Włącz faktury na maila"
      formIntro="Zaraz po zamówieniu podasz NIP i token KSeF."
      submitLabel="Włącz faktury"
      microCopy="Rezygnacja w dowolnym dniu, płacisz za dni korzystania."
      serviceName="Faktury kosztowe z KSeF na maila"
      serviceDesc="Codziennie rano mail z nowymi fakturami kosztowymi z KSeF (XML, PDF, zestawienie CSV). 19 zł netto miesięcznie."
      serviceType="Automatyzacja księgowości"
    />
  );
}
