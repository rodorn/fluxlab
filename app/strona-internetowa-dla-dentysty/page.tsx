import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("dentysty");

export default function Page() {
  return <StronaBranzowa slug="dentysty" />;
}
