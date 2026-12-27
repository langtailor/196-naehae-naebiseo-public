import Image from "next/image";

const CHUNGBUK_TITLE_IMAGE = "https://media.langtailor.com/2026/09/championship/7lzyg-chungbuk-title.webp";
const CHUNGBUK_CARD_IMAGE = "https://media.langtailor.com/2026/09/championship/fihh4-chungbuk-card.webp";
const SOURCE = "https://m.onoffmix.com/event/341398";
const OFFICIAL = "https://bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_000000000121084";

export function ChungbukDataAiContent() {
  return <article id="chungbuk-data-ai" className="flex h-full flex-col">
    <header id="chungbuk-overview" className="mb-8 scroll-mt-24 border-b border-border pb-8">
      <div className="mb-6 overflow-hidden rounded-2xl border border-border bg-white"><Image unoptimized src={CHUNGBUK_TITLE_IMAGE} width={848} height={280} alt="2026 충청북도 공공데이터·AI 활용 창업경진대회 · 모집기간 4월 13일~6월 28일" className="h-auto w-full" sizes="(max-width: 700px) 100vw, 672px" priority/></div>
      <p className="text-xs font-semibold tracking-wide text-primary">공공데이터 · AI · 창업 · 접수 종료</p>
      <h1 className="mt-2 text-2xl font-semibold">2026 충청북도 공공데이터·AI 활용 창업경진대회</h1>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">공공데이터와 AI로 창업 아이디어와 제품·서비스를 제안하는 대회입니다. 참가 조건과 모집 분야, 지원 내용을 정리했습니다.</p>
      <div className="mt-6 overflow-hidden rounded-2xl"><Image unoptimized src={CHUNGBUK_CARD_IMAGE} width={528} height={330} alt="공공데이터를 상징하는 파란색·분홍색 숫자 블록과 사람들" className="h-48 w-full object-cover sm:h-60" sizes="(max-width: 700px) 100vw, 672px"/></div>
    </header>
    <section id="chungbuk-eligibility" className="mb-10 scroll-mt-24">
      <h2 className="mb-4 text-base font-medium">참가 대상과 모집 분야</h2>
      <dl className="grid gap-4 rounded-2xl border border-border p-5 text-sm sm:grid-cols-2">{[["참가 대상", "대한민국 국민 누구나"],["참가 형태", "개인 또는 5명 이내 팀"],["주최", "충청북도"],["주관", "충북과학기술혁신원"]].map(([label,value])=><div key={label}><dt className="text-xs text-muted-foreground">{label}</dt><dd className="mt-1 leading-6">{value}</dd></div>)}</dl>
      <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-6 text-muted-foreground"><li><strong>아이디어 기획:</strong> 공공데이터와 AI 기술을 활용한 창의적인 비즈니스 모델 제안.</li><li><strong>제품·서비스 개발:</strong> 공공데이터와 AI를 활용한 제품·서비스 개발 또는 기존 서비스 개선.</li></ul>
    </section>
    <section id="chungbuk-schedule" className="mb-10 scroll-mt-24">
      <h2 className="mb-4 text-base font-medium">접수 기간과 대회 일정</h2>
      <p className="text-sm leading-6 text-muted-foreground">접수: 2026년 4월 13일~6월 28일. 2026년 9월 29일 확인 기준 접수는 종료되었습니다.</p>
      <ol className="mt-4 space-y-3 text-sm leading-6">{[["서류평가", "7월 7일"],["집중 컨설팅", "7월 중"],["시상식", "7월 28일"],["본선 진출 과제 컨설팅", "7~8월 중"],["행정안전부 본선대회", "8~11월 중"]].map(([label,date])=><li key={label} className="flex gap-4 border-b border-border pb-3"><span className="min-w-24 text-primary">{date}</span><span>{label}</span></li>)}</ol>
      <p className="mt-3 text-xs leading-6 text-muted-foreground">공식 포스터에 공지된 예정 일정입니다. 실제 진행·결과 및 변경 사항은 주관기관의 후속 공지를 확인하세요.</p>
    </section>
    <section id="chungbuk-support" className="mb-10 scroll-mt-24">
      <h2 className="mb-4 text-base font-medium">시상과 후속 지원</h2>
      <p className="text-sm leading-6">포스터 기준 총상금 1,450만 원. 아이디어 기획과 제품·서비스 개발 부문별 최우수·우수·장려상을 안내합니다.</p>
      <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-6 text-muted-foreground"><li>부문별 최우수 1개 팀에 행정안전부 주최 본선 진출권 부여.</li><li>서류평가 선정 과제 집중 컨설팅과 본선 진출 대비 맞춤형 전문 컨설팅 지원.</li></ul>
    </section>
    <section id="chungbuk-application" className="mb-10 scroll-mt-24">
      <h2 className="mb-4 text-base font-medium">접수 방법과 문의</h2>
      <p className="text-sm leading-6 text-muted-foreground">공고에 첨부된 신청서·제출서류를 작성해 이메일로 접수하는 방식입니다. 접수는 종료되었으며, 서식과 세부 조건은 원문을 참고하세요.</p>
      <p className="mt-3 text-sm leading-6">충북과학기술혁신원 AI인재팀 · 070-7703-6220<br/><a href="mailto:ibori1006@cbist.or.kr" className="text-primary underline underline-offset-4">ibori1006@cbist.or.kr</a></p>
    </section>
    <section id="chungbuk-source" className="mt-auto scroll-mt-24 border-t border-border pt-6">
      <h2 className="text-base font-medium">공식 안내 및 출처</h2>
      <p className="mt-3 text-xs leading-6 text-muted-foreground">공식 공고와 포스터 요약 · 확인일 2026.09.29. 참가·수상 실적을 의미하는 페이지가 아닙니다.</p>
      <div className="mt-4 flex flex-wrap gap-3">{[[SOURCE,"온오프믹스 대회 안내"],[OFFICIAL,"기업마당 공고 확인"]].map(([href,label])=><a key={href} href={href} target="_blank" rel="noopener noreferrer" className="rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary hover:bg-accent">{label} ↗</a>)}</div>
    </section>
  </article>;
}
