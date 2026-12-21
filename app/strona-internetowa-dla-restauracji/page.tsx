import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("restauracji");

export default function Page() {
  return <StronaBranzowa slug="restauracji" />;
}
