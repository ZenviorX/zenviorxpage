import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { InlineNode, MarkdownBlock } from "@/lib/markdown";

function renderInline(nodes: InlineNode[], keyPrefix: string): ReactNode[] {
  return nodes.map((node, index) => {
    const key = `${keyPrefix}-${index}`;
    switch (node.type) {
      case "text":
        return node.value;
      case "strong":
        return (
          <strong key={key} className="font-semibold text-zinc-950">
            {renderInline(node.children, key)}
          </strong>
        );
      case "em":
        return (
          <em key={key} className="italic text-zinc-700">
            {renderInline(node.children, key)}
          </em>
        );
      case "del":
        return (
          <del key={key} className="text-zinc-400 line-through">
            {renderInline(node.children, key)}
          </del>
        );
      case "code":
        return (
          <code
            key={key}
            className="rounded-md border border-sky-200/70 bg-white/75 px-1.5 py-0.5 font-mono text-[0.86em] text-sky-900"
          >
            {node.value}
          </code>
        );
      case "image":
        return (
          <Image
            key={key}
            src={node.src}
            alt={node.alt}
            title={node.title}
            width={0}
            height={0}
            sizes="(max-width: 1024px) 100vw, 760px"
            className="my-2 inline-block h-auto max-w-full rounded-xl object-cover"
          />
        );
      case "link": {
        const isExternal = /^https?:\/\//i.test(node.href);
        if (isExternal) {
          return (
            <a
              key={key}
              href={node.href}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-sky-600/45 font-medium text-sky-700 transition hover:border-sky-700 hover:text-sky-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              {renderInline(node.children, key)}
            </a>
          );
        }
        return (
          <Link
            key={key}
            href={node.href}
            className="border-b border-sky-600/45 font-medium text-sky-700 transition hover:border-sky-700 hover:text-sky-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            {renderInline(node.children, key)}
          </Link>
        );
      }
    }
  });
}

export default function MarkdownContent({ blocks }: { blocks: MarkdownBlock[] }) {
  return (
    <div className="space-y-6 text-base leading-8 text-zinc-700 sm:text-[17px] sm:leading-[1.9]">
      {blocks.map((block, index) => {
        const key = `block-${index}`;
        switch (block.type) {
          case "heading": {
            const content = renderInline(block.children, key);
            if (block.level === 1 || block.level === 2) {
              return (
                <h2
                  key={key}
                  id={block.id}
                  className="scroll-mt-28 pt-5 font-serif-cn text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl"
                >
                  {content}
                </h2>
              );
            }
            if (block.level === 3) {
              return (
                <h3
                  key={key}
                  id={block.id}
                  className="scroll-mt-28 pt-3 font-serif-cn text-xl font-bold text-zinc-900 sm:text-2xl"
                >
                  {content}
                </h3>
              );
            }
            return (
              <h4 key={key} id={block.id} className="scroll-mt-28 pt-2 text-base font-bold text-zinc-900">
                {content}
              </h4>
            );
          }

          case "paragraph":
            return <p key={key}>{renderInline(block.children, key)}</p>;

          case "blockquote":
            return (
              <blockquote
                key={key}
                className="my-7 rounded-r-2xl border-l-4 border-sky-600 bg-white/65 px-5 py-4 font-serif-cn text-lg leading-relaxed text-zinc-800 shadow-sm"
              >
                <div className="space-y-3">
                  {block.paragraphs.map((para, pIndex) => (
                    <p key={`${key}-p-${pIndex}`}>{renderInline(para, `${key}-p-${pIndex}`)}</p>
                  ))}
                </div>
              </blockquote>
            );

          case "list": {
            const ListTag = block.ordered ? "ol" : "ul";
            return (
              <ListTag
                key={key}
                className={`space-y-2.5 pl-6 ${
                  block.ordered ? "list-decimal marker:font-semibold marker:text-sky-700" : "list-disc marker:text-sky-600"
                }`}
              >
                {block.items.map((item, itemIndex) => (
                  <li key={`${key}-li-${itemIndex}`} className="pl-1">
                    {renderInline(item, `${key}-li-${itemIndex}`)}
                  </li>
                ))}
              </ListTag>
            );
          }

          case "code":
            return (
              <div
                key={key}
                className="my-7 overflow-hidden rounded-2xl border border-slate-700/20 bg-slate-900 text-slate-100 shadow-[0_12px_28px_rgba(15,23,42,0.14)]"
              >
                <div className="flex items-center justify-between border-b border-slate-700/60 px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-slate-400">
                  <span>{block.language}</span>
                </div>
                <pre className="overflow-x-auto p-4 text-sm leading-7 sm:p-5">
                  <code className="font-mono">{block.code}</code>
                </pre>
              </div>
            );

          case "image":
            return (
              <figure key={key} className="my-8 overflow-hidden rounded-2xl border border-white/70 bg-white/70 p-2 shadow-sm">
                <Image
                  src={block.src}
                  alt={block.alt}
                  width={0}
                  height={0}
                  sizes="(max-width: 1024px) 100vw, 760px"
                  className="h-auto w-full rounded-xl object-cover"
                />
                {(block.title || block.alt) && (
                  <figcaption className="px-3 pb-1 pt-3 text-xs tracking-wide text-zinc-500">
                    {block.title ?? block.alt}
                  </figcaption>
                )}
              </figure>
            );

          case "hr":
            return <hr key={key} className="my-8 border-white/60" />;
        }
      })}
    </div>
  );
}
