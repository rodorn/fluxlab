import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("kancelarii");

export default function Page() {
  return <StronaBranzowa slug="kancelarii" />;
}
