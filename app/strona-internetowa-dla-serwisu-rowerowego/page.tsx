import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("serwisu-rowerowego");

export default function Page() {
  return <StronaBranzowa slug="serwisu-rowerowego" />;
}
