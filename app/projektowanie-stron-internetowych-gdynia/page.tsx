import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("gdynia");

export default function Page() {
  return <StronaMiasta slug="gdynia" />;
}
