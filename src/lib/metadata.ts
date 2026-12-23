import type { Metadata } from "next";
import { LOGO_SRC, SITE_NAME, SITE_URL } from "@/lib/constants";

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  type?: "website" | "article";
}

/** Builds consistent per-page metadata (title, canonical, Open Graph, Twitter). */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  image,
  type = "website",
}: PageMetaInput): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const url = `${SITE_URL}${path}`;
  const ogImage = `${SITE_URL}${image || "/og-image.png"}`;
  return {
    title: fullTitle,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      type,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}
