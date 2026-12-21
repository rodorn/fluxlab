import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("biura-podrozy");

export default function Page() {
  return <StronaBranzowa slug="biura-podrozy" />;
}
