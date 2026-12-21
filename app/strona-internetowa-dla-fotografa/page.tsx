import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("fotografa");

export default function Page() {
  return <StronaBranzowa slug="fotografa" />;
}
