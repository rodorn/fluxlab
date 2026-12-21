import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("biura-nieruchomosci");

export default function Page() {
  return <StronaBranzowa slug="biura-nieruchomosci" />;
}
