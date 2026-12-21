import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("architekta");

export default function Page() {
  return <StronaBranzowa slug="architekta" />;
}
