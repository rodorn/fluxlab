import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("fizjoterapeuty");

export default function Page() {
  return <StronaBranzowa slug="fizjoterapeuty" />;
}
