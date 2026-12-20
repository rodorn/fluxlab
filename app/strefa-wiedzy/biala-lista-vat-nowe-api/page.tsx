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
      kartaKoniec={{
        tytul: "Pilnuj kontrahentów automatycznie, 29 zł/mies. netto",
        tekst:
          "Codziennie sprawdzamy Twoich kontrahentów na białej liście VAT i dajemy znać, gdy któryś zmieni status.",
        href: "/monitoring-kontrahentow",
        przycisk: "Zobacz, jak to działa",
        kup: "monitoring-kontrahentow",
      }}
      ramka={{
        tytul: "Sprawdzaj kontrahentów, zanim zapłacisz fakturę",
        tekst:
          "Kontrola faktur kosztowych z KSeF porównuje rachunki z białą listą VAT i zatrzymuje te z ryzykiem.",
        href: "/kontrola-faktur-kosztowych",
        przycisk: "Zobacz, jak to działa",
        kup: "kontrola-faktur",
      }}
    />
  );
}
