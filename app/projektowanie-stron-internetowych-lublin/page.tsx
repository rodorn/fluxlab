import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("lublin");

export default function Page() {
  return <StronaMiasta slug="lublin" />;
}
