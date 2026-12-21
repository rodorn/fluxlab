import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("malarza");

export default function Page() {
  return <StronaBranzowa slug="malarza" />;
}
