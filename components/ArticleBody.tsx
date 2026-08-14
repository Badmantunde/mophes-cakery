import Link from "next/link";
import type { ReactNode } from "react";
import { ArticleBlock } from "@/types/article";

function RichText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const href = match[2];
    const isExternal = href.startsWith("http");
    nodes.push(
      <Link
        key={key++}
        href={href}
        className="text-[#94191D] underline underline-offset-4 decoration-[#94191D]/30 hover:decoration-[#94191D]"
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {match[1]}
      </Link>
    );
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return <>{nodes}</>;
}

export default function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        if (block.type === "p") {
          return (
            <p
              key={index}
              className="font-jakarta text-base sm:text-[1.05rem] text-[#241712]/85 leading-[1.8]"
            >
              <RichText text={block.text} />
            </p>
          );
        }

        if (block.type === "h2") {
          return (
            <h2
              key={index}
              className="font-bebas text-3xl sm:text-4xl tracking-wide text-[#241712] pt-4"
            >
              {block.text}
            </h2>
          );
        }

        if (block.type === "h3") {
          return (
            <h3
              key={index}
              className="font-bebas text-2xl tracking-wide text-[#94191D] pt-2"
            >
              {block.text}
            </h3>
          );
        }

        if (block.type === "ul") {
          return (
            <ul key={index} className="space-y-2 pl-1">
              {block.items.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 font-jakarta text-base text-[#241712]/85 leading-relaxed"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#94191D]" />
                  <span>
                    <RichText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <blockquote
            key={index}
            className="border-l-2 border-[#94191D] pl-5 py-1 font-playfair italic text-lg sm:text-xl text-[#241712] leading-relaxed"
          >
            {block.text}
          </blockquote>
        );
      })}
    </div>
  );
}
