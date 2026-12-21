import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("myjni-samochodowej");

export default function Page() {
  return <StronaBranzowa slug="myjni-samochodowej" />;
}
