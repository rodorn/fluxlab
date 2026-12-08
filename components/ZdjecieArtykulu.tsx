import { podpisyZdjec } from "@/lib/zdjecia-podpisy";
import { zdjecieTekstu } from "@/lib/zdjecia-mapa";

export const ALT: Record<string, string> = {
  procesy: "Biurko o zmroku z laptopem pokazującym schemat przepływu procesów",
  crm: "Tablet z tablicą lejka sprzedaży na biurku przy oknie",
  narzedzia: "Biurko z laptopem, kalkulatorem i notatnikiem z wykresami",
  badania: "Laptop z wykresami i lupa na wydrukach raportu",
  poczta: "Laptop ze skrzynką odbiorczą i stos kopert na biurku",
  ai: "Monitor z siecią świecących punktów w ciemnym gabinecie",
  ksef: "Biurko księgowej ze stosem faktur, kalkulatorem i laptopem",
  sprzedaz: "Laptop z rosnącym wykresem sprzedaży na stole spotkań",
  wideo: "Stanowisko do montażu wideo z kamerą i osią czasu na laptopie",
  "ksef-faktury": "Tablet z elektroniczną fakturą na biurku obok stosu wydruków",
  "ksef-klucz": "Laptop ze świecącą kłódką i kluczem sprzętowym na biurku",
  terminy: "Kalendarz ścienny z zakreślonymi terminami nad biurkiem z laptopem",
  podatki: "Teczki z formularzami podatkowymi i kalkulator na biurku",
  urzedowe: "Stos zalakowanych kopert i laptop ze skrzynką urzędową",
  umowa: "Dokumenty umowy i pióro gotowe do podpisu na biurku",
  kod: "Dwa monitory z abstrakcyjnym kodem na stanowisku programisty",
  zespol: "Pusta sala spotkań z dużym ekranem do połączeń wideo",
  chatbot: "Laptop i telefon z abstrakcyjnymi dymkami czatu",
  sklep: "Kartony i taśma pakowa przy laptopie z siatką produktów sklepu",
  strona: "Biurko projektanta z laptopem pokazującym szkic strony i notatnikiem",
  serwer: "Korytarz serwerowni z szafami rack podświetlonymi na indygo",
  integracje: "Panel krosowy z uporządkowanymi kolorowymi kablami",
  mvp: "Tablica z karteczkami i szkicami ekranów aplikacji",
  oferta: "Stół konferencyjny z wydrukiem oferty, tabletem z wykresem i kawą",
  followup: "Telefon z przypomnieniem obok otwartego planera i pióra",
  arkusz: "Monitor z arkuszem kalkulacyjnym i zaznaczonymi komórkami",
  rodo: "Laptop z tarczą i kłódką na ekranie oraz teczka dokumentów",
  raporty: "Szeroki monitor z panelem wskaźników i wykresami",
  automatyzacja: "Zbliżenie na koła zębate z płynącymi liniami światła",
  "c-programista": "Programista piszący kod na monitorze komputera",
  "c-programisci": "Dwoje programistów pochylonych nad kodem na laptopie",
  "c-kod": "Linie kodu źródłowego na ekranie monitora",
  "c-edytor": "Edytor kodu z ciemnym motywem na ekranie",
  "c-serwery": "Przełącznik sieciowy i okablowanie w szafie serwerowej",
  "c-kable": "Kable sieciowe wpięte do przełącznika",
  "c-biurko": "Laptop na biurku obok stosów książek i dokumentów",
  "c-laptop": "Otwarty laptop na drewnianym biurku",
  "c-laptop2": "Laptop na schludnym biurku przy oknie",
  "c-notatnik": "Notatnik, ołówek i laptop na jasnym biurku",
  "c-open": "Biuro typu open space z zespołem przy komputerach",
  "c-cowork": "Wspólna przestrzeń do pracy z biurkami i krzesłami",
  "c-kartki": "Tablica z karteczkami z planem i przeszkodami projektu",
  energia: "Panele fotowoltaiczne na stalowej konstrukcji na trawniku",
  auto: "Szklana wieża z samochodami oświetlonymi nocą w salonie",
  paliwo: "Tablica dystrybutora na stacji paliw z ceną za kilogram",
  dom: "Nowy budynek mieszkalny z dźwigiem na placu budowy",
};

export default function ZdjecieArtykulu({ slug, szeroko }: { slug: string; szeroko?: boolean }) {
  const f = zdjecieTekstu[slug];
  if (!f) return null;
  return (
    <figure className={`mx-auto mt-6 px-6 ${szeroko ? "max-w-5xl lg:px-8" : "max-w-3xl"}`}>
      <picture>
        <source
          type="image/avif"
          srcSet={`/zdjecia/${f}-480.avif 480w, /zdjecia/${f}-960.avif 960w`}
          sizes="(min-width: 768px) 768px, 100vw"
        />
        <source
          type="image/webp"
          srcSet={`/zdjecia/${f}-480.webp 480w, /zdjecia/${f}-960.webp 960w`}
          sizes="(min-width: 768px) 768px, 100vw"
        />
        <img
          src={`/zdjecia/${f}-960.webp`}
          alt={ALT[f] ?? ""}
          width={960}
          height={640}
          fetchPriority="high"
          decoding="async"
          className="aspect-[21/9] w-full rounded-2xl object-cover"
        />
      </picture>
      {podpisyZdjec[f] && (
        <figcaption
          className="mt-2 text-xs text-white/50 [&_a]:underline"
          dangerouslySetInnerHTML={{ __html: podpisyZdjec[f] }}
        />
      )}
    </figure>
  );
}
