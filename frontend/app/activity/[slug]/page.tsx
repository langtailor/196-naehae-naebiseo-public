import type { ComponentType } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AxAcademyContent } from "@/components/activity/ax-academy-7";
import { HackathonAwardContent } from "@/components/activity/hackathon-award";
import { KpmgEsgCourseContent } from "@/components/activity/kpmg-esg-ai-agent";
import { KpmgTrainingResultsContent } from "@/components/activity/kpmg-training-results";
import { LguHimediaCourseContent } from "@/components/activity/lgu-himedia";
import { NaverCloudCourseContent } from "@/components/activity/naver-cloud-camp-9";
import { WantedAwardContent } from "@/components/activity/wanted-award";
import { DetailBreadcrumb } from "@/components/detail-breadcrumb";
import { activities } from "@/lib/activities";

const details = new Map<string, { Content: ComponentType; wide?: boolean }>([
  ["lgu-himedia", { Content: LguHimediaCourseContent }],
  ["ax-academy-7", { Content: AxAcademyContent }],
  ["naver-cloud-camp-9", { Content: NaverCloudCourseContent }],
  ["kpmg-esg-ai-agent", { Content: KpmgEsgCourseContent }],
  ["kpmg-esg-training-results", { Content: KpmgTrainingResultsContent, wide: true }],
  ["wanted-ai-championship-2026-award", { Content: WantedAwardContent, wide: true }],
  ["kdt-hackathon-2026-award", { Content: HackathonAwardContent, wide: true }],
]);

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [...details.keys()].map(slug => ({ slug }));
}

function findActivity(slug: string) {
  return activities.find(({ path }) => path === `/activity/${slug}`);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const activity = findActivity((await params).slug);
  return activity ? { title: `${activity.title} · Naebiseo` } : {};
}

export default async function ActivityDetailPage({ params }: Props) {
  const { slug } = await params;
  const detail = details.get(slug);
  const activity = findActivity(slug);
  if (!detail || !activity) notFound();

  return (
    <main className={`mx-auto w-[calc(100%-2.5rem)] flex-1 pb-16 break-keep ${detail.wide ? "max-w-[1120px]" : "max-w-180"}`}>
      <DetailBreadcrumb title={activity.title} parent={{ href: "/activity", title: "Activity" }} />
      <detail.Content />
    </main>
  );
}
