import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("agenta-ubezpieczeniowego");

export default function Page() {
  return <StronaBranzowa slug="agenta-ubezpieczeniowego" />;
}
