import ArtykulWideo, { metadaneArtykuluWideo } from "@/components/ArtykulWideo";
import d from "@/lib/wiedza-integracje/biala-lista-vat-nowe-api.json";

export async function generateMetadata() {
  return metadaneArtykuluWideo(d);
}

export default function Page() {
  return (
    <ArtykulWideo
      d={d}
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
