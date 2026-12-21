import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("walbrzych");

export default function Page() {
  return <StronaMiasta slug="walbrzych" />;
}
