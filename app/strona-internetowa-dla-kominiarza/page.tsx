import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("kominiarza");

export default function Page() {
  return <StronaBranzowa slug="kominiarza" />;
}
