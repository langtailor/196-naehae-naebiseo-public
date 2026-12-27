import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { kpmgEsgCourse } from "@/lib/activities";
import { kpmgTrainingResults as results } from "@/lib/kpmg-training-results";

function SatisfactionRadar() {
  const center = 240, radius = 120;
  const point = (index: number, value: number) => {
    const angle = index * Math.PI * 2 / results.scores.length - Math.PI / 2;
    return [center + Math.cos(angle) * radius * value / 5, center + Math.sin(angle) * radius * value / 5];
  };
  const polygon = (value?: number) => results.scores.map((row, i) => point(i, value ?? row.score).join(",")).join(" ");
  return <svg viewBox="0 0 480 480" className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-labelledby="kpmg-radar-title kpmg-radar-description">
    <title id="kpmg-radar-title">전체회차 만족도 12개 항목</title>
    <desc id="kpmg-radar-description">평균만족도 4.4/5점. {results.scores.map(row => `${row.label} ${row.score}점`).join(", ")}. 상세 수치는 옆 표에서도 확인할 수 있습니다.</desc>
    {[1,2,3,4,5].map(value => <polygon key={value} points={polygon(value)} fill="none" stroke="#e0e2e6" />)}
    {results.scores.map((row,i) => {
      const [x,y] = point(i,5), [tx,ty] = point(i,6.4);
      const labels = row.label.startsWith("훈련과정 ") ? ["훈련과정",row.label.replace("훈련과정 ","")] : [row.label];
      return <g key={row.label}><line x1={center} y1={center} x2={x} y2={y} stroke="#e0e2e6" /><text x={tx} y={ty} textAnchor="middle" fontSize="10" fill="#273542">{labels.map((label,j) => <tspan key={label} x={tx} dy={j === 0 ? 0 : 14}>{label}</tspan>)}</text></g>;
    })}
    <polygon points={polygon()} fill="#ed0060" fillOpacity="0.12" stroke="#ed0060" strokeWidth="2" />
    {results.scores.map((row,i) => {const [x,y]=point(i,row.score);return <circle key={row.label} cx={x} cy={y} r="4.5" fill="#ed0060" stroke="white" />;})}
    <text x={center} y={center-7} textAnchor="middle" fontSize="15" fontWeight="700" fill="#273542">평균만족도</text>
    <text x={center} y={center+23} textAnchor="middle" fontSize="24" fontWeight="800" fill="#ed0060">4.4/5</text>
    <text x={center} y="452" textAnchor="middle" fontSize="11" fill="#536170">각 항목 5점 만점 · 전체회차 집계</text>
  </svg>;
}

export function KpmgTrainingResultsContent() {
  return <article id="kpmg-training-results" className="space-y-10">
    <header id="kpmg-results-overview" className="scroll-mt-24 border-b border-border pb-8">
      <Image unoptimized {...kpmgEsgCourse.poster} alt={kpmgEsgCourse.poster.alt} className="h-auto w-full rounded-2xl" sizes="(max-width: 768px) 100vw, 1000px" priority />
      <p className="mt-6 text-sm font-semibold text-primary">성과 · 고용24 공개 훈련정보</p>
      <h1 className="mt-3 text-2xl font-semibold leading-snug">{results.title}</h1>
      <p className="mt-4 text-sm leading-7 text-muted-foreground">삼정회계법인의 K-디지털 트레이닝 과정 정보와 훈련생 만족도 결과를 함께 살펴봅니다. ESG 데이터를 다루는 웹 플랫폼과 AI Agent를 학습하는 과정의 운영 정보와 평가 결과입니다.</p>
      <nav aria-label="고용24 바로가기" className="mt-6 flex flex-wrap gap-3">
        <a href={results.courseUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary">고용24 학습정보 <ExternalLink size={15} aria-hidden /></a>
        <a href={results.satisfactionUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary">만족도 <ExternalLink size={15} aria-hidden /></a>
      </nav>
    </header>

    <section id="kpmg-results-summary" className="scroll-mt-24">
      <h2 className="text-xl font-semibold">훈련성과 요약 · 전체회차</h2>
      <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-border py-6 sm:grid-cols-4">{[["평균만족도",`${results.satisfaction}/5점`],["총 수강 인원",`${results.students}명`],["평가 인원",`${results.respondents}명`],["평가참여율",`${results.participation}%`]].map(([label,value]) => <div key={label}><p className="text-xs text-muted-foreground">{label}</p><p className="mt-2 text-2xl font-bold text-primary">{value}</p></div>)}</div>
      <p className="mt-5 text-lg font-semibold">평가에 참여한 57명 중 <span className="text-primary">48명</span>이 이 강의를 추천했습니다.</p>
      <p className="mt-3 text-xs leading-6 text-muted-foreground">고용24 만족도 화면의 ‘전체회차’ 집계입니다. 아래 3회차의 수강확정인원 18명과는 집계 범위가 다릅니다. 2026.10.19 확인 기준.</p>
    </section>

    <section id="kpmg-results-satisfaction" className="scroll-mt-24">
      <h2 className="text-xl font-semibold">항목별 만족도</h2>
      <div className="mt-5 grid gap-6 rounded-2xl border border-border p-4 lg:grid-cols-2">
        <div className="self-start rounded-md bg-white"><SatisfactionRadar /></div>
        <table className="w-full self-start border-collapse text-left text-sm"><caption className="mb-3 text-left text-xs text-muted-foreground">전체회차 · 5점 만점</caption><thead><tr className="bg-white dark:bg-[#2e2e2e]"><th scope="col" className="border border-border px-3 py-3">평가 항목</th><th scope="col" className="border border-border px-3 py-3 text-right">점수</th></tr></thead><tbody>{results.scores.map(row => <tr key={row.label}><th scope="row" className="border border-border px-3 py-2 font-normal">{row.label}</th><td className="border border-border px-3 py-2 text-right tabular-nums">{row.score.toFixed(1)}</td></tr>)}</tbody></table>
      </div>
      <p className="mt-4 text-sm leading-7 text-muted-foreground">교강사 항목은 4.7점, 훈련과정 현장지향성은 4.5점입니다. 훈련과정 실무연계성은 2.9점으로, 다른 항목과 함께 확인할 개선 지점입니다. ‘취업가능성’ 4.1점은 만족도 평가 항목이며 취업률을 뜻하지 않습니다.</p>
    </section>

    <section id="kpmg-results-course" className="scroll-mt-24">
      <h2 className="text-xl font-semibold">학습·운영 정보 · 3회차</h2>
      <dl className="mt-5 grid gap-x-8 sm:grid-cols-2">{[["훈련기관","삼정회계법인"],["훈련유형","K-디지털 트레이닝"],["훈련기간","2025.09.30 ~ 2026.04.16 (3회차)"],["훈련시간","130일 · 총 1,040시간"],["운영 방식","주간 · 주중"],["수강확정 / 수강신청 / 모집인원","18명 / 18명 / 30명"],["훈련비","18,876,000원 → 0원 (전액 정부지원)"],["과정 상세 만족도 / 수강평","4.4점 / 32개"],["NCS 직무분류","응용SW엔지니어링 (20010202)"],["NCS 수준 / 적용 여부","4수준 / 미적용"],["실시현황","5회 / 5회"],["훈련과정별 취업률","해당없음"]].map(([label,value]) => <div key={label} className="border-b border-border py-4"><dt className="text-xs text-muted-foreground">{label}</dt><dd className="mt-2 text-sm leading-6">{value}</dd></div>)}</dl>
      <p className="mt-4 text-sm leading-7 text-muted-foreground">고용24 과정 안내는 ESG 데이터를 효율적으로 관리·시각화하는 웹 애플리케이션을 목표로 소개합니다. 풀스택 웹 개발, 클라우드 인프라, 데이터 시각화를 통합해 직접 구현하는 학습을 다룹니다.</p>
      <p className="mt-3 text-xs leading-6 text-muted-foreground">위 기본정보는 지정된 3회차의 고용24 공개 화면을 옮긴 기록입니다. 수강평 32개와 전체회차 평가인원 57명은 서로 다른 표시 항목입니다.</p>
    </section>

    <section id="kpmg-results-sources" className="scroll-mt-24 border-t border-border pt-6">
      <h2 className="text-xl font-semibold">공식 출처와 과정 소개</h2>
      <div className="mt-5 flex flex-wrap gap-4 text-sm text-primary"><a href={results.courseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">고용24 학습정보 ↗</a><a href={results.satisfactionUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">고용24 만족도 ↗</a><Link href={kpmgEsgCourse.path} className="underline underline-offset-4">기존 교육과정 소개 →</Link></div>
    </section>
  </article>;
}
