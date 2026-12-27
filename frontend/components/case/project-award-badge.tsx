import Link from "next/link";

export const ARDA_AWARD = "원티드 AI 해커톤 AI Championship 2026 인기상";

export const LIFE_TUTORIAL_AWARD = "2026 KDT 해커톤 고용노동부 장관상";

export function ProjectAwardBadge({ label, href }: { label: string; href?: string }) {
  const className = "inline-block max-w-full break-keep rounded-md border border-red-600 px-2.5 py-1 align-middle text-xs font-medium leading-5 text-red-600 dark:border-red-400 dark:text-red-400";
  return href
    ? <Link href={href} className={className}>{label}</Link>
    : <span className={className}>{label}</span>;
}
