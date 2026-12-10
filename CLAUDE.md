# internetostrava.cz

Statický český web obchodního zástupce pro prodej internetového připojení v Ostravě a okolí. Bez build kroku — čisté HTML/CSS/JS, nasazuje se přes GitHub → Vercel (vercel.json řeší redirecty, hlavičky a /api/leads serverless funkci).

## Nejdůležitější pravidlo: dvě obsahové zóny

Majitel webu je obchodní zástupce PODA a.s. PODA mu **zakázala používat značku PODA v Google Ads**. Web je proto rozdělen:

**Ads zóna — slovo „PODA" se NIKDY nesmí objevit** v textu, title, meta, OG, JSON-LD schema, navigaci ani patičce (včetně e-mailu terc@obchod.poda.cz, doména obsahuje „poda"):
- `/` (index.html), `/tarify/`, `/dostupnost/`, `/kontakt/`, `/dekujeme/`, `/ochrana-udaju/`, `/lokality/`, `404.html`
- `/lokality/` je rozcestník městských částí (odkazuje se z navigace obou zón), proto musí být PODA-neutrální — nav i patička jako homepage; odkazy na `/internet-*` stránky jsou v pořádku.
- Patička: „Nezávislý poradenský web pro připojení v Ostravě a okolí."
- Tarify zde mají neutrální názvy: Giga 2000 + TV, Giga 2000 + TV 10 programů, Giga 5000, Giga 5000 + TV 10 programů (PODA ekvivalenty: 2Giga, 2Gb + TV Mých 10, 5Giga, 5Giga + TV Mých 10)
- Google Ads kampaně smí směřovat pouze sem.

**PODA SEO zóna — značka PODA se používá cíleně** (organické dotazy „poda internet", „poda ostrava", „poda dostupnost", „poda karvina"):
- `/poda-internet-ostrava/` (hlavní hub, původní PODA názvy tarifů, viditelný disclosure o zástupci), `/poda-dostupnost/`, `/poda-karvina/`
- lokální stránky obvodů `/internet-ostrava-poruba/`, `/internet-ostrava-jih/`, `/internet-marianske-hory/`, `/internet-moravska-ostrava/`, `/internet-ostrava-vitkovice/`, `/internet-slezska-ostrava/`
- lokální stránky částí (vlna 1) `/internet-hrabuvka/`, `/internet-zabreh/`, `/internet-ostrava-dubina/`, `/internet-vyskovice/`, `/internet-belsky-les/`, `/internet-ostrava-privoz/`, `/internet-hulvaky/`, `/internet-svinov/`, `/internet-pustkovec/`, `/internet-trebovice/`, `/internet-muglinov/`, `/internet-michalkovice/` — každá s unikátním obsahem o zástavbě, breadcrumbem k rodičovskému obvodu a formulářem s poznámkou `Lokalita: X`
- Navigace zde obsahuje položku „PODA internet" → /poda-internet-ostrava/; patička plný disclosure „obchodní zástupce PODA a.s."
- Z Ads zóny se na PODA stránky viditelně neodkazuje; opačným směrem ano.

Při jakékoli úpravě stránky nejdřív urči, do které zóny patří. Po úpravě Ads zóny spusť `npm run seo:audit` — zónovou pojistku (0 výskytů `poda`) kontroluje automaticky a při porušení skončí chybou. Seznam souborů Ads zóny je v `data/seo/facts.json`.

## Obchodní fakta (neměnit bez potvrzení majitele)

- Kontakt: telefon 777 425 230 jednotně na celém webu (obě zóny); e-mail podle zóny — Ads/neutrální zóna: info@internetostrava.cz, PODA zóna: terc@obchod.poda.cz. Mobilní lišta v main.js přebírá telefon z tel: odkazu stránky.
- Leady chodí na terc@obchod.poda.cz (api/leads.js, env LEAD_TO_EMAIL; fallback mailto v assets/main.js)
- Ceny (tarify PODA od 8. 12. 2026, vše 2 000/2 000 nebo 5 000/5 000 Mb/s):
  - Giga 2000 + TV / 2Giga (TV Basic 85+ kanálů): **300 Kč prvních 12 měsíců, poté 560 Kč** – nikdy neuvádět 300 Kč jako trvalou cenu
  - Giga 2000 + TV 10 programů / 2Gb + TV Mých 10: **440 Kč prvních 12 měsíců, poté 650 Kč**
  - Giga 5000 / 5Giga: 790 Kč; Giga 5000 + TV 10 programů / 5Giga + TV Mých 10: 880 Kč
  - u 2Giga tarifů po 12 měsících možnost změny tarifu; instalace zdarma; volitelně mesh router Wi-Fi 7 za 90 Kč/měs.
  - 300M a 300M a TV Start majitel nenabízí – na web nedávat. Starý tarif za 570 Kč zanikl.
  - Televize (potvrzeno 9. 12. 2026, poda.cz detail tarifu): 2Giga / Giga 2000 + TV = TV Basic 85+ kanálů; 2Gb + TV Mých 10 / Giga 2000 + TV 10 programů i 5Giga + TV Mých 10 / Giga 5000 + TV 10 programů = 103 + 10 stanic (5Giga potvrdil Milanko 9. 12.). HBO zdarma na web nedávat (rozhodnutí majitele). Na kartách tarifů jsou počty kanálů v rozbalovacím detailu „Více o tarifu“ (`details.v3-tc__more`), popis karty mluví o internetu.
  - Zatím nepotvrzeno (nedávat na web): délka smlouvy/závazku, počet stanic TV Start, do kdy platí akce 300/440 Kč
- Žádné nepodložené superlativy, procenta pokrytí, falešné recenze ani review schema (viz .agents/skills/build-internetostrava-site/references/publishing-rules.md)
- Vždy komunikovat, že dostupnost a finální nabídka se ověřují podle přesné adresy

## Vývoj

- Lokální náhled: server „internetostrava-static" v .claude/launch.json (port 8080); /api/leads a redirecty z vercel.json lokálně nefungují
- Nové lokální stránky se generují ze šablony (Poruba) — jednorázový generátor je možné vést v datovém souboru; kostra (nav, patička, formulář, cache token) musí zůstat jednotná, unikátní je obsah o zástavbě
- Kontrola webu: `npm run check` (scripts/check-site.mjs) — existence, odkazy, základní metadata
- SEO audit: `npm run seo:audit` (scripts/seo-audit.mjs) — zónová pojistka, délky v znacích, duplicity, tenký obsah, JSON-LD, sirotci, cache token, chráněné ceny a kontakty. Chyba = nesmí se pushovat na main.
- SEO automatizace (týdenní sběr dat + dvoutýdenní práce agenta): `docs/SEO-AUTOMATION.md`
- SEO strategie a historie změn: docs/SEO-PLAN.md; nové stránky přidávat do sitemap.xml a llms.txt

## Práca agenta z mobilu (Claude Code v cloude)

Milanko zadáva úlohy z telefónu a výsledok kontroluje v mobile.

**Bez pýtania:** čítanie, audit, návrhy, úpravy a commity na vlastnej vetve `claude/<kratky-popis>`, push tejto vetvy, draft PR do `main`, lokálne kontroly.

**Iba po výslovnom súhlase Milanka v tejto session** („áno", „mergni"): merge alebo push do `main` (= produkčný deploy na Vercel), zmeny DNS, nastavení Vercelu a env premenných, zmeny `data/seo/facts.json`, mazanie súborov alebo dát, odoslanie e-mailu či správy tretej strane, spustenie alebo zmena reklám. Keď si nie si istý, kam akcia patrí, opýtaj sa.

**Postup pri každej úlohe:**
1. Nová vetva `claude/<kratky-popis>` z aktuálneho `main`.
2. Urči zónu stránky (Ads alebo PODA SEO) a urob zmenu podľa pravidiel tohto súboru.
3. Kontroly: `npm run check` a `npm run seo:audit` (0 chýb).
4. Podagent `merge-guard` → verdikt GO alebo NO-GO. Pri NO-GO najprv oprav.
5. Push vetvy a draft PR. Vercel z vetvy postaví preview, odkaz je v PR (check Vercelu).
6. Záznam navrch do `HANDOFF.md`.
7. Odpoveď do mobilu, max 8 riadkov: čo sa zmenilo, výsledok kontrol, verdikt merge-guard, odkaz na PR alebo preview. Posledný riadok samostatne: „Mergnúť do main?"

**Podagenti** (`.claude/agents/`, Sonnet): `merge-guard` (kontrola pred merge), `copy-cz` (český text podľa zóny), `ads-compliance` (texty reklám, Google Ads iba do Ads zóny), `seo-auditor` (SEO audit iba na čítanie). Naraz najviac 2–3 podagenti.

## HANDOFF (odovzdávanie práce)

Po dokončení každej pracovnej dávky doplň **navrch** súboru `HANDOFF.md` nový záznam podľa jeho formátu (projekt, vykonaná úloha, nástroj, výsledok, odkaz, testovanie, nasadenie, zostávajúce problémy, ďalší krok, dátum). Pri začatí práce si najprv prečítaj posledné 3 záznamy. Žiadne heslá, tokeny ani údaje zákazníkov. HANDOFF číta aj Milankov koordinátor Hermes.
