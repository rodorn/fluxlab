import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("warsztatu-motocyklowego");

export default function Page() {
  return <StronaBranzowa slug="warsztatu-motocyklowego" />;
}
