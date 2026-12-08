# SEO a GEO plán pro InternetOstrava.cz

## Implementovano 2026-12-08 - Nove tarify PODA od 8. 12. 2026

- Ads nazvy: Giga 2000 + TV (300 Kc prvnich 12 mesicu, pote 560), Giga 2000 + TV 10 programu (440, pote 650), Giga 5000 (790), Giga 5000 + TV 10 programu (880). PODA zona: 2Giga, 2Gb + TV Mych 10, 5Giga, 5Giga + TV Mych 10.
- Title/meta: „az 5 Gb/s“, „od 300 Kc na prvni rok“. Lokality: meta „od 300 Kc/mes. prvni rok“; u 7 lokalit zkraceno „podle presne adresy“ → „podle adresy“ kvuli limitu 160 znaku.
- /tarify/: FAQ „Proc je tarif s TV levnejsi…“ nahrazeno „Plati cena 300 Kc natrvalo?“, „2 Gb/s?“ → „5 Gb/s?“. Schema Offer na lokalitach ma 4 tarify vcetne ceny po akci v popisu.
- 570 Kc presunuto do forbiddenPrices; 90 Kc (mesh) v potvrzenem ceniku.

## Pracovní cyklus 2026-12-02 — přesnost reportu indexace

Podklad: `data/gsc/2026-11-27.json` pro `sc-domain:internetostrava.cz`, období 2026-10-31 až 2026-11-27. Přesný dotaz `internet ostrava` měl 98 zobrazení, 2 kliky a pozici 16,44; odlišný dotaz `poda internet ostrava` 34 zobrazení, 1 klik a pozici 7,56. Tyto údaje nejsou celkovou průměrnou pozicí webu.

Upraven generátor reportu: výsledek URL Inspection rozlišuje 38 zkontrolovaných URL s verdiktem PASS od 39 URL v sitemapě a výslovně jmenuje nezkontrolovanou `/ochrana-udaju/`. Původní věta, že jsou zaindexovány všechny URL ze sitemapy, nebyla podložená. `/internet-muglinov/` má v tomto snapshotu PASS a poslední procházení 2026-11-18; samotná časová návaznost na žádost o indexaci z 18. 11. nedokazuje příčinu. Veřejný obsah webu se neměnil. Další obsahové úpravy po redesignu lokalit z 7. 11. odkládáme, dokud nebude delší období po jeho procházení Googlem.

## Implementovano 2026-11-07 (4) - Lokalita v3 na vsech 18 lokalitach

- Sablona Lokalita v3 rozsirena na zbylych 16 lokalitnich stranek (schvaleno majitelem). Generuje se vse z `data/lokality.json` pres `scripts/build-lokality.mjs`.
- Obsah o zastavbe prevzat 1:1 ze stavajicich stranek. Odstraneno jen „Co poslat k overeni" (nahrazuje blok kroku 01-03) a stare FAQ (presunuto do noveho FAQ). Zadna otazka ani interni odkaz se neztratil (porovnano skriptem proti puvodnim strankam).
- Nove na kazde strance: karta „v kostce", rychla odpoved (6 stranek ji dosud nemelo: Belsky Les, Moravska Ostrava, Dubina, Ostrava-Jih, Privoz, Pustkovec), FAQ „Kolik stoji internet v X?" a „Jak rychle se ozvete?", ceny tarifu, modal s poznamkou `Lokalita: X`, schema @graph. Description doplneny o „od 300 Kc" a „Odpoved do 30 minut"; title beze zmeny.
- Moravska Ostrava a Ostrava-Jih: FAQ ze 2 na 5 otazek.
- Kontroly na vsech 18 strankach: hero formular posila spravnou poznamku, CLS 0, zadny prvek za okrajem (390 i 1440 px), 0 chyb v konzoli; check + seo:audit bez chyb.
- Dalsi krok (obsah): 6 stranek ma unikatni text jen kolem 170-185 slov (Belsky Les, Moravska Ostrava, Dubina, Ostrava-Jih, Privoz, Pustkovec) - prohloubit o vlastni sekce o zastavbe.

## Implementovano 2026-11-07 (3) - Lokalita v3 (prototyp: Hrabuvka, Marianske Hory)

- Nova sablona lokalitnich stranek v designu v3, zatim jen na `/internet-hrabuvka/` (cast) a `/internet-marianske-hory/` (obvod). Na zbylych 16 strankach az po schvaleni majitelem.
- Generator `scripts/build-lokality.mjs` + data `data/lokality.json`: kostra (hero s adresou, tarify, kroky, FAQ, okoli, formular, modal, schema) je spolecna, unikatni obsah o zastavbe je v datech. Spusteni: `node scripts/build-lokality.mjs [slug]`, potom `npm run check && npm run seo:audit`.
- Lidi: adresa + telefon primo v prvni obrazovce (driv 2,5-5 obrazovek dolu); karta „X v kostce"; ceny PODA tarifu 300/440/570 Kc s tlacitky do modalu; kroky 01-03; lepkavy kontakt vedle textu; modal i na lokalitach, takze mobilni lista uz neodvadi na /dostupnost/ a vsechny 4 formulare posilaji poznamku `Lokalita: X` (overeno v Chromiu s mockem /api/leads).
- AI a roboti: jeden JSON-LD @graph - WebPage (dateModified, author, isPartOf #website), Place (containedInPlace obvod -> Ostrava), Service s areaServed a 3 nabidkami v CZK, FAQPage 1:1 s viditelnymi otazkami, BreadcrumbList. Viditelne „Aktualizovano" s `<time>`. FAQ rozsireno o cenu a rychlost odpovedi (Marianske Hory 2 -> 6 otazek, obsah ze 353 slov na plnou stranku).
- PSC a souradnice obvodu se nepridavaly - nebylo je mozne overit (zdroj nedostupny).
- Kontroly: CLS 0, zadny prvek za okrajem na 390 i 1440 px, reduced-motion i bez JS 0 skrytych prvku, check + seo:audit bez chyb.
- Cache token r28 -> r29 (zmena redesign.css, assets jsou immutable).

## Implementovano 2026-11-07 (2) - Mikroanimace v3 + oprava CLS z marquee

- `assets/motion.js` (2,4 kB, jen homepage): IntersectionObserver prida `.is-in`, kdyz prvek dojede do obrazovky; pocitadla v pasu cisel. Animuje se jen transform/opacity. Pri "omezit pohyb" i bez JS je vse rovnou v konecnem stavu (overeno: 0 skrytych prvku).
- Pohyb: signalni impulz po lince pod hero (kazdych 7 s) a jednou u cisel sekci; kroky 01-03 se postupne rozsviti a linka se nakresli; pruhy rychlosti se naplni, v hero stitku obcas probehne "paket"; bento - signal projde ulici a domy se rozsviti, 0 Kc naskoci, prechod 1 -> 2; karty tarifu a lokalit najedou postupne; sipky v tlacitkach se posunou pri hoveru; zluta linka pod polem formulare se pri kliknuti natahne; FAQ se rozbali plynule.
- `/dekujeme/`: SVG grafika - signal dobehne k domu, dum se rozsviti, fajfka (pocatecni stav je hotova grafika, animace jen pri povolenem pohybu).
- Hero (H1, formular) se nikdy neskryva ani neanimuje - LCP a vyplneni adresy bez zdrzeni.
- **Oprava CLS (vsech 41 stranek):** zluty pas (marquee) vkladal `main.js` az po vykresleni, takze hero na mobilu poskocil o 47 px (CLS 0,05 v cca polovine nacteni). Pas je nove primo v HTML; `main.js` ho uz pri existenci nevklada. Namereno 12 behu na 3 strankach: CLS max 0,006.
- Cache token r27 -> r28.

## Implementovano 2026-11-07 - Homepage v3 „Ocel & Signal"

Redizajn homepage podle schvaleneho navrhu v3. Neni to novy web: paleta, Oswald,
textury, fotky a ostre hrany jsou beze zmeny z puvodniho CSS. Meni se kompozice
a hlavne cesta k overeni adresy.

- **Adresa v hero.** Formular ulice + telefon + souhlas primo pod H1 (dosud jen
  tlacitko do modalu a formular "Zavolejte mi" jen s telefonem). Payload nese
  `poznamka: "Overeni z hero sekce"`, takze jde v leadech rozlisit od spodniho
  formulare. Formular "Zavolejte mi" (lead_type callback) z homepage zmizel -
  sledovat, zda pocet leadu z homepage nepoklesne.
- **Hero obrazek:** Nova radnice s modrym svetlem (`radnice-optika-night.webp`,
  112 kB) s preloadem a fetchpriority high misto videa s mraky. Video zustava
  na `/poda-internet-ostrava/`.
- **Struktura:** cisla (300 Kc / 2 000 Mb/s / 30 min / 0 Kc), 01 Jak to funguje,
  02 Tarify s pruhy rychlosti nahoru/dolu, 03 Clovek z Ostravy (bento s realnou
  fotkou zastupce z `/kontakt/`), overeni s formularem, 04 Lokality (vsech 6
  obvodu + dlazdice "Vsechny lokality"), 05 FAQ. Ciselne sekce spojuje signalni
  linka (zluta -> opticka modra) s kosoctverci z puvodniho `.hero-meta`.
- **SEO beze ztraty:** H2 "Internet v Ostrave zacina overenim presne adresy"
  i jeho odstavec zustaly, 4 FAQ 1:1 se schematem, kotvy `#tarify`,
  `#lokality`, `#faq`, odkazy na vsech 6 lokalit. Text v `<main>` 687 -> 884 slov.
- **CSS:** vse pod prefixem `.v3-` a promennymi na `body.home-v3`, ostatni
  stranky se nemeni. Globalne jen: kosoctverce misto tecek v marquee a zluty
  prepinac "Pridat e-mail" na tmavych `.form-panel` (byl modry na tmavem, i na
  `/dostupnost/`).
- Overeno v Chromiu (390 / 900 / 1440 px): bez horizontalniho preteceni, odeslani
  hero formulare az na `/dekujeme/` se spravnym payloadem, modal z tarifu,
  mobilni lista se skryva pri viditelnem formulari, zadne chyby v konzoli.
- Cache token r26 -> r27, sitemap lastmod `/`, `llms.txt` popis homepage.

## Pracovni cyklus 2026-09-30

Podklad: report `reports/seo/2026-09-28.md`, GSC property `sc-domain:internetostrava.cz`, obdobi 2026-08-29 az 2026-09-25. Stranka `/internet-slezska-ostrava/` mela 60 zobrazeni, 0 kliku a prumernou pozici 18,3. Opakovany text o overeni adresy byl nahrazen kratkym postupem pro bytovy a rodinny dum, kontextovymi odkazy na Muglinov, Michalkovice a radu k vyberu rychlosti. Další vyhodnoceni az po novem 28dennim obdobi; nelze vyvozovat ucinek z dat, ktera predchazela zmene.

## Pracovni cyklus 2026-09-27

Vsechna nasledujici cisla jsou jen z GSC property `sc-domain:internetostrava.cz`, typ Web, obdobi 2026-08-28 az 2026-09-24. Dotaz `internet ostrava`: 47 zobrazeni, 1 klik, prumerna pozice 32,0. Jiny dotaz `poda internet ostrava`: 35 zobrazeni, 2 kliky, pozice 7,5. Tyto dve pozice se nesmi zamenovat.

Majitel 2026-09-27 potvrdil, ze cil zahrnuje i obecne dotazy `internet Ostrava` a konkretni casti mesta. Predchozi oznaceni obecnych dotazu jako `jen sledovat` v `data/seo/keywords.json` je proto zruseno. Poradi ve vyhledavaci se neslibuje; dalsi prace se bude ridit skutecnymi dotazy, kvalitou obsahu a poptavkami.

- `/internet-ostrava-poruba/`: 90 zobrazeni na stranku, 0 kliku, pozice 19,0. Upraven opakovany text o klicovych slovech na prakticky postup pro byt a rodinny dum, doplneny kontextove odkazy.
- `/poda-dostupnost/`: 177 zobrazeni na stranku, 1 klik, pozice 9,7. Doplneno, jaky vysledek clovek po overeni ziska, a upresnen popisek stranky. FAQ odpoved byla sjednocena s JSON-LD.
- SEO monitor z 2026-09-16 a 2026-09-21 selhal: `seo-report.mjs` bral lexikograficky posledni `research-*.json`, ktery nema `current`/`previous`. Vyber je omezen na tydenni soubory `YYYY-MM-DD.json`.

Po nasazeni: znovu spustit SEO monitor, overit nove ulozeny report a po 28 dnech porovnat stejne dotazy a URL. Pro Bing pouzit import z Google Search Console a overit sitemapu podle `docs/SEO-AUTOMATION.md`.

## Cíl

Získávat relevantní návštěvy z lokálních dotazů na internet v Ostravě a převádět je na nezávazná ověření adresy.

První pozici v Google nelze garantovat. Cílem je vytvořit lepší uživatelský výsledek než jednostránkový konkurent a rozhodovat další kroky podle Search Console dat.

## Výchozí porovnání

Kontrolováno 2026-06-02:

- `internet-ostrava.cz` má přesnou doménu, jednoduchý jednostránkový web, robots.txt a sitemapu pouze s homepage.
- `overdostupnost.cz` má širší sitemapu s lokalitami a obsahovými články.
- `popri.cz` má rozsáhlou sitemapu s tarify, lokalitami a blogem.
- Nový web má být úzce zaměřený na ostravský záměr hledání a nemá kopírovat existující weby.

## Implementováno v první verzi

- unikátní title a meta description pro každou indexovatelnou stránku,
- canonical URL,
- responzivní rychlý statický web,
- interní odkazy,
- `robots.txt` a `sitemap.xml`,
- Organization, WebSite, Service a FAQ structured data na homepage,
- jasné vysvětlení závislosti nabídky na přesné adrese,
- tři unikátní lokální landing pages,
- `llms.txt` jako doplňkový orientační soubor pro AI systémy,
- statický lead formulář, který lokálně připraví e-mail návštěvníka bez předávání osobních údajů cizím službám.

## Obsahový backlog

Publikovat postupně podle Search Console dotazů:

1. Jak zjistit dostupnost optického internetu na konkrétní adrese v Ostravě
2. Optika vs. bezdrátové připojení v ostravském bytě
3. Jak vybrat internet pro home office v Ostravě
4. Jakou rychlost internetu potřebuje domácnost s více zařízeními
5. Internet Ostrava: nejčastější otázky před změnou připojení

## Pravidla

- Nevytvářet desítky téměř stejných městských stránek.
- Nekopírovat konkurenta.
- Nevkládat neověřené superlativy, procenta pokrytí ani falešné recenze.
- Aktualizovat nabídku pouze po potvrzení.
- Vyhodnocovat Search Console po 28 dnech a prioritizovat stránky podle reálných impresí.

## Zdroje

- [Google Search Central: Spam policies a doorway abuse](https://developers.google.com/search/docs/essentials/spam-policies)
- [Google Search Central: Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Vercel: Import an existing project](https://vercel.com/docs/getting-started-with-vercel/import)
- [Vercel: Setting up a custom domain](https://vercel.com/docs/domains/set-up-custom-domain)

## Implementovano 2026-06-03

- Pridana hlavni SEO stranka `/poda-internet-ostrava/` pro dotazy typu `PODA internet Ostrava`, `PODA Ostrava` a overeni dostupnosti podle adresy.
- Rozsirena stranka `/internet-ostrava-poruba/` pro dotazy `PODA Poruba` a `internet Ostrava-Poruba`.
- Pridany lokalni stranky `/internet-moravska-ostrava/`, `/internet-ostrava-vitkovice/` a `/internet-slezska-ostrava/`.
- Homepage nove odkazuje na hlavni PODA stranku a sirsi sadu lokalnich stranek.
- Aktualizovany `sitemap.xml` a `llms.txt`.

Dalsi krok: po napojeni finalni domeny overit web v Google Search Console, odeslat sitemapu a po 28 dnech rozhodovat dalsi obsah podle realnych impresi.

## Implementovano 2026-06-10 - Split-brand: Ads zona a PODA SEO zona

Duvod: PODA a.s. zakazala obchodnimu zastupci pouzivat znacku PODA v Google Ads reklamach. Na klicova slova typu `poda internet` lze inzerovat, ale text reklamy nesmi znacku obsahovat. Organicky chceme na PODA dotazy dale cilit. Web je proto rozdelen na dve zony (pravidla take v CLAUDE.md).

### Ads zona (nula vyskytu retezce "poda" v HTML, vcetne e-mailu terc@obchod.poda.cz)

- `/` (homepage) - neutralni "Internet Ostrava - opticke pripojeni az 2 Gb/s", bez PODA v title, meta, OG, schema, textu i patici; tarify prejmenovany neutralne (Giga 1000 + TV za 300 Kc, Giga 1000 + TV 10 programu za 440 Kc, Giga 2000 za 570 Kc - ceny beze zmeny),
- `/tarify/` - stejne neutralni nazvy tarifu, hlavni landing page pro kampane,
- `/dostupnost/` - landing page pro overeni dostupnosti,
- `/kontakt/`, `/dekujeme/` (noindex), `/ochrana-udaju/`, `404.html`.

Pravidla pro Ads zonu:

- zadny vyskyt "PODA" ani "poda" (vcetne mailto terc@obchod.poda.cz) ve viditelnem obsahu, title, meta, schema, navigaci a patici,
- patice: "Nezavisly poradensky web pro pripojeni v Ostrave a okoli.",
- z Ads zony se viditelne neodkazuje na `/poda-*` stranky (jednosmerne odkazovani: PODA stranky odkazuji do Ads zony, ne naopak),
- kampane lze smerovat na homepage, `/tarify/` i `/dostupnost/`; nikdy na `/poda-*` a lokalni stranky,
- v reklamach nepouzivat slovo PODA v textu, nadpisech ani v zobrazene URL ceste.

### PODA SEO zona (organicke dotazy se znackou)

- `/poda-internet-ostrava/` - hub: `PODA internet Ostrava`, `PODA Ostrava`, `PODA internet`; H1 "PODA internet Ostrava.", viditelny disclosure o autorizovanem obchodnim zastupci hned pod H1, tarify s puvodnimi PODA nazvy (1 Giga + TV Basic, 1 Giga + TV Mych 10, 2 Giga),
- `/poda-dostupnost/` - `poda dostupnost`, `poda pokryti`, `poda overeni dostupnosti`,
- `/poda-karvina/` - `poda karvina`, `poda internet karvina`,
- lokalni stranky `internet-*` zustavaji v SEO zone; navigace obsahuje polozku "PODA internet" -> hub a kazdy side-card odkazuje na hub.

Interni odkazy na hub vedou z 6 lokalnich stranek, 2 PODA satelitu a sitemapy. Homepage na PODA stranky zamerne neodkazuje (rozhodnuti majitele - striktni oddeleni).

Aliasy v `vercel.json`: `/poda`, `/poda-internet`, `/poda-ostrava`, `/poda-pokryti`, `/poda-overeni-dostupnosti`, `/poda-internet-karvina`, `/internet-karvina`, `/poda-poruba`.

Pozn.: leady nadale chodi na terc@obchod.poda.cz (api/leads.js, env LEAD_TO_EMAIL; fallback mailto v assets/main.js) - jde o funkcni kontakt mimo viditelny obsah. Pripadnou vymenu za neutralni adresu (napr. info@internetostrava.cz) rozhodne majitel.

## Implementovano 2026-09-18 (2. kolo) - Vizualni kontrola, AEO, sdileni odkazu, copy CTA

Kontext: prvni kolo (mereni, formulare, sest prohloubenych stranek) bylo
odladene jen auditem a syntaxi, ne v prohlizeci. Screenshoty v Chromiu
(Playwright, 390 px a 1366 px) odhalily chyby, ktere by jinak odesly na
produkci. Druhe kolo je proto z vetsi casti kontrola a dotazeni, plus veci,
ktere se ukazaly az pri prohlidce ocima navstevnika.

### Opraveno po screenshotech

- Nepovinne pole e-mail se neskryvalo: atribut `hidden` prohraval s
  `.field { display: grid }`. Globalni `[hidden] { display: none !important }`.
  Modal a `.modal-tariff` overeny, ze se stale otevraji a zaviraji.
- `/dekujeme/`: odkazy na navody pouzivaly `.footer-links` (bila na tmavou
  paticku), na svetlem pozadi byly neviditelne. Nahrazeno `.aside-links`.
- Tabulka tarifu na mobilu: paty sloupec s vetami natahoval radky do prazdna.
  Do 720 px se skryva (informace je v kartach), bunky maji mensi padding,
  "103 stanic + 10 premiovych" zkraceno, aby nepreteklo bunku.
- `/dostupnost/` - hlavni Ads landing - mela trust radek "Ozve se vam clovek,
  ne automat" v barve inkoustu na tmavem subhero, tedy prakticky necitelny.
  Nove bila s ikonou v signalni zlute (`.subhero .trustline`).
- Prepinac e-mailu ve dvousloupcovem `.form-grid` zabiral jednu bunku a lamal
  se; nove pres celou sirku, zarovnany vlevo.

### AEO / GEO

- `llms.txt`: nova sekce "Key facts" - operator (Milan Terc, ICO, zastupce,
  ne operator site), oblast, telefon a kdy se vola, prubeh overeni, tri tarify
  s cenami, ze nejlevnejsi je 300 Kc s televizi a proc, symetricky upload,
  ze web nepublikuje procenta ani recenze, kam smi mirit Ads. Popisy stranek
  aktualizovane podle prohloubeneho obsahu, diakritika v nazvech ctvrti.
- `/poradna/` (343 -> 647 slov): answer-box "Jak vybrat internet v Ostrave ve
  trech krocich" + 4 FAQ; FAQPage pridana do stavajiciho @graph.
- Homepage Organization schema: `email`, `contactPoint` (telefon, e-mail,
  jazyk, pracovni dny) a `founder` Person "Milan Terc" s jobTitle bez znacky.
  Entita provozovatele je tak v Ads zone citelna strojove, konzistentne s
  /kontakt/ ("p. Terc") a /ochrana-udaju/ (cele jmeno, ICO).

### Sdileni odkazu (WhatsApp, Messenger, iMessage)

Vsech 10 og:image bylo WebP. Facebook s nim pracuje, WhatsApp a iMessage
nespolehlive - odkaz poslany zakaznikovi z terenu se tak casto zobrazi bez
nahledu. Vygenerovano 10 JPEG 1200x630 (`assets/og/`, 61-177 kB, sharp,
`fit: cover, position: attention`), og:image prepnuto na ne a doplneno
og:image:width/height/type na vsech strankach.

### Vykon

- Hero video (1,7 MB mp4) se stahovalo i na mobilu, ackoli LCP je poster.
  Nove jen od 880 px sirky a ne pri zapnutem Data Saver; overeno, ze na
  390 px se `<source>` nevklada a na 1366 px ano.
- Preload obou subsetu fontu Oswald (H1 v display fontu bez FOUT).

### Copy CTA

"Objednat" u tarifu (11 mist: homepage, /tarify/, PODA hub) otviral modal,
ktery je vyslovene nezavazny. Slovo slibovalo zavazek, ktery tam neni, a u
neoverene dostupnosti odrazovalo. Nove "Chci tento tarif"; modal "Nezavazna
poptavka / Chci tento tarif / Odeslat nezavaznou poptavku", mailto fallback
sladen. FAQ "Je odeslani zavazna objednavka? Ne." zustava - tam je slovo na
miste.

### Prohloubeny PODA stranky (znackovy cluster, priorita 1 v reportu)

| Stranka | Pred | Po | Dotazy (pozice) |
|---|---:|---:|---|
| `/poda-dostupnost/` | 353 | 1361 | poda dostupnost (10,3), poda pokryti (7,2) |
| `/poda-karvina/` | 372 | 1419 | poda karvina (12,4), poda karvina s diakritikou (12,1) |

Obe byly na hrane prvni strany s tenkym obsahem. Na /poda-dostupnost/ je jadrem, proc verejna mapa pokryti nestaci a co na adrese rozhoduje (typ domu, pripojka do budovy, rozvod, souhlas SVJ, technologie v ulici); na /poda-karvina/ popis casti mesta (Frystat, Nove Mesto, sidliste Raj / Mizerov / Hranice, Darkov, Stare Mesto) a co z typu zastavby plyne pro zavedeni optiky. FAQ 3 -> 10 na obou, schema 1:1. Nikde se netvrdi, ktera cast je pokryta.

Audit: 0 chyb, 0 varovani (poprve od zavedeni prahu tenkeho obsahu).
Cache token r25 -> r26. Sitemap lastmod u /poradna/, /poda-dostupnost/,
/poda-karvina/.

### Co zbyva majiteli (beze zmeny)

1. GTM ID do `<meta name="gtm-id">` (`docs/MERENI-A-ADS.md`).
2. Google Business Profile.
3. Overit `RESEND_API_KEY` ve Vercelu.
4. Google Ads az po 1 a 3.

## Implementovano 2026-09-18 - Mereni konverzi, konverzni vrstva a prohloubeni sesti stranek

Kontext: veskera dosavadni prace na webu byla SEO (dve vlny kanibalizace,
prohloubeni lokalit). Web pritom **nemeril nic** - `assets/main.js` pushoval
udalosti do `window.dataLayer`, ale GTM ani GA4 nebyly nainstalovany na zadne
ze 41 stranek. Bez mereni nelze spustit Google Ads (nema na cem optimalizovat)
ani zjistit, ktera stranka generuje poptavky. Web ma 15 kliku za 28 dni, coz
pri 10% konverzi vychazi na 1,5 leadu mesicne; organika sama tohle cislo v
rozumnem horizontu nezvedne, hlavni packa je Ads - a ta bez mereni nedava smysl.

### Mereni

- Novy `assets/analytics.js`: GTM loader rizeny `<meta name="gtm-id">`. Dokud je
  obsah prazdny, skript jen pripravi dataLayer a nic nestahuje, takze nasazeni
  je bezpecne i pred zalozenim kontejneru. Souhlasova lista se ze stejneho
  duvodu ukazuje jen tehdy, kdyz je ID vyplnene.
- Google Consent Mode v2, vychozi stav `denied`. Merici skripty se nenactou,
  dokud clovek neklikne na Souhlasim. Volba v `localStorage` na 6 mesicu.
- Devet udalosti: `lead_submit` (s `lead_type`, `tarif`, UTM), `lead_thank_you`,
  `phone_click` (s umistenim odkazu), `email_click`, `modal_open`, `form_start`,
  `form_email_opened`, `form_abandon` (s poctem vyplnenych poli),
  `mailto_fallback` (s duvodem).
- `mailto_fallback` je zaroven diagnostika: kdyz se objevuje, `/api/leads`
  lead neprijal (nejspis chybi `RESEND_API_KEY` ve Vercelu) a na mobilu takovy
  lead vetsinou nikdo nedokonci. Postup v `docs/MERENI-A-ADS.md`.

### Konverzni vrstva formularu

- Rozepsany formular prezije odchod ze stranky (`io-lead-draft-v1`, 7 dni).
  Souhlas se zpracovanim se zamerne neuklada - musi byt vzdy novy ukon.
- E-mail je nepovinny, proto nove schovany pod prepinacem: uzivatel vidi dve
  povinna pole misto tri.
- Telefon se kontroluje pri opusteni pole a normalizuje pred odeslanim.
- `/dekujeme/` prestala byt slepou ulickou (jediny odkaz zpet na homepage).
  Nove tri kroky "co bude nasledovat", telefon jako hlavni CTA a odkazy na
  nejctenejsi navody.

### Snippety podle dotazu

Prepsany title a description ctyr clanku poradny. Klicovy nalez: 
`/poradna/vysoky-ping-pri-hrani/` rankuje na dotaz "ping 29ms", coz je otazka
na HODNOTU, ale titulek mluvil o "vysokem pingu" - proto 95 zobrazeni a nula
kliku pri pozici 6,1. Novy titulek slibuje hodnoty, popisek je vyjmenuje.
Pozn. k ocekavani: pri pozici 9,3 vychazi ocekavany zisk na jednotky kliku
mesicne, ne na skokovou zmenu.

### Prohloubeny stranky

| Stranka | Pred | Po | Duvod |
|---|---:|---:|---|
| `/internet-ostrava-poruba/` | 439 | 1401 | 78 zobrazeni, pozice 21,2, komercni dotazy |
| `/internet-ostrava-vitkovice/` | 293 | 1103 | 41 zobrazeni, pozice 15,9 |
| `/internet-slezska-ostrava/` | 352 | 1052 | 54 zobrazeni, pozice 21,4 |
| `/tarify/` | 396 | 908 | "nejlevnejsi internet ostrava", pozice 34,9 |
| `/kontakt/` | 299 | 652 | nejtencí soubor v Ads zone |
| `/ochrana-udaju/` | 458 | 655 | sekce 8 musela popsat nove mereni |

U lokalit pribyly stavebni obvody a orientacni body, zavedeni v bytovem dome
vcetne souhlasu SVJ, prechod od poskytovatele a FAQ (Poruba 11, ostatni 8).
`/tarify/` nove odpovida na cenovy dotaz: nejnizsi cena z nabidky je 300 Kc a
balicek s televizi je levnejsi nez samostatny internet, protoze rozdil dela
rychlost. Zadny superlativ o trhu - odpovidame vlastni nabidkou.
`/kontakt/` dostal duveryhodnostni obsah, ktery zamerne NEcili na "internet
ostrava" (kanibalizaci resil commit c13d494).

FAQPage schema se nove generuje primo z viditelnych `<details>`, takze se s
obsahem nemuze rozejit.

Opraveno pri praci: nadpis mini-hubu na `/internet-slezska-ostrava/` z "Casti
Slezske Ostravy" na "Slezska Ostrava a okoli" - Michalkovice jsou samostatny
mestsky obvod, ne cast Slezske, a jejich vlastni breadcrumb vede pres
`/lokality/`. Karty ani odkazy nezmeneny.

Audit: 0 chyb, varovani 7 -> 3 (zbyva `/poda-dostupnost/`, `/poda-karvina/`,
`/poradna/`). Cache token r23 -> r24. Sitemap lastmod u 10 URL.

### Dalsi kroky podle ocekavaneho dopadu

1. **Vlozit GTM ID** (`docs/MERENI-A-ADS.md`) - bez toho vsechno vyse nemeri nic.
2. **Google Business Profile** - pro service-area business je map pack nad
   organickymi vysledky; stale neudelano.
3. **Overit `RESEND_API_KEY`** ve Vercelu, jinak kazdy lead pada do mailto.
4. **Google Ads** az po bodech 1 a 3.
5. Prohloubit `/poradna/`, `/poda-dostupnost/`, `/poda-karvina/`.

## Implementovano 2026-09-16 - Prohloubeni nezaindexovanych lokalit

Duvod: URL Inspection ukazala, ze osm lokalit vlny 1 ma verdikt "Objeveno - momentalne
neindexovano" a `/internet-hrabuvka/` dokonce "Google adresu URL nezna". Nezaindexovany
byl i rozcestnik `/lokality/`. Google ty stranky nasel pres sitemapu a rozhodl se je
do indexu nezaradit - to je jeho typicka reakce na tenky obsah. Cela investice do
dvanacti lokalit tim nevyrobila nic.

### Podklad: delka obsahu proti pozici

Na tomhle webu je korelace necekane cista. Kazda stranka nad 700 slov je na prvni strane
nebo tesne pod ni, kazda pod 500 je na druhe az treti:

| Stranka | Slov | Pozice |
|---|---:|---:|
| /poradna/vysoky-ping-pri-hrani/ | 714 | 6,1 |
| /poradna/dostupnost-optickeho-internetu-ostrava/ | 571 | 7,1 |
| /poradna/internet-vypadava-co-delat/ | 758 | 9,3 |
| /poda-internet-ostrava/ | 1406 | 13,9 |
| /internet-ostrava-vitkovice/ | 349 | 16,3 |
| /internet-ostrava-poruba/ | 493 | 22,0 |
| /internet-slezska-ostrava/ | 407 | 23,5 |

Neni to zelezny zakon (Marianske Hory maji 407 slov a pozici 9,6), ale poradna dokazuje,
ze hloubka na tomhle webu funguje.

### Implementovano

Osm lokalit prohloubeno ze 426-514 na 689-848 slov (mereno auditem):
hrabuvka, zabreh, vyskovice, hulvaky, svinov, trebovice, muglinov, michalkovice.

Kazda dostala:
- `.answer-box` s odpovedi na uvod, psanou pro danou cast zvlast,
- novou sekci "Co u vas v <casti> rozhoduje" - dva odstavce o tom, co v tamni zastavbe
  rozhoduje pri pripojeni (panelovy dum proti rodinnemu, kolonie, svazity teren,
  rozdelena zastavba u dopravniho uzlu),
- `.checklist` s peti body na miru typu zastavby,
- zaverecnou sekci k mistnimu specifiku,
- kontextove odkazy do poradny (2 az 3 na stranku), coz zaroven posiluje interni
  prolinkovani, ktere bylo u techto stranek slabe.

Rozcestnik `/lokality/` prohlouben z 515 na 900 slov. Byl to cisty seznam odkazu bez
vlastni hodnoty - presne to, co Google indexovat nechce. Doplnena answer-box, sekce
"Proc ctvrt nestaci a adresa ano", prehled ctyr typu ostravske zastavby s tim, co u
ktereho rozhoduje, a "Co si pripravit pred overenim". Ads zona, overeno 0 vyskytu
retezce "poda".

### Co se NEvymyslelo

Zadna nova mistopisna tvrzeni. Pridany obsah stavi vyhradne na charakteristikach
zastavby, ktere uz stranky uvadely (Sidlovec, dul Michal, zamecky park, prave brehy
Ostravice, dopravni uzel Svinov), a doplnuje k nim obecne platnou technickou a
procesni realitu pripojovani daneho typu domu. Zadna procenta pokryti, zadne terminy
instalace, zadne recenze, zadne superlativy.

### Dalsi na rade

`/poda-dostupnost/` ma 353 slov a 299 zobrazeni - nejhorsi pomer na webu.
Pak `/internet-ostrava-poruba/` (493 slov, 159 zobrazeni, poz. 22,0) a
`/internet-slezska-ostrava/` (407 slov, 94 zobrazeni, poz. 23,5).

Po nasazeni poslat vsech devet URL v Search Console pres Kontrola URL ->
Pozadat o indexovani.

## Implementovano 2026-09-14 - Hlubkovy vytah z GSC + druha vlna kanibalizace

Pridan `scripts/gsc-research.mjs`, ktery na rozdil od tydenniho sberu tahne celou
dostupnou historii a vsechny dimenze najednou. Prvni vytah (2026-07-07 az 2026-09-11,
67 dni s daty): 87 dotazu, 2197 zobrazeni, 45 kliku, prumerna pozice 16,0.

### Rozsah kanibalizace je vetsi, nez ukazovalo 28denni okno

| Dotaz | Pocet stranek | Zobrazeni |
|---|---:|---:|
| internet v ostrave | 6 | 111 |
| internet ostrava | 4 | 126 |
| internet ostrava poruba | 3 | 56 |
| internet podle adresy | 3 | 40 |
| internet ostrava zabreh | 3 | 17 |

### Implementovano

- **`/internet-ostrava-jih/`**: title mel "Hrabuvka, Zabreh, Dubina, Vyskovice",
  tedy narokoval si nazvy vlastnich mestskych casti. Google proto na dotaz
  `internet ostrava zabreh` (poz. 11,9, 13 zobrazeni) bral rodicovsky obvod misto
  `/internet-zabreh/`. Title i popisek ted mluvi o obvodu; casti zustavaji
  prolinkovane v obsahu (5 odkazu), jen uz o ne stranka nesoutezi v metadatech.
- **`/internet-zabreh/`**: title naopak nesl rodicovsky obvod ("PODA pripojeni
  Ostrava-Jih"). Ted vede vlastnim nazvem a mestem, tedy v tvaru dotazu.
- **`/tarify/`**: rankuje na `nejlevnejsi internet ostrava` (poz. 32,5, 25 zobrazeni),
  ale o cene nebylo v title ani popisku slovo. Doplnena konkretni castka "od 300 Kc
  za mesic" - fakt z cenniku, ne superlativ (publishing-rules superlativy zakazuji).
- `sitemap.xml` lastmod pro tri zmenene URL.

### Vedome neudelano

- **`/internet-slezska-ostrava/`**: na hlavni dotazy soutezi az z pozic 48-56, tedy
  zanedbatelne. Vlastni dotaz `internet slezke` ma na poz. 16,2 a 43 zobrazeni -
  tam ale nepomuze snippet, nybrz hlubsi obsah. Patri do prace na pozicich, ne sem.
  Slovo "Ostrava" z nazvu mestske casti odstranit nelze.
- **`/poradna/`**: 2 zobrazeni na poz. 55. Uprava by byla prace naprazdno.

### Poznamka k FAQ schematu

Google 7. 5. 2026 FAQ rich results zcela zrusil. Sladeni schematu s viditelnym obsahem
z 2026-09-03 bylo spravne z jinych duvodu (rozpor s viditelnym obsahem, doplneni
tenkych stranek), bohate vysledky ale neprinese. Dimenze `searchAppearance` to
potvrzuje - vraci prazdno.

### Poznamka ke klikum

45 kliku za celou historii je nafouknute cislo. Sedm z osmi kliku na `internet ostrava`
smerovalo na homepage z prumerne pozice 38,3, coz je 16% CTR tam, kde je realne kolem
0,1 %. Dalsich 19 kliku padlo v jednom cervencovem tydnu naraz. Realny organicky vykon
je spis kolem dvaceti kliku za devet tydnu; s tim cislem pracovat pri porovnavani.

## Implementovano 2026-09-11 - Kanibalizace hlavniho dotazu

Po pridani dimenze page+query do sberu dat (viz nize) slo poprve rict, ktera stranka
na jaky dotaz rankuje. Ukazalo to necekany nalez.

### Nalez

Na dva nejsilnejsi obecne dotazy webu rankovaly tri stranky zaroven:

| Dotaz | Homepage | /kontakt/ | /tarify/ |
|---|---:|---:|---:|
| internet ostrava | 37,3 | **26,4** | 60,9 |
| internet v ostrave | 30,4 | **19,4** | 60,8 |

Kontaktni stranka predbihala homepage o zhruba deset pozic. Duvod byl primo v jejim
kodu: mela H2 "Obchodni zastupce pro internet v Ostrave", tedy presnou shodu s dotazem,
a metapopis "pro overeni dostupnosti internetu v Ostrave". Vysledek: 83 zobrazeni,
nula kliku - clovek hleda "internet Ostrava", dostane stranku s telefonnim cislem.

### Co se NEudelalo a proc

Puvodni uvaha byla prohloubit homepage. Kontrola ukazala, ze homepage na ten dotaz
slaba neni - ma H2 "Internet v Ostrave zacina overenim presne adresy" (presna shoda)
a 35 zminek Ostravy v textu. Pridavat dalsi obsah by bylo keyword stuffing bez efektu.
Problem nebyl ve slabe homepage, ale v tom, ze ji prehlusovala vlastni kontaktni stranka.

### Implementovano

- `/kontakt/` zuzena na kontaktni temata: title "Kontakt - zastupce pro Ostravu |
  Telefon 777 425 230" (52 znaku, drive 26 a hlaseno jako prilis kratke), metapopis
  a og bez frazi o overovani dostupnosti, H2 "Obchodni zastupce pro internet v Ostrave"
  -> "Na koho se dostanete". Retezec "internet v Ostrave" uz na strance neni.
- `/poradna/internet-vypadava-co-delat/` doplnen title o wifi: rankuje na "proc vypadava
  wifi" (poz. 11) a "vypadek wifi" (poz. 30), ale slovo wifi v title nemela.
- `scripts/seo-report.mjs` deli stranky s nulovym CTR na dve sekce podle pozice.
  Drive hlasil vse jako "problem snippetu" bez ohledu na pozici, coz vedlo k zavery,
  ze u Poruby (poz. 22,5) a Slezske (poz. 24,8) staci prepsat snippet. Na treti strane
  vysledku ale stranku prakticky nikdo nevidi - tam je problem pozice, ne snippetu.

### Vedome neudelano

`/internet-marianske-hory/` (poz. 8,6) a `/poradna/vysoky-ping-pri-hrani/` (poz. 5,1)
maji nulove prokliky a dobrou pozici, ale GSC pro ne nevraci zadne dotazy - objem je
pod prahem anonymizace. Bez dat by prepis snippetu byl hadani, proto se odklada.

## Implementovano 2026-09-01 - SEO automatizace (mereni + prace)

Duvod: dosavadni cyklus byl cely rucni. GSC se vyhodnotilo jednou (export 2026-08-18), zonova
pojistka "0 vyskytu poda v Ads zone" se kontrolovala rucnim grepem a dalsi vyhodnoceni bylo
naplanovane jen jako veta v tomto dokumentu. Nahrazeno dvema vrstvami, popis v `docs/SEO-AUTOMATION.md`.

### Vrstva A - mereni (GitHub Actions, tydne v pondeli)

`.github/workflows/seo-monitor.yml` spousti:

- `scripts/seo-audit.mjs` - offline audit bez credentials: zonova pojistka, delky title a
  description v ZNACICH, duplicity, tenky obsah, validita JSON-LD, soulad FAQPage s viditelnym
  obsahem, graf internich odkazu a sirotci, parita sitemap/llms.txt, konzistence cache tokenu,
  canonical, noindex a chranene obchodni hodnoty z `data/seo/facts.json`.
- `scripts/gsc-report.mjs` - Search Console API bez npm zavislosti (RS256 JWT pres `node:crypto`).
  Dve 28denni obdobi, dimenze query/page/device zvlast (grupovani po query a page zaroven je
  podle kvot Google nejdrazsi) a URL Inspection pro vsech 39 URL ze sitemapy.
- `scripts/live-check.mjs` - HTTP kontrola produkce (stavove kody, canonical, odezva).
- `scripts/seo-report.mjs` - slozi cesky report do `reports/seo/YYYY-MM-DD.md` vcetne
  prioritizovaneho seznamu ukolu.

Data a reporty se commituji do repozitare, ale `.vercelignore` je vylucuje z deploye - dotazy
ze Search Console nemaji byt verejne na webu.

### Vrstva B - prace (Claude Routine, 1. a 15. v mesici)

Naplanovana session precte nejnovejsi report, provede nejvyse tri upravy a pushne na main -
ale jen kdyz `npm run check` i `npm run seo:audit` projdou bez chyby. Jinak otevre pull request.
Ceny, telefon, e-maily a pravni texty agent nemeni nikdy.

Rozdeleni na dve vrstvy ma technicky duvod: prostredi Claude Code nema odchozi pristup na
internet, GitHub Actions runner ano.

### Nalezy prvniho behu auditu

1. **Nekonzistentni cache token** (severity error): `?v=r17` na 6 mistech (hero video a poster
   v `index.html` a `poda-internet-ostrava/index.html`) proti `?v=r23` na 82 mistech.
2. **FAQPage schema neodpovida viditelnemu obsahu na 18 strankach.** U 12 lokalit vlny 1 jsou
   ve schematu dve otazky, ktere na strance vubec nejsou (napr. `/internet-zabreh/` ma ve
   schematu "Jak overim internet v Zabrehu?" a "Je Zabreh jedna technicka zona?", zatimco
   viditelne jsou tri uplne jine). Na homepage ma schema 3 otazky proti 4 viditelnym a treti
   se lisi ve formulaci. Google vyzaduje, aby obsah FAQ schematu byl na strance videt - tohle je
   kandidat na vysvetleni, proc vlna 1 za 3,5 tydne vyrobila jen ~5 zobrazeni.
3. 11 stranek pod 400 slov, z toho `/internet-ostrava-vitkovice/` (349) je cilova stranka dotazu.
4. `/ochrana-udaju/` chybi v `llms.txt`.

Zadny z nalezu nebyl v tomto kroku opraven - zmena zamerne pridava jen nastroje, aby prvni beh
automatu ukazal, ze audit chyta realne veci.

## Implementovano 2026-08-18 (2) - Vyzkum konkurence + 6 novych clanku

### Vyzkum konkurence

Konkurencni pole se deli na dve nespojite casti:

- **Znackove dotazy `poda *`** (tam rankujeme, poz. 5,5-20): poda.cz (oficialni), overdostupnost.cz a popri.cz (majitelove vlastni weby), **overit-dostupnost.online - novy nalez, jde o jineho obchodniho zastupce PODA (Jakub Rydl, ICO 76235084, tel. 607 086 800, rydl@poda.cz)**, internet-ostrava.online/poskytovatele/poda (koleguv portal, ~1200 slov, 6 tarifu PODA, lead formular) a firmy.cz. Sedm webu na cluster s ~130 zobrazenimi mesicne.
- **Obecne dotazy `internet Ostrava`** (poz. 28-41): srovnavace rychlost.cz, porovnejsito.cz, kalkulator.cz, dsl.cz, pripojto.cz + narodni ISP (Vodafone, O2, Nordic Telecom, nej.cz, ERI) + 23 lokalnich ISP. **Zaver: prvni pozice na `internet Ostrava` neni v dohlednu dosazitelna, energii smerovat na dlouhy chvost.**

Koleguv portal internet-ostrava.online ma ~97 URL ve trech vrstvach: 23 lokalit po 3500-4000 slovech, 23 profilu poskytovatelu a 23 clanku poradny v 5 kategoriich. Pouziva data CTU jako signal duveryhodnosti. Slabiny beze zmeny: zadny telefon, zadna konkretni osoba, zadne realne ceny, procenta pokryti bez doloziteľneho zdroje.

**Profily cizich poskytovatelu nekopirovat** - rozhodnuti z 2026-07-13 ("falesna nezavislost") plati dal a vyzkum ho potvrdil.

### NAP nekonzistence napric majitelovymi weby (nalez k reseni mimo repo)

| Web | Telefon | ICO | Popis |
|---|---|---|---|
| internetostrava.cz | 777 425 230 | 75546230 | Milan Terc |
| overdostupnost.cz | 730 431 313 | - | "nezavisly obchodni zastupce PODA a.s." |
| popri.cz | 730 431 313 | **75456230** | "Popri.cz - Autorizovany partner PODA" |

Tri problemy: dve ruzna telefonni cisla pro jednu osobu; ICO na popri.cz ma prehozene cislice oproti ARES (75546230); spojeni "nezavisly" + "obchodni zastupce PODA" si protireci a je v rozporu s [[commission-disclosure]]. Lokalni hodnoceni a overeni Google Business Profile stoji na konzistentnim NAP - tohle je nutne spravit **pred** zalozenim GBP. Kanibalizace mezi weby se tim neresi, to je vedome rozhodnuti majitele.

### Technika - overeno merenim na produkci

TTFB 31 ms, nacteni dokonceno 1197 ms, 271 KB prenesenych dat, 10 pozadavku. Rychlost ani technicke SEO web nebrzdi; do teto oblasti dalsi praci neinvestovat.

### Implementovano - 6 novych clanku

Nova kategorie poradny "Kdyz neco nefunguje" - u konkurenta 5 clanku, u nas dosud nula. Podklad z GSC: dlouhe otazkove dotazy nam funguji (napr. "ktera internetova sit funguje nejstabilneji pri bource nebo vichrici?" poz. 8,5).

Ads zona (0 vyskytu retezce "poda", overeno):

- `/poradna/internet-vypadava-co-delat/` (763 slov)
- `/poradna/pomaly-internet-vecer/` (754 slov)
- `/poradna/vysoky-ping-pri-hrani/` (721 slov)
- `/poradna/slaba-wifi-v-panelaku/` (717 slov)
- `/poradna/problem-u-poskytovatele-nebo-doma/` (711 slov)

PODA SEO zona:

- `/poda-kdy-nedava-smysl/` (819 slov) - poctivy vycet peti situaci, kdy se pripojeni nevyplati, vcetne otevreneho priznani provize. Diferenciace vuci anonymni konkurenci; zadny konkurencni web takovy obsah nema. Umisteno do PODA zony, protoze obsahuje znacku - do `/poradna/` patrit nemuze.

Kazdy clanek: answer-box, `.compare-table` nebo `.checklist`, 4-5 FAQ, Article + FAQPage + BreadcrumbList schema (FAQ schema sladena 1:1 s viditelnym obsahem), aside lead formular s vlastni poznamkou, kontextove interni odkazy.

Dale: hub `/poradna/` rozsiren na 10 karet ve dvou sekcich (ItemList schema 5 -> 10, upraveny lead i description), `/poda-internet-ostrava/` doplnen o odkaz na novy clanek v textu i v aside, `sitemap.xml` +6 URL (celkem 39), `llms.txt` +6 zaznamu.

Overeno: `npm run check` prochazi, 0 vyskytu "poda" v Ads zone vcetne vsech 10 clanku poradny, 45 JSON-LD bloku validnich, bez preteceni na desktopu i mobilu.

### Dalsi kroky

1. Sjednotit telefon a opravit ICO na popri.cz, odstranit "nezavisly" u zastupce (mimo tento repozitar).
2. Google Business Profile + realne recenze od zakazniku + zapis na Firmy.cz.
3. Prohloubit `/internet-ostrava-poruba/` - ~90 zobrazeni porubskeho zameru, 0 kliku.
4. Vytahnout osobu zastupce vys na lokalni stranky (fotka, jmeno, ICO) - koleguv portal je anonymni, to je nase vyhoda.
5. Znovu vyhodnotit GSC cca 2026-09-15.

## Vyhodnoceni Search Console 2026-08-18 + prvni optimalizace podle dat

Prvni vyhodnoceni realnych dat (export GSC z 2026-08-18, typ Web, obdobi 2026-07-07 az 2026-08-16, tj. 41 dni).

### Namerena data

- Celkem 30 kliku, ~880 zobrazeni, CTR ~3,3 %, prumerna pozice 20,7. Cesko: 28 kliku / 812 zobrazeni.
- Mobil 26 kliku / 466 zobrazeni (CTR 5,58 %, poz. 21,3), desktop 4 kliky / 410 zobrazeni (CTR 0,98 %, poz. 19,1). Desktop rankuje lepe a konvertuje 5,7x hure.
- 12 z 33 URL v sitemape neziskalo ani jedno zobrazeni: `/lokality/`, 8 lokalnich stranek vlny 1 (hrabuvka, zabreh, vyskovice, hulvaky, svinov, trebovice, muglinov, michalkovice), 2 clanky poradny (home-office, caste-otazky) a `/ochrana-udaju/`.

### Hlavni zjisteni

1. **Rankujeme na znacce, ne na objemu.** Znackove dotazy: `poda mapa pokryti` poz. 5,5; `poda internet ostrava` 7,5; `poda dostupnost` 10,3; `poda karvina` 12,7; `poda internet` 18,9; `poda ostrava` 20,1. Obecne lokalni dotazy: `internet ostrava` poz. 40,6; `internet v ostrave` 28,3; `internet poruba` 26,9; `internet ostrava poruba` 32,1; `nejlevnejsi internet ostrava` 38,3. PODA SEO zona funguje, neutralni Ads zona organicky ne (`/tarify/` poz. 43,1).
2. **Cluster "podle adresy" byl nevyuzity.** ~50 zobrazeni napric variantami (`internet podle adresy` 15, `dostupnost internetu podle adresy` 15, `poskytovatele internetu podle adresy` 8, `overeni dostupnosti internetu` 8 a dalsi) na pozicich 30-63 - pritom jde o claim, na kterem stoji cely web. `/dostupnost/` mela pritom jen 226 slov.
3. **Vlna 1 lokalit je neviditelna.** 12 stranek publikovanych 2026-07-24 vyrobilo za 3,5 tydne ~5 zobrazeni.
4. **Problem s CTR je oddeleny od problemu s pozici.** `/poradna/dostupnost-optickeho-internetu-ostrava/` na poz. 7,2 ma 26 zobrazeni a 0 kliku.
5. Kliky se koncentruji do 9.-12. 7. (19 z 30) s CTR 13-26 % na pozici 21-28, coz je organicky nedosazitelne - pravdepodobne vlastni nebo preposlane kliky. Drivejsi baseline "24 kliku" je tim nafouknuty; realne organicke CTR je spis 1-3 %.

### Implementovano 2026-08-18

- **Meta delky:** zkraceny 4 titulky nad 60 znaku (`/internet-belsky-les/`, `/internet-muglinov/`, 2 clanky poradny) a 2 description nad 160 znaku (`/lokality/`, `/poradna/`). Pozn. k mereni: pocitat ZNAKY, ne bajty - `${#var}` v bashi vraci bajty a ceska diakritika ma v UTF-8 2 bajty, coz vysledek nafoukne zhruba 1,3x a vyrobi falesne poplachy.
- **Prohloubena `/dostupnost/`** z 226 na 1023 slov, cilena na cluster "podle adresy" (Ads zona, overeno 0 vyskytu retezce "poda"). Nove sekce: answer-box, "Proc se dostupnost overuje podle adresy, ne podle ctvrti", "Co na konkretni adrese rozhoduje" (checklist: typ domu, pripojka, rozvod, souhlas SVJ, technologie v ulici), "Proc obecne mapy pokryti nestaci", "Co si pripravit pred overenim", "Jake tarify se na adrese overuji" (3 neutralni tarify s cenami + odkaz na `/tarify/`), "Dostupnost podle mestske casti Ostravy". FAQ rozsirena z 2 na 8 otazek, schema doplneno o Service + BreadcrumbList a FAQPage rozsirena na 8. Zadna procenta pokryti, zadne superlativy, vsude veta o overeni podle presne adresy.
- **Interni prolinkovani:** `/dostupnost/` nove odkazuje kontextove (v textu, ne jen v navigaci) na `/lokality/`, `/tarify/`, `/kontakt/` a 4 clanky poradny. Merene prichozi odkazy: `/poradna/dostupnost-optickeho-internetu-ostrava/` a `/poradna/caste-otazky-pred-zmenou-poskytovatele/` 1 -> 2, `/poradna/optika-vs-bezdratovy-internet/` a `/poradna/jaka-rychlost-internetu-pro-domacnost/` 3 -> 4. Pozn.: `/lokality/` orphan nebyl (33 prichozich odkazu, ale vsechny z navigace) - jeho nulova zobrazeni maji jinou pricinu; kontextovy odkaz mu prida relevanci, ne novou odkazujici stranku. Footer sloupec "Informace" doplnen o Lokality.
- **Snippety 5 stranek s dobrou pozici a nulovym CTR:** `/poradna/dostupnost-optickeho-internetu-ostrava/` (poz. 7,2), `/internet-marianske-hory/` (10,3 - title prepsan z "... | Overeni" na znackovy vzor), `/poda-karvina/` (11,3), `/internet-ostrava-poruba/` (22,7 a 83 zobrazeni, nejvice na webu - title prepsan na "PODA internet Ostrava-Poruba | Dostupnost podle adresy"), `/internet-slezska-ostrava/` (25,7). Vsude doplnena konkretni pobidka konzistentni se zbytkem webu (nezavazne / do 30 minut).
- **Prohlouben hub `/poda-internet-ostrava/`** z 630 na 1374 slov - stranka s 170 zobrazenimi a 13 kliky, tj. 43 % veskereho provozu webu (poz. 16,7). Nove sekce: answer-box, "Co PODA v Ostrave nabizi" (checklist), "PODA pokryti v Ostrave: proc mapa nestaci" (cili na `poda pokryti` poz. 12,7 a `poda mapa pokryti` poz. 5,5), "Internet PODA s televizi" (`poda tv internet`), "PODA v jednotlivych castech Ostravy" (odkazy na 6 lokalnich stranek + `/lokality/` + `/poda-karvina/`), "Co resi obchodni zastupce a co primo PODA" (`.compare-table` s delbou roli - cili na `poda klientska zona` a zaroven posiluje disclosure). FAQ z 3 na 9 otazek, `FAQPage` schema sladena 1:1 s viditelnym obsahem (9/9). Kotva `#tarify` na sekci tarifu, aside odkazy rozsirene o Porubu, Ostravu-Jih a `/lokality/`.
- `sitemap.xml`: lastmod 2026-08-18 pro 12 zmenenych URL. Cache token nebumpovan - CSS ani JS se nemenily.

### Rozhodnuto

- **Vlna 2 lokalit se odklada**, dokud vlna 1 nezacne generovat zobrazeni. 12 tenkych stranek = ~5 zobrazeni za 3,5 tydne; dalsich 14 stranek stejneho typu by riziko doorway hodnoceni jen zvysilo, aniz by pribyl provoz.

### Dalsi kroky podle ocekavaneho dopadu

1. Overit v GSC > Indexovani stranek, zda je 12 URL s nulovymi zobrazenimi vubec zaindexovanych.
2. Prohloubit `/internet-ostrava-poruba/` - ~90 zobrazeni porubskeho zameru napric dotazy, 0 kliku. Latka kvality: konkurencni stranka ma ~3500 slov, konkretni ulice a orientacni body, 11 FAQ a ceny.
3. Zbyle 4 lokality ze seznamu: Slezska Ostrava, Ostrava-Jih, Vitkovice, Marianske Hory.
4. Google Business Profile (Milan Terc, ICO 75546230, service-area business; nazev NESMI obsahovat "PODA" - neni to PODA a.s.) + zapis na Firmy.cz kvuli Seznamu.
5. Po nasazeni poslat `/dostupnost/`, `/poda-internet-ostrava/` a upravene snippety do GSC > Kontrola URL > Pozadat o indexovani.
6. Znovu vyhodnotit po 28 dnech, tj. cca 2026-09-15.

## Implementovano 2026-07-24 - Plne pokryti mestskych casti + hub /lokality/ (vlna 1)

Kontext: majitel rozhodl o plnem pokryti mestskych casti Ostravy vlastnimi URL (vice nez konkurent, ktery ma 23 lokalit). Tim se **revidovalo puvodni rozhodnuti** z 2026-07-13 (r. "Vedome NEimplementovano: 23 lokalit / doorway riziko"). Doorway riziko se misto vynechani lokalit **mitiguje kvalitou**: kazda stranka ma unikatni obsah o typu zastavby dane casti, zadna vymyslena procenta pokryti ani recenze, vzdy veta o overeni podle presne adresy. Publikace ve dvou vlnach (prirozenejsi rust indexu).

Implementovano (vlna 1):

- Novy rozcestnik `/lokality/` (PODA-neutralni, nav i paticka jako homepage) - 6 foto-karet hlavnich pruvodcu + skupiny casti podle oblasti (`.loc-grid`), CollectionPage + ItemList + BreadcrumbList schema.
- 12 novych lokalnich stranek s vlastnim obsahem o zastavbe: `/internet-hrabuvka/`, `/internet-zabreh/`, `/internet-ostrava-dubina/`, `/internet-vyskovice/`, `/internet-belsky-les/` (casti Jihu), `/internet-ostrava-privoz/` (Moravska Ostrava), `/internet-hulvaky/` (Marianske Hory), `/internet-svinov/`, `/internet-pustkovec/`, `/internet-trebovice/`, `/internet-muglinov/` (Slezska), `/internet-michalkovice/`. Kazda: @graph (Service + FAQPage + BreadcrumbList, u casti 3-urovnovy breadcrumb k rodicovskemu obvodu), subhero bez fotky, formular s poznamkou `Lokalita: X`.
- Mini-huby "Casti obvodu" na strankach Ostrava-Jih (5 casti), Slezska Ostrava (Muglinov, Michalkovice), Marianske Hory (Hulvaky), Moravska Ostrava (Privoz).
- Navigace: polozka "Lokality" prepnuta z kotvy `/#lokality` na `/lokality/` ve vsech strankach; homepage sekce #lokality doplnena o CTA "Vsechny lokality Ostravy". Jednotny footer sloupec "Lokality" (Vsechny lokality + rodic/sousede).
- CSS: `.loc-grid`, `.loc-card`, `.loc-group` v redesign.css; cache bump `?v=r22 -> r23` ve vsech HTML.
- `vercel.json`: odstraneny redirecty `/internet-hrabuvka` a `/internet-zabreh` (jiz kanonicke stranky), pridany aliasy `/internet-privoz`, `/internet-dubina`.
- `sitemap.xml` +13 URL (hub 0.8, casti 0.7), `llms.txt` + sekce "Local pages by district" a prepis aliasu.

Vlna 2 (planovano): mensi obvody a RD zastavba - Martinov, Krasne Pole, Plesna, Polanka nad Odrou, Stara/Nova Bela, Proskovice, Hrabova, Radvanice a Bartovice, Kuncicky, Hermanice, Petrkovice, Hostalkovice, Lhotka, Nova Ves. Doplnit karty do `/lokality/` a mini-hubu Slezske. Bez CSS/nav zmen.

## Implementovano 2026-07-13 - Poradna + reakce na konkurenta internet-ostrava.online

Kontext: kolega/konkurent spustil `internet-ostrava.online` - "nezavisly pruvodce" s 97 URL (23 lokalit, poradna, sekce poskytovatelu vcetne PODA stranky s orientacnimi tarify, procenta pokryti). Jeho slabiny: zadny telefon/e-mail, zadna realna osoba, zadne realne ceny, pravdepodobne vymyslena procenta a recenze, relativni canonical, chybi FAQ/Service schema. Pouziva shodny URL vzor lokalit (`/internet-ostrava-poruba`).

Implementovano (vse v Ads zone bez retezce "poda", krome Person schema na PODA hubu):

- Nova sekce `/poradna/` (hub s ItemList schema) + 5 clanku z puvodniho backlogu:
  `/poradna/dostupnost-optickeho-internetu-ostrava/`, `/poradna/optika-vs-bezdratovy-internet/`, `/poradna/internet-pro-home-office-ostrava/`, `/poradna/jaka-rychlost-internetu-pro-domacnost/`, `/poradna/caste-otazky-pred-zmenou-poskytovatele/`.
  Kazdy clanek: answer-first blok pod H1 (`.answer-box`), porovnavaci tabulka (`.compare-table`), Article + FAQPage + BreadcrumbList schema, interni odkazy, aside lead formular.
- Navigace: polozka "Poradna" ve vsech 16 strankach (nav i paticka obou zon).
- Autenticita (diferenciace vuci anonymnimu konkurentovi): `/kontakt/` blok "Kdo se vam ozve a jak to probiha", homepage a `/dostupnost/` kroky doplneny o "mistni zastupce, ne call centrum", `/poda-internet-ostrava/` Person schema (Milan Terc, autorizovany obchodni zastupce).
- 6 lokalnich stranek: doplnen unikatni odstavec o typu zastavby (sorela Poruba, panelove sidliste Jih, cinzaky Marianske Hory, centrum Moravska Ostrava, cihlova kolonie Vitkovice, rozptylena zastavba Slezska). Zadna procenta pokryti.
- CSS: `.answer-box`, `.table-scroll`, `.compare-table` v redesign.css; cache bump `?v=r21 -> r22` ve vsech HTML.
- `sitemap.xml` +6 URL, `llms.txt` + sekce Advice hub.

Vedome NEimplementovano: kopie konkurentovych procent pokryti a recenzi (publishing-rules), 23 lokalit (doorway riziko), sekce cizich poskytovatelu (falesna nezavislost).

## Implementovano 2026-06-03 - SEO/GEO doplneni

- Doplneny kratke odpovedove bloky pro hlavni dotazy `internet Ostrava`, `PODA internet Ostrava`, `PODA Poruba` a lokalni stranky.
- Doplneno BreadcrumbList schema na lokalni stranky bez breadcrumb structured data.
- Pridany kanonicke Vercel redirecty pro kratke aliasy misto tvorby duplicitnich keyword stranek.
- Aktualizovan `sitemap.xml` pro upravene lokalni stranky a `llms.txt` s poznamkou o alias presmerovanich.
