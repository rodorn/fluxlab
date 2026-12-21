import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("geodety");

export default function Page() {
  return <StronaBranzowa slug="geodety" />;
}
