import Image from "next/image";
import Link from "next/link";
import { Trophy } from "lucide-react";
import { langtailorUrl } from "@/lib/activities";
import { ShowcaseVideo } from "./showcase-video";
import s from "./wanted-award.module.css";

const HERO_IMAGE = "https://media.langtailor.com/2026/09/championship/qdt6h-User%20attachment.webp";
const LEADERBOARD = "https://event.wanted.co.kr/ai-championship/2026/leaderboard";
const NOTICE = "https://linkareer.com/activity/346405";
// 사용자 제공 리더보드 이미지(image (5).png)의 화면 내 문구·순서를 HTML로 옮긴다.
const projects = [
  ["ATS : AI 기반 채용 프로세스 자동화 및 지원자 통합 관리 플랫폼", "채용 과정에서 발생하는 반복 업무를 자동화하고, 지원자 정보를 하나의 플랫폼으로 통합하여 채용 담당자의 …"],
  ["에움길: AI 기반 개인 취향 맞춤 도보 경로 추천 서비스", "기존 지도 앱 대부분은 최단 거리만 알려줄 뿐, 차량/가로수/분위기까지 고려하지 않습니다."],
  ["[ LLM Loop ML Engineering ] 코드 짜고 고치고 다시 학습 돌리던 며칠, 이제 ‘대화’로 끝납…", "회사에서 지금 예측·이탈 예측 같은 과제를 받으면 코드 짜고 돌리고 고치기를 며칠씩 반복해야 해요. 그 반복을…"],
  ["Bbik(삐빅) – AI 콘텐츠 사전 모니터링 서비스", "SNS에서의 조회수와 평판이 광고·협업 등 브랜드 가치와 수익 기회로 이어지는 만큼, 잘못 만든 콘텐츠는 손실로 …"],
  ["spritegen: 이미지 한장으로 완벽한 걷기와 뛰기를 포함한 스프라이트 만들기", "1인 게임 개발자에게 스프라이트 애니메이션은 큰 난관이죠. 프레임 제작과 배경 제거·카메라 거리와 …"],
];
const schedule = [
  ["참가 접수", "2026.08.24 ~ 09.18"],
  ["과제 제출", "09.20까지"],
  ["예선 심사·투표", "09.21 ~ 10.05"],
  ["TOP20 발표", "10.07"],
  ["Demo Day & 시상식", "10.17"],
];

export function WantedAwardContent() {
  return <article id="wanted-award" className="space-y-10">
    <header id="wanted-award-overview" className="scroll-mt-24 border-b border-border pb-8">
      <p className="text-sm font-semibold text-primary">성과 · 수강생 팀 프로젝트 · Team Seuk</p>
      <h1 className="mt-3 text-2xl font-semibold leading-snug">원티드 AI 해커톤 AI Championship 2026 인기상 수상</h1>
      <div className={s.result}>
        <Trophy aria-hidden className="h-8 w-8 shrink-0" />
        <div><p>원티드 AI Championship 2026 인기상</p><p className={s.resultFocus}><strong>1,389팀</strong> 중 <strong>본선 투표 1위</strong></p></div>
      </div>
      <div className={s.hero}>
        <div className="min-w-0"><ShowcaseVideo event="wanted" /><p className="mt-2 text-sm leading-6 text-muted-foreground">Team Seuk · Arda(ATS) · 원티드 AI Championship 2026 인기상</p></div>
        <div className="min-w-0 space-y-4">
          <Image unoptimized src={HERO_IMAGE} width={1386} height={796} alt="원티드 AI Championship 2026 대회 안내" className="h-auto w-full rounded-2xl" sizes="(max-width: 767px) 100vw, 400px" priority />
          <p className="text-sm leading-7 text-muted-foreground">수강생 팀 Team Seuk가 직접 기획·구현한 AI 채용 에이전트 Arda로 대회에 출전해 인기상을 수상했습니다. 리더보드에는 ‘ATS : AI 기반 채용 프로세스 자동화 및 지원자 통합 관리 플랫폼’으로 소개되었습니다.</p>
          <dl className="space-y-2 text-sm leading-6"><div><dt className="inline font-semibold">주최·주관 </dt><dd className="inline">원티드랩</dd></div><div><dt className="inline font-semibold">기간 </dt><dd className="inline">2026.08.24 ~ 2026.10.17</dd></div><div><dt className="inline font-semibold">수상 </dt><dd className="inline">인기상 · 상금 100만 원</dd></div></dl>
          <a href={LEADERBOARD} target="_blank" rel="noopener noreferrer" className="inline-block text-sm text-primary underline underline-offset-4">공식 리더보드 보기 ↗</a>
        </div>
      </div>
    </header>

    <section id="wanted-award-leaderboard" className="scroll-mt-24">
      <h2 className="text-xl font-semibold">본선 투표 1위 · 리더보드</h2>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">AI 기반 채용 업무 자동화와 지원자 통합 관리를 하나의 서비스로 연결한 프로젝트입니다. 아래는 제공된 리더보드 캡처의 주요 문구와 화면에 보이는 항목을 HTML로 옮긴 기록입니다.</p>
      <div className={s.leaderboard}>
        <div className={s.wanted}>wanted</div>
        <p className={s.banner}>AI Championship 2026 <strong>인기상 투표 마감</strong></p>
        <div className={s.boardContent}><div className={s.boardHeading}><h3>본선 진출 TOP 20</h3><p>본선 투표 1위</p></div>
          <p className={s.columnHeading}>서비스 소개</p>
          <ol className={s.projectList}>{projects.map(([title,description],index) => <li key={title} className={index === 0 ? s.firstPlace : undefined}>
            <span aria-hidden className={s.rank}>{String(index+1).padStart(2,"0")}</span>
            <div className="min-w-0">{index === 0 ? <h4><Link href="/cases/arda">{title}</Link></h4> : <h4>{title}</h4>}<p>{description}</p></div>
          </li>)}</ol>
        </div>
      </div>
      <p className="mt-3 text-xs leading-6 text-muted-foreground">수상·참가 규모와 순위는 사용자 제공 수상 문구 및 리더보드 캡처 기준입니다. 전체 항목은 <a href={LEADERBOARD} target="_blank" rel="noopener noreferrer" className="underline">공식 리더보드</a>에서 확인할 수 있습니다.</p>
    </section>

    <section id="wanted-award-project" className="scroll-mt-24">
      <h2 className="text-xl font-semibold">Arda · AI 기반 채용 업무 지원</h2>
      <p className="mt-4 text-sm leading-7 text-muted-foreground">Team Seuk가 만든 Arda는 지원자 서류 검토와 면접 준비, 채용 과정의 반복 업무를 돕는 AI 에이전트입니다. AI가 지원자의 정보를 정리하고 다음 업무를 보조하며, 채용의 핵심 결정은 담당자가 내립니다.</p>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-muted-foreground"><li>이력서·자기소개서 요약과 채용 기준에 따른 서류 검토 보조</li><li>맞춤형 면접 질문과 답변·서류 내용의 일치 여부 확인</li><li>지원자 조회·전형 상태 변경·안내 메일 초안을 연결하는 에이전트</li></ul>
      <p className="mt-4 text-sm text-muted-foreground">주요 기술: React · FastAPI · Claude · PostgreSQL / pgvector</p>
      <div className="mt-5 flex flex-wrap gap-4 text-sm text-primary"><Link href="/cases/arda" className="underline underline-offset-4">프로젝트·팀 구성 보기 →</Link><a href={langtailorUrl + "/library/arda"} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">발표자료 →</a></div>
    </section>

    <section id="wanted-award-competition" className="scroll-mt-24">
      <h2 className="text-xl font-semibold">대회 소개와 일정</h2>
      <p className="mt-4 text-sm leading-7 text-muted-foreground">원티드랩이 주최·주관한 AI 서비스 해커톤입니다. 참가자는 작동하는 서비스와 문제 정의, AI 활용 방식, 사용 도구·기술을 제출하고 사용자 투표와 전문가 심사를 거쳤습니다. 본선 TOP20에는 Demo Day와 전문가 피드백 기회가 제공되었습니다.</p>
      <dl className="mt-5 divide-y divide-border text-sm">{schedule.map(([label,date]) => <div key={label} className="grid gap-2 py-3 sm:grid-cols-[180px_1fr]"><dt className="font-medium">{label}</dt><dd className="text-muted-foreground">{date}</dd></div>)}</dl>
      <p className="mt-3 text-xs leading-6 text-muted-foreground">대회 소개·일정·인기상 상금은 모집 공고 기준입니다.</p>
    </section>

    <section id="wanted-award-sources" className="scroll-mt-24 border-t border-border pt-6">
      <h2 className="text-xl font-semibold">공고 및 관련 자료</h2>
      <div className="mt-5 flex flex-wrap gap-4 text-sm text-primary"><a href={LEADERBOARD} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">원티드 공식 리더보드 ↗</a><a href={NOTICE} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">대회 모집 공고 ↗</a><Link href="/activity/ax-academy-7" className="underline underline-offset-4">AX Academy 7기 과정 →</Link></div>
    </section>
  </article>;
}
