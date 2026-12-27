import Image from "next/image";
import { ChevronRight } from "lucide-react";
import type { DocBlock, DocSection as DocSectionType } from "@/lib/doc-sections";

/** 단계 나열(분석 흐름·Agent 제어구조 등). 좁은 화면에서는 가로 스크롤로 흘린다. */
export function Flow({ steps }: { steps: readonly string[] }) {
  return (
    <div className="-mx-1 overflow-x-auto px-1 pb-1">
      <ol className="flex w-max items-center gap-1.5">
        {steps.map((step, i) => (
          <li key={step} className="flex items-center gap-1.5">
            <span className="whitespace-nowrap rounded-md border border-border bg-foreground/5 px-2.5 py-1.5 text-xs font-medium text-foreground">
              {step}
            </span>
            {i < steps.length - 1 && (
              <ChevronRight
                className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
                aria-hidden
              />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

function DocBlockView({ block }: { block: DocBlock }) {
  switch (block.kind) {
    case "text":
      return (
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
          {block.text}
        </p>
      );

    case "bullets":
      return (
        <ul className="space-y-2">
          {block.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
            >
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    case "numbered":
      return (
        <ol className="space-y-2">
          {block.items.map((item, i) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm leading-relaxed text-foreground"
            >
              <span className="mt-px w-6 shrink-0 text-right text-xs tabular-nums text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      );

    case "table":
      return (
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-foreground/5">
                {block.head.map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr
                  key={row[0]}
                  className="border-b border-border last:border-0"
                >
                  {row.map((cell, i) => (
                    <td
                      key={`${row[0]}-${i}`}
                      className={`px-4 py-2.5 align-top leading-relaxed ${
                        i === 0
                          ? "whitespace-nowrap font-medium text-foreground"
                          : "text-muted-foreground"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "callout":
      return (
        <div className="rounded-2xl border-l-2 border-primary bg-foreground/5 px-4 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
            {block.title}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-foreground">
            {block.text}
          </p>
        </div>
      );

    case "flow":
      return <Flow steps={block.steps} />;

    case "figure":
      return (
        <figure className="overflow-hidden rounded-2xl border border-border bg-foreground/5">
          <Image unoptimized src={block.imageSrc} alt={block.imageAlt} width={930} height={720} className="h-auto w-full" />
          <figcaption className="border-t border-border px-4 py-3 text-xs leading-relaxed text-muted-foreground">{block.caption}</figcaption>
        </figure>
      );
  }
}

export function DocSectionView({ section, index }: { section: DocSectionType; index: number }) {
  return (
    <section id={`section-${index + 1}`} className="scroll-mt-24">
      <div className="mb-4 flex items-baseline gap-3">
        <span className="text-xs tabular-nums text-muted-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h2 className="text-base font-medium text-foreground">
          {section.title}
        </h2>
      </div>

      <div className="space-y-4">
        {section.blocks.map((block, i) => (
          <DocBlockView key={i} block={block} />
        ))}
      </div>
    </section>
  );
}
