import Image from "next/image";
import Link from "next/link";
import { langtailorUrl } from "@/lib/activities";
import { ShowcaseVideo } from "./showcase-video";
import s from "./hackathon-award.module.css";

const HERO_IMAGE = "https://media.langtailor.com/2026/09/championship/4rvau-kdt-2026-wide-hero.webp";
const SOURCE = "https://linkareer.com/activity/330316";
const awardPhoto = "https://media.langtailor.com/2026/09/cases/k7lg8-hacker-1.webp";
// 사용자 제공 hackerton/hacker-2.jpg의 수상 인터뷰팀 표를 그대로 옮긴다.
const winners = [
  ["대상", "국무총리상", "띠몬(TIMÓN)", "산업현장 AI 안전관리 플랫폼 ‘세이프레저(SafeLedger)’"],
  ["최우수상", "고용노동부장관상", "밤마실", "야맹·저시력자를 위한 온디바이스 AI 위험 탐지 서비스 ‘밤마실’"],
  ["최우수상", "고용노동부장관상", "Re:Work Lab", "산재 신청 준비 원스톱 지원 AI 플랫폼 ‘산재원샷’"],
  ["최우수상", "고용노동부장관상", "CACADACA", "숙련공의 암묵지 기록 디지털 트윈 로봇 제어 시스템"],
  ["우수상", "고용노동부장관상", "BeyondFacade", "사회초년생을 위한 인생 시뮬레이션 게이미피케이션 플랫폼 ‘Life Tutorial’"],
  ["우수상", "고용노동부장관상", "AXIs", "중소 제조업 외국인 근로자를 위한 다국어 안전소통·학습 플랫폼 ‘MoGuk(모국)’"],
  ["우수상", "고용노동부장관상", "우리는 하나조", "건설 현장 AI 정산관리 플랫폼 ‘현장톡톡’"],
  ["우수상", "고용노동부장관상", "침착(ChimChak)", "초보 요양보호사를 위한 시뮬레이션 AI 훈련 플랫폼 ‘침착’"],
  ["우수상", "고용노동부장관상", "리바운드", "실습 교육의 ‘조용한 낙오’를 막는 AI 교육 어시스턴트 ‘Parro’"],
  ["우수상", "고용노동부장관상", "콜라보(CallLabor)", "감정노동자 보호 AI 음성 필터링 및 분석 시스템 ‘보이스가드(Voice Guard Shield)’"],
  ["우수상", "고용노동부장관상", "파이프킬", "플랜트 엔지니어의 야근을 없애는 AI 배관 자동 설계 솔루션"],
  ["우수상", "고용노동부장관상", "SA:p", "간접 프롬프트 인젝션 방어 맥락 확장 프로그램 ‘AI 클린 렌즈’"],
];
const schedule = [
  ["참가 신청", "2026.06.22 13:00 ~ 07.10 13:00"],
  ["예선 참가팀 발표 / 온라인 OT", "07.22 / 07.24"],
  ["온라인 예선·팀별 멘토링", "07.27 ~ 08.06"],
  ["예선 과제 제출 / 결과 발표", "08.10 13:00까지 / 08.21"],
  ["본선 / 시상식", "9월 초(2일간) / 9월 초~중순(1일간) 예정"],
];

export function HackathonAwardContent() {
  return <article id="hackathon-award" className="space-y-10">
    <header id="award-overview" className="scroll-mt-24 border-b border-border pb-8">
      <p className="text-sm font-semibold text-primary">성과 · 수강생 팀 프로젝트</p>
      <h1 className="mt-3 text-2xl font-semibold leading-snug">2026 제8회 K-디지털 트레이닝 해커톤 대회<br className="hidden sm:block" /> 고용노동부 장관상(우수상) 수상</h1>
      <div className={s.hero}>
        <div className="min-w-0"><ShowcaseVideo event="kdt" /><p className="mt-2 text-sm text-muted-foreground">BeyondFacade · Life Tutorial · 고용노동부 장관상(우수상)</p></div>
        <div className="min-w-0 space-y-4">
          <Image unoptimized src={HERO_IMAGE} width={500} height={234} alt="2026 제8회 K-디지털 트레이닝 해커톤 대회 안내" className="h-auto w-full rounded-2xl" sizes="(max-width: 767px) 100vw, 400px" priority />
          <p className="text-sm leading-7 text-muted-foreground">IBM / AI Transformation – AX Academy 과정의 수강생 팀 BeyondFacade가 직접 기획·구현한 ‘Life Tutorial’로 우수상을 수상했습니다.</p>
          <dl className="space-y-2 text-sm leading-6"><div><dt className="inline font-semibold">기간 </dt><dd className="inline">2026.06.22 ~ 2026.09</dd></div><div><dt className="inline font-semibold">주최 </dt><dd className="inline">고용노동부</dd></div><div><dt className="inline font-semibold">주관 </dt><dd className="inline">한국기술교육대학교 직업능력심사평가원</dd></div></dl>
          <a href={SOURCE} target="_blank" rel="noopener noreferrer" className="inline-block text-sm text-primary underline underline-offset-4">대회 공고 보기 ↗</a>
        </div>
      </div>
    </header>

    <section id="interview-cover" className={`${s.paper} scroll-mt-24`}>
      <p className={s.organizers}>고용노동부 · KOREA TECH 직업능력심사평가원</p>
      <p className={s.edition}>2026 제8회</p>
      <h2 className={s.coverTitle}>K-디지털 트레이닝<br /><span>해커톤 수상자 12인 인터뷰</span></h2>
      <p className={s.coverSubtitle}>– 도전, <em>협업</em>, 그리고 <strong>성장의 기록</strong> –</p>
      <div className={s.coverProjects} aria-label="인터뷰 표지에 소개된 프로젝트">{["세이프레저 · 산업현장 안전", "밤마실 · 더 밝은 밤", "산재원샷 · 산재 신청 준비", "라이프 튜토리얼 · 사회초년생", "디지털 트윈 · 로봇 제어", "보이스가드 · 감정노동자 보호"].map(text => <p key={text}>{text}</p>)}</div>
      <p className={s.coverMotto}>AI와 함께,<br /><strong>인간의 가능성</strong>을 확장하다</p>
    </section>

    <section id="training-introduction" className={`${s.paper} scroll-mt-24`}>
      <h2 className={s.heading}>K-디지털 트레이닝이란?</h2>
      <p className={s.lead}>디지털 신기술 분야의 실무 인재를 길러내는 고용노동부의 직업훈련 사업입니다.</p>
      <p><strong>AI, 빅데이터, 클라우드, 소프트웨어</strong>처럼 빠르게 변하는 분야에서는 배운 것과 현장에서 쓰는 것 사이의 거리가 멉니다. K-디지털 트레이닝은 그 거리를 좁히기 위해 시작했습니다. <strong>기업과 대학, 우수 훈련기관</strong>이 직접 과정을 설계하고, <strong>현업에서 일하는 사람들</strong>이 가르칩니다.</p>
      <p>가장 큰 특징은 <strong>프로젝트로 배운다</strong>는 점입니다. 강의를 듣는 데서 그치지 않고 실제 문제를 팀으로 해결해 나가기 때문에, 과정을 마칠 때쯤이면 스스로 완수한 프로젝트 결과물이 손에 남습니다. 이력서에 적을 한 줄이 아니라, <strong>현장에서 바로 쓸 수 있는 역량을 갖추고 출발</strong>하게 됩니다.</p>
      <h3 className={s.tealHeading}>K-디지털 트레이닝 해커톤은?</h3>
      <p className={s.lead}>K-디지털 트레이닝 훈련생이 배운 기술로 실제 문제에 답을 내놓는 자리입니다.</p>
      <p><strong>해커톤</strong>은 KDT 훈련생들이 훈련과정 동안 쌓은 역량을 꺼내 보이는 <strong>연례 경진대회</strong>입니다. <strong>주어진 시간 안에</strong> 기획부터 개발, 발표까지 팀으로 완주해야 합니다. 우리 사회가 마주한 현안에 기술로 답을 찾는 과정이자, 훈련에서 익힌 <strong>역량이 실제 결과물로 이어지는 자리</strong>입니다.</p>
      <p><strong>이 책은 바로 그 과정을 지나온 사람들의 이야기</strong>입니다. 이번 2026년 수상팀이 직접 들려주는 아이디어의 시작부터 시행착오, 협업의 순간, 그리고 자신들만의 노하우까지 만나보세요.</p>
    </section>

    <section id="award-interview-teams" className={`${s.paper} scroll-mt-24`}>
      <h2 className={s.heading}>2026년 K-디지털 트레이닝 수상 인터뷰팀 소개</h2>
      <p className="text-sm"><strong>지정과제</strong>　AI 전환 시대, 인간의 역량을 확장하는 디지털 서비스 개발<br /><strong>자유과제</strong>　첨단·디지털 기술을 활용한 창의적 서비스 개발</p>
      <div className="mt-5 overflow-x-auto"><table className={s.winners}><caption className="sr-only">제공된 인터뷰 자료에 수록된 수상 인터뷰팀 12팀</caption><thead><tr>{["연번", "상격", "훈격", "팀명", "수상 프로젝트"].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead><tbody>{winners.map((row,i) => <tr key={row[2]} className={i === 4 ? s.ourTeam : undefined}><td>{i+1}</td>{row.map((cell,j) => j === 2 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>
      <p className={s.source}>인터뷰 자료 2쪽에 소개된 12팀입니다. 대회 전체 수상팀 목록과는 구분됩니다.</p>
    </section>

    <section id="beyondfacade-interview" className={`${s.paper} scroll-mt-24`}>
      <div className={s.interviewHeader}><div className={s.interviewName}><span>05</span><div>BeyondFacade<h2>김충식 팀장</h2></div></div><p className={s.medal}>2026<br />고용노동부장관상<br /><strong>우수상</strong></p></div>
      <dl className={s.interviewDetails}><div><dt>훈련기관/과정</dt><dd>IBM / AI Transformation – AX Academy 과정</dd></div><div><dt>수상 작품명</dt><dd>사회초년생을 위한 인생 시뮬레이션 게이미피케이션 플랫폼 ‘Life Tutorial’</dd></div></dl>
      <h3 className={s.storyTitle}>퇴사 후 던진 승부수…<br />내 경험에 AI를 얹어 무한한 가능성을 열다</h3>
      <div className={s.storyOpening}>
        <Image unoptimized src={awardPhoto} width={1400} height={1050} alt="BeyondFacade 팀의 고용노동부 장관상 우수상 수상 기념사진" className="h-auto w-full rounded-2xl" sizes="(max-width: 767px) 100vw, 300px" />
        <div><h4>익숙함을 뒤로하고 AI라는 거대한 파도에 올라타다</h4><p>“AI가 세상을 송두리째 바꾸고 있는데, 내 일과 내 분야에도 분명 거대한 변화가 닥칠 거라는 확신이 들었습니다.” 김충식 팀장은 ‘지금 배우지 않으면 도태된다’는 절박함으로 안정적이던 직장을 과감히 내려놓고 K-Digital Training(KDT) 과정에 합류했다. 코딩 한 줄 낯설었던 비전공자였기에 배움의 과정은 매 순간 한계와의 싸움이었다. 하지만 시간이 흐르며 자신이 이전 직무에서 쌓아온 탄탄한 도메인 지식이 AI라는 강력한 무기와 결합하자 눈부신 시너지가 일어나기 시작했다. “AI는 일자리를 빼앗는 위협이 아니라, 인간의 가능성을 무한히 확장해 주는 최고의 날개였습니다.”</p></div>
      </div>
      <div className={s.storyBody}><div><h4>‘인생도 연습할 수 있을까?’… 게이미피케이션으로 푼 해법</h4><p>BeyondFacade 팀이 선보여 우수상을 거머쥔 ‘Life Tutorial’은 험난한 사회에 첫발을 떼는 청년들의 고민에서 출발했다. ‘인생도 게임처럼 미리 튜토리얼을 거치며 연습해 볼 수 없을까?’라는 기발한 착상이었다. 단순한 주입식 교육을 탈피하기 위해 흥미진진한 ‘게임’의 문법을 차용하되, 사회생활에 필수적인 법률·재무·직무 지식만큼은 정확하고 구조화되어 전달되도록 설계했다. 아이디어가 구체화되고 실제 동작하는 인터랙티브 서비스로 구현되는 전 과정을 지휘하며, 그는 팀장으로서 팀원들과 값진 성취를 맛보았다.</p>
      <h4>선택지가 너무 많아 설레는 내일</h4><p>수료 이후의 진로를 묻자 그는 ‘가능성이 너무 많아 아직 하나의 길로 단정 짓지 못할 정도’라며 밝게 웃었다. 본래의 산업 도메인에 첨단 AI 역량을 장착했기에 기업의 디지털 전환(DX/AX) 혁신 총괄은 물론, 교육, 컨설팅, 창업에 이르기까지 열린 문이 무궁무진하기 때문이다. “남은 교육 과정에서 배움을 더 채워갈 것입니다. 제가 지닌 전문성에 AI를 결합해 사회와 산업 곳곳에 새로운 가치를 창출하는 융합형 리더가 되겠습니다.”</p></div>
      <blockquote>“지금이 아니면 안 된다”는 결단으로 다니던 직장을 나와 KDT에 뛰어들었습니다.<br /><br />비전공자의 한계를 넘어, 제가 가진 기존 실무 도메인과 AI가 맞물릴 때 일어나는 폭발적 시너지를 확인했죠.<br /><br />사회초년생의 길잡이가 될 게임 기반 교육처럼, DX와 AX 시대를 이끄는 전문가로 도약하겠습니다.</blockquote></div>
      <p className={s.source}>제공 자료: 「2026 제8회 K-디지털 트레이닝 해커톤 수상자 12인 인터뷰」 8쪽. 인터뷰의 발언과 당시 상황을 원문에 따라 옮겼습니다.</p>
    </section>

    <section id="award-schedule" className="scroll-mt-24">
      <h2 className="text-xl font-semibold">대회 기간 및 관련 자료</h2>
      <dl className="mt-5 divide-y divide-border text-sm">{schedule.map(([label,date]) => <div key={label} className="grid gap-2 py-3 sm:grid-cols-[180px_1fr]"><dt className="font-medium">{label}</dt><dd className="text-muted-foreground">{date}</dd></div>)}</dl>
      <p className="mt-3 text-xs leading-6 text-muted-foreground">기간과 일정은 <a href={SOURCE} target="_blank" rel="noopener noreferrer" className="underline">대회 모집 공고</a> 기준입니다. 공고에 본선·시상의 확정 일자가 없어 종료일은 월까지만 표시했습니다.</p>
      <div className="mt-5 flex flex-wrap gap-4 text-sm text-primary"><Link href="/cases/kdt-hackathon-2026-life-tutorial" className="underline underline-offset-4">라이프 튜토리얼 프로젝트 →</Link><a href={langtailorUrl + "/library/life-tutorial"} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">발표자료 →</a><Link href="/activity/ax-academy-7" className="underline underline-offset-4">AX Academy 7기 과정 →</Link></div>
    </section>
  </article>;
}
