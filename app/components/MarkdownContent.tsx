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
          <strong key={key} className="font-semibold text-white">
            {renderInline(node.children, key)}
          </strong>
        );
      case "em":
        return (
          <em key={key} className="italic text-white/85">
            {renderInline(node.children, key)}
          </em>
        );
      case "del":
        return (
          <del key={key} className="text-white/45 line-through">
            {renderInline(node.children, key)}
          </del>
        );
      case "code":
        return (
          <code
            key={key}
            className="rounded-md border border-white/12 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.86em] text-white/90"
          >
            {node.value}
          </code>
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
              className="border-b border-white/30 text-white transition hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              {renderInline(node.children, key)}
            </a>
          );
        }
        return (
          <Link
            key={key}
            href={node.href}
            className="border-b border-white/30 text-white transition hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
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
    <div className="space-y-6 text-base leading-8 text-white/74 sm:text-[17px] sm:leading-[1.95]">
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
                  className="scroll-mt-28 pt-6 font-serif-cn text-2xl font-normal tracking-tight text-white sm:text-3xl"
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
                  className="scroll-mt-28 pt-3 font-serif-cn text-xl font-normal text-white/95 sm:text-2xl"
                >
                  {content}
                </h3>
              );
            }
            return (
              <h4 key={key} id={block.id} className="scroll-mt-28 pt-2 text-base font-semibold text-white/90">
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
                className="my-8 border-l-2 border-white/30 bg-white/[0.025] px-6 py-4 font-serif-cn text-lg leading-relaxed text-white/82 rounded-r-2xl"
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
                  block.ordered ? "list-decimal marker:text-white/45" : "list-disc marker:text-white/40"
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
                className="my-7 overflow-hidden rounded-2xl border border-white/12 bg-[#05070b]"
              >
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-white/40">
                  <span>{block.language}</span>
                </div>
                <pre className="overflow-x-auto p-4 text-sm leading-7 text-white/85 sm:p-5">
                  <code className="font-mono">{block.code}</code>
                </pre>
              </div>
            );

          case "image":
            return (
              <figure key={key} className="my-8 overflow-hidden rounded-2xl border border-white/12 bg-white/[0.02]">
                <Image
                  src={block.src}
                  alt={block.alt}
                  width={1600}
                  height={1067}
                  sizes="(max-width: 1024px) 100vw, 760px"
                  className="h-auto w-full object-cover"
                />
                {(block.title || block.alt) && (
                  <figcaption className="border-t border-white/10 px-4 py-3 text-xs tracking-wide text-white/45">
                    {block.title ?? block.alt}
                  </figcaption>
                )}
              </figure>
            );

          case "hr":
            return <hr key={key} className="my-10 border-white/10" />;
        }
      })}
    </div>
  );
}
