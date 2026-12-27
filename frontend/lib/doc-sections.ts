export type DocBlock =
  | { kind: "text"; text: string }
  | { kind: "bullets"; items: readonly string[] }
  | { kind: "numbered"; items: readonly string[] }
  | { kind: "table"; head: readonly string[]; rows: readonly (readonly string[])[] }
  | { kind: "callout"; title: string; text: string }
  | { kind: "flow"; steps: readonly string[] }
  | { kind: "figure"; caption: string; imageSrc: string; imageAlt: string };

export type DocSection = { title: string; blocks: readonly DocBlock[] };
