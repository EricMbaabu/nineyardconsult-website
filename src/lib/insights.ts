import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const INSIGHTS_DIR = path.join(process.cwd(), "src", "content", "insights");

export interface InsightMeta {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  featured: boolean;
  image: string;
  author: string;
}

export interface Insight extends InsightMeta {
  content: string;
}

function readInsight(file: string): Insight {
  const raw = fs.readFileSync(path.join(INSIGHTS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  return {
    slug: file.replace(/\.mdx?$/, ""),
    title: String(data.title ?? ""),
    // gray-matter parses unquoted YAML dates into Date objects
    date:
      data.date instanceof Date
        ? data.date.toISOString().slice(0, 10)
        : String(data.date ?? ""),
    category: String(data.category ?? ""),
    excerpt: String(data.excerpt ?? ""),
    featured: Boolean(data.featured),
    image: String(data.image ?? ""),
    author: String(data.author ?? "Nineyard Consult"),
    content,
  };
}

/** All insights, newest first. */
export function getAllInsights(): Insight[] {
  if (!fs.existsSync(INSIGHTS_DIR)) return [];
  return fs
    .readdirSync(INSIGHTS_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(readInsight)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getInsight(slug: string): Insight | undefined {
  return getAllInsights().find((i) => i.slug === slug);
}

/** Featured article first, then the most recent others. */
export function getFeaturedInsights(count = 3): Insight[] {
  const all = getAllInsights();
  const featured = all.find((i) => i.featured) ?? all[0];
  if (!featured) return [];
  return [featured, ...all.filter((i) => i.slug !== featured.slug)].slice(0, count);
}

export function getInsightsByCategories(categories: string[], count = 3): Insight[] {
  return getAllInsights()
    .filter((i) => categories.includes(i.category))
    .slice(0, count);
}

export function formatDate(date: string): string {
  const d = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export const INSIGHTS_PAGE_SIZE = 6;
