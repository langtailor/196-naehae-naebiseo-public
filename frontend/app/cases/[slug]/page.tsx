import type { ComponentType } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChungbukDataAiContent } from "@/components/case/chungbuk-data-ai";
import { ArdaContent, CallGuardContent, MetaboleContent } from "@/components/case/course-project";
import { JbFinAiChallengeContent } from "@/components/case/jb-fin-ai";
import { KdtHackathon2026Content } from "@/components/case/kdt-hackathon-2026";
import { BeyondFacadeContent } from "@/components/case/life-tutorial";
import { SupersubContent } from "@/components/case/supersub";
import { WantedChampionshipContent } from "@/components/case/wanted-championship";
import { DetailBreadcrumb } from "@/components/detail-breadcrumb";

const cases = new Map<string, { title: string; Content: ComponentType }>([
  ["arda", { title: "Arda — AI 채용 에이전트", Content: ArdaContent }],
  ["supersub", { title: "SUPERSUB — 스포츠 대체 선수 매칭·실력 분석", Content: SupersubContent }],
  ["metabole", { title: "Metabole — 상권 분석 AI 에이전트", Content: MetaboleContent }],
  ["callguard", { title: "CallGuard — 실시간 상담원 지원 AICC", Content: CallGuardContent }],
  ["kdt-hackathon-2026-life-tutorial", { title: "2026 KDT 해커톤 — 라이프 튜토리얼 기획서", Content: BeyondFacadeContent }],
  ["wanted-ai-championship-2026", { title: "WANTED AI CHAMPIONSHIP 2026 주제 선정 전략", Content: WantedChampionshipContent }],
  ["kdt-hackathon-2026", { title: "2026 제8회 K-디지털 트레이닝 해커톤", Content: KdtHackathon2026Content }],
  ["chungbuk-data-ai-2026", { title: "2026 충청북도 공공데이터·AI 활용 창업경진대회", Content: ChungbukDataAiContent }],
  ["jb-fin-ai-challenge", { title: "JB금융그룹 Fin:AI Challenge", Content: JbFinAiChallengeContent }],
]);

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [...cases.keys()].map(slug => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = cases.get((await params).slug);
  return entry ? { title: `${entry.title} · Naebiseo` } : {};
}

export default async function CasePage({ params }: Props) {
  const entry = cases.get((await params).slug);
  if (!entry) notFound();

  return (
    <main className="mx-auto w-[calc(100%-2.5rem)] max-w-180 flex-1 pb-16 break-keep">
      <DetailBreadcrumb title={entry.title} parent={{ href: "/activity/ax-academy-7", title: "AX 과정 7기" }} />
      <entry.Content />
    </main>
  );
}
