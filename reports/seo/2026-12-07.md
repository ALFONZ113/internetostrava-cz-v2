# SEO report 2026-12-07

Vygenerovano automaticky (`npm run seo:report`). Cisla z Google Search Console, technicke nalezy z `npm run seo:audit`.

## 1. Vykon ve vyhledavani

Obdobi **2026-11-07 az 2026-12-04**, porovnano s 2026-10-10 az 2026-11-06.

| Metrika | Aktualne | Predchozi | Zmena |
|---|---:|---:|---|
| Kliky | 38 | 17 | (+21, lepsi) |
| Zobrazeni | 3401 | 1975 | (+1426, lepsi) |
| CTR | 1,12 % | 0,86 % | (+0,26, lepsi) |
| Prumerna pozice | 12,7 | 15,3 | (-2,6, lepsi) |

| Zarizeni | Kliky | Zobrazeni | CTR | Pozice |
|---|---:|---:|---:|---:|
| MOBILE | 20 | 2205 | 0,91 % | 12,3 |
| DESKTOP | 17 | 1162 | 1,46 % | 13,7 |
| TABLET | 1 | 34 | 2,94 % | 8,1 |

## 2. Prilezitosti

### 2.1 Dotazy na pozici 4-20 (na dosah prvni stranky)

| Dotaz | Pozice | Zmena | Zobrazeni | Kliky | Cluster |
|---|---:|---|---:|---:|---|
| poda ostrava | 9,8 | (-4,6, lepsi) | 349 | 1 | Značkové dotazy PODA |
| poda internet | 6,1 | (-1,8, lepsi) | 235 | 0 | Značkové dotazy PODA |
| internet ostrava | 16,9 | (-8,8, lepsi) | 113 | 3 | Obecné dotazy Ostrava |
| internet ostrava poruba | 19,1 | (-1,2, lepsi) | 100 | 0 | Městské části Ostravy |
| internet poruba | 16,2 | (-3,6, lepsi) | 79 | 0 | Městské části Ostravy |
| poda karviná | 10,8 | (-0,4, lepsi) | 60 | 0 | Značkové dotazy PODA |
| poda internet ostrava | 7,4 | (-0,2, lepsi) | 38 | 1 | Značkové dotazy PODA |
| poda dostupnost | 8,7 | (-0,1, lepsi) | 33 | 0 | Značkové dotazy PODA |
| poda ostrava poruba | 11,8 | (+0,6, horsi) | 32 | 0 | - |
| poda karvina | 11,5 | (+0,5, horsi) | 23 | 0 | Značkové dotazy PODA |
| poda poruba | 10,5 | (+0,6, horsi) | 20 | 0 | - |
| internet pokrytí | 18,9 | (-0,3, lepsi) | 14 | 0 | - |
| podá ostrava | 10,5 | - | 12 | 0 | Značkové dotazy PODA |
| vypadává internet | 16,2 | - | 12 | 0 | - |
| proč vypadává wifi | 6,5 | - | 11 | 0 | - |

### 2.2 Viditelne stranky bez prokliku (problem snippetu)

Stranky do pozice 10, ktere uzivatel ve vysledcich vidi a presto neklikne.
Tady pomuze title a description, ne dalsi obsah.

| Stranka | Zobrazeni | Pozice | Na jake dotazy rankuje |
|---|---:|---:|---|
| /internet-ostrava-jih/ | 30 | 9,0 | internet ostrava zábřeh (3); internet ostrava hrabůvka (2) |
| /internet-hrabuvka/ | 18 | 9,1 | internet ostrava hrabůvka (1) |
| /poradna/dostupnost-optickeho-internetu-ostrava/ | 18 | 5,4 | - |

### 2.2b Stranky, ktere nikdo nevidi (problem pozice)

Zobrazeni maji, ale az za pozici 10. Prepis snippetu je tu k nicemu -
potrebuji hlubsi a konkretnejsi obsah a interni odkazy.

| Stranka | Zobrazeni | Pozice | Na jake dotazy rankuje |
|---|---:|---:|---|
| /internet-ostrava-poruba/ | 255 | 11,4 | internet ostrava poruba (83); internet poruba (70); poda ostrava poruba (27) |
| /internet-ostrava-vitkovice/ | 77 | 22,0 | internet vitkovice (41); internet vítkovice (20); internet kvítkovice (4) |
| /tarify/ | 35 | 40,7 | internet ostrava (8); internet ostrava poruba (5); internet poruba (3) |
| /internet-slezska-ostrava/ | 22 | 12,3 | internet slezke (5); internet slezská ostrava (1); internet v ostravě (1) |

### 2.3 Stav indexace

Vsech 38 zkontrolovanych URL ma verdikt PASS (39 URL v sitemape).
Nezkontrolovane URL: `/ochrana-udaju/`.

## 3. Technicky stav webu

Zkontrolovano 41 stranek (19 v Ads zone), 38 JSON-LD bloku.
Nalezeno **0 chyb** a 0 varovani.

### 3.4 Produkcni web

Zkontrolovano 42 URL na https://internetostrava.cz, medianova odezva 38 ms.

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

1. Posilit obsah pro dotaz "poda ostrava" (pozice 9,8, 349 zobrazeni) na strance `/poda-internet-ostrava/`.
2. Posilit obsah pro dotaz "poda internet" (pozice 6,1, 235 zobrazeni) na strance `/poda-internet-ostrava/`.
3. Prohloubit `/internet-ostrava-poruba/` (pozice 11,4, 255 zobrazeni, 2049 slov) - rankuje na: internet ostrava poruba (83); internet poruba (70); poda ostrava poruba (27).
4. Posilit obsah pro dotaz "internet ostrava" (pozice 16,9, 113 zobrazeni) na strance `/`.
5. Prohloubit `/internet-ostrava-vitkovice/` (pozice 22,0, 77 zobrazeni, 1673 slov) - rankuje na: internet vitkovice (41); internet vítkovice (20); internet kvítkovice (4).
6. Prepsat title a description na `/internet-ostrava-jih/` (30 zobrazeni, 0 kliku, pozice 9,0) - rankuje na: internet ostrava zábřeh (3); internet ostrava hrabůvka (2).
7. Prepsat title a description na `/internet-hrabuvka/` (18 zobrazeni, 0 kliku, pozice 9,1) - rankuje na: internet ostrava hrabůvka (1).
8. Prepsat title a description na `/poradna/dostupnost-optickeho-internetu-ostrava/` (18 zobrazeni, 0 kliku, pozice 5,4).
9. Prohloubit `/tarify/` (pozice 40,7, 35 zobrazeni, 1037 slov) - rankuje na: internet ostrava (8); internet ostrava poruba (5); internet poruba (3).
10. Prohloubit `/internet-slezska-ostrava/` (pozice 12,3, 22 zobrazeni, 1658 slov) - rankuje na: internet slezke (5); internet slezská ostrava (1); internet v ostravě (1).

## 6. Mimo repozitar (musi udelat majitel)

Automatizace tyhle veci nedokaze udelat, ale jsou to nejvetsi paky:

1. **Google Business Profile** - Milan Terc, ICO 75546230, service-area business. Nazev nesmi obsahovat "PODA".
2. **Sjednotit NAP** napric weby (internetostrava.cz, overdostupnost.cz, popri.cz): jedno telefonni cislo, spravne ICO, odstranit rozporne spojeni "nezavisly" + "obchodni zastupce PODA".
3. **Zapis na Firmy.cz** kvuli Seznamu - Seznam nema verejne API, automat jeho pozice merit neumi.
4. **Realne recenze od zakazniku** - vymyslene recenze jsou proti publishing-rules a proti pravidlum Google.

