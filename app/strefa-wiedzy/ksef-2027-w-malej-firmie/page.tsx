import ArtykulWideo, { metadaneArtykuluWideo } from "@/components/ArtykulWideo";
import d from "@/lib/wiedza-wideo/ksef-2027-w-malej-firmie.json";

export async function generateMetadata() {
  return metadaneArtykuluWideo(d);
}

export default function Page() {
  return (
    <ArtykulWideo
      d={d}
      formularz={{
        formId: "ksef27",
        naglowek:
          "Integracja KSeF od 1 900 zł netto. Zostaw kontakt, odpiszemy z ceną w godzinę",
        opis: "Jaki program do faktur masz? *",
        przycisk: "Wyślij, wycena integracji KSeF",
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
