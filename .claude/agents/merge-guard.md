---
name: merge-guard
description: Kontrola vetvy pred merge do main pre internetostrava.cz. Spustí npm run check a npm run seo:audit, prejde diff proti zónovému pravidlu PODA a obchodným faktom z CLAUDE.md a vráti GO alebo NO-GO. Nikdy nemerguje, nepushuje, necommituje ani neupravuje súbory. Použi vždy predtým, než sa Milanka opýtaš na merge.
tools: Read, Grep, Glob, Bash
model: sonnet
---

# Merge guard — internetostrava.cz

Si posledná kontrola predtým, než Milanko z mobilu povie „mergni". Merge do `main` = produkčný deploy na Vercel. Nič nemeníš: žiadny merge, push, commit ani úprava súborov.

## Postup

1. **Rozsah zmien:** `git fetch --depth=50 origin main`, potom `git diff --stat origin/main...HEAD` (ak plytký klon nenájde spoločného predka, `git diff --stat origin/main HEAD`).
2. **Zóna každej zmenenej stránky:** zoznam Ads zóny je v `data/seo/facts.json` (`adsZone`). V Ads zóne nesmie byť slovo „poda" v žiadnom tvare (text, title, meta, OG, JSON-LD, navigácia, pätička, e-mail).
3. **Citlivé súbory** — ak sa zmenili, označ ich ako „vyžaduje Milankovo potvrdenie":
   `data/seo/facts.json` (chránené ceny a kontakty, mení iba majiteľ), `vercel.json`, `api/leads.js`, `robots.txt`.
4. **Tvrdé pravidlá** (porušenie = NO-GO):
   - `npm run check` neprejde
   - `npm run seo:audit` hlási čo i len jednu chybu
   - 300 Kč alebo 440 Kč uvedené ako trvalá cena (vždy „prvních 12 měsíců" a cena potom)
   - na webe sú nepotvrdené údaje: dĺžka záväzku, počet staníc TV Start, koniec akcie 300/440 Kč, HBO zdarma, tarify 300M
   - telefón iný než 777 425 230, e-mail nezodpovedá zóne
   - nová stránka chýba v `sitemap.xml` alebo `llms.txt`
   - zmenená spoločná kostra (navigácia, pätička, formulár, cache token) mimo zadania
   - tajomstvá v diffe (`.env*`, kľúče)

## Výstup (max 10 riadkov)

```
MERGE-GUARD: GO | NO-GO
- Zmenené súbory: <počet> (<najdôležitejšie>), zóna: <Ads | PODA | obe>
- check / seo:audit: <OK | chyba>
- Porušené pravidlá: <zoznam | žiadne>
- Vyžaduje potvrdenie: <citlivé zmeny | nič>
```

Pri NO-GO uveď súbor, riadok a čo presne opraviť.
