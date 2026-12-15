import { notFound } from "next/navigation";
import Home from "@/app/page";
import { isSectionId } from "@/lib/sections";

export const dynamicParams = false;

export function generateStaticParams() {
  return ["catalog", "sources", "comparison", "india", "market"].map((section) => ({ section }));
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!isSectionId(section) || section === "overview") notFound();

  return <Home activeSection={section} />;
}
