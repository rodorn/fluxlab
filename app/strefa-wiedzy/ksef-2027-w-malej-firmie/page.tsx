import ArtykulWideo, { metadaneArtykuluWideo } from "@/components/ArtykulWideo";
import d from "@/lib/wiedza-wideo/ksef-2027-w-malej-firmie.json";

export async function generateMetadata() {
  return metadaneArtykuluWideo(d);
}

export default function Page() {
  return (
    <ArtykulWideo
      d={d}
      kwizKsef
      formularz={{
        formId: "ksef27",
        naglowek:
          "Integracja KSeF od 1 900 zł netto. Zostaw kontakt, odpiszemy z ceną",
        opis: "Jaki program do faktur masz? *",
        przycisk: "Wyślij, wycena integracji KSeF",
      }}
      kartaKoniec={{
        tytul: "Integracja KSeF z Twoim programem od 1 900 zł netto",
        tekst:
          "Podłączamy system do faktur, sklep albo ERP do KSeF w 5 dni roboczych. Kod i dostępy zostają u Ciebie.",
        href: "/ksef-integracja-erp",
        przycisk: "Zobacz zakres i cenę",
      }}
      ramka={{
        tytul: "Faktury z Excela do KSeF bez nowego systemu",
        tekst:
          "Wgrywasz arkusz, a my wystawiamy faktury w KSeF. Sprawdzisz, jak to działa, zanim cokolwiek zapłacisz.",
        href: "/faktury-z-excela-do-ksef",
        przycisk: "Zobacz, jak to działa",
        kup: "faktury-z-excela",
      }}
    />
  );
}
