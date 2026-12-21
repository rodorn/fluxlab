import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("domu-opieki");

export default function Page() {
  return <StronaBranzowa slug="domu-opieki" />;
}
