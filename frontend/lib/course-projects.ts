/** 사용자가 제공한 프로젝트 소개 DOCX와 발표자료를 바탕으로 정리한 수강생 팀 프로젝트.
 * 보고서의 제안·확장 계획을 운영 실적이나 LangTailor의 납품 사례로 해석하지 않는다. */
export const currentCourseProjects = [
  {
    id: "arda", href: "/cases/arda", team: "Team Seuk", videoId: "HEPCPQ4M8RQ", title: "Arda", category: "AI 채용 에이전트",
    image: "https://media.langtailor.com/2026/10/academy/mo61k-arda-project-card.webp",
    description: "채용 담당자가 반복 업무를 줄이고 지원자에게 집중할 수 있도록 서류 검토와 면접 준비를 돕는 에이전트입니다.",
    features: ["이력서·자기소개서 요약과 채용 기준에 따른 서류 검토 보조", "맞춤형 면접 질문과 답변·서류 내용의 일치 여부 확인", "챗봇을 통한 지원자 조회·전형 상태 변경·안내 메일 연결"],
    technologies: ["React", "FastAPI", "Claude", "pgvector"],
  },
  {
    id: "supersub", href: "/cases/supersub", team: "SUPERSUB", videoId: "r8CvTi-CDCY", title: "SUPERSUB", category: "스포츠 대체 선수 매칭·실력 분석",
    image: "https://media.langtailor.com/2026/09/academy/xrfsv-supersub-project.webp",
    description: "축구·야구 팀의 부족한 인원을 연결합니다.\n경기 영상으로 선수의 실력을 분석합니다.",
    features: ["일정·장소·포지션별 대체 선수 매칭", "포즈 추정·AI 에이전트의 실력 분석", "모집 도우미 · 사용자 확인 후 등록"],
    technologies: ["Next.js", "Flutter", "FastAPI", "Gemini"],
  },
  {
    id: "metabole", href: "/cases/metabole", team: "Beyond Facade", videoId: "scGHicGaJmI", title: "Metabole", category: "상권 분석 AI 에이전트",
    image: "https://media.langtailor.com/2026/10/academy/w2mp2-metabole-project-card.webp",
    description: "서울 상권 임대차 계약 전에 427개 동·12업종의 위험 신호와 근거를 확인하고, 대안·자금 계획·상담 준비로 이어지는 창업 판단 보조 서비스입니다.",
    features: ["서울 427개 동·12업종의 경고 판정과 근거·대안 지도 탐색", "코드 기반 수치·본문과 LLM 해석을 결합한 스트리밍 리포트", "지원사업 검색·자금 계획·상담 준비자료 연결"],
    technologies: ["Next.js", "FastAPI", "PostgreSQL · pgvector", "MapLibre GL", "AWS EKS"],
  },
  {
    id: "callguard", href: "/cases/callguard", team: "SOLIDBOB", videoId: "pthzUnp3dCU", title: "CallGuard", category: "실시간 상담원 지원 AICC",
    image: "https://media.langtailor.com/2026/10/academy/9zcel-callguard-project-card.webp",
    description: "음성 인식과 근거 문서 검색으로 상담을 돕고, 개인정보 마스킹과 위험 발언 탐지로 상담원과 고객을 보호하는 프로젝트입니다.",
    features: ["서툰 한국어 발화의 음성 인식과 실시간 자막", "대화에 필요한 조항·구비서류와 체크리스트 안내", "개인정보 마스킹·폭언 탐지·규정 위반 발언 경고"],
    technologies: ["React", "FastAPI", "Elasticsearch", "LangGraph"],
  },
] as const;
