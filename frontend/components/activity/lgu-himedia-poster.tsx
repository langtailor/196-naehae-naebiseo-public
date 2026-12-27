import Image from "next/image";
import { lguHimediaCourse } from "@/lib/activities";

const media = "https://media.langtailor.com";
const organizations = [
  ["선도기업", "(주)엘지유플러스"],
  ["운영지원기관", "현대경제연구원"],
  ["파트너기관", "하이미디어아카데미"],
];

export function LguHimediaPoster() {
  return (
    <div>
      <div className="aspect-[2034/133] overflow-hidden bg-[#fdfdfd]">
        <Image unoptimized src={`${media}/public/activites/lg_u_why_not_sw_camp_banner.webp`} width={2034} height={773} alt="LG U+ Why Not SW Camp" className="h-auto w-full" />
      </div>
      <Image unoptimized {...lguHimediaCourse.poster} alt={lguHimediaCourse.poster.alt} className="h-auto w-full" priority />
      <div className="bg-[#222] px-[4%] py-3">
        <div className="mb-4 space-y-2 text-sm text-white">
          <p className="text-lg font-bold">(주)엘지유플러스</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {organizations.map(([role, name]) => <p key={role}><strong>{role}</strong> <span className="ml-1 text-[#bdbdbd]">{name}</span></p>)}
          </div>
        </div>
        <Image unoptimized src={`${media}/2026/11/activities/lgu-himedia/5vbmu-lgu-himedia-partner-logos.webp`} width={747} height={42} alt="고용노동부, LG U+, 현대경제연구원, 하이미디어 아카데미" className="h-auto w-full" />
      </div>
    </div>
  );
}
