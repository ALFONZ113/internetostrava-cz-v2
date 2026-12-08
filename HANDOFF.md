# HANDOFF – InternetOstrava.cz

Najnovší záznam je **hore**. Jeden záznam = jedna dokončená pracovná dávka (Claude Code, Codex, ChatGPT, Hermes alebo ručne). Žiadne heslá, tokeny ani údaje zákazníkov. Šablóna a pravidlá: wiki `30-sablony/handoff.md` a `10-wiki/handoff/README.md` v ALFONZ113/osobna-wiki.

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
