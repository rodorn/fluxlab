import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("parafii");

export default function Page() {
  return <StronaBranzowa slug="parafii" />;
}
