import StronaBranzowa, { metadataBranzy } from "@/components/StronaBranzowa";

export const metadata = metadataBranzy("firmy-brukarskiej");

export default function Page() {
  return <StronaBranzowa slug="firmy-brukarskiej" />;
}
