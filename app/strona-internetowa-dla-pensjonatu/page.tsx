import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("pensjonatu");

export default function Page() {
  return <StronaBranzowa slug="pensjonatu" />;
}
