import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("rzeszow");

export default function Page() {
  return <StronaMiasta slug="rzeszow" />;
}
