import { ProjectAwardBadge, LIFE_TUTORIAL_AWARD } from "./project-award-badge";
import Image from "next/image";
import { YouTubeEmbed } from "./youtube-embed";
import { Gamepad2, Scale, ShieldCheck } from "lucide-react";
import { DocSectionView } from "./doc-section";
import { langtailorUrl } from "@/lib/activities";
import { BEYOND_FACADE_SECTIONS } from "@/lib/kdt-hackathon-2026";

const TAGS = [
  { icon: Scale, label: "법령 원문 RAG" },
  { icon: Gamepad2, label: "LLM 대화 시뮬레이션" },
  { icon: ShieldCheck, label: "근로계약서 OCR 진단" },
] as const;

export function BeyondFacadeContent() {
  return (
    <div className="flex h-full flex-col">
      <div className="mb-8 aspect-video w-full overflow-hidden rounded-2xl border border-border bg-black shadow-sm">
        <YouTubeEmbed videoId="XuaXGvNrjLo" title="라이프 튜토리얼 서비스 시연 영상" />
      </div>

      <div className="mb-8 border-b border-border pb-8">
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          2026 제8회 K-디지털 트레이닝 해커톤
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold tracking-[0.02em] text-foreground">
            라이프 튜토리얼 — 생활법률 행동 훈련 서비스
          </h1>
          <div className="flex flex-wrap items-center gap-3">
            <a href={langtailorUrl + "/library/life-tutorial"} target="_blank" rel="noopener noreferrer" className="shrink-0 text-xs font-medium text-primary underline underline-offset-4">
              발표자료
            </a>
            <ProjectAwardBadge label={LIFE_TUTORIAL_AWARD} />
          </div>
        </div>
        {/* 아이디어 명칭은 원문 그대로 옮긴다 — 요약하면 심사 서류의 제목이 바뀌어 버린다. */}
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          법령 원문 RAG와 LLM 대화 시뮬레이션 기술을 활용한 고3~사회초년생 실전 생활법률 ‘행동
          훈련’ 및 근로계약서 AI 진단 서비스 — 라이프 튜토리얼(Life Tutorial). 팀 BeyondFacade의
          아이디어 개발 기획서입니다.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {TAGS.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
            >
              <Icon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
              {label}
            </span>
          ))}
        </div>

        {/* 참가과제는 택 1 — 선택하지 않은 항목도 원본 서식 그대로 함께 보여준다. */}
        <div className="mt-5 space-y-1 text-xs leading-relaxed text-muted-foreground">
          <p className="text-foreground">
            <span aria-hidden>☑</span>{" "}
            <strong className="font-semibold">지정과제</strong> — AI 전환 시대, 인간의 역량을 확장하는
            디지털 서비스 개발
          </p>
          <p className="text-muted-foreground">
            <span aria-hidden>☐</span> 자유과제 — 첨단·디지털 기술을 활용한 창의적 서비스 개발
          </p>
          <p className="pt-2">
            관련분야 — 인공지능(LLM·RAG·OCR), 빅데이터(공공데이터·학습 로그 분석), 일반S/W
          </p>
        </div>
      </div>

      <div className="space-y-12 pb-10">
        {BEYOND_FACADE_SECTIONS.map((section, i) => (
          <DocSectionView key={section.title} section={section} index={i} />
        ))}
        <figure id="hackathon-award-photo" className="scroll-mt-24 overflow-hidden rounded-2xl border border-border">
          <Image unoptimized src="https://media.langtailor.com/2026/09/cases/k7lg8-hacker-1.webp" width={1400} height={1050} alt="2026 제8회 K-디지털 트레이닝 해커톤 우수상 수상 기념사진" className="h-auto w-full" sizes="(max-width: 768px) 100vw, 672px" />
          <figcaption className="px-4 py-3 text-sm text-muted-foreground">2026 제8회 K-디지털 트레이닝 해커톤 · 우수상 수상</figcaption>
        </figure>
      </div>

      <div className="mt-auto border-t border-border pt-6">
        <p className="text-xs text-muted-foreground">
          아이디어 개발 기획서 &nbsp;|&nbsp; 팀 BeyondFacade
        </p>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          ※ 원본 기획서의 수치·흐름은 표와 흐름도로 옮겼고, 그림 1·3·4·5·9에는
          라이프 튜토리얼 시연 영상의 서로 다른 장면을 배치했습니다.
        </p>
      </div>
    </div>
  );
}
