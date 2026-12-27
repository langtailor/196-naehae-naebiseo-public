import { currentCourseProjects } from "@/lib/course-projects";
import { AxAcademyLearning } from "./ax-academy-learning";
import Image from "next/image";
import Link from "next/link";
import { axAcademyCourse, langtailorUrl } from "@/lib/activities";

function BackToTop() {
  return <a href="#course-overview" className="inline-flex min-h-9 shrink-0 items-center gap-1 text-xs text-primary underline-offset-4 hover:underline">맨 위로 <span aria-hidden>↑</span></a>;
}

export function AxAcademyContent() {
  return <article id="current-course" className="space-y-9">
    <header id="course-overview" tabIndex={-1} className="scroll-mt-24 border-b border-border pb-7">
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <h1 className="text-2xl font-semibold text-foreground">{axAcademyCourse.title} · 7기</h1>
      </div>
      <div className="overflow-hidden rounded-2xl"><Image unoptimized src="https://media.langtailor.com/2026/09/academy/fd5w7-ax-academy-7-hero.webp" width={2172} height={724} alt={axAcademyCourse.poster.alt} className="h-auto w-full" sizes="(max-width: 700px) 100vw, 672px" priority /></div>
      <nav aria-label="과정 바로가기" className="mt-6 flex flex-wrap gap-3">
        <a href="#course-learning" className="rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary hover:bg-accent">강의 내용 ↓</a>
        <a href="#course-projects" className="rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary hover:bg-accent">팀별 프로젝트 보기 ↓</a>
        <a href="#course-hackathons" className="rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary hover:bg-accent">해커톤 도전기 ↓</a>
        <div className="ml-auto flex flex-wrap gap-3">
          <a href={langtailorUrl + "/lesson/ai-native-01"} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-md border border-primary bg-primary px-4 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">강의노트 →</a>
          <a href={langtailorUrl + "/trends/ax-academy-quiz-01"} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-md border border-primary bg-primary px-4 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">기술문답 →</a>
        </div>
      </nav>
    </header>
    <section id="course-learning" className="scroll-mt-24">
      <div className="flex items-center justify-between gap-4"><h2 className="text-xl font-semibold">강의 내용</h2><BackToTop /></div>
      <AxAcademyLearning />
    </section>
    <section id="course-projects" className="scroll-mt-24">
      <div className="flex items-center justify-between gap-4"><h2 className="text-xl font-semibold">팀별 프로젝트</h2><BackToTop /></div>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">수강생 팀이 직접 기획·구현하는 프로젝트입니다. 제출한 소개 보고서를 바탕으로 정리했습니다.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {currentCourseProjects.map(project => <article key={project.id} id={`project-${project.id}`} className="relative flex min-w-0 flex-col rounded-2xl border border-border bg-white dark:bg-[#2e2e2e] p-5">
          <div className="-mx-5 -mt-5 mb-3 h-24 shrink-0 overflow-hidden rounded-t-2xl"><Image unoptimized src={project.image} width={1440} height={900} alt={`${project.title} ${project.category} 화면`} className="h-full w-full object-cover object-[center_30%]" sizes="(max-width: 639px) 100vw, 328px" /></div>
          <h3 className="text-xl font-semibold"><Link href={project.href} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-2 focus-visible:outline-primary">{project.title}<span className="sr-only"> 프로젝트 상세 보기</span></Link></h3>
          <p className="mt-1 text-sm font-medium">{project.category}</p>
          <p className="mt-2 whitespace-pre-line text-sm leading-5 text-muted-foreground">{project.description}</p>
          <ul className="my-3 list-disc space-y-1 pl-4 text-sm leading-5 text-muted-foreground">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
          <div className="mt-auto flex flex-wrap gap-2">{project.technologies.map(technology => <span key={technology} className="rounded bg-accent px-2 py-1 text-xs text-primary">{technology}</span>)}</div>
          <span className="mt-3 text-sm font-semibold text-primary" aria-hidden>프로젝트 상세 보기 →</span>
        </article>)}
      </div>
    </section>
    <section id="course-hackathons" className="scroll-mt-24">
      <div className="flex items-center justify-between gap-4"><h2 className="text-xl font-semibold">해커톤 도전기</h2><BackToTop /></div>
      <div className="mt-5 grid auto-rows-fr gap-4 sm:grid-cols-2">
        <article className="relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-white dark:bg-[#2e2e2e]">
          <div className="h-40 shrink-0 bg-[#f7f9ff]">
            <Image unoptimized src="https://media.langtailor.com/2026/09/championship/qdt6h-User%20attachment.webp" width={1386} height={796} alt="AI Championship 2026 · wanted · KRAFTON" className="h-full w-full object-contain" sizes="(max-width: 639px) 100vw, 328px" />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <p className="text-xs font-semibold tracking-wide text-primary">AI 서비스 · 프로젝트 챔피언십</p>
            <h3 className="mt-3 text-lg font-semibold leading-6"><Link href="/cases/wanted-ai-championship-2026" className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-2 focus-visible:outline-primary">WANTED AI CHAMPIONSHIP 2026</Link></h3>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">실제 문제를 해결하는 AI 서비스를 만들고 공개하는 도전. 구현부터 시연까지의 흐름을 살펴봅니다.</p>
            <ul className="my-5 list-disc space-y-2 pl-4 text-sm leading-6 text-muted-foreground">
              <li>작동하는 AI 서비스 구현·배포</li>
              <li>프로젝트 제출과 공개</li>
              <li>심사·데모데이와 도전 기록</li>
            </ul>
            <span className="mt-auto pt-3 text-sm font-semibold text-primary" aria-hidden>대회 상세 보기 →</span>
          </div>
        </article>
        <article className="relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-white dark:bg-[#2e2e2e]">
          <div className="h-40 shrink-0 bg-[#100827]"><Image unoptimized src="https://media.langtailor.com/2026/09/championship/4rvau-kdt-2026-wide-hero.webp" width={500} height={234} alt="2026 제8회 K-디지털 트레이닝 해커톤" className="h-full w-full object-contain" sizes="(max-width: 639px) 100vw, 328px" /></div>
          <div className="flex flex-1 flex-col p-5">
            <p className="text-xs font-semibold tracking-wide text-primary">K-Digital Training · 해커톤 · 우수상 수상</p>
            <h3 className="mt-3 text-lg font-semibold leading-6"><Link href="/cases/kdt-hackathon-2026" className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-2 focus-visible:outline-primary">2026 제8회 K-디지털 트레이닝 해커톤</Link></h3>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">KDT 훈련생의 AI·디지털 서비스 개발 대회와 라이프 튜토리얼 우수상 수상 기록을 살펴봅니다.</p>
            <ul className="my-5 list-disc space-y-2 pl-4 text-sm leading-6 text-muted-foreground"><li>KDT 훈련생 3~6명 팀 참가</li><li>지정·자유과제와 예선·본선 안내</li><li>라이프 튜토리얼 우수상 프로젝트</li></ul>
            <span className="mt-auto pt-3 text-sm font-semibold text-primary" aria-hidden>대회 상세 보기 →</span>
          </div>
        </article>
        <article className="relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-white dark:bg-[#2e2e2e]">
          <div className="h-40 shrink-0 bg-[#c7e7f3]"><Image unoptimized src="https://media.langtailor.com/2026/09/championship/fihh4-chungbuk-card.webp" width={528} height={330} alt="충북 공공데이터·AI 창업경진대회 숫자 블록 그래픽" className="h-full w-full object-cover" sizes="(max-width: 639px) 100vw, 328px"/></div>
          <div className="flex flex-1 flex-col p-5">
            <p className="text-xs font-semibold tracking-wide text-primary">공공데이터 · AI · 창업 · 접수 종료</p>
            <h3 className="mt-3 text-lg font-semibold leading-6"><Link href="/cases/chungbuk-data-ai-2026" className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-2 focus-visible:outline-primary">2026 충청북도 공공데이터·AI 활용 창업경진대회</Link></h3>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">공공데이터와 AI를 창업 아이디어와 제품·서비스로 연결하는 대회입니다.</p>
            <ul className="my-5 list-disc space-y-2 pl-4 text-sm leading-6 text-muted-foreground"><li>개인 또는 5명 이내 팀 참가</li><li>아이디어 기획 · 제품·서비스 개발</li><li>시상·본선 진출·컨설팅 지원 안내</li></ul>
            <span className="mt-auto pt-3 text-sm font-semibold text-primary" aria-hidden>대회 상세 보기 →</span>
          </div>
        </article>
        <article className="relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-white dark:bg-[#2e2e2e]">
          <div className="h-40 shrink-0 bg-[#073f7c]"><Image unoptimized src="https://media.langtailor.com/2026/09/championship/qelq2-jb-fin-ai-banner.webp" width={1920} height={480} alt="JB금융그룹 Fin:AI Challenge 공식 배너" className="h-full w-full object-contain" sizes="(max-width: 639px) 100vw, 328px"/></div>
          <div className="flex flex-1 flex-col p-5">
            <p className="text-xs font-semibold tracking-wide text-primary">금융 · AI Agent · 대회 종료</p>
            <h3 className="mt-3 text-lg font-semibold leading-6"><Link href="/cases/jb-fin-ai-challenge" className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-2 focus-visible:outline-primary">JB금융그룹 Fin:AI Challenge</Link></h3>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">금융의 업무와 고객 경험을 개선하는 AI Agent MVP를 기획·구현하는 대회입니다.</p>
            <ul className="my-5 list-disc space-y-2 pl-4 text-sm leading-6 text-muted-foreground"><li>참가 자격과 금융 AI 주제</li><li>온라인 예선 · 오프라인 본선</li><li>MVP 제출물과 시상 안내</li></ul>
            <span className="mt-auto pt-3 text-sm font-semibold text-primary" aria-hidden>대회 상세 보기 →</span>
          </div>
        </article>
      </div>
    </section>
  </article>;
}
