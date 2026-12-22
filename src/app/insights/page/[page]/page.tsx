import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { getInsightsPageCount, InsightsIndex } from "@/components/blog/InsightsIndex";

type Params = { page: string };

export const dynamicParams = false;

// Includes page 1 so the route always has at least one static param (required
// by static export); /insights/page/1 canonicalises to /insights.
export function generateStaticParams(): Params[] {
  return Array.from({ length: getInsightsPageCount() }, (_, i) => ({ page: String(i + 1) }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { page } = await params;
  return pageMetadata({
    title: page === "1" ? "Insights" : `Insights — Page ${page}`,
    description: "Analysis and playbooks on African markets from Nineyard Consult.",
    path: page === "1" ? "/insights" : `/insights/page/${page}`,
  });
}

export default async function InsightsPaginatedPage({ params }: { params: Promise<Params> }) {
  const { page } = await params;
  const n = Number(page);
  if (!Number.isInteger(n) || n < 1 || n > getInsightsPageCount()) notFound();
  return <InsightsIndex page={n} />;
}
