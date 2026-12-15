import ArtykulProdukt from "@/components/ArtykulProdukt";

export default function StrefaWiedzyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <ArtykulProdukt wariant="pasek" />
    </>
  );
}
