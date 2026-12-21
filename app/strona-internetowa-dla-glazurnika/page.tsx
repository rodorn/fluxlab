import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("glazurnika");

export default function Page() {
  return <StronaBranzowa slug="glazurnika" />;
}
