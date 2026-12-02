# SEO report 2026-12-02

Vygenerovano automaticky (`npm run seo:report`). Cisla z Google Search Console, technicke nalezy z `npm run seo:audit`.

## 1. Vykon ve vyhledavani

Obdobi **2026-10-31 az 2026-11-27**, porovnano s 2026-10-03 az 2026-10-30.

| Metrika | Aktualne | Predchozi | Zmena |
|---|---:|---:|---|
| Kliky | 30 | 23 | (+7, lepsi) |
| Zobrazeni | 2770 | 1729 | (+1041, lepsi) |
| CTR | 1,08 % | 1,33 % | (-0,25, horsi) |
| Prumerna pozice | 14,2 | 13,9 | (+0,3, horsi) |

| Zarizeni | Kliky | Zobrazeni | CTR | Pozice |
|---|---:|---:|---:|---:|
| MOBILE | 17 | 1773 | 0,96 % | 14,4 |
| DESKTOP | 13 | 976 | 1,33 % | 13,9 |
| TABLET | 0 | 21 | 0,00 % | 8,8 |

## 2. Prilezitosti

### 2.1 Dotazy na pozici 4-20 (na dosah prvni stranky)

| Dotaz | Pozice | Zmena | Zobrazeni | Kliky | Cluster |
|---|---:|---|---:|---:|---|
| poda internet | 6,5 | (-1,3, lepsi) | 173 | 0 | Značkové dotazy PODA |
| poda ostrava | 11,5 | (-4,4, lepsi) | 138 | 0 | Značkové dotazy PODA |
| internet ostrava | 16,4 | (-9,6, lepsi) | 98 | 2 | Obecné dotazy Ostrava |
| internet poruba | 17,9 | (-1,6, lepsi) | 86 | 0 | Městské části Ostravy |
| poda karviná | 10,8 | (-0,9, lepsi) | 67 | 0 | Značkové dotazy PODA |
| poda internet ostrava | 7,6 | (+0,4, horsi) | 34 | 1 | Značkové dotazy PODA |
| poda dostupnost | 8,4 | (-1,7, lepsi) | 29 | 0 | Značkové dotazy PODA |
| poda ostrava poruba | 11,3 | (+0,3, horsi) | 28 | 0 | - |
| internet pokrytí | 19,0 | - | 23 | 0 | - |
| poda poruba | 10,2 | (-1,8, lepsi) | 22 | 0 | - |
| poda karvina | 11,3 | (+0,5, horsi) | 20 | 0 | Značkové dotazy PODA |
| ostrava poruba internet | 7,6 | (+1,0, horsi) | 8 | 0 | - |
| poda karviná kontakt | 11,3 | (+0,3, horsi) | 6 | 0 | - |
| proč vypadává wifi | 6,3 | - | 6 | 0 | - |
| internet mapa pokrytí | 19,2 | - | 5 | 0 | - |

### 2.2 Viditelne stranky bez prokliku (problem snippetu)

Stranky do pozice 10, ktere uzivatel ve vysledcich vidi a presto neklikne.
Tady pomuze title a description, ne dalsi obsah.

| Stranka | Zobrazeni | Pozice | Na jake dotazy rankuje |
|---|---:|---:|---|
| /internet-ostrava-jih/ | 28 | 9,9 | internet ostrava zábřeh (3); internet ostrava hrabůvka (2); ukaž mi fotky (1) |
| /poradna/dostupnost-optickeho-internetu-ostrava/ | 25 | 5,2 | - |
| /poradna/caste-otazky-pred-zmenou-poskytovatele/ | 15 | 8,0 | jak probíhá hladký přechod při změně poskytovatele internetu? (3) |

### 2.2b Stranky, ktere nikdo nevidi (problem pozice)

Zobrazeni maji, ale az za pozici 10. Prepis snippetu je tu k nicemu -
potrebuji hlubsi a konkretnejsi obsah a interni odkazy.

| Stranka | Zobrazeni | Pozice | Na jake dotazy rankuje |
|---|---:|---:|---|
| /internet-ostrava-poruba/ | 257 | 10,6 | internet ostrava poruba (85); internet poruba (73); poda ostrava poruba (26) |
| /internet-ostrava-vitkovice/ | 83 | 20,7 | internet vitkovice (43); internet vítkovice (25); internet kvítkovice (3) |
| /tarify/ | 40 | 41,0 | internet ostrava poruba (7); internet ostrava (6); nejlevnější internet ostrava (6) |
| /internet-slezska-ostrava/ | 22 | 12,5 | internet slezke (5); internet slezská ostrava (1); internet v ostravě (1) |

### 2.3 Stav indexace

Vsech 38 zkontrolovanych URL ma verdikt PASS (39 URL v sitemape).
Nezkontrolovane URL: `/ochrana-udaju/`.

## 3. Technicky stav webu

Zkontrolovano 41 stranek (19 v Ads zone), 38 JSON-LD bloku.
Nalezeno **0 chyb** a 0 varovani.

### 3.4 Produkcni web

Zkontrolovano 42 URL na https://internetostrava.cz, medianova odezva 98 ms.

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

1. Posilit obsah pro dotaz "poda internet" (pozice 6,5, 173 zobrazeni) na strance `/poda-internet-ostrava/`.
2. Posilit obsah pro dotaz "poda ostrava" (pozice 11,5, 138 zobrazeni) na strance `/poda-internet-ostrava/`.
3. Prohloubit `/internet-ostrava-poruba/` (pozice 10,6, 257 zobrazeni, 2049 slov) - rankuje na: internet ostrava poruba (85); internet poruba (73); poda ostrava poruba (26).
4. Posilit obsah pro dotaz "internet ostrava" (pozice 16,4, 98 zobrazeni) na strance `/`.
5. Prohloubit `/internet-ostrava-vitkovice/` (pozice 20,7, 83 zobrazeni, 1673 slov) - rankuje na: internet vitkovice (43); internet vítkovice (25); internet kvítkovice (3).
6. Prepsat title a description na `/internet-ostrava-jih/` (28 zobrazeni, 0 kliku, pozice 9,9) - rankuje na: internet ostrava zábřeh (3); internet ostrava hrabůvka (2); ukaž mi fotky (1).
7. Prepsat title a description na `/poradna/dostupnost-optickeho-internetu-ostrava/` (25 zobrazeni, 0 kliku, pozice 5,2).
8. Prepsat title a description na `/poradna/caste-otazky-pred-zmenou-poskytovatele/` (15 zobrazeni, 0 kliku, pozice 8,0) - rankuje na: jak probíhá hladký přechod při změně poskytovatele internetu? (3).
9. Prohloubit `/tarify/` (pozice 41,0, 40 zobrazeni, 1037 slov) - rankuje na: internet ostrava poruba (7); internet ostrava (6); nejlevnější internet ostrava (6).
10. Prohloubit `/internet-slezska-ostrava/` (pozice 12,5, 22 zobrazeni, 1658 slov) - rankuje na: internet slezke (5); internet slezská ostrava (1); internet v ostravě (1).

## 6. Mimo repozitar (musi udelat majitel)

Automatizace tyhle veci nedokaze udelat, ale jsou to nejvetsi paky:

1. **Google Business Profile** - Milan Terc, ICO 75546230, service-area business. Nazev nesmi obsahovat "PODA".
2. **Sjednotit NAP** napric weby (internetostrava.cz, overdostupnost.cz, popri.cz): jedno telefonni cislo, spravne ICO, odstranit rozporne spojeni "nezavisly" + "obchodni zastupce PODA".
3. **Zapis na Firmy.cz** kvuli Seznamu - Seznam nema verejne API, automat jeho pozice merit neumi.
4. **Realne recenze od zakazniku** - vymyslene recenze jsou proti publishing-rules a proti pravidlum Google.

