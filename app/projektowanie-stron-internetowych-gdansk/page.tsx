import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("gdansk");

export default function Page() {
  return <StronaMiasta slug="gdansk" />;
}
