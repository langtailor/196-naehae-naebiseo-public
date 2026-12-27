import { ProjectAwardBadge, LIFE_TUTORIAL_AWARD } from "./project-award-badge";
import Image from "next/image";
import Link from "next/link";
import { Flow } from "./doc-section";

const KDT_2026_IMAGE = "https://media.langtailor.com/2026/09/championship/4rvau-kdt-2026-wide-hero.webp";
const SOURCE = "https://linkareer.com/activity/330316";
const schedule = [
  ["신청", "6.22. 13:00 ~ 7.10. 13:00", "접수 마감"],
  ["예선 안내", "7.22. / 7.24.", "참가팀 발표 / 온라인 OT"],
  ["예선·멘토링", "7.27. ~ 8.6.", "온라인 진행"],
  ["과제 제출", "8.10. 13:00까지", "예선 심사 자료"],
  ["예선 결과", "8.21.", "결과 발표"],
  ["본선·시상", "9월 초~중순", "모집 공고 당시 예정 일정"],
];

export function KdtHackathon2026Content() {
  return <article id="kdt-hackathon-2026" className="flex h-full flex-col">
    <header id="kdt-2026-overview" className="mb-8 scroll-mt-24 border-b border-border pb-8">
      <div className="mb-6 overflow-hidden rounded-2xl bg-[#100827]"><Image unoptimized src={KDT_2026_IMAGE} width={500} height={234} alt="2026 제8회 K-디지털 트레이닝 해커톤" className="h-auto w-full" sizes="(max-width: 700px) 100vw, 672px" priority /></div>
      <nav aria-label="대회 바로가기" className="mb-8 flex flex-wrap gap-3">
        {[["#kdt-2026-eligibility", "참가 안내"], ["#kdt-2026-schedule", "대회 일정"], ["#kdt-2026-application", "접수 안내"], ["#kdt-2026-award", "우수상"]].map(([href, label]) => <a key={href} href={href} className="rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary hover:bg-accent">{label} ↓</a>)}
      </nav>
      <p className="text-xs font-semibold tracking-wide text-primary">K-Digital Training · 해커톤 · 접수 종료</p>
      <h1 className="mt-2 text-2xl font-semibold">2026 제8회 K-디지털 트레이닝 해커톤</h1>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">K-디지털 트레이닝 훈련생이 AI·디지털 기술로 공익적 서비스 아이디어를 구현하는 대회입니다.</p>
    </header>
    <section id="kdt-2026-eligibility" className="mb-10 scroll-mt-24">
      <h2 className="mb-4 text-base font-medium">참가 대상과 운영</h2>
      <dl className="grid gap-4 rounded-2xl border border-border p-5 text-sm sm:grid-cols-2">
        {[["참가 대상", "KDT 훈련 중이거나 수료한 훈련생"], ["팀 구성", "3~6명"], ["주최", "고용노동부"], ["주관", "한국기술교육대학교 직업능력심사평가원"], ["시상 규모", "30팀 · 총 6,080만 원"], ["과제", "지정과제 또는 자유과제 선택"]].map(([label, value]) => <div key={label}><dt className="text-xs text-muted-foreground">{label}</dt><dd className="mt-1 leading-6">{value}</dd></div>)}
      </dl>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">지정과제는 AI로 인간의 역량을 넓히는 서비스, 자유과제는 첨단·디지털 기술을 활용한 창의적 서비스입니다. 2021~2025년 대회 수상자는 참가할 수 없습니다.</p>
    </section>
    <section id="kdt-2026-schedule" className="mb-10 scroll-mt-24">
      <h2 className="mb-4 text-base font-medium">대회 일정</h2>
      <Flow steps={["접수", "예선·멘토링", "과제 심사", "본선", "시상"]} />
      <div className="mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><caption className="sr-only">2026년 공식 안내 일정</caption><thead><tr className="border-b border-border">{["단계", "일정", "내용"].map(label => <th key={label} scope="col" className="whitespace-nowrap px-3 py-3 font-medium">{label}</th>)}</tr></thead><tbody>{schedule.map(row => <tr key={row[0]} className="border-b border-border">{row.map(cell => <td key={cell} className="px-3 py-3 text-muted-foreground">{cell}</td>)}</tr>)}</tbody></table></div>
    </section>
    <section id="kdt-2026-application" className="mb-10 scroll-mt-24">
      <h2 className="mb-4 text-base font-medium">접수 기간과 방법</h2>
      <p className="text-sm leading-6 text-muted-foreground">2026년 6월 22일 13시부터 7월 10일 13시까지 접수했으며, 현재는 마감되었습니다.</p>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">직업능력심사평가원 누리집의 주요사업 → KDT 해커톤에서 팀을 구성하고 최종 신청하는 방식입니다. 이메일·우편·방문 접수는 받지 않습니다.</p>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">참가신청서, 5쪽 이내 아이디어 개발 기획서, 참가 서약서를 PDF로 작성해 팀명.zip으로 제출합니다. 서명과 최종 제출까지 완료해야 합니다.</p>
    </section>
    <section id="kdt-2026-source" className="mt-auto scroll-mt-24 border-t border-border pt-6">
      <h2 className="text-base font-medium">대회 공고 및 출처</h2>
      <p className="mt-3 text-xs leading-6 text-muted-foreground">링커리어의 대회 모집 공고를 기준으로 정리했습니다. 표의 본선·시상 일정은 공고 당시 계획입니다. 아래 우수상 프로젝트에서 수상 기록을 확인할 수 있습니다.</p>
      <a href={SOURCE} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary hover:bg-accent">대회 모집 공고 ↗</a>
    </section>
    <section id="kdt-2026-award" className="mt-10 scroll-mt-24 border-t border-border pt-6">
      <h2 className="mb-4 text-base font-medium">우수상</h2>
      <Link href="/cases/kdt-hackathon-2026-life-tutorial" className="group flex items-center gap-4 overflow-hidden rounded-2xl border border-border bg-white dark:bg-[#2e2e2e] transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-primary">
        <div className="relative w-28 shrink-0 self-stretch bg-black sm:w-52">
          <Image unoptimized src="https://media.langtailor.com/2026/09/cases/307jp-life-tutorial-card.webp" alt="라이프 튜토리얼 시연 영상의 게임 화면" fill sizes="(max-width: 639px) 112px, 208px" className="object-cover"/>
        </div>
        <div className="min-w-0 flex-1 py-5 pr-4">
          <p className="text-xs font-semibold text-primary">프로젝트 소개</p>
          <div className="mt-2 flex flex-wrap items-center gap-2"><h3 className="text-base font-semibold leading-6">라이프 튜토리얼</h3><ProjectAwardBadge label={LIFE_TUTORIAL_AWARD} /></div>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">법령 원문 RAG · 생활법률 대화 시뮬레이션</p>
          <span className="mt-3 inline-block text-sm font-semibold text-primary">프로젝트 상세 보기 →</span>
        </div>
      </Link>
    </section>
  </article>;
}
