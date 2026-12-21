import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("artysty");

export default function Page() {
  return <StronaBranzowa slug="artysty" />;
}
