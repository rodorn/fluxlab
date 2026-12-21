import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("firmy-ogrodniczej");

export default function Page() {
  return <StronaBranzowa slug="firmy-ogrodniczej" />;
}
