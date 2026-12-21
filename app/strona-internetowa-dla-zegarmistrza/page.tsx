import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("zegarmistrza");

export default function Page() {
  return <StronaBranzowa slug="zegarmistrza" />;
}
