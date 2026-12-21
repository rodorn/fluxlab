import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("malej-firmy");

export default function Page() {
  return <StronaBranzowa slug="malej-firmy" />;
}
