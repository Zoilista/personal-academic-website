
import Image from "next/image";
import katex from "katex";
import hljs from "highlight.js/lib/common";

import type { ResearchContentBlock } from "@/data/research";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderEquation(latex: string) {
  return katex.renderToString(latex, {
    displayMode: true,
    throwOnError: false,
    strict: "ignore",
    output: "html",
  });
}

function renderCode(code: string, language: string) {
  const normalizedLanguage = language.toLowerCase();

  if (hljs.getLanguage(normalizedLanguage)) {
    return hljs.highlight(code, {
      language: normalizedLanguage,
    }).value;
  }

  return escapeHtml(code);
}

function ContentBlock({ block }: { block: ResearchContentBlock }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="mt-6 text-sm leading-8 text-muted">
          {block.text}
        </p>
      );

    case "equation":
      return (
        <figure className="my-10 overflow-x-auto rounded-xl border border-border bg-surface p-6 sm:p-8">
          <div
            className="min-w-fit text-center text-foreground"
            dangerouslySetInnerHTML={{
              __html: renderEquation(block.latex),
            }}
          />

          {block.caption && (
            <figcaption className="mt-5 text-center text-xs leading-6 text-muted">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );

    case "code":
      return (
        <figure className="my-10 overflow-hidden rounded-xl border border-border">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#161b22] px-5 py-3">
            <span className="text-xs font-medium text-gray-300">
              {block.language}
            </span>

            <span className="text-[10px] uppercase tracking-widest text-gray-500">
              Code
            </span>
          </div>

          <pre className="overflow-x-auto bg-[#0d1117] p-5 text-[13px] leading-7 sm:p-6">
            <code
              className="font-mono"
              dangerouslySetInnerHTML={{
                __html: renderCode(block.code, block.language),
              }}
            />
          </pre>

          {block.caption && (
            <figcaption className="border-t border-border bg-surface px-5 py-3 text-xs leading-6 text-muted">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );

    case "image":
      return (
        <figure className="my-10">
          <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-surface-secondary">
            <Image
              src={block.src}
              alt={block.alt}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-contain"
            />
          </div>

          {block.caption && (
            <figcaption className="mt-3 text-center text-xs leading-6 text-muted">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );

    case "table":
      return (
        <figure className="my-10">
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[480px] border-collapse text-left text-sm">
              <thead className="bg-surface-secondary">
                <tr>
                  {block.headers.map((header, index) => (
                    <th
                      key={index}
                      className="border-b border-border px-5 py-4 font-semibold text-foreground"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr
                    key={rowIndex}
                    className="border-b border-border last:border-b-0"
                  >
                    {row.map((cell, cellIndex) => (
                      <td
                        key={cellIndex}
                        className="px-5 py-4 leading-7 text-muted"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {block.caption && (
            <figcaption className="mt-3 text-xs leading-6 text-muted">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );

    case "quote":
      return (
        <blockquote className="my-10 border-l-2 border-accent py-2 pl-6">
          <p className="text-base leading-8 text-foreground/90">
            “{block.text}”
          </p>

          {(block.author || block.source) && (
            <footer className="mt-4 text-xs leading-6 text-muted">
              {block.author && <span>{block.author}</span>}
              {block.author && block.source && <span> · </span>}
              {block.source && <span>{block.source}</span>}
            </footer>
          )}
        </blockquote>
      );

    case "list": {
      const ListTag = block.ordered ? "ol" : "ul";

      return (
        <ListTag
          className={`my-7 space-y-3 pl-6 text-sm leading-8 text-muted ${
            block.ordered ? "list-decimal" : "list-disc"
          }`}
        >
          {block.items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ListTag>
      );
    }

    default:
      return null;
  }
}

export default function ContentRenderer({
  blocks,
}: {
  blocks?: ResearchContentBlock[];
}) {
  if (!blocks?.length) return null;

  return (
    <div>
      {blocks.map((block, index) => (
        <ContentBlock
          key={`${block.type}-${index}`}
          block={block}
        />
      ))}
    </div>
  );
}
