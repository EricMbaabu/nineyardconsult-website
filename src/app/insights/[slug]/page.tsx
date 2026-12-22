import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllInsights, getInsight } from "@/lib/insights";
import { pageMetadata } from "@/lib/metadata";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CTABand } from "@/components/sections/CTABand";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getAllInsights().map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) return {};
  return pageMetadata({
    title: insight.title,
    description: insight.excerpt,
    path: `/insights/${insight.slug}`,
    image: insight.image,
    type: "article",
  });
}

/** Internal links in MDX use next/link; external links open in a new tab. */
const mdxComponents = {
  a: ({ href = "", children }: { href?: string; children?: React.ReactNode }) =>
    href.startsWith("/") ? (
      <Link href={href}>{children}</Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
};

export default async function InsightPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) notFound();

  const related = getAllInsights()
    .filter((i) => i.slug !== insight.slug)
    .sort((a, b) => Number(b.category === insight.category) - Number(a.category === insight.category))
    .slice(0, 3);

  return (
    <>
      <ArticleLayout insight={insight}>
        <MDXRemote source={insight.content} components={mdxComponents} />
      </ArticleLayout>

      {related.length > 0 && (
        <section className="section section-warm">
          <div className="section-center">
            <SectionHeader tag="Keep Reading" title="More Insights" center />
            <div className="articles-grid">
              {related.map((i) => (
                <ArticleCard key={i.slug} insight={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABand />
    </>
  );
}
