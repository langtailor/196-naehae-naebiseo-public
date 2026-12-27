import { ARDA_AWARD, ProjectAwardBadge } from "./project-award-badge";
import { YouTubeEmbed } from "./youtube-embed";
import Link from "next/link";
import Image from "next/image";
import { langtailorUrl } from "@/lib/activities";
import { currentCourseProjects } from "@/lib/course-projects";

type ProjectId = "arda" | "metabole" | "callguard";

// 실명 공개는 사용자 동의에 따르며, 담당 업무는 각 팀의 공개 문서·발표자료 기준이다.
// 프로필 아이콘의 남녀 배정은 사용자 확인 기준이며, 페이지를 열 때마다 바꾸지 않는다.
const teamMembers = {
  arda: [
    ["진수택", "인프라 · 총괄", "AWS·Docker 운영과 배포, 클라우드 전환, AI 모델 학습·평가 및 운영 통합", "/images/profile/profile-male-3.webp"],
    ["이우정", "백엔드", "FastAPI 백엔드, 면접 답변 저장과 서류 대조 결과 연동", "/images/profile/profile-male-1.webp"],
    ["김민아", "앱 · 프론트엔드", "Flutter 앱과 프론트엔드, Android 앱 배포·기기 검증", "/images/profile/profile-female-4.webp"],
    ["박소연", "AI 에이전트", "채용 에이전트와 AI 면접, 이력서 정보 추출, 지원자 칸반·API 연동", "/images/profile/profile-female-1.webp"],
  ],
  metabole: [
    ["김충식", "팀장 · PM", "프로젝트·설계 총괄, 헥사고날 아키텍처 문서화", "/images/profile/profile-male-4.webp"],
    ["이은상", "프론트엔드 · AI 에이전트 · QA", "FastAPI·Next.js 공동 개발, 전수 검증을 통한 오류·할루시네이션 탐지", "/images/profile/profile-male-1.webp"],
    ["신채연", "백엔드 · AI 에이전트", "행정구역 폴리곤 복원, 진행 상황을 보여 주는 AI UX, PDF 리포트 구현", "/images/profile/profile-female-2.webp"],
  ],
  callguard: [
    ["장민석", "백엔드", "허브-스포크·헥사고날 서버 구조, 개인정보 마스킹과 저장 암호화, 통화 요약·블랙리스트, 운영 환경 검증", "/images/profile/profile-male-1.webp"],
    ["정성윤", "팀장 · AWS · 인프라 · CI/CD", "AWS EC2·k3s와 RDS·S3 운영, GitHub Actions·SSM 자동 배포, 배포 검사·롤백과 부하 측정", "/images/profile/profile-male-3.webp"],
    ["류준", "AI", "음성 인식·검색·NER·폭언 분류·요약 모델 선정, 학습·평가, 규칙 기반 판정과 운영 모델 검증", "/images/profile/profile-male-5.webp"],
    ["조서희", "프론트엔드", "React·TypeScript·Zustand 기반 상담원·관리자·소개 화면, WebSocket 자막·체크리스트·경고 UI", "/images/profile/profile-female-4.webp"],
  ],
} as const;

const memberHomepages: Record<string, string> = {
  "이우정": "https://woojeongalex.cloud/",
  "김민아": "https://minahdev.cloud/",
  "진수택": "https://suvisdev.cloud/",
  "박소연": "https://cloverky.cloud/",
  "김충식": "https://chungsik.com/",
  "이은상": "https://portfolio.eungsang.com/",
  "신채연": "https://amyshindev.github.io/",
  "정성윤": "https://seongyuna.cloud/",
  "장민석": "https://jangminseok.com/",
  "류준": "https://whoareryu.cloud/",
  "조서희": "https://choseohee.com/",
};

function CourseProjectContent({ id }: { id: ProjectId }) {
  const project = currentCourseProjects.find(project => project.id === id)!;
  return <article id={`${id}-project`} className="space-y-9">
    <header id={`${id}-overview`} className="scroll-mt-24 border-b border-border pb-8">
      <figure className="mb-7">
        <div className="aspect-video overflow-hidden rounded-2xl border border-border">
          <YouTubeEmbed videoId={project.videoId} title={`${project.title} 서비스 시연 영상`} />
        </div>
        <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>{project.title} 서비스 시연 영상</span>
          <a href={`https://www.youtube.com/watch?v=${project.videoId}`} target="_blank" rel="noopener noreferrer" className="hover:underline">YouTube에서 보기 ↗</a>
        </figcaption>
      </figure>
      <p className="text-xs font-semibold tracking-widest text-primary">IBM * 레드햇 AX 과정 · 수강생 팀 프로젝트</p>
      <h1 className="mt-3 text-2xl font-semibold leading-snug">{project.title} — {project.category}</h1>
      {id === "arda" && <div className="mt-3"><ProjectAwardBadge label={ARDA_AWARD} href="/activity/wanted-ai-championship-2026-award" /></div>}
      <p className="mt-4 text-sm leading-7 text-muted-foreground">{project.description}</p>
      {id === "callguard" && <div className="mt-5 flex flex-wrap gap-3">
        <a href="https://www.solidbob.cloud/" target="_blank" rel="noopener noreferrer" className="rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary">서비스 체험 ↗</a>
        <a href="https://docs.solidbob.cloud/" target="_blank" rel="noopener noreferrer" className="rounded-md border border-border px-4 py-3 text-sm">개발 기록 ↗</a>
        <a href={langtailorUrl + "/library/callguard"} target="_blank" rel="noopener noreferrer" className="rounded-md border border-border px-4 py-3 text-sm">발표자료 ↗</a>
      </div>}
      {id === "metabole" && <div className="mt-5 flex flex-wrap gap-3">
        <a href="https://metabole.beyondfacade.cloud/" target="_blank" rel="noopener noreferrer" className="rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary">서비스 체험 ↗</a>
        <a href="https://metabole.beyondfacade.cloud/docs/requirements/architecture.html" target="_blank" rel="noopener noreferrer" className="rounded-md border border-border px-4 py-3 text-sm">개발 기록 ↗</a>
        <a href={langtailorUrl + "/library/metabole"} target="_blank" rel="noopener noreferrer" className="rounded-md border border-border px-4 py-3 text-sm">발표자료 ↗</a>
      </div>}
      {id === "arda" && <div className="mt-5 flex flex-wrap gap-3">
        <a href="https://seuk.suvisdev.cloud" target="_blank" rel="noopener noreferrer" className="rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary">서비스 체험 ↗</a>
        <a href="https://ats.suvisdev.cloud/" target="_blank" rel="noopener noreferrer" className="rounded-md border border-border px-4 py-3 text-sm">개발 기록 ↗</a>
        <a href={langtailorUrl + "/library/arda"} target="_blank" rel="noopener noreferrer" className="rounded-md border border-border px-4 py-3 text-sm">발표자료 ↗</a>
      </div>}
    </header>
    {id === "arda" && <section id="arda-topic" className="scroll-mt-24">
      <h2 className="text-xl font-semibold">01 · 프로젝트 주제</h2>
      <p className="mt-4 text-base font-semibold leading-7">LLM : AI 기반 음성 인식 및 대화 분석 시스템 (Team Seuk )</p>
      <div className="mt-5 space-y-6">
        <div>
          <h3 className="text-base font-semibold">1. 채용 프로세스 통합 관리 파이프라인</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">&apos;합불 등의 핵심 결정은 항상 사람이 한다&apos;라는 원칙을 기반으로, [공고 등록 → 접수 → 단계별 심사 → 결과 통보]까지의 채용 전 과정을 하나의 시스템으로 통합한다. 메인 화면은 지원자 칸반 보드로, 카드를 드래그해 단계를 이동하면 이력이 자동 기록되고 안내 메일이 큐 기반 비동기(+재시도)로 발송된다. JWT 기반 3역할(관리자,채용담당자,면접관) 접근 제어와 더미 지원자 10만 건 기준의 검색과 필터 성능 튜닝을 포함한다.</p>
        </div>
        <div>
          <h3 className="text-base font-semibold">2. 보안에 강한 로컬 AI 에이전트</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">경량 모델로 온프레미스 구현. 이력서/면접 기록 등 지원자 개인정보가 외부 API로 전송되지 않도록, 경량 LLM(sLLM)과 STT 모두를 온프레미스 환경에서 구동하는 로컬 에이전트를 구현한다. 채용 데이터는 기업의 가장 민감한 개인정보 자산 중 하나이다. 따라서 [입력 → 모델 추론 → 출력]의 모든 과정을 내부망 안에서 완결시켜 &apos;데이터 반출 없는 채용 에이전트&apos;라는 보안 차별점을 확보한다. 클라우드 API 대비 추론 품질 및 비용의 트레이드오프는 기능별 실측으로 검증하며, 민감 작업은 로컬로 처리하고 일반 작업만 API로 나누는 하이브리드 구성도 고려한다.</p>
        </div>
        <div>
          <h3 className="text-base font-semibold">3. 지원자가 24시간 접근 가능한 면접 일정 자동화 서비스</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">면접관들의 가용 일정을 파악해 지원자에게 후보 시간을 제안하고, 선택을 받아 일정을 확정과 통보하는 조율 과정을 에이전트가 자동화한다. 지원자는 안내 이메일의 링크로 24시간 언제든 접속해 자신의 전형 진행 현황과 면접 일정을 실시간으로 확인과 선택할 수 있고, 궁금한 사항은 챗봇과의 질의응답으로 즉시 해소한다. 확정 및 변경 통보는 기존 비동기 메일 파이프라인(SES·SQS)을 재사용하며, 수 회의 메일 왕복에 걸리던 조율 시간을 단축하고 반복적인 문의 응대를 제거하는 것이 목표다.</p>
        </div>
        <div>
          <h3 className="text-base font-semibold">4. LLM 도구 호출 에이전트 및 RAG 기반 STT 면접 분석</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">&quot;김도현 찾아줘 → 면접 안내 이메일 만들어줘&quot;처럼 자연어 대화만으로 지원자 검색/조회/단계 변경/이메일 초안을 수행하는 도구 호출(Tool-Use) 에이전트를 개발하며, 실행성 작업은 초안(pending_action)까지만 만들어 사람의 확인을 거친다. 면접 분석은 [STT → RAG → sLLM] 파이프라인으로 구성한다 — Whisper 기반 STT가 면접 음성을 전사하면, RAG가 해당 지원자의 이력서, 직무 요건, 과거 평가 기록에서 관련 근거를 검색해 컨텍스트로 결합하고, sLLM이 그 근거를 인용하며 면접 내용을 요약 및 분석해 평가 기록으로 전환한다. 근거 문서 없이 모델이 단독 판단하지 않는 구조이며, 채팅, 요약, STT 전 기능에 토큰·비용 로깅을 통일해 E2E 4단계 실측 $0.045의 AI 원가 관측 체계를 갖췄다.</p>
        </div>
        <div>
          <h3 className="text-base font-semibold">5. 웹/모바일 멀티 클라이언트 및 운영 체계</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">React(Vite/TS) 웹과 Flutter 모바일 앱이 동일한 FastAPI API를 사용하는 계약 중심 설계로, API/ERD 문서를 코드와 같은 커밋에서 갱신하는 규칙으로 5인 병렬 개발의 정합성을 유지한다. Docker, AWS(EC2/S3/SES/SQS), GitHub Actions 기반 배포와 함께 도메인별 파트 분담, ADR 15건, 팀원별 소유 파일 기반 무충돌 칸반 운영까지 — 산출물뿐 아니라 협업 체계 자체도 확장 가능한 구조로 설계한다</p>
        </div>
      </div>
    </section>}
    {id === "metabole" && <section id="metabole-topic" className="scroll-mt-24">
      <h2 className="text-xl font-semibold">01 · 프로젝트 주제</h2>
      <p className="mt-4 text-base font-semibold leading-7">서울 창업 경고 리포트 — Team Beyond Facade</p>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">상가 임대차 계약 전에 “이 동네에서 이 업종은 피해야 하는가”를 확인하는 서비스입니다. 잘되는 곳을 추천하기보다 위험 신호가 있는 동네·업종 조합을 먼저 살피고, 판정 근거와 대안, 자금 계획, 상담 준비자료까지 연결합니다. 아래 내용은 팀의 70장 발표자료에 기록된 구현·측정 결과를 바탕으로 정리했습니다.</p>
      <div className="mt-5 space-y-6">
        <div>
          <h3 className="text-base font-semibold">1. 공공데이터 수집부터 매일 갱신하는 판정까지</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">행정안전부 인허가 점포 이력, 서울시 상권분석, 인구, 임대료·금리, 지원사업 등 22개 원천의 데이터 약 1,166만 건을 수집·적재·집계합니다. 약 89만 곳의 가게 기록을 바탕으로 서울 427개 행정동 × 12업종, 총 5,124개 조합의 판정을 매일 새벽 미리 계산합니다. 지도·판정 카드·대안·리포트가 같은 판정 데이터를 읽는 구조입니다.</p>
        </div>
        <div>
          <h3 className="text-base font-semibold">2. 추천 대신 독립된 경고 신호와 근거 공개</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">최근 폐업이 개업보다 많은 ‘순유출’, 같은 업종 대비 낮은 3년 생존율, 짧은 영업 기간, 인구 대비 높은 점포 밀도를 각각 확인합니다. 서울 전체 동 분포의 백분위 75 이상이면 신호, 90 이상이면 강한 신호로 보고 비추천·조건부·경고 없음·판정 보류로 구분합니다. 표본이 부족하면 판정을 보류하고, 반복 검증에서 안정 신호가 없었던 7업종에는 비추천 대신 “판정 근거 약함”을 표시합니다. 경고 없음도 창업 추천을 뜻하지 않습니다.</p>
        </div>
        <div>
          <h3 className="text-base font-semibold">3. 지도에서 상담 준비까지 이어지는 사용자 흐름</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">한 문장 입력 → 판정 카드 → AI 리포트 → 지원·대출 → 자금 계획 → 상담 준비자료의 6단계로 이어집니다. MapLibre GL 지도에서 업종을 고르면 행정동별 판정이 표시되고, 동을 누르면 경고 근거와 비교 기준·원천, 다른 업종·동네 대안을 확인합니다. 개별 점포·어린이집·편의점 위치는 동을 선택할 때만 불러옵니다.</p>
        </div>
        <div>
          <h3 className="text-base font-semibold">4. 숫자는 코드, 해석은 LLM</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">동·업종·예산은 규칙으로 먼저 추출하고 찾지 못할 때만 LLM이 보조합니다. 코드는 DB에서 사실 15개를 모아 판정·이유·유사 사례·그래도 한다면·대안·지원사업의 본문 6개 절을 만들고, LLM은 그 근거에 한정한 해석 한 단락을 작성합니다. 판정 모순 교체와 링크·공고 번호 제거 등의 코드 가드를 두며, 자료가 부족하면 부족한 항목만 알리고 LLM 해석을 붙이지 않습니다. 진행 단계와 해석은 SSE로 전송합니다.</p>
        </div>
        <div>
          <h3 className="text-base font-semibold">5. 지원사업 검색과 결정론 자금 계산</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">월매출·임대료·금리를 자동으로 채우고 조달 필요액과 손익분기 월매출을 LLM 없이 계산합니다. 지원사업은 신청 자격을 규칙으로 거른 뒤 bge-m3 임베딩으로 정렬하는 하이브리드 검색을 구성했습니다. 다만 발표자료의 EKS 운영 환경에는 임베딩 서버를 연결하지 않아 규칙 정렬을 사용합니다. 상담 질문 초안과 준비자료는 복사·인쇄할 수 있으며, 뉴스는 원문 링크만 표시하고 AI 입력과 검색 색인에서는 제외합니다.</p>
        </div>
        <div>
          <h3 className="text-base font-semibold">6. AWS EKS 운영과 자동 배포</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">발표자료에 따르면 2026년 10월 12일 AWS 운영으로 전환했습니다. Vercel의 Next.js 화면과 ALB → EKS의 FastAPI → RDS PostgreSQL을 분리하고, 수집·색인·정리는 CronJob으로 실행합니다. API 파드는 평소 2~10개로 자동 확장하며 부하 테스트에서는 상한을 20개로 늘렸습니다. GitHub Actions가 이미지를 빌드해 ECR에 올리고, Argo CD가 변경을 반영하며 External Secrets가 키를 주입합니다.</p>
        </div>
        <div>
          <h3 className="text-base font-semibold">7. 판정·AI·서버를 나누어 검증</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">판정은 2022년 6월 30일 당시 데이터만으로 다시 계산한 뒤, 이후 1년 안에 개업한 20,126곳의 3년 내 폐업 여부와 대조했습니다. 비추천 동의 폐업률은 63.1%, 경고 없음 동은 36.0%로 1.75배 차이를 보였고, 카페는 76.0%와 38.1%였습니다. 이는 과거 데이터의 자체 백테스트 결과이며 개별 점포의 미래 결과를 보장하지 않습니다.</p>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">리포트 해석은 116건 블라인드 평가로 모델을 비교했으며, 발표자료의 최근 측정에서 선택 모델의 핵심 오류는 3~5건이었습니다. 로컬 LLM 6종은 엄격한 평가 기준을 통과하지 못해 폴백 용도로만 두었습니다. 임베딩은 9개 조합을 비교해 사람 검수 233건에서 MRR 0.940을 기록한 bge-m3를 선택했습니다.</p>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">AWS EKS 11-3차 부하 테스트에서는 4,500 VU(가상 사용자), 1,543 RPS(초당 요청), 응답 p95 51ms, 약 188만 요청 중 오류 3건을 기록했습니다. 가짜 LLM을 사용하고 단계마다 한 번 실행한 시험이며, EKS 지원사업 검색은 규칙 정렬 조건입니다. 실제 LLM의 호출 한도와 응답 품질은 이 처리량 수치와 별도로 확인해야 합니다.</p>
        </div>
        <div>
          <h3 className="text-base font-semibold">8. 알려진 한계와 다음 검증</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">현재 소개 범위는 서울 12업종이며, 일부 업종은 판정 근거가 약하고 표본·좌표가 부족한 조합은 판정을 보류합니다. 카드사 계약에 따른 점포별 매출 없이 상권 단위 추정매출을 사용하므로 자금 계획의 정밀도에도 한계가 있습니다. 데이터별 이용조건 점검과 유료 공개 전 필요한 서면 확인을 구분하고, 검증에서 효과가 없었던 ‘상권 축소’ 신호는 제거했습니다.</p>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">무료 동×업종 판정에서 계약 전 점검서·전문가 확인으로 연결하는 사업 모델은 아직 가설입니다. 시범 판매로 먼저 검증한 뒤 결제·기관 계정과 업종·지역 확대를 추진하는 로드맵이며, 발표자료의 가격·매출 전망은 실제 판매 실적이 아닙니다.</p>
        </div>
      </div>
      <p className="mt-5 text-xs leading-6 text-muted-foreground">출처: <a href={langtailorUrl + "/library/metabole"} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Metabole 발표자료 70장</a> — 서비스·아키텍처 4~18쪽, 기술 상세 33~46쪽, 검증·한계 47~69쪽. 수치와 운영 상태는 발표자료 작성 시점 기준입니다.</p>
    </section>}
    {id === "callguard" && <section id="callguard-topic" className="scroll-mt-24">
      <h2 className="text-xl font-semibold">01 · 프로젝트 주제</h2>
      <p className="mt-4 text-base font-semibold leading-7">팀 SOLIDBOB (4인)</p>
      <p className="mt-4 text-sm leading-7 text-muted-foreground">서울시 120 다산콜센터 상담원이 통화가 진행되는 중에, 그 절차에 필요한 구비서류를 빠짐없이 보고, 한국어가 서툰 외국인 고객의 말도 정확히 알아듣게 하는 실시간 상담원 어시스트(Agent Assist)입니다.</p>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">흔한 콜센터 프로젝트는 녹음 파일을 사후 처리합니다(전사 → 요약 → 티켓). 그건 사실상 배치 파이프라인이라 WebSocket이 필요 없습니다. 이 프로젝트는 필요서류 자동 제시를 메인 기능으로, 통화 중에 개입합니다.</p>
      <h3 className="mt-5 text-base font-semibold">만들고 있는 기능 넷</h3>
      <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-muted-foreground">
        <li><strong>필요서류 자동 제시 (메인)</strong> : 대화 맥락으로 절차를 판정해 구비서류를 자동으로 띄웁니다. 트리거 판정 → 하이브리드 검색(BM25+임베딩, RRF) → 리랭킹 → 근거 기반 카드 + 출처 표시</li>
        <li><strong>실시간 안전장치</strong> : 개인정보 마스킹(화면·DB 양쪽 앞단), 상담원의 금지 표현 탐지, 고객 욕설·폭언 탐지</li>
        <li><strong>외국인 고객 음성 인식 (차별점)</strong> : 한국어가 서툰 화자의 발화를 정확히 전사</li>
        <li><strong>통화 후 처리</strong> : 요약·유형분류, 감정분석 기반 상담품질 평가, 지식베이스 공백 리포트</li>
      </ol>
      <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-7 text-muted-foreground">
        <li><strong>스택</strong>: Python/FastAPI · Node.js WebSocket 게이트웨이 · Google STT · Elasticsearch(nori BM25 + dense_vector + RRF) · KoE5 임베딩 · EXAONE-4.0-1.2B(Ollama) · React · PostgreSQL · Docker</li>
        <li><strong>구조</strong>: server/(요청이 흐르는 길 — 계약·배선·클린 아키텍처)와 ai/(품질을 만들고 재는 쪽 — 청킹·검색·평가)를 갈랐고, 의존 방향은 ai → server 한쪽뿐입니다. import-linter 계약으로 강제합니다 — 예를 들어 server/ 안에서는 torch·transformers import가 금지됩니다. 그게 들어오면 따로 배포할 수 없게 되니까요.</li>
        <li><strong>레이턴시 예산</strong>: 내부 처리 p95 ≤1,000ms(트리거 10ms / 검색 150ms / 리랭킹 200ms / 첫 토큰 500ms / 전송 50ms). E2E 체감 지연은 STT·네트워크가 통제 밖이라 목표를 걸지 않고 측정합니다.</li>
      </ul>
    </section>}
    <section id={`${id}-features`} className="scroll-mt-24">
      <h2 className="text-xl font-semibold">02 · 프로젝트 주요 내용</h2>
      <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-muted-foreground">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
    </section>
    <section id={`${id}-stack`} className="scroll-mt-24">
      <h2 className="text-xl font-semibold">03 · 주요 구성 기술</h2>
      <ul className="mt-4 flex flex-wrap gap-2">{project.technologies.map(technology => <li key={technology} className="rounded bg-accent px-3 py-2 text-sm text-primary">{technology}</li>)}</ul>
    </section>
    <section id={`${id}-team`} className="scroll-mt-24">
      <h2 className="text-xl font-semibold">04 · 팀 구성과 담당 역할</h2>
      <p className="mt-4 text-base font-semibold text-primary">{project.team}</p>
      <div className="mt-4 divide-y divide-border">{teamMembers[id].map(([name, role, work, avatar]) => <div key={name} className="flex items-start gap-4 py-5">
        <Image unoptimized src={avatar} alt="" width={64} height={64} sizes="(max-width: 639px) 56px, 64px" className="h-14 w-14 shrink-0 rounded-full border border-border object-cover sm:h-16 sm:w-16" />
        <div className="min-w-0 flex-1"><h3 className="text-base font-semibold text-primary">{name}{role && <> · {role}</>}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{work}{memberHomepages[name] && <> <a href={memberHomepages[name]} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">[개인홈페이지 이동]</a></>}</p></div>
      </div>)}</div>
      <p className="mt-5 text-xs leading-6 text-muted-foreground">{id === "arda" ? <>수강생 팀이 직접 기획·구현한 프로젝트입니다. 팀 구성과 담당 업무는 <a href="https://ats.suvisdev.cloud/kanban/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Team Seuk 개발 기록</a>을 기준으로 정리했습니다.</> : id === "metabole" ? <>수강생 팀이 직접 기획·구현한 프로젝트입니다. 팀 구성과 담당 업무는 <a href={langtailorUrl + "/library/metabole"} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Metabole 발표자료 21쪽</a>을 기준으로 정리했습니다.</> : <>수강생 팀이 직접 기획·구현하는 프로젝트입니다. 팀 구성과 담당 업무는 <a href={langtailorUrl + "/library/callguard"} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">CallGuard 발표자료</a>를 기준으로 정리했으며, 팀원 실명과 개인 홈페이지는 사용자 제공 정보에 따라 공개합니다.</>}</p>
      <Link href="/activity/ax-academy-7#course-projects" className="mt-5 inline-block text-sm text-primary hover:underline">← 7기 팀별 프로젝트로 돌아가기</Link>
    </section>
  </article>;
}

export function ArdaContent() { return <CourseProjectContent id="arda" />; }
export function MetaboleContent() { return <CourseProjectContent id="metabole" />; }
export function CallGuardContent() { return <CourseProjectContent id="callguard" />; }
