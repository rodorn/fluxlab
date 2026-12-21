import StronaMiasta, { metaMiasta } from "@/components/StronaMiasta";

export const metadata = metaMiasta("poznan");

export default function Page() {
  return <StronaMiasta slug="poznan" />;
}
