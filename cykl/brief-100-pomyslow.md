# Wdrożenie 100 pomysłów na wygląd fluxlab.pl

Paweł kazał wdrożyć całą listę. Repo: ~/Projekty/fluxlab-site (Next.js 16, Vercel, push na main = produkcja).

## Już zrobione (pomiń)

2, 13, 14, 17, 25, 27, 42, 46, 53, 62 (jest Ctrl K, rozbuduj tylko o akcje), 69, 89, 90, 91 (audyt mierzy kontrast).

## Nie robić bez zgody

74 (mapa klientów: brak zgód na nazwy), 80 (cytat FINREAL: brak zgody), 86 (odznaka Lighthouse: tylko gdy realnie 100, najpierw zmierz).

## Zasady treści i wyglądu (twarde)

- Do klienta na „ty”, firma „my”. Bez długich myślników (—), bez emoji, mało tekstu, nie usuwać stron, oś symetrii, jeden kolor marki (accent).
- Nie zmyślać klientów, liczb ani opinii.
- Każda animacja ma wersję dla prefers-reduced-motion i nie psuje telefonu.
- Nie psuj działającego: formularze, audyt, menu, kalkulatory, terminy Meet muszą działać jak przed zmianą.

## Kolejność pracy

Paczki po 5 do 8 pomysłów, od największego efektu: 33, 37, 21, 65, 82, 19, 68, potem reszta listy po numerach.
Po każdej paczce:

1. `RESEND_API_KEY=re_placeholder_build npx next build` (gdy błąd „Cannot find module typescript”, to wyścig z cyklem: powtórz)
2. `node scripts/spojnosc.mjs` = SPOJNOSC OK, `node scripts/jakosc.mjs` = JAKOSC OK
3. `npx next start -p 3600`, zrzuty CDP (komputer jasny, ciemny, telefon 390 px), obejrzyj je, sprawdź brak poziomego przewijania; zatrzymaj przez `kill $(lsof -t -i:3600)`
4. commit tylko własnych plików (nie ruszać cykl/, tsconfig.tsbuildinfo, next-env.d.ts, pliku `"), max(`), bez git stash
5. `git pull -q --rebase --autostash origin main && git push -q origin main`, potem czekaj na READY w API Vercela (token ~/.config/fluxlab/vercel-token, teamId team_YqgFIkHJsULqEAuQqMdAfgR4)
6. dopisz do cykl/postep-100.md: numery zrobione, commit, co pominięte i dlaczego

Nie używaj `pkill -f`. Nie bombarduj produkcji (najwyżej kilka zapytań na paczkę). Identyfikatory nie mogą kończyć się na „-cie” (reguła spójności).

## Lista (numer: pomysł)

1 H1 z grubością zmienną przy przewijaniu. 3 łamanie wierszy bez sierot. 4 duże liczby wyników z obrysem. 5 hanging punctuation. 6 cyfry tabelaryczne w cenniku. 7 nagłówek sekcji pisany na żywo raz. 8 gradient marki w słowie kluczowym H1. 9 wielki napis fluxlab w stopce. 10 węższa kolumna artykułów. 11 inicjał w artykułach. 12 kerning logo i H1.
15 zrzut FINREAL w 3D prostujący się przy przewijaniu. 16 paralaksa w ramce realizacji. 18 kursor „Zobacz” nad realizacją. 19 liczby odliczane raz. 20 połysk kart oferty za kursorem. 21 oś „Jak pracujemy” rysowana przy przewijaniu. 22 rysowanie konturu ikon. 23 menu mobilne na sprężynie. 24 przycisk wysyłki zamieniany w znacznik. 26 sekcje z maską clip-path. 28 animacja logo przy pierwszym wejściu poniżej 600 ms. 29 drżenie pola przy błędzie. 30 poziomo przewijana sekcja realizacji.
31 siatka 12 kolumn na chwilę. 32 sekcje asymetryczne na przemian. 33 bento zamiast trzech kart oferty. 34 więcej oddechu. 35 numeracja sekcji 01 02 03. 36 pionowy napis sekcji przy krawędzi. 37 sekcja na pełnym kolorze marki. 38 stopka jako ekran z wezwaniem. 39 prostszy hero. 40 przyklejony pasek z ceną po przewinięciu oferty. 41 ramki komputer, telefon, tablet. 43 linie 0,5 px. 44 jedna skala zaokrągleń. 45 cienie warstwowe.
47 szkło tylko w nagłówku i menu. 48 trzy odcienie tła w ciemnym motywie. 49 kolor P3. 50 poświata pod kluczowym przyciskiem. 51 mesh gradient w hero. 52 obramowania z gradientem na aktywnych elementach. 54 pasek przewijania w kolorze marki. 55 favicon w ciemnym motywie. 56 theme-color. 57 spójne tonowanie zdjęć. 58 własne ilustracje liniowe zamiast stocków.
59 telefon handlowca do „odebrania”. 60 konfigurator z podglądem makiety. 61 skanowanie adresu w audycie. 62 akcje w Ctrl K. 63 kod Konami tryb blueprint. 64 przełącznik „jak to zrobiliśmy”. 65 wynik audytu jako tarcza. 66 oś terminów: płynne przeciąganie. 67 styl wydruku. 68 dynamiczne obrazki OG dla podstron. 70 kalkulator co dostajesz za złotówkę. 71 formularz w krokach. 72 podgląd linków wewnętrznych w artykułach. 73 kopiowanie maila. 75 porównanie wyniku audytu z fluxlab.pl.
76 manifest na cały ekran. 77 realizacja FINREAL w 3 ekranach. 78 wideo przewijania FINREAL w telefonie. 79 taśma szkic, makieta, gotowa strona. 81 changelog strony. 82 strona 404 z wyszukiwarką. 83 interaktywna oś „Jak pracujemy”. 84 podpis autora i data aktualizacji. 85 słowniczek z podświetleniem.
87 szybkość poniżej 1 s (zmierz Lighthouse lokalnie). 88 AVIF z rozmytym podglądem. 92 wersje reduced-motion wszędzie. 93 druk, tryb czytnika, tłumacz bez rozjazdów. 94 sprawdzenie literówek naszym audytem. 95 przyciski czasownik i efekt. 96 ludzkie komunikaty błędów. 97 stany puste i ładowania. 98 skrypt spójności pilnuje odstępów, promieni i cieni. 99 favicon przy nowej wiadomości czatu. 100 komentarz w kodzie źródłowym dla programistów.

Gdy pomysł koliduje z zasadami (np. 39 może zabrać telefon handlowca, 58 bez ilustratora), zrób najlepszą zgodną wersję albo pomiń i zapisz powód.
