import Image from "next/image";
import { DetailBreadcrumb } from "@/components/detail-breadcrumb";
import hero from "@/public/images/about-hero.webp";

export const metadata = { title: "내비서 소개 · Naebiseo" };

export default function AboutPage() {
  return (
    <main className="mx-auto w-[calc(100%-2.5rem)] max-w-[1120px] flex-1 pb-16 font-sans break-keep">
      <DetailBreadcrumb title="내비서 소개" />
      <section aria-labelledby="about-title" className="text-center text-balance">
        <Image
          src={hero}
          alt="휴머노이드 강사가 내비서 로봇 그림 세 장이 띄워진 큰 모니터를 가리키며 설명하고 수강생이 노트북으로 실습하는 모습"
          preload
          sizes="(min-width: 1160px) 1120px, calc(100vw - 40px)"
          className="h-auto w-full rounded-2xl"
        />
        <p lang="en" className="mt-[18px] text-sm font-bold tracking-widest text-muted-foreground md:text-base">PROJECT-BASED LEARNING</p>
        <h1 id="about-title" className="mt-1 text-2xl font-extrabold tracking-tight md:text-[40px] md:leading-[1.3]">실전 프로젝트로 배우는 AI</h1>
        <p className="mt-2 font-medium text-muted-foreground md:text-[23px]">실제로 작동하는 서비스를 직접 만들며 배웁니다.</p>
        <p className="mt-12 text-sm font-bold text-muted-foreground md:text-base">현재 진행 중인 실습 프로젝트</p>
        <h2 className="mt-1 text-2xl font-bold md:text-[32px] md:leading-normal">내비서 AI 에이전트</h2>
      </section>
    </main>
  );
}
