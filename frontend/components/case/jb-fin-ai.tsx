import Image from "next/image";

const JB_FIN_AI_IMAGE = "https://media.langtailor.com/2026/09/championship/qelq2-jb-fin-ai-banner.webp";

export function JbFinAiChallengeContent() {
  return <article id="jb-fin-ai" className="flex h-full flex-col">
    <header id="jb-overview" className="mb-8 scroll-mt-24 border-b border-border pb-8">
      <div className="mb-6 overflow-hidden rounded-2xl bg-[#073f7c]"><Image unoptimized src={JB_FIN_AI_IMAGE} width={1920} height={480} alt="JB금융그룹 Fin:AI Challenge 공식 배너" className="h-auto w-full" sizes="(max-width: 700px) 100vw, 672px" priority/></div>
      <p className="text-xs font-semibold tracking-wide text-primary">금융 · AI Agent · 대회 종료</p>
      <h1 className="mt-2 text-2xl font-semibold">JB금융그룹 Fin:AI Challenge</h1>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">금융 현장의 문제를 AI Agent 서비스 MVP로 구현하는 인재선발 대회입니다. JB금융그룹이 주최하고 데이콘이 운영합니다.</p>
    </header>
    <section id="jb-eligibility" className="mb-10 scroll-mt-24">
      <h2 className="mb-4 text-base font-medium">참가 자격</h2>
      <ul className="list-disc space-y-3 pl-5 text-sm leading-6 text-muted-foreground"><li>접수 마감일 기준 19~34세, 국내외 대학(원) 재학생·휴학생·졸업유예생·졸업생.</li><li>개인 또는 최대 5인 팀.</li><li>대회 전체 기간 동안 직장인·근로소득자·사업자등록자는 참가 대상에서 제외됩니다.</li></ul>
    </section>
    <section id="jb-topics" className="mb-10 scroll-mt-24">
      <h2 className="mb-4 text-base font-medium">주제와 구현 방향</h2>
      <p className="text-sm leading-6 text-muted-foreground">자산관리, 준법지원, 디지털 마케팅 또는 JB금융그룹 연계 자유주제 중 하나를 선택합니다.</p>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">상황을 해석하고 행동을 선택한 뒤 결과를 점검하는 Agent 흐름을 서비스로 구현합니다.</p>
    </section>
    <section id="jb-schedule" className="mb-10 scroll-mt-24">
      <h2 className="mb-4 text-base font-medium">진행 방식과 일정</h2>
      <dl className="space-y-3 text-sm leading-6">{[["신청·제출", "5월 11일~6월 15일"],["예선 투표평가", "6월 16일~26일"],["본선 진출 발표", "6월 29일 · 13팀 선발"],["오프라인 본선", "7월 4~5일 · 전북 정읍 JB금융그룹 아우름캠퍼스"]].map(([label,value])=><div key={label} className="border-b border-border pb-3"><dt className="font-medium">{label}</dt><dd className="mt-1 text-muted-foreground">{value}</dd></div>)}</dl>
      <p className="mt-3 text-xs leading-6 text-muted-foreground">공식 공지 일정입니다. 2026.09.29 확인 기준 대회는 종료 상태입니다.</p>
    </section>
    <section id="jb-submission" className="mb-10 scroll-mt-24">
      <h2 className="mb-4 text-base font-medium">제출물과 본선</h2>
      <p className="text-sm leading-6 text-muted-foreground">MVP 제안서와 기능명세서는 PDF로 제출합니다. 선택 제출인 시연영상은 5분·100MB 이내이며, 검색 가능한 공개 영상 플랫폼 업로드는 금지됩니다.</p>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">본선에서는 예선 MVP를 고도화해 발표·시연합니다. 상세 양식과 변경이력 작성 조건은 원문을 확인하세요.</p>
    </section>
    <section id="jb-awards" className="mb-10 scroll-mt-24">
      <h2 className="mb-4 text-base font-medium">상금과 특전</h2>
      <p className="text-sm leading-6 text-muted-foreground">총상금 1억 원: 대상 5,000만 원, 최우수상 3,000만 원, 우수상 1,000만 원, 입선 10팀 각 100만 원.</p>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">오프라인 본선 진출자는 입사지원 전형 우대 대상입니다. 적용 기간·횟수와 세금 등 세부 조건은 공식 안내를 따릅니다.</p>
    </section>
    <section id="jb-source" className="mt-auto scroll-mt-24 border-t border-border pt-6">
      <h2 className="text-base font-medium">공식 안내</h2>
      <p className="mt-3 text-xs leading-6 text-muted-foreground">공고 요약 · 확인일 2026.09.29. 참가·수상 실적을 의미하지 않습니다. 문의는 공식 게시판을 이용하세요.</p>
      <a href="https://daker.ai/public/hackathons/jb-fin-ai-challenge" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary hover:bg-accent">DAKER 공식 대회 안내 ↗</a>
    </section>
  </article>;
}
