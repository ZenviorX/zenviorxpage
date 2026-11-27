import { getPostSummaries, parsePostDate } from "@/lib/posts";
import { siteConfig } from "../site";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const posts = getPostSummaries();

  const itemsXml = posts
    .map((post) => {
      const link = `${siteConfig.url}/blog/${post.slug}/`;
      const parsedDate = parsePostDate(post.date);
      const lines = [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
      ];
      if (parsedDate) {
        lines.push(`      <pubDate>${parsedDate.toUTCString()}</pubDate>`);
      }
      lines.push(
        `      <category>${escapeXml(post.category)}</category>`,
        `      <description>${escapeXml(post.summary || post.title)}</description>`,
        "    </item>",
      );
      return lines.join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(siteConfig.title)}</title>`,
    `    <link>${escapeXml(siteConfig.url)}/</link>`,
    `    <description>${escapeXml(siteConfig.description)}</description>`,
    "    <language>zh-CN</language>",
    `    <atom:link href="${escapeXml(siteConfig.url)}/feed.xml" rel="self" type="application/rss+xml" />`,
    itemsXml,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
