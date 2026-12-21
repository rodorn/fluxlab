import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("firmy-transportowej");

export default function Page() {
  return <StronaBranzowa slug="firmy-transportowej" />;
}
