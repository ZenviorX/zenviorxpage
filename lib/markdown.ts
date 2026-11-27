export type InlineNode =
  | { type: "text"; value: string }
  | { type: "strong"; children: InlineNode[] }
  | { type: "em"; children: InlineNode[] }
  | { type: "del"; children: InlineNode[] }
  | { type: "code"; value: string }
  | { type: "link"; href: string; children: InlineNode[] }
  | { type: "image"; src: string; alt: string; title?: string };

export type TocHeading = {
  id: string;
  level: 2 | 3;
  text: string;
};

export type MarkdownBlock =
  | { type: "heading"; level: 1 | 2 | 3 | 4; id: string; text: string; children: InlineNode[] }
  | { type: "paragraph"; children: InlineNode[] }
  | { type: "blockquote"; paragraphs: InlineNode[][] }
  | { type: "list"; ordered: boolean; items: InlineNode[][] }
  | { type: "code"; language: string; code: string }
  | { type: "image"; src: string; alt: string; title?: string }
  | { type: "hr" };

export type ParsedMarkdown = {
  blocks: MarkdownBlock[];
  headings: TocHeading[];
};

const SAFE_URL_RE = /^(https?:\/\/|\/(?!\/)|#)/i;

export function sanitizeHref(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !SAFE_URL_RE.test(trimmed)) {
    return null;
  }
  return trimmed;
}

function slugifyHeading(text: string, usedIds: Map<string, number>): string {
  const base =
    text
      .toLowerCase()
      .trim()
      .replace(/[^\p{L}\p{N}\s-]/gu, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "") || "section";

  const count = usedIds.get(base) ?? 0;
  usedIds.set(base, count + 1);
  return count === 0 ? base : `${base}-${count + 1}`;
}

function findClosingParen(input: string, start: number): number {
  let depth = 1;
  for (let i = start; i < input.length; i += 1) {
    if (input[i] === "\\" && i + 1 < input.length) {
      i += 1;
      continue;
    }
    if (input[i] === "(") depth += 1;
    else if (input[i] === ")") {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

// Skip inline code spans so delimiters like `a**b` do not close outer formatting early.
function findClosingDelimiter(input: string, start: number, marker: string): number {
  for (let i = start; i < input.length; i += 1) {
    if (input[i] === "\\" && i + 1 < input.length) {
      i += 1;
      continue;
    }
    if (input[i] === "`") {
      const codeEnd = input.indexOf("`", i + 1);
      if (codeEnd !== -1) {
        i = codeEnd;
        continue;
      }
    }
    if (input.startsWith(marker, i)) {
      return i;
    }
  }
  return -1;
}

function parseLinkTarget(raw: string): { url: string; title?: string } | null {
  const match = raw.trim().match(/^(\S+?)(?:\s+"([^"]*)")?$/);
  if (!match) return null;
  return { url: match[1], title: match[2] || undefined };
}

function parseInline(input: string): InlineNode[] {
  const nodes: InlineNode[] = [];
  let index = 0;

  const pushText = (value: string) => {
    if (!value) return;
    const prev = nodes[nodes.length - 1];
    if (prev && prev.type === "text") {
      prev.value += value;
    } else {
      nodes.push({ type: "text", value });
    }
  };

  while (index < input.length) {
    if (input[index] === "\\" && index + 1 < input.length) {
      pushText(input[index + 1]);
      index += 2;
      continue;
    }

    if (input[index] === "`") {
      const end = input.indexOf("`", index + 1);
      if (end !== -1) {
        nodes.push({ type: "code", value: input.slice(index + 1, end) });
        index = end + 1;
        continue;
      }
    }

    // Inline image ![alt](src "title")
    if (input[index] === "!" && input[index + 1] === "[") {
      const closeBracket = input.indexOf("]", index + 2);
      if (closeBracket !== -1 && input[closeBracket + 1] === "(") {
        const closeParen = findClosingParen(input, closeBracket + 2);
        if (closeParen !== -1) {
          const alt = input.slice(index + 2, closeBracket);
          const target = parseLinkTarget(input.slice(closeBracket + 2, closeParen));
          const safeSrc = target ? sanitizeHref(target.url) : null;
          if (safeSrc) {
            nodes.push({ type: "image", src: safeSrc, alt, title: target?.title });
          } else {
            pushText(alt);
          }
          index = closeParen + 1;
          continue;
        }
      }
    }

    // Link [label](url)
    if (input[index] === "[") {
      const closeBracket = input.indexOf("]", index + 1);
      if (closeBracket !== -1 && input[closeBracket + 1] === "(") {
        const closeParen = findClosingParen(input, closeBracket + 2);
        if (closeParen !== -1) {
          const label = input.slice(index + 1, closeBracket);
          const target = parseLinkTarget(input.slice(closeBracket + 2, closeParen));
          const safeHref = target ? sanitizeHref(target.url) : null;
          if (safeHref) {
            nodes.push({
              type: "link",
              href: safeHref,
              children: parseInline(label),
            });
          } else {
            pushText(label);
          }
          index = closeParen + 1;
          continue;
        }
      }
    }

    if (input.startsWith("**", index)) {
      const end = findClosingDelimiter(input, index + 2, "**");
      if (end !== -1 && end > index + 2) {
        nodes.push({
          type: "strong",
          children: parseInline(input.slice(index + 2, end)),
        });
        index = end + 2;
        continue;
      }
    }

    if (input.startsWith("~~", index)) {
      const end = findClosingDelimiter(input, index + 2, "~~");
      if (end !== -1 && end > index + 2) {
        nodes.push({
          type: "del",
          children: parseInline(input.slice(index + 2, end)),
        });
        index = end + 2;
        continue;
      }
    }

    if (input[index] === "*" && input[index + 1] !== "*") {
      const end = findClosingDelimiter(input, index + 1, "*");
      if (end !== -1 && end > index + 1) {
        nodes.push({
          type: "em",
          children: parseInline(input.slice(index + 1, end)),
        });
        index = end + 1;
        continue;
      }
    }

    pushText(input[index]);
    index += 1;
  }

  return nodes;
}

function stripInlineFormatting(text: string): string {
  return text
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*~]/g, "")
    .trim();
}

export function parseMarkdown(source: string): ParsedMarkdown {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const blocks: MarkdownBlock[] = [];
  const headings: TocHeading[] = [];
  const usedIds = new Map<string, number>();

  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Fenced code block (supports languages like c++ and optional info strings)
    const fenceMatch = trimmed.match(/^```([^\s`]*)(?:\s+.*)?$/);
    if (fenceMatch) {
      const language = fenceMatch[1] || "text";
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !/^```\s*$/.test(lines[i].trim())) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push({ type: "code", language, code: codeLines.join("\n") });
      continue;
    }

    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push({ type: "hr" });
      i += 1;
      continue;
    }

    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length as 1 | 2 | 3 | 4;
      const rawText = headingMatch[2].replace(/\s+#+$/, "").trim();
      const plainText = stripInlineFormatting(rawText);
      const id = slugifyHeading(plainText, usedIds);
      blocks.push({
        type: "heading",
        level,
        id,
        text: plainText,
        children: parseInline(rawText),
      });
      if (level === 2 || level === 3) {
        headings.push({ id, level, text: plainText });
      }
      i += 1;
      continue;
    }

    const imageMatch = trimmed.match(/^!\[([^\]]*)\]\((\S+?)(?:\s+"([^"]*)")?\)$/);
    if (imageMatch) {
      const safeSrc = sanitizeHref(imageMatch[2]);
      if (safeSrc) {
        blocks.push({
          type: "image",
          alt: imageMatch[1],
          src: safeSrc,
          title: imageMatch[3] || undefined,
        });
      }
      i += 1;
      continue;
    }

    if (trimmed.startsWith(">")) {
      const quoteParagraphs: InlineNode[][] = [];
      let buffer: string[] = [];

      while (i < lines.length && lines[i].trim().startsWith(">")) {
        const content = lines[i].trim().replace(/^>\s?/, "");
        if (!content) {
          if (buffer.length > 0) {
            quoteParagraphs.push(parseInline(buffer.join(" ")));
            buffer = [];
          }
        } else {
          buffer.push(content);
        }
        i += 1;
      }

      if (buffer.length > 0) {
        quoteParagraphs.push(parseInline(buffer.join(" ")));
      }

      if (quoteParagraphs.length > 0) {
        blocks.push({ type: "blockquote", paragraphs: quoteParagraphs });
      }
      continue;
    }

    const isUnordered = /^[-*]\s+/.test(trimmed);
    const isOrdered = /^\d+\.\s+/.test(trimmed);
    if (isUnordered || isOrdered) {
      const ordered = isOrdered;
      const itemRegex = ordered ? /^\d+\.\s+(.+)$/ : /^[-*]\s+(.+)$/;
      const items: InlineNode[][] = [];

      while (i < lines.length) {
        const current = lines[i].trim();
        const match = current.match(itemRegex);
        if (!match) break;
        items.push(parseInline(match[1]));
        i += 1;
      }

      blocks.push({ type: "list", ordered, items });
      continue;
    }

    const paraLines: string[] = [];
    while (i < lines.length) {
      const current = lines[i].trim();
      if (
        !current ||
        current.startsWith("```") ||
        current.startsWith(">") ||
        /^#{1,4}\s+/.test(current) ||
        /^(-{3,}|\*{3,}|_{3,})$/.test(current) ||
        /^[-*]\s+/.test(current) ||
        /^\d+\.\s+/.test(current) ||
        /^!\[([^\]]*)\]\(/.test(current)
      ) {
        break;
      }
      paraLines.push(current);
      i += 1;
    }

    if (paraLines.length > 0) {
      blocks.push({
        type: "paragraph",
        children: parseInline(paraLines.join(" ")),
      });
    } else {
      i += 1;
    }
  }

  return { blocks, headings };
}
