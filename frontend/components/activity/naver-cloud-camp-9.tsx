import Image from "next/image";
import { naverCloudCourse } from "@/lib/activities";

export function NaverCloudCourseContent() {
  return <article id="naver-cloud-course" className="space-y-9">
    <header id="naver-cloud-overview" className="scroll-mt-24 border-b border-border pb-8">
      <div className="mb-6 aspect-[2/1] overflow-hidden rounded-2xl border border-border bg-[#f5f5f5]">
        <Image unoptimized {...naverCloudCourse.poster} alt={naverCloudCourse.poster.alt} className="h-full w-full object-contain" sizes="(max-width: 768px) 100vw, 672px" priority />
      </div>
      <div>
        <p className="text-xs font-semibold tracking-widest text-primary">TEACHING ARCHIVE · 01</p>
        <h1 className="mt-4 text-2xl font-semibold sm:text-3xl">{naverCloudCourse.title}</h1>
        <p className="mt-4 text-base font-semibold">{naverCloudCourse.subtitle}</p>
        <p className="mt-5 text-sm text-muted-foreground">{naverCloudCourse.provider}</p>
        <p className="mt-3 text-sm font-medium"><time dateTime="2024-02-14">2024.02.14</time> ~ <time dateTime="2024-08-19">2024.08.19</time></p>
      </div>
      <nav aria-label="과정 바로가기" className="mt-6 flex flex-wrap gap-3">
        <a href="#naver-cloud-learning" className="rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary">교육 내용 ↓</a>
        <a href="#naver-cloud-organizers" className="rounded-md border border-primary px-4 py-3 text-sm font-semibold text-primary">주관·교육기관 ↓</a>
      </nav>
    </header>
    <section id="naver-cloud-learning" className="scroll-mt-24">
      <h2 className="text-xl font-semibold">교육 내용</h2>
      <p className="mt-4 text-sm leading-7 text-muted-foreground">네이버클라우드가 참여하는 K-Digital Training 선도기업 아카데미의 클라우드 기반 AIaaS 개발자 양성과정입니다. 실무 프로젝트를 중심으로 개발 역량을 익히는 교육입니다.</p>
      <dl className="mt-5 divide-y divide-border border-y border-border">
        <div className="py-5"><dt className="font-semibold text-primary">클라우드 기반 개발</dt><dd className="mt-2 text-sm leading-7 text-muted-foreground">클라우드와 IT 개발 분야 진출을 위한 AIaaS 개발자 교육과정입니다. 자바·웹·모바일 개발 분야 취업을 희망하는 학습자를 대상으로 합니다.</dd></div>
        <div className="py-5"><dt className="font-semibold text-primary">실무 프로젝트</dt><dd className="mt-2 text-sm leading-7 text-muted-foreground">프로젝트 기반 수업으로 실무 역량을 익히고, 프로젝트 결과물을 취업 포트폴리오로 정리하는 구성입니다.</dd></div>
        <div className="py-5"><dt className="font-semibold text-primary">현업 강의·멘토링</dt><dd className="mt-2 text-sm leading-7 text-muted-foreground">네이버클라우드 현업 실무진의 강의와 멘토링, 비트캠프 전문강사진의 교육을 연결합니다.</dd></div>
      </dl>
    </section>
    <section id="naver-cloud-organizers" className="scroll-mt-24">
      <h2 className="text-xl font-semibold">주관·교육기관</h2>
      <dl className="mt-4 space-y-4 text-sm leading-7">
        <div><dt className="font-semibold">참여 기업</dt><dd className="text-muted-foreground">네이버클라우드</dd></div>
        <div><dt className="font-semibold">주최·주관 및 교육기관</dt><dd className="text-muted-foreground">비트캠프 · 강남센터</dd></div>
        <div><dt className="font-semibold">교육 사업</dt><dd className="text-muted-foreground">고용노동부 K-Digital Training · 선도기업 아카데미</dd></div>
        <div><dt className="font-semibold">공고 포스터 표기 기관</dt><dd className="text-muted-foreground">고용노동부 · 비트캠프 · AIACADEMY · magic ecole</dd></div>
      </dl>
    </section>
    <section id="naver-cloud-record" className="scroll-mt-24">
      <h2 className="text-xl font-semibold">강의 기록 안내</h2>
      <p className="mt-4 text-sm leading-7 text-muted-foreground">2024년 2월 14일 개강해 8월 19일까지 진행한 9기 과정의 강의 기록입니다. 교육 내용과 기관 정보는 동일 과정의 모집 공고를 참고했습니다.</p>
      <p className="mt-3 text-xs leading-6 text-muted-foreground">참고 공고는 2022년 모집 자료입니다. 이 기록의 기수와 기간은 강의 담당자가 확인한 9기 정보를 적용했습니다.</p>
      <a href="https://www.allforyoung.com/posts/22763" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm text-primary hover:underline">동일 교육과정 참고 공고 ↗</a>
    </section>
  </article>;
}
