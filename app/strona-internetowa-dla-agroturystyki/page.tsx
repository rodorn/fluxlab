import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("agroturystyki");

export default function Page() {
  return <StronaBranzowa slug="agroturystyki" />;
}
