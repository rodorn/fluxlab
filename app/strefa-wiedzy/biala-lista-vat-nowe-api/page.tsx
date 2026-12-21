import ArtykulWideo, { metadaneArtykuluWideo } from "@/components/ArtykulWideo";
import TesterBialejListy from "@/components/TesterBialejListy";
import d from "@/lib/wiedza-integracje/biala-lista-vat-nowe-api.json";

export async function generateMetadata() {
  return metadaneArtykuluWideo(d);
}

export default function Page() {
  return (
    <ArtykulWideo
      d={d}
      wstawka={<TesterBialejListy />}
      formularz={{
        formId: "biala_lista_naprawa",
        naglowek:
          "Program albo skrypt przestał sprawdzać białą listę? Przepniemy go na nowe API od 250 zł netto",
        opis: "Co nie działa? np. własny skrypt w PHP, Comarch, n8n *",
        przycisk: "Wyślij, odpiszemy z ceną",
      }}
      kartaKoniec={{
        tytul: "Sprawdzaj kontrahentów, zanim zapłacisz fakturę",
        tekst:
          "Kontrola faktur kosztowych z KSeF porównuje rachunki z białą listą VAT i zatrzymuje te z ryzykiem.",
        href: "/kontrola-faktur-kosztowych",
        przycisk: "Zobacz, jak to działa",
        kup: "kontrola-faktur",
      }}
      ramka={{
        tytul:
          "Nie chcesz pilnować API? Sprawdzamy kontrahentów za Ciebie, 29 zł/mies. netto",
        tekst:
          "Bez kodu, limitów zapytań i zmian adresów. Codziennie sprawdzamy Twoich kontrahentów na białej liście VAT i piszemy, gdy któryś zmieni status albo rachunek.",
        href: "/monitoring-kontrahentow",
        przycisk: "Zobacz, jak to działa",
        kup: "monitoring-kontrahentow",
        wczesnie: 1,
      }}
    />
  );
}
