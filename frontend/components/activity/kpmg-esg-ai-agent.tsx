import Image from "next/image";
import { kpmgEsgCourse } from "@/lib/activities";

const curriculum = [
  ["풀스택 웹 개발", "334H", "Python·FastAPI, React·Next.js, 데이터베이스와 Spark·Kafka를 활용한 데이터 서비스 개발"],
  ["ESG 데이터 이해", "40H", "지속가능경영 공시, 탄소배출량, 공급망 규제·리스크와 ESG 프로젝트 사례"],
  ["AI Agent", "256H", "데이터 수집·전처리, 머신러닝·NLP, LLM·RAG, LangChain·LangGraph, Vector DB와 프롬프트 설계"],
  ["클라우드 및 DevOps", "80H", "AWS·EC2, Docker·Kubernetes, Jenkins 기반 CI/CD, MSA와 외부 API 연동"],
  ["AI 기반 ESG 데이터 활용 프로젝트", "322H", "팀 단위 문제 정의부터 기획·설계·개발·발표까지 이어지는 실무 프로젝트"],
  ["오리엔테이션", "2H", "훈련 목표와 교육 내용 안내"],
  ["프로젝트 발표회 및 수료식", "6H", "프로젝트 결과 발표와 과정 마무리"],
] as const;

export function KpmgEsgCourseContent() {
  return <article id="kpmg-esg-course" className="space-y-9">
    <header id="kpmg-esg-overview" className="scroll-mt-24 border-b border-border pb-8">
      <Image unoptimized {...kpmgEsgCourse.poster} alt={kpmgEsgCourse.poster.alt} className="h-auto w-full rounded-2xl" sizes="(max-width: 768px) 100vw, 672px" priority />
      <p className="mt-6 text-xs font-semibold tracking-widest text-primary">TEACHING ARCHIVE · 02</p>
      <h1 className="mt-3 text-2xl font-semibold leading-snug">{kpmgEsgCourse.title}</h1>
      <p className="mt-4 text-sm text-muted-foreground">{kpmgEsgCourse.provider}</p>
      <p className="mt-3 font-semibold text-primary">{kpmgEsgCourse.period}</p>
      <p className="mt-4 text-sm leading-7 text-muted-foreground">ESG 데이터를 수집·분석하고 AI Agent 서비스로 연결하는 K-Digital Training 선도기업 아카데미 과정입니다.</p>
      <nav aria-label="과정 바로가기" className="mt-6 flex flex-wrap gap-3">
        <a href="#kpmg-esg-learning" className="rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary">교육 내용 ↓</a>
        <a href="#kpmg-esg-projects" className="rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary">프로젝트 주제 ↓</a>
      </nav>
    </header>
    <section id="kpmg-esg-learning" className="scroll-mt-24">
      <h2 className="text-xl font-semibold">교육 내용</h2>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">공식 과정 안내의 단계별 커리큘럼입니다. 각 과정별 실제 운영 내용은 다를 수 있습니다.</p>
      <ol className="mt-5 divide-y divide-border border-y border-border">
        {curriculum.map(([title, hours, description], index) => <li key={title} className="py-5">
          <div className="flex items-baseline justify-between gap-4"><h3 className="font-semibold"><span className="mr-3 text-primary">{String(index + 1).padStart(2, "0")}</span>{title}</h3><span className="shrink-0 text-xs text-primary">{hours}</span></div>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">{description}</p>
        </li>)}
      </ol>
    </section>
    <section id="kpmg-esg-projects" className="scroll-mt-24">
      <h2 className="text-xl font-semibold">프로젝트 주제</h2>
      <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-muted-foreground">
        <li>ESG 보고서 요약 자동화 시스템</li>
        <li>ESG 공급망 리스크 관리 시스템</li>
        <li>ESG 탄소배출량 관리 시스템</li>
      </ul>
      <p className="mt-3 text-xs leading-6 text-muted-foreground">공식 커리큘럼에 제시된 주제이며, 개별 수강생의 구현 성과를 의미하지 않습니다.</p>
    </section>
    <section id="kpmg-esg-source" className="scroll-mt-24 border-t border-border pt-7">
      <h2 className="text-xl font-semibold">과정 정보와 출처</h2>
      <p className="mt-4 text-sm leading-7 text-muted-foreground">선도기업은 삼정KPMG, 파트너기관은 하이미디어아카데미입니다. 강의 기록 기간과 3과정 표기는 강의 담당자가 확인한 정보를 적용했습니다. 현재 모집 일정·지원 조건은 공식 페이지에서 확인할 수 있습니다.</p>
      <a href="https://kdt.himedia.co.kr/KPMG" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-12 items-center rounded-md bg-primary px-4 py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90">공식 과정 안내 ↗</a>
    </section>
  </article>;
}
