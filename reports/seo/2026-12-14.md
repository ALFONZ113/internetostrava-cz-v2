# SEO report 2026-12-14

Vygenerovano automaticky (`npm run seo:report`). Cisla z Google Search Console, technicke nalezy z `npm run seo:audit`.

## 1. Vykon ve vyhledavani

Obdobi **2026-11-14 az 2026-12-11**, porovnano s 2026-10-17 az 2026-11-13.

| Metrika | Aktualne | Predchozi | Zmena |
|---|---:|---:|---|
| Kliky | 39 | 19 | (+20, lepsi) |
| Zobrazeni | 3958 | 2125 | (+1833, lepsi) |
| CTR | 0,99 % | 0,89 % | (+0,09, lepsi) |
| Prumerna pozice | 13,0 | 15,3 | (-2,3, lepsi) |

| Zarizeni | Kliky | Zobrazeni | CTR | Pozice |
|---|---:|---:|---:|---:|
| MOBILE | 22 | 2575 | 0,85 % | 12,3 |
| DESKTOP | 16 | 1344 | 1,19 % | 14,5 |
| TABLET | 1 | 39 | 2,56 % | 7,7 |

## 2. Prilezitosti

### 2.1 Dotazy na pozici 4-20 (na dosah prvni stranky)

| Dotaz | Pozice | Zmena | Zobrazeni | Kliky | Cluster |
|---|---:|---|---:|---:|---|
| poda ostrava | 9,5 | (-8,5, lepsi) | 431 | 1 | Značkové dotazy PODA |
| poda internet | 6,1 | (-1,7, lepsi) | 312 | 0 | Značkové dotazy PODA |
| internet ostrava | 18,5 | (-2,1, lepsi) | 114 | 2 | Obecné dotazy Ostrava |
| internet ostrava poruba | 19,3 | (-0,8, lepsi) | 91 | 0 | Městské části Ostravy |
| internet poruba | 15,8 | (-2,6, lepsi) | 71 | 0 | Městské části Ostravy |
| poda karviná | 10,5 | (-0,9, lepsi) | 58 | 0 | Značkové dotazy PODA |
| poda dostupnost | 8,3 | (-0,4, lepsi) | 45 | 0 | Značkové dotazy PODA |
| poda internet ostrava | 7,3 | (-0,3, lepsi) | 39 | 1 | Značkové dotazy PODA |
| poda ostrava poruba | 12,2 | (+1,0, horsi) | 29 | 0 | - |
| poda | 7,8 | - | 27 | 0 | - |
| poda karvina | 11,7 | (+0,7, horsi) | 21 | 0 | Značkové dotazy PODA |
| poda poruba | 10,4 | (beze zmeny) | 19 | 0 | - |
| vypadává internet | 15,8 | - | 13 | 0 | - |
| podá ostrava | 10,3 | (-1,7, lepsi) | 12 | 0 | Značkové dotazy PODA |
| proč vypadává wifi | 6,5 | - | 11 | 0 | - |

### 2.2 Viditelne stranky bez prokliku (problem snippetu)

Stranky do pozice 10, ktere uzivatel ve vysledcich vidi a presto neklikne.
Tady pomuze title a description, ne dalsi obsah.

| Stranka | Zobrazeni | Pozice | Na jake dotazy rankuje |
|---|---:|---:|---|
| /internet-hrabuvka/ | 24 | 8,7 | internet ostrava hrabůvka (2); poda ostrava hrabůvka (1) |

### 2.2b Stranky, ktere nikdo nevidi (problem pozice)

Zobrazeni maji, ale az za pozici 10. Prepis snippetu je tu k nicemu -
potrebuji hlubsi a konkretnejsi obsah a interni odkazy.

| Stranka | Zobrazeni | Pozice | Na jake dotazy rankuje |
|---|---:|---:|---|
| /internet-ostrava-poruba/ | 236 | 11,9 | internet ostrava poruba (76); internet poruba (63); poda ostrava poruba (21) |
| /internet-ostrava-vitkovice/ | 65 | 23,5 | internet vitkovice (33); internet vítkovice (15); internet kvítkovice (5) |
| /tarify/ | 46 | 44,3 | internet ostrava (12); internet ostrava poruba (5); nejlevnější internet ostrava (5) |
| /internet-slezska-ostrava/ | 25 | 12,5 | internet slezke (6); internet slezská ostrava (2); internet v ostravě (1) |
| /poradna/ | 16 | 52,6 | internet ostrava (8); internet v ostravě (6) |

### 2.3 Stav indexace

Vsech 38 zkontrolovanych URL ma verdikt PASS (39 URL v sitemape).
Nezkontrolovane URL: `/ochrana-udaju/`.

## 3. Technicky stav webu

Zkontrolovano 41 stranek (19 v Ads zone), 38 JSON-LD bloku.
Nalezeno **0 chyb** a 0 varovani.

### 3.4 Produkcni web

Zkontrolovano 42 URL na https://internetostrava.cz, medianova odezva 35 ms.

Vsechny URL vraci 200 a canonical odpovida.

## 4. Cilove clustery

| Cluster | Priorita | Dotazu | Poznamka |
|---|---:|---:|---|
| Značkové dotazy PODA | 1 | 11 | Zde reálně rankujeme. Nejlepší poměr práce a výsledku – z pozice 5-20 se dá dost |
| Ověření podle adresy | 2 | 6 | Claim, na kterém stojí celý web. Cluster byl do 2026-08-18 nevyužitý (pozice 30- |
| Městské části Ostravy | 3 | 19 | Dlouhý chvost. Vlna 1 (12 stránek z 2026-07-24) byla po 3,5 týdne prakticky nevi |
| Poradna – otázkové dotazy | 4 | 7 | Dlouhé otázkové dotazy nám podle GSC fungují nejlépe. Problém těchto stránek je  |
| Obecné dotazy Ostrava | 3 | 4 | Majitel chce rozvíjet i dotazy internet Ostrava a internet v Ostravě. Cílíme na  |

## 5. Ukoly pro tento cyklus

Serazeno podle ocekavaneho dopadu. Agent vrstvy B bere shora a dela **nejvyse tri** polozky za beh.

1. Posilit obsah pro dotaz "poda ostrava" (pozice 9,5, 431 zobrazeni) na strance `/poda-internet-ostrava/`.
2. Posilit obsah pro dotaz "poda internet" (pozice 6,1, 312 zobrazeni) na strance `/poda-internet-ostrava/`.
3. Posilit obsah pro dotaz "internet ostrava" (pozice 18,5, 114 zobrazeni) na strance `/`.
4. Prohloubit `/internet-ostrava-poruba/` (pozice 11,9, 236 zobrazeni, 2179 slov) - rankuje na: internet ostrava poruba (76); internet poruba (63); poda ostrava poruba (21).
5. Prohloubit `/internet-ostrava-vitkovice/` (pozice 23,5, 65 zobrazeni, 1803 slov) - rankuje na: internet vitkovice (33); internet vítkovice (15); internet kvítkovice (5).
6. Prepsat title a description na `/internet-hrabuvka/` (24 zobrazeni, 0 kliku, pozice 8,7) - rankuje na: internet ostrava hrabůvka (2); poda ostrava hrabůvka (1).
7. Prohloubit `/tarify/` (pozice 44,3, 46 zobrazeni, 1417 slov) - rankuje na: internet ostrava (12); internet ostrava poruba (5); nejlevnější internet ostrava (5).
8. Prohloubit `/internet-slezska-ostrava/` (pozice 12,5, 25 zobrazeni, 1788 slov) - rankuje na: internet slezke (6); internet slezská ostrava (2); internet v ostravě (1).
9. Prohloubit `/poradna/` (pozice 52,6, 16 zobrazeni, 726 slov) - rankuje na: internet ostrava (8); internet v ostravě (6).

## 6. Mimo repozitar (musi udelat majitel)

Automatizace tyhle veci nedokaze udelat, ale jsou to nejvetsi paky:

1. **Google Business Profile** - Milan Terc, ICO 75546230, service-area business. Nazev nesmi obsahovat "PODA".
2. **Sjednotit NAP** napric weby (internetostrava.cz, overdostupnost.cz, popri.cz): jedno telefonni cislo, spravne ICO, odstranit rozporne spojeni "nezavisly" + "obchodni zastupce PODA".
3. **Zapis na Firmy.cz** kvuli Seznamu - Seznam nema verejne API, automat jeho pozice merit neumi.
4. **Realne recenze od zakazniku** - vymyslene recenze jsou proti publishing-rules a proti pravidlum Google.

