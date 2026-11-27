import fs from "node:fs";
import path from "node:path";
import { parseMarkdown, type ParsedMarkdown } from "./markdown";

export type PostSummary = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  category: string;
  tags: string[];
  cover?: string;
  featured: boolean;
  readingMinutes: number;
  wordCount: number;
};

export type BlogPost = PostSummary & {
  content: string;
  parsed: ParsedMarkdown;
};

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
let cachedPosts: BlogPost[] | null = null;

function stripQuotes(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

export function parseFrontmatter(raw: string): { meta: Record<string, string | string[] | boolean>; body: string } {
  const normalized = raw.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const match = normalized.match(/^---[ \t]*\n(?:([\s\S]*?)\n)?---[ \t]*(?:\n([\s\S]*))?$/);
  if (!match) {
    return { meta: {}, body: normalized };
  }

  const header = match[1] ?? "";
  const body = (match[2] ?? "").trim();
  const meta: Record<string, string | string[] | boolean> = {};

  let currentArrayKey: string | null = null;

  for (const line of header.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    if (currentArrayKey && trimmed.startsWith("- ")) {
      const existing = meta[currentArrayKey];
      const item = stripQuotes(trimmed.slice(2));
      if (Array.isArray(existing)) {
        existing.push(item);
      } else {
        meta[currentArrayKey] = [item];
      }
      continue;
    }

    currentArrayKey = null;
    const colonIndex = trimmed.indexOf(":");
    if (colonIndex === -1) continue;

    const key = trimmed.slice(0, colonIndex).trim();
    const rawValue = trimmed.slice(colonIndex + 1).trim();

    if (!rawValue) {
      meta[key] = [];
      currentArrayKey = key;
      continue;
    }

    if (rawValue.startsWith("[") && rawValue.endsWith("]")) {
      const inner = rawValue.slice(1, -1).trim();
      meta[key] = inner
        ? inner
            .split(",")
            .map((entry) => stripQuotes(entry))
            .filter(Boolean)
        : [];
      continue;
    }

    if (rawValue === "true" || rawValue === "false") {
      meta[key] = rawValue === "true";
      continue;
    }

    meta[key] = stripQuotes(rawValue);
  }

  return { meta, body };
}

function estimateReadingMetrics(markdownBody: string): { wordCount: number; readingMinutes: number } {
  const plain = markdownBody
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_~-]/g, " ");

  const cjkChars = (plain.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu) ?? []).length;
  const latinWords = (plain.replace(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu, " ").match(/[A-Za-z0-9_]+/g) ?? []).length;

  const wordCount = cjkChars + latinWords;
  const readingMinutes = Math.max(1, Math.ceil(cjkChars / 320 + latinWords / 200));

  return { wordCount, readingMinutes };
}

function readPostFile(filename: string): BlogPost | null {
  const fullPath = path.join(POSTS_DIR, filename);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { meta, body } = parseFrontmatter(raw);

  if (meta.draft === true) {
    return null;
  }

  const slug = filename.replace(/\.md$/i, "");
  const title = typeof meta.title === "string" && meta.title ? meta.title : slug;
  const date = typeof meta.date === "string" && meta.date ? meta.date : "2026-01-01";
  const summary = typeof meta.summary === "string" ? meta.summary : "";
  const category = typeof meta.category === "string" && meta.category ? meta.category : "随笔";
  const tags = Array.isArray(meta.tags)
    ? meta.tags
    : typeof meta.tags === "string" && meta.tags
      ? meta.tags.split(",").map((t) => t.trim()).filter(Boolean)
      : [];
  const cover = typeof meta.cover === "string" && meta.cover ? meta.cover : undefined;
  const featured = meta.featured === true;

  const { wordCount, readingMinutes } = estimateReadingMetrics(body);
  const parsed = parseMarkdown(body);

  return {
    slug,
    title,
    date,
    summary,
    category,
    tags,
    cover,
    featured,
    readingMinutes,
    wordCount,
    content: body,
    parsed,
  };
}

export function getAllPosts(): BlogPost[] {
  if (process.env.NODE_ENV === "production" && cachedPosts) {
    return cachedPosts;
  }

  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"));

  const posts = files
    .map(readPostFile)
    .filter((post): post is BlogPost => post !== null)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));

  if (process.env.NODE_ENV === "production") {
    cachedPosts = posts;
  }

  return posts;
}

export function getPostSummaries(): PostSummary[] {
  return getAllPosts().map((post) => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    summary: post.summary,
    category: post.category,
    tags: post.tags,
    cover: post.cover,
    featured: post.featured,
    readingMinutes: post.readingMinutes,
    wordCount: post.wordCount,
  }));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function getAdjacentPosts(slug: string): { previous: PostSummary | null; next: PostSummary | null } {
  const summaries = getPostSummaries();
  const index = summaries.findIndex((post) => post.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: index < summaries.length - 1 ? summaries[index + 1] : null,
    next: index > 0 ? summaries[index - 1] : null,
  };
}

export function parsePostDate(dateStr: string): Date | null {
  const match = dateStr.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }

  return new Date(`${match[1]}-${match[2]}-${match[3]}T00:00:00+08:00`);
}

export function formatPostDate(dateStr: string): string {
  const match = dateStr.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return dateStr;
  return `${match[1]} 年 ${Number(match[2])} 月 ${Number(match[3])} 日`;
}
