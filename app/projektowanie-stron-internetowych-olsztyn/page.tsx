import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("olsztyn");

export default function Page() {
  return <StronaMiasta slug="olsztyn" />;
}
