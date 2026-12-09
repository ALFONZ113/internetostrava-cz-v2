# HANDOFF – InternetOstrava.cz

Najnovší záznam je **hore**. Jeden záznam = jedna dokončená pracovná dávka (Claude Code, Codex, ChatGPT, Hermes alebo ručne). Žiadne heslá, tokeny ani údaje zákazníkov. Šablóna a pravidlá: wiki `30-sablony/handoff.md` a `10-wiki/handoff/README.md` v ALFONZ113/osobna-wiki.

## 2026-12-09 – Karty tarifů, pás čísel a /tarify/ podle auditu

- **Projekt:** InternetOstrava.cz
- **Vykonaná úloha:** Podle auditu (body 2–4, Milanko schválil 9. 12.): (1) karty tarifů na homepage, /tarify/ a 18 lokálních stránkách: popis karty mluví o internetu, počty kanálů jsou v rozbalovacím detailu „Více o tarifu“ (Basic 85+ kanálů, Mých 10 = 103 + 10 stanic podle detailu tarifu na poda.cz, u 5000 + TV potvrdil Milanko); Ads zóna drží neutrální názvy. (2) Opravený pás čísel pod hero na homepage: pravidlo `.v3-stat span` zasahovalo i číslo (`.v3-stat > span`), čísla jsou velká, jednotky na stejném řádku, Mb/s už není kapitálkami (MB/S) ani v rychlostních pruzích. (3) /tarify/: nižší hero (`.subhero.is-compact`), tarify jako karty z homepage (4 vedle sebe, tablet 2, mobil 1), individuální nabídka pod kartami. (4) Mobilní lišta Zavolat / Ověřit se schová, dokud je na obrazovce karta tarifu (main.js, `body.tariff-card-visible`). seo-audit nepočítá detail tarifu jako FAQ. Cache token r31 → r32, generátor lokalit r30 → r32. Doplnené 9. 12. (Milanko): vo všetkých formulároch zrušený povinný checkbox súhlasu, pod tlačidlom veta „Odesláním souhlasíte se zpracováním údajů pro vyřízení dotazu.“ s odkazom na Ochranu údajů (`.consent-note`); v pätičke všetkých stránok nenápadný riadok „Provozovatel: Milan Terč · IČO 75546230“ (`.footer-legal`); text o úložisku formulára na /ochrana-udaju/ upravený.
- **Nástroj:** Claude Code
- **Výsledok:** vetva `claude/project-thread-fi9o8g`, draft PR do main
- **Odkaz:** PR „Karty tarifů, pás čísel a /tarify/“; snímky v project files `audit-2026-12/po-uprave/`
- **Testovanie:** `npm run check` OK, `npm run seo:audit` 0 chyb / 0 varování. Playwright lokálne 390×844 a 1440×900: první karta na /tarify/ začíná na 491 px (mobil) a 560 px (desktop, předtím ~860), lišta na kartách skrytá, detail se rozbalí.
- **Nasadenie:** nenasadené, čaká na Milankov súhlas s merge
- **Zostávajúce problémy:** HBO zdarma Milanko na web nechce; seznamy tarifů na /dostupnost/ a /poda-internet-ostrava/ zůstaly ve starém řádkovém stylu; datum „Aktualizováno 7. 11. 2026“ na lokalitách. Meranie (GTM) odložené, Google firemný profil Milanko nemá; redizajn a skrátenie textov rieši iný thread.
- **Ďalší krok:** pozrieť Vercel preview na mobile, merge; odpovedať na otvorené otázky z auditu.

## 2026-12-09 – Overenie adresy a tarify priamo z databázy operátora (homepage, /tarify/)

- **Projekt:** InternetOstrava.cz
- **Vykonaná úloha:** Prenesené overenie adresy z overdostupnost.cz (Lovable). Pole adresy na homepage (hero, spodný formulár, okno) a v okne na /tarify/ našepkáva adresy z databázy operátora (`/api/adresa`). Po odoslaní telefónu `/api/leads` overí dostupnosť (ID adresy alebo jednoznačná zhoda ručne napísanej adresy), výsledok pridá do e-mailu a n8n a stránka namiesto presmerovania na /dekujeme/ ukáže naše tarify (Giga 2000 + TV, Giga 2000 + TV 10 programů, pri 5 Gb/s aj Giga 5000 a Giga 5000 + TV 10 programů) s cenami z facts.json. Bez optiky / nenájdená / nejednoznačná adresa / chyba → „Zjistíme, jaké jsou na vaší adrese možnosti“. Mapy.cz vynechané. Veta do /ochrana-udaju/. Cache token r32 → r33.
- **Nástroj:** Claude Code
- **Výsledok:** vetva `claude/project-thread-rqqi12`, draft PR do main
- **Odkaz:** PR „Overenie adresy a tarify po odoslaní“; plán v project files `overenie-adresy/plan-overenie-adresy.md`
- **Testovanie:** `npm run check` OK, `npm run seo:audit` 0 chýb / 0 varovaní. Unit test serverovej logiky s podvrhnutým API (mapovanie tarifov, prísna zhoda adresy, dry_run, kontrola Origin). Playwright lokálne 390 px a 1440 px s podvrhnutými /api: našepkávač, výber šípkami, ID adresy v payloade, panel tarifov, panel „Zjistíme“, okno sa po zatvorení vráti na prázdny formulár. Skutočné API operátora odtiaľto nedostupné (sieť), overiť na preview po nastavení tokenu.
- **Nasadenie:** nenasadené, draft PR
- **Zostávajúce problémy:** chýba env `ADDRESS_API_TOKEN` vo Verceli (Milanko). Neoficiálne API operátora bez SLA – pri výpadku formulár funguje ako predtým. Konverzia pri overení sa už nemeria návštevou /dekujeme/, ale udalosťami `lead_submit` a `coverage_result` v dataLayer.
- **Ďalší krok:** nastaviť token, test na preview s `dry_run`, potom merge; neskôr zapojiť do redizajnu v4 a na lokálne stránky.

## 2026-12-09 – Hero 2 GIGA na homepage a okno „Ověřit 5 GIGA“ na /tarify/

- **Projekt:** InternetOstrava.cz
- **Vykonaná úloha:** Homepage hero prerobené na ponuku „Optika 2 GIGA v Ostravě“ (300 Kč prvních 12 mesiacov — riadok s cenou od 13. mesiaca Milanko v hero nechce, 560 Kč ostáva v kartách, FAQ a schéme —, vrátane TV s 85+ kanálmi, na vybraných adresách) + CTA „Ověřit 2 GIGA na mé adrese“, ktoré plynulo zroluje na existujúci formulár a dá kurzor do poľa adresy (žiadne okno). Na /tarify/ pri Giga 5000 žlté tlačidlo „Ověřit 5 GIGA na adrese“ otvára existujúce lead okno s predvoleným tarifom Giga 5000 (790 Kč), titulkom „Ověřit 5 GIGA“ a lead_type availability. Okno: na mobile bottom sheet, veľké X (48 px), zatvorenie klepnutím mimo a Esc, nikdy automaticky; na desktope max-height so scrollom. main.js: voliteľné data-lead-title/eyebrow/intro/submit na spúšťači, tarif sa predvyplní vždy, keď ho spúšťač má. Cache token r30 → r31 na všetkých stránkach.
- **Nástroj:** Claude Code
- **Výsledok:** vetva `claude/project-thread-q3lxtu`, draft PR do main
- **Odkaz:** PR „Hero 2 GIGA + okno Ověřit 5 GIGA“; snímky v project files `hero-2giga/`
- **Testovanie:** `npm run check` OK, `npm run seo:audit` 0 chýb / 0 varovaní. Playwright lokálne (390×844 a 1440×900, /api/leads zablokované, nič neodoslané): obe ceny v prvej obrazovke na mobile (560 Kč končí na 404 px z 844), CTA → focus #hero-address, okno pri načítaní skryté, po kliknutí otvorené s tarifom „Giga 5000 (790 Kč / měsíc)“, zatvorenie X / Esc / mimo OK, ostatné „Chci tento tarif“ ostávajú order.
- **Nasadenie:** nenasadené, čaká na Milankov súhlas s merge
- **Zostávajúce problémy:** žiadne k ponuke. Milanko potvrdil 9. 12., že TV Basic 85+ je v cene 2Giga (na poda.cz viditeľné až po rozkliknutí karty), preto hero uvádza „Včetně televize s 85+ kanály“ a karty ostávajú. Ceny 5 GIGA (790 / 880 Kč) zo zadania z 8. 12. (facts.json), zhodné s poda.cz snímkami.
- **Ďalší krok:** pozrieť Vercel preview na mobile, merge.

## 2026-12-08 – Nové tarify PODA od 8. 12. 2026

- **Projekt:** InternetOstrava.cz
- **Vykonaná úloha:** Kompletná výmena taríf v oboch zónach. Ads: Giga 2000 + TV (300 Kč 12 mes., potom 560), Giga 2000 + TV 10 programů (440 → 650), Giga 5000 (790), Giga 5000 + TV 10 programů (880). PODA zóna: 2Giga, 2Gb + TV Mých 10, 5Giga, 5Giga + TV Mých 10. 300/440 Kč všade ako akcia na prvých 12 mesiacov s cenou potom, „až 5 Gb/s“, tarif 570 Kč odstránený, „103 stanic“ odstránené. Prepísané FAQ a argumentácia na /tarify/. Generátor lokalít + lokality.json, 18 stránok pregenerovaných. facts.json, CLAUDE.md, publishing-rules, llms.txt.
- **Nástroj:** Claude Code
- **Výsledok:** feature branch `claude/project-thread-dm6ny9`, PR do main
- **Odkaz:** PR „Nové tarify PODA od 8. 12. 2026“; mapa výskytov v project files `tarify-2026-12/mapa-starych-tarifov.md`
- **Testovanie:** `npm run seo:audit` 0 chýb, `npm run check` OK. Vizuálna kontrola kariet len cez Vercel preview (lokálny screenshot nebol v cloude povolený).
- **Nasadenie:** nenasadené, čaká na Milankov súhlas s merge do main
- **Zostávajúce problémy:** nepotvrdené a na webe zámerne nie sú: viazanosť, počet staníc TV Mých 10, dokedy platí akcia 300/440 Kč a HBO zdarma. 300M a 300M a TV Start sa nepredávajú, na web nedané. docs/START-HERE.md obsahuje historické ceny (starý checklist), nemenené.
- **Ďalší krok:** skontrolovať preview (homepage, /tarify/, jedna lokalita, mobil), merge; potom upraviť texty Google Ads reklám, ak spomínajú 1 Gb/s alebo 570 Kč.

## 2026-12-03 – Zavedenie HANDOFF

- **Projekt:** InternetOstrava.cz
- **Vykonaná úloha:** Pridaný tento súbor a pokyn na jeho dopĺňanie (Hermes P1). Kód webu sa nemenil.
- **Nástroj:** Claude
- **Výsledok:** Claude Code, Codex aj Hermes majú jedno miesto, kde zistia, kde sa skončilo.
- **Odkaz:** PR „Hermes P1: HANDOFF.md“
- **Testovanie:** netýka sa (iba dokumentácia)
- **Nasadenie:** zlúčenie spustí bežný Vercel deploy rovnakého webu; HANDOFF.md je v .vercelignore, takže nie je verejne dostupný
- **Zostávajúce problémy:** staršia história práce tu nie je; pozri wiki a commity.
- **Ďalší krok:** pri najbližšej práci na webe doplniť prvý skutočný záznam.
