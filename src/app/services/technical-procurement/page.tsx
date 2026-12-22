import type { Metadata } from "next";
import { getPillar } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

const SLUG = "technical-procurement";
const pillar = getPillar(SLUG)!;

export const metadata: Metadata = pageMetadata({
  title: pillar.title,
  description: pillar.metaDescription,
  path: `/services/${SLUG}`,
  keywords: pillar.keywords,
  image: pillar.image,
});

export default function Page() {
  return <ServicePageTemplate slug={SLUG} />;
}
