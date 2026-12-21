import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("warsztatu-samochodowego");

export default function Page() {
  return <StronaBranzowa slug="warsztatu-samochodowego" />;
}
