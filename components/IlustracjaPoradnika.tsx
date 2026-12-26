import type { Poradnik } from "@/lib/poradniki/typy";

type Motyw = Poradnik["ilustracja"];

const W = "stroke-gray-300 dark:stroke-gray-600";
const AK = "stroke-accent";
const WYP = "fill-accent/10 stroke-accent";
const SZ = "fill-white dark:fill-gray-900 stroke-gray-300 dark:stroke-gray-600";

function Wezel({ x, y, w = 78, h = 40, t }: { x: number; y: number; w?: number; h?: number; t: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" className={SZ} strokeWidth="1.5" />
      <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" className="fill-gray-700 dark:fill-gray-200" fontSize="12" fontWeight="600">
        {t}
      </text>
    </g>
  );
}

function Linia({ d, ak }: { d: string; ak?: boolean }) {
  return <path d={d} fill="none" strokeWidth="2" strokeLinecap="round" className={`${ak ? AK : W} ${ak ? "fl-przeplyw" : ""}`} />;
}

export default function IlustracjaPoradnika({ motyw }: { motyw: Motyw }) {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-hidden="true" className="mx-auto h-auto w-full max-w-md" focusable="false">
      <rect x="1" y="1" width="358" height="198" rx="18" className="fill-gray-50 dark:fill-gray-900/60 stroke-gray-200 dark:stroke-gray-800" />
      {motyw === "przeplyw" && (
        <>
          <Linia d="M92 100 H134" ak />
          <Linia d="M212 100 H254" ak />
          <Linia d="M173 60 V40 H250" />
          <Wezel x={14} y={80} t="Zgłoszenie" />
          <Wezel x={134} y={80} t="Reguła" />
          <Wezel x={258} y={80} t="Zapis" w={86} />
          <Wezel x={250} y={20} t="Alert" w={60} h={32} />
          <rect x="115" y="140" width="116" height="22" rx="8" className={WYP} strokeWidth="1.5" />
          <text x="173" y="155" textAnchor="middle" className="fill-accent" fontSize="11" fontWeight="600">0 ręcznych kroków</text>
        </>
      )}
      {motyw === "polaczenia" && (
        <>
          <circle cx="180" cy="100" r="30" className={WYP} strokeWidth="2" />
          <text x="180" y="105" textAnchor="middle" className="fill-accent" fontSize="13" fontWeight="700">API</text>
          {[
            [50, 40, "CRM"],
            [50, 160, "Sklep"],
            [310, 40, "Poczta"],
            [310, 160, "Arkusz"],
          ].map(([x, y, t]) => (
            <g key={String(t)}>
              <Linia d={`M${x} ${y} L${Number(x) < 180 ? 151 : 209} ${Number(y) < 100 ? 87 : 113}`} ak />
              <circle cx={Number(x)} cy={Number(y)} r="24" className={SZ} strokeWidth="1.5" />
              <text x={Number(x)} y={Number(y) + 4} textAnchor="middle" className="fill-gray-700 dark:fill-gray-200" fontSize="11" fontWeight="600">{t}</text>
            </g>
          ))}
        </>
      )}
      {motyw === "sklep" && (
        <>
          <rect x="30" y="50" width="90" height="100" rx="12" className={SZ} strokeWidth="1.5" />
          <rect x="42" y="62" width="66" height="34" rx="6" className={WYP} strokeWidth="1.5" />
          <rect x="42" y="106" width="40" height="8" rx="4" className="fill-gray-300 dark:fill-gray-600" />
          <rect x="42" y="122" width="56" height="8" rx="4" className="fill-gray-200 dark:fill-gray-700" />
          <Linia d="M120 100 H180" ak />
          <Wezel x={180} y={40} w={70} t="Magazyn" />
          <Wezel x={180} y={80} w={70} t="Faktura" />
          <Wezel x={180} y={120} w={70} t="Kurier" />
          <Linia d="M250 60 H280 V100 H250" />
          <Linia d="M250 140 H280 V100" />
          <rect x="284" y="86" width="52" height="28" rx="8" className={WYP} strokeWidth="1.5" />
          <text x="310" y="104" textAnchor="middle" className="fill-accent" fontSize="11" fontWeight="600">Wysłane</text>
        </>
      )}
      {motyw === "rozmowa" && (
        <>
          <rect x="30" y="30" width="170" height="44" rx="14" className={SZ} strokeWidth="1.5" />
          <text x="46" y="57" className="fill-gray-700 dark:fill-gray-200" fontSize="12">Czy zrobicie to do piątku?</text>
          <rect x="160" y="90" width="170" height="44" rx="14" className={WYP} strokeWidth="1.5" />
          <text x="176" y="117" className="fill-accent" fontSize="12" fontWeight="600">Tak, wycena w minutę.</text>
          <g className="fill-gray-400 dark:fill-gray-500">
            <circle cx="46" cy="164" r="4" className="motion-safe:animate-pulse" />
            <circle cx="60" cy="164" r="4" className="motion-safe:animate-pulse [animation-delay:200ms]" />
            <circle cx="74" cy="164" r="4" className="motion-safe:animate-pulse [animation-delay:400ms]" />
          </g>
        </>
      )}
      {motyw === "kroki" && (
        <>
          <Linia d="M50 150 H110 V110 H170 V70 H230 V40 H310" ak />
          {[
            [50, 150, "1"],
            [110, 110, "2"],
            [170, 70, "3"],
            [230, 40, "4"],
          ].map(([x, y, t]) => (
            <g key={String(t)}>
              <circle cx={Number(x)} cy={Number(y)} r="14" className={SZ} strokeWidth="1.5" />
              <text x={Number(x)} y={Number(y) + 4} textAnchor="middle" className="fill-gray-700 dark:fill-gray-200" fontSize="12" fontWeight="700">{t}</text>
            </g>
          ))}
          <rect x="280" y="22" width="60" height="36" rx="10" className={WYP} strokeWidth="1.5" />
          <text x="310" y="44" textAnchor="middle" className="fill-accent" fontSize="12" fontWeight="700">MVP</text>
        </>
      )}
      {motyw === "strona" && (
        <>
          <rect x="50" y="28" width="260" height="144" rx="12" className={SZ} strokeWidth="1.5" />
          <line x1="50" y1="52" x2="310" y2="52" className={W} strokeWidth="1.5" />
          <circle cx="66" cy="40" r="4" className="fill-gray-300 dark:fill-gray-600" />
          <circle cx="80" cy="40" r="4" className="fill-gray-300 dark:fill-gray-600" />
          <rect x="68" y="68" width="120" height="14" rx="5" className="fill-accent" />
          <rect x="68" y="90" width="170" height="8" rx="4" className="fill-gray-300 dark:fill-gray-600" />
          <rect x="68" y="106" width="140" height="8" rx="4" className="fill-gray-200 dark:fill-gray-700" />
          <rect x="68" y="130" width="64" height="22" rx="8" className={WYP} strokeWidth="1.5" />
          <rect x="236" y="68" width="56" height="84" rx="8" className="fill-gray-100 dark:fill-gray-800" />
        </>
      )}
      {motyw === "zespol" && (
        <>
          {[
            [90, 70],
            [180, 70],
            [270, 70],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="16" className={i === 1 ? WYP : SZ} strokeWidth="1.5" />
              <path d={`M${x - 28} ${y + 62} a28 28 0 0 1 56 0`} fill="none" strokeWidth="1.5" className={i === 1 ? AK : W} />
            </g>
          ))}
          <Linia d="M106 70 H164" ak />
          <Linia d="M196 70 H254" ak />
          <rect x="80" y="156" width="200" height="22" rx="8" className={WYP} strokeWidth="1.5" />
          <text x="180" y="171" textAnchor="middle" className="fill-accent" fontSize="11" fontWeight="600">wspólny backlog i raport godzin</text>
        </>
      )}
    </svg>
  );
}
