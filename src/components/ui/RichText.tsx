import Link from "next/link";
import React from "react";

/**
 * Renders a paragraph string that may contain markdown-style links:
 *   [link text](/url)
 *
 * Internal links (starting with /) use Next.js <Link>, external links use <a>.
 * Plain text is returned as-is for zero overhead on paragraphs without links.
 */
export function RichText({ children }: { children: string }) {
  // Fast path: no links in this string
  if (!children.includes("[")) {
    return <p>{children}</p>;
  }

  const parts: React.ReactNode[] = [];
  const regex = /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(children)) !== null) {
    // Push text before the link
    if (match.index > lastIndex) {
      parts.push(children.slice(lastIndex, match.index));
    }

    const linkText = match[1];
    const url = match[2];

    if (url.startsWith("/")) {
      // Internal link — use Next.js Link
      parts.push(
        <Link key={match.index} href={url} className="inline-link">
          {linkText}
        </Link>
      );
    } else {
      // External link
      parts.push(
        <a
          key={match.index}
          href={url}
          className="inline-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          {linkText}
        </a>
      );
    }

    lastIndex = match.index + match[0].length;
  }

  // Push remaining text after last link
  if (lastIndex < children.length) {
    parts.push(children.slice(lastIndex));
  }

  return <p>{parts}</p>;
}
