import Image from "next/image";
import { Compass, Handshake, Trophy } from "lucide-react";
import {
  DocSectionView,
  Flow,
} from "./doc-section";
import { WANTED_OVERVIEW_FLOW, WANTED_SECTIONS } from "@/lib/wanted-championship";

const WANTED_HERO_IMAGE =
  "https://media.langtailor.com/2026/09/championship/qdt6h-User%20attachment.webp";

const GOALS = [
  {
    icon: Trophy,
    label: "Competition",
    text: "심사위원이 좋은 프로젝트라고 판단하는가",
  },
  {
    icon: Handshake,
    label: "Recruitment",
    text: "파트너사 엔지니어가 “이 팀과 한번 이야기해보고 싶다”고 느끼는가",
  },
] as const;

export function WantedChampionshipContent() {
  return (
    <div className="flex h-full flex-col">
      <div className="mb-6 overflow-hidden rounded-2xl">
        <Image unoptimized src={WANTED_HERO_IMAGE} width={1386} height={796} alt="AI Championship 2026 · wanted · KRAFTON" className="h-auto w-full" sizes="(max-width: 700px) 100vw, 672px" priority />
      </div>
      <nav aria-label="대회 바로가기" className="mb-8 flex flex-wrap gap-3">
        <a href="#wanted-principle" className="rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary hover:bg-accent">핵심 기조 ↓</a>
        <a href="#wanted-strategy" className="rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary hover:bg-accent">전략 목표 ↓</a>
        <a href="#section-1" className="rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary hover:bg-accent">주제 선정 분석 ↓</a>
      </nav>

      <div className="mb-8 border-b border-border pb-8">
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Wanted AI Championship 2026
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-[0.02em] text-foreground">
          주제 선정 전략
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          수상 가능성과 파트너사 채용 어필을 동시에 겨냥하는 분석 프레임워크
        </p>
      </div>

      <section id="wanted-principle" className="mb-10 scroll-mt-24">
        <div className="mb-3 flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-foreground/5 text-muted-foreground">
            <Compass className="h-4 w-4" strokeWidth={1.75} aria-hidden />
          </span>
          <h2 className="text-base font-medium text-foreground">
            핵심 기조
          </h2>
        </div>
        <blockquote className="border-l-2 border-border pl-4 text-sm leading-relaxed text-foreground">
          파트너사가 만드는 서비스를 따라 만드는 것이 아니라,
          <br />
          파트너사가 <strong className="font-semibold">뽑고 싶어 할 개발자의 역량이 드러나는</strong>{" "}
          서비스를 만든다.
        </blockquote>
      </section>

      <section id="wanted-strategy" className="mb-10 scroll-mt-24">
        <h2 className="mb-3 text-base font-medium text-foreground">
          전략 목표
        </h2>
        <ul className="space-y-3">
          {GOALS.map(({ icon: Icon, label, text }) => (
            <li
              key={label}
              className="flex items-start gap-3 rounded-2xl border border-border px-4 py-3"
            >
              <Icon
                className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground"
                strokeWidth={1.75}
                aria-hidden
              />
              <div>
                <p className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
                  {label}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-foreground">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-12 border-t border-border pt-8">
        <h2 className="mb-3 text-base font-medium text-foreground">
          전체 분석 구조
        </h2>
        <Flow steps={WANTED_OVERVIEW_FLOW} />
      </section>

      <div className="space-y-12 pb-10">
        {WANTED_SECTIONS.map((section, i) => (
          <DocSectionView key={section.title} section={section} index={i} />
        ))}
      </div>

      <div className="mt-auto border-t border-border pt-8">
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Final Principle
        </p>
        <blockquote className="mt-3 border-l-2 border-primary pl-4 text-sm leading-relaxed text-foreground">
          “파트너사가 만드는 서비스를 따라 만드는 것이 아니라,
          <br />
          파트너사가 뽑고 싶어 할 개발자의 역량이 드러나는 서비스를 만든다.”
        </blockquote>

        <p className="mt-6 text-xs text-muted-foreground">
          전략 정리본 &nbsp;|&nbsp; 2026.08.25
        </p>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          ※ 현재까지의 대화와 공개자료 분석을 토대로 정리한 프레임워크이며, 파트너사 전체 분석
          완료 후 세부 우선순위는 조정될 수 있음
        </p>
      </div>
    </div>
  );
}
