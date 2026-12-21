import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("firmy-produkcyjnej");

export default function Page() {
  return <StronaBranzowa slug="firmy-produkcyjnej" />;
}
