import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { InsightsIndex } from "@/components/blog/InsightsIndex";

export const metadata: Metadata = pageMetadata({
  title: "Insights",
  description:
    "Analysis and playbooks on African markets: market entry, energy, retail, procurement, construction, digital and expert networks.",
  path: "/insights",
  keywords: ["African market insights", "Africa market entry", "Africa business analysis"],
});

export default function InsightsPage() {
  return <InsightsIndex page={1} />;
}
