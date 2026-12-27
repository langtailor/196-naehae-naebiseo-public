import { Bot, Code2, Layers, Rocket } from "lucide-react";
import { ProjectExperienceCopy } from "./project-experience-copy";
import s from "./ax-academy-learning.module.css";

const topics = [
  [
    "AI Native 개발과 LLM 활용",
    "Python을 기반으로 생성형 AI 및 AI Agent 서비스를 설계·구현하는 개발 역량을 학습하였습니다. ChatGPT, Claude, Gemini, Grok 등 주요 LLM의 특성과 활용 방식을 이해하고, Cursor와 Claude Code를 중심으로 요구사항 분석부터 코드 생성·수정·테스트·리팩터링까지 이어지는 AI Native 및 Vibe Coding 개발 방식을 실습하였습니다."
  ],
  [
    "Agent Harness와 Clean Architecture",
    "AI가 장시간 일관된 규칙으로 작업할 수 있도록 CLAUDE.md, AGENTS.md 등의 프로젝트 규칙과 역할, 도구, 메모리, 권한, 검증 절차를 정의하는 Agent Harness 구조를 적용하고, Clean Architecture 기반으로 Domain, Application, Adapter, Infrastructure 계층을 분리하여 유지보수성과 확장성을 고려한 AI 애플리케이션 구조를 설계하였습니다."
  ],
  [
    "백엔드·Vector DB·RAG",
    "백엔드는 Python과 FastAPI를 활용하여 REST API 기반으로 구현하고, PostgreSQL 및 pgvector를 활용한 Vector DB 환경에서 Embedding, Semantic Search, RAG 파이프라인을 구성하였습니다. 문서 검색과 LLM 응답을 결합하여 기업 문서, 채용정보, 제조 데이터 등 실제 데이터를 활용하는 검색 증강 생성 서비스를 구현하였습니다."
  ],
  [
    "프론트엔드와 CI/CD",
    "프론트엔드는 TypeScript 기반으로 개발하고, AI 서비스와 REST API를 연동하는 웹 인터페이스를 구현하였습니다. Vercel을 활용해 프론트엔드 애플리케이션을 배포하고, GitHub Actions 기반 CI/CD 파이프라인을 구성하여 코드 변경 시 빌드·테스트·배포 과정이 자동으로 수행되도록 개발 및 배포 환경을 구축하였습니다."
  ],
  [
    "LLM Agent와 멀티에이전트",
    "LLM 기반 Agent 개발에서는 Prompt Engineering, Structured Output, Function Calling, Tool Use, MCP(Model Context Protocol)를 활용하여 외부 시스템과 데이터를 연결하고, LangChain·LangGraph 기반 Agent Workflow와 Stateful Orchestration, Memory, Context 관리 구조를 학습하였습니다. OpenAI Agents SDK, Claude Agent SDK, AutoGen 등 멀티에이전트 프레임워크를 활용한 확장 구조도 학습하였습니다."
  ],
  [
    "공공 API와 Local LLM",
    "고용24 등 공공 Open API와 외부 REST API를 연동하여 실제 데이터를 수집·분석하고 이를 AI Agent의 Tool로 활용하는 구조를 구현하였습니다. Hugging Face와 Ollama를 활용한 오픈소스 LLM 및 Local LLM 실행 환경과 모델 라우팅, sLLM, On-Premise AI 환경으로 확장할 수 있는 구조도 학습하였습니다."
  ],
  [
    "QLoRA와 Computer Vision",
    "모델 학습 영역에서는 PEFT(Parameter-Efficient Fine-Tuning) 기반 QLoRA 기법을 적용하여 제한된 GPU 자원에서 효율적으로 모델을 파인튜닝하는 방법을 학습하고 구현하였습니다. 또한 YOLO 계열 모델을 활용하여 객체 탐지 모델의 구조와 학습 방법을 실습하고, 이미지 전처리, 데이터셋 구성, 학습·검증, 추론 등 Computer Vision 파이프라인을 구현하여 비전 AI 모델 개발 과정을 경험하였습니다."
  ],
  [
    "클라우드 배포와 컨테이너 운영",
    "서비스 배포와 운영 환경에서는 AWS 기반 클라우드 인프라의 기본 구조를 이해하고 EC2 서버에 SSH로 접속하여 Linux 환경에서 애플리케이션을 배포·관리하였습니다. Shell Script와 Bash를 활용하여 반복 작업, 환경 설정, 프로세스 실행 및 배포 작업을 자동화하였으며, Docker 기반 컨테이너 환경과 Kubernetes의 Pod, Deployment, Service 등 기본 오브젝트를 활용한 컨테이너 오케스트레이션 구조를 학습하였습니다."
  ]
] as const;
const techStack = "Python, TypeScript, FastAPI, PostgreSQL, pgvector, Vector DB, Embedding, RAG, REST API, Public Open API, LangChain, LangGraph, OpenAI Agents SDK, Claude Agent SDK, AutoGen, MCP, Function Calling, Tool Use, Structured Output, Prompt Engineering, Multi-Agent, Stateful Orchestration, Context, Memory, Clean Architecture, Agent Harness, CLAUDE.md, AGENTS.md, Cursor, Claude Code, Codex, GitHub Copilot, Vibe Coding, Git, GitHub, GitHub Actions, CI/CD, Vercel, Hugging Face, Ollama, Local LLM, sLLM, On-Premise AI, PEFT, QLoRA, YOLO, Computer Vision, Image Processing, Object Detection, AWS, EC2, Linux, SSH, Shell Script, Bash, Docker, Kubernetes";

const stages = [
  { icon: Layers, title: "설계와 개발 방식", detail: "LLM 이해 · AI Native · Vibe Coding", tools: "Agent Harness · Clean Architecture" },
  { icon: Code2, title: "데이터와 서비스 구현", detail: "백엔드 · 웹 인터페이스 · 검색", tools: "FastAPI · TypeScript · pgvector · RAG" },
  { icon: Bot, title: "Agent와 모델 확장", detail: "도구 연결 · 멀티에이전트 · 모델 학습", tools: "MCP · LangGraph · Local LLM · QLoRA · YOLO" },
  { icon: Rocket, title: "배포와 운영", detail: "자동 배포 · 서버 관리 · 오케스트레이션", tools: "GitHub Actions · Vercel · AWS · Docker · Kubernetes" },
];

export function AxAcademyLearning() {
  return <div className={s.learning}>
    <figure className={s.infographic} aria-labelledby="learning-map-title">
      <figcaption>
        <span className={s.eyebrow}>AI SERVICE DEVELOPMENT</span>
        <h3 id="learning-map-title">Python에서 시작해,<br />AI 서비스의 설계부터 운영까지</h3>
        <p>개발 방식 → 서비스 구현 → Agent·모델 확장 → 배포·운영</p>
      </figcaption>
      <ol className={s.stages}>
        {stages.map(({ icon: Icon, title, detail, tools }, i) => <li key={title}>
          <div className={s.stageTop}><span>{String(i + 1).padStart(2, "0")}</span><Icon size={22} aria-hidden /></div>
          <h4>{title}</h4><p>{detail}</p><small>{tools}</small>
        </li>)}
      </ol>
      <p className={s.foundation}>프로젝트 규칙 · 역할과 도구 · Context와 Memory · 권한과 검증</p>
    </figure>
    <div className={s.topics}>
      {topics.map(([title, text], i) => <section key={title} className={s.topic}>
        <span className={s.number} aria-hidden>{String(i + 1).padStart(2, "0")}</span>
        <div><h3>{title}</h3><p data-learning-paragraph>{text}</p></div>
      </section>)}
    </div>
    <section className={s.stack}>
      <h3>주요 기술스택</h3>
      <p data-learning-stack>{techStack}</p>
    </section>
    <ProjectExperienceCopy />
  </div>;
}
