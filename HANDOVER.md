# Bjorn Finance: overdracht

> **Naam vanaf 28/11/2026: Aurum** (deel van het ecosysteem Magnum Opus). Zichtbaar in titel, beginscherm en merk; map, webadres, database en back-up-sleutels heten nog Be finance.

Stand: 24 december 2026, app-versie **v110**. Geschiedenis per versie: [LOGBOEK.md](LOGBOEK.md). Dit document is voor een nieuwe Claude-sessie zonder voorkennis.

> Let op: deze repo is **publiek** en GitHub Pages serveert ook dit bestand. Zet hier nooit bedragen, rekeningnummers, wachtwoorden of sleutels.

---

## 1. Naam en doel
**Bjorn Finance** is Bjorns persoonlijke financiën-app, een PWA voor iPhone en laptop. Hij houdt er zijn inkomsten, uitgaven, spaarpotjes, balans en vermogen in bij.
Het dashboard toont per maand wat er binnenkwam, wat eruit ging en wat er overbleef. De prognose rekent uit wanneer elk spaarpotje vol is.
Sinds kort is er een losstaand onderdeel **Sales**, voor het kopen en doorverkopen van spullen.
Doel op termijn: samen met zijn vriendin grip houden op het huishouden. Ze komt bij hem wonen.

- Live: https://byornn1993.github.io/Bjorn-finance/
- Repo: https://github.com/Byornn1993/Bjorn-finance (branch `main`, publiek)
- Eigenaar: Bjorn (nl-BE, geen programmeur)

## 2. Huidige status

**Laatste stand (24/12):** v110 lokaal gecommit (Transacties: ook zoeken op bedrag). Daarvoor v109 (23/12) (alles vanaf de loondag telt voor de volgende maand, zie §8). Daarvoor v108 (leningen op Balans dalen vanzelf, zie §8). Daarvoor v107 (correcties na controle van alle berekeningen, zie LOGBOEK). Daarvoor v106 lokaal gecommit (Samen: verdeling in het boekingsformulier netter, één regel per persoon). Daarvoor: v105 lokaal gecommit (loon staat bij de maand van de loonstrook en telt voor het budget de maand erna; zie §8). Daarvoor v104 lokaal gecommit (Delen heet nu Samen; zijbalk in nieuwe volgorde met Abonnementen; Meer op de laptop zonder de pagina's die al in de zijbalk staan). Daarvoor v103 (nieuwe pagina Delen: gedeelde uitgaven per groep, zoals Tricount, los van de rest). **Daarvoor (20/12):** v102 lokaal gecommit (opstartscherm zonder slogan en nog maar 1x per dag, zoals de andere apps). Daarvoor v101 lokaal gecommit (design- en unslop-controle: geen streepjes meer in Prognose en Transacties, één gouden bedrag op het dashboard, grafieklabels overal 11px). Daarvoor v100 lokaal gecommit (unslop-ronde: één gouden bedrag per scherm, Balans-bedragen als € 1.234,56, jaartabel zonder streepjes). v99 (anti-AI-ronde: transacties als rijen met kleurbolletje, minder goud). v98 (rij Totaal inkomsten in het jaaroverzicht heet nu Totaal). v97: (potjes in volgorde Safety, Huisvader, Fun; Onderhoudspotje heet nu Huisvaderpotje). v96: panelen een tintje voller; v95: achtergrond zachter. v93: hoogtelijnen-achtergrond zoals Ordo. v92: netto spaarpercentage naast het bruto. v91 live (Jaaroverzicht: rij onder de muis of aangetikte rij licht goud). v90: Unslop-ronde. v89 live (prognose rekent met netto stortingen; nog op iPhone/laptop te bekijken). Op 7/12 is de git-geschiedenis herschreven om bedragen te wissen (alle commitcodes van vóór 7/12 zijn veranderd; lokaal back-uptakje `backup-voor-opkuis-2026-12-07` met de oude geschiedenis, niet pushen). Opstartscherm 3x per dag (v88) door Bjorn goed bevonden; sinds v102 (20/12) 1x per dag. Volgende vaste momenten: midmaandreview 10/12, maandgesprek + jaarsamenvatting 2026 op 25/12. Wat er per versie veranderde: [LOGBOEK.md](LOGBOEK.md).

**Werkt (live):**
- Aanmelden met e-mail en wachtwoord. Nieuwe accounts aanmaken staat uit.
- **Dashboard**:
  - een maandkaart "in één oogopslag" (Binnen / Uit / Over);
  - KPI-vakjes: Vrije cashflow, Leven, Gespaard & belegd, Saldo, Vermogen;
  - blokken: Categorieën, Potjes, Abonnementen.
  
  De vakjes en blokken zijn te verplaatsen via "Dashboard indelen".
- Meldingen: op de 25ste een banner om de vaste lasten te kopiëren, en na 30 dagen een herinnering om een back-up te maken.
- **Transacties**:
  - standaard de lopende maand, met een periodekeuze, filters en zoeken op naam, categorie, notitie of bedrag (`amountSearch`, v110); staan er buiten de gekozen periode ook treffers, dan verschijnt een knop om alles te tonen;
  - snelle categorie-chips;
  - "Meer details" (potje, notitie, bonnetje);
  - verwijderen kan 6 seconden lang ongedaan gemaakt worden.
- **Jaaroverzicht**, **Spaarpotjes** met daaronder de **Prognose** per maand, **Balans**, **Abonnementen**.
- **Sales** (v50–v52):
  - artikels met aankoopprijs per stuk en aantal;
  - de vinkjes In voorraad en Te koop (allebei tegelijk kan);
  - "Verkoop registreren": de voorraad daalt vanzelf;
  - een verpakkingsprijs uit bulkaankoop;
  - Omzet, Kosten, Winst en marge per periode en per platform.
- **Samen** (v103, tot v104 "Delen"; adres `#delen`): groepen met gedeelde uitgaven, inkomsten en terugbetalingen; gelijk of ongelijk verdeeld; saldo per persoon en het kleinste aantal terugbetalingen (greedy debt simplification). Los van de rest, zoals Sales.
- **Zijbalk** (laptop, v104): Dashboard, Transacties, Jaaroverzicht, Abonnementen, Spaarpotjes, Samen, Balans, Sales, Meer. Op de laptop toont Meer alleen de acties (Dashboard indelen, back-up, bedragen verbergen, wachtwoord, afmelden).
- **Meer**-menu (gsm): Sales, Samen, Abonnementen, Balans, Dashboard indelen, Back-up maken/terugzetten, Thema, Bedragen verbergen, Wachtwoord wijzigen, Afmelden.
- Thema donker/licht, offline werken (cache + outbox), werkt op de iPhone als app op het beginscherm.
- **Maandlogboek** (map `logboek/`, alleen lokaal) met een geplande taak elke 25ste om 19:00 (zie §10), en sinds 23 november 2026 een **midmaandreview** elke 10de om 18:31 (geplande taak "Midmaandreview Bjorn Finance", een Claude-taak die deze computer nodig heeft; inhoud in `logboek/LEES MIJ.md`). Alleen lezen, niets wijzigen in de app.

**Half af / open:**
- De gebruiksaanwijzing (Claude Doc) is bijgewerkt tot en met v80 (2/12: opstartscherm per seizoen, potloodje en indeling-icoon in het Jaaroverzicht; de export in `documenten/` is nog die van v75). Daarvoor t.e.m. v75 (30/11): naam Aurum, opstartscherm/skelet, glazen menu, Meer-menu, themaknop, terugbetalingen, optimistisch opslaan + Bewaard-vinkje, verwijderen met streep, maand onthouden + Deze maand, Dashboard/Spaarpotjes indelen met 🗑, rekenregels v62 (potjesgeld geen inkomen), Vrije cashflow v53. Export (docx + pdf) overschreven in `documenten/`.
- Het logboek van november 2026 is definitief (maandgesprek 25/11).

**Import januari–augustus 2026 (25/11/2026):** 885 transacties uit het Argenta-jaaruittreksel (`documenten/Rekeninguittreksels_…2026 het hele jaar.pdf`), alle met id `imp26…` en notitie "import bankuittreksel". Regels: loon telt voor de maand erna (op de 1ste; sinds v105 staat het loon op de ontvangstdag en schuift de app het zelf een maand op); alles na de loondag gaat ook naar de 1ste van de volgende maand; januari kreeg de vaste lasten van februari als "geschat" (het uittreksel begint pas op 7/1). Payconiq, collega's en andere terugstortingen = terugbetaling. Nalijst: `documenten/Nalijst 2026 januari-augustus.xlsx`; scripts en data: `werkbestanden/import2026-*`. Ongedaan maken: `delete from items where soort='tx' and id like 'imp26%'` (alleen met Bjorns akkoord). Januari en de categorieën zijn bij benadering; vanaf september zijn de cijfers nauwkeurig.

**Voorgesteld, nog niet gekozen:**
- een potje "Onvoorzien";
- afspraken voor het samenwonen (kosten verdelen).

**Opgelost in v89 (5/12, akkoord Bjorn):** de Prognose trok in de lopende maand alleen de stortingen naar potjes af, niet de opnames. Nu gaat het **netto** gestorte bedrag af (stortingen min opnames, nooit minder dan 0). `forecast()`: `tot - Math.max(0, echt)`.

**Bewust afgewezen:** automatische update-knop, Excel-export (geschrapt in v46), het voorstel "L1" uit de analyse.

## 3. Mappenstructuur
```
Be finance/
├─ index.html              De hele app: HTML, CSS en JavaScript in één bestand (~186 KB)
├─ sw.js                   Service worker (offline cache). Constante CACHE = 'bjorn-finance-vNN'
├─ supabase.js             Supabase JS-client v2 (gebundeld, lokaal, geen CDN)
├─ manifest.webmanifest    PWA-manifest (naam, kleuren, iconen)
├─ favicon.png, apple-touch-icon.png, icon-192.png, icon-512.png, icon-maskable-512.png
├─ HANDOVER.md, CLAUDE.md  Dit document en de werkafspraken
├─ .gitignore              Houdt alles hieronder uit git
├─ bjorn-finance-export-*.json   Back-up met echte gegevens  (NIET in git)
├─ logboek/                Maandverslagen + LEES MIJ.md     (NIET in git)
├─ documenten/             Gebruiksaanwijzing en verslag (PDF/DOCX), afbeeldingen/logo's (NIET in git)
├─ prompts/                Prompts: huisstijl, kleurenpalet, huishouden, sales (NIET in git)
└─ werkbestanden/          Back-ups index.vNN.bak.html, node-scripts per wijziging, oude iconen (NIET in git)
```

## 4. Technologie
- Geen framework en geen build-stap. Alles zit in één statisch `index.html` (vanilla JavaScript, ES2020+, CSS met custom properties), met een eigen eenvoudige router via de hash (`#dashboard`, `#transacties`, `#sales`, …).
- **Supabase** (Auth + Postgres + Storage) via `supabase.js`, de gebundelde `@supabase/supabase-js` v2.
- Lettertype Inter via Google Fonts.
- Hosting op **GitHub Pages**, direct vanaf `main`.
- Hulpmiddelen: git (autocrlf=true, de bestanden zijn CRLF) en Node voor de eenmalige wijzigscripts en de syntaxcontrole.

## 5. Starten, testen en uitrollen
**Lokaal bekijken:** open https://byornn1993.github.io/Bjorn-finance/ en meld aan. Lokaal openen met `file://` werkt niet goed (service worker, login).

**Wijzigen:**
1. `git fetch` en `git status`. Kijk op github.com/Byornn1993/Bjorn-finance/commits/main of er commits van elders zijn, en neem die eerst mee (`git pull`).
2. Maak een back-up: `cp index.html werkbestanden/index.vNN.bak.html`.
3. Pas `index.html` aan, met Edit of een node-script in `werkbestanden/`. Normaliseer eerst met `.replace(/\r\n/g,'\n')`.
4. Controleer de syntax:
   `node -e "const h=require('fs').readFileSync('index.html','utf8');[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]))"`
5. Verhoog `CACHE` in `sw.js` (bv. `bjorn-finance-v54`).

**Testen** (de login wordt gedeeld op hetzelfde domein):
1. `cp index.html test.html; git add -f test.html; git commit -m "Tijdelijke testpagina"; git push`
2. Wacht tot GitHub Pages klaar is (soms tot ~6 minuten). Open daarna `https://byornn1993.github.io/Bjorn-finance/test.html#dashboard`.
3. Test op laptopbreedte en op iPhone-breedte (375 px). **Sla geen testgegevens op in de echte database**: test zonder op te slaan. Zet `window.confirm=()=>true` als een dialoog in de weg staat.

**Uitrollen:**
0. Pushen doet Bjorn zelf (afspraak 5/12): Claude commit lokaal, Bjorn dubbelklikt `..\Push Aurum.cmd` (doet alleen `git push` in deze map).
1. `git rm test.html`
2. `git add index.html sw.js`
3. `git commit -m "vNN: korte uitleg"`, eindigend met een Co-Authored-By-regel.
4. `git push`
5. Controleer dat `sw.js?t=…` live het nieuwe versienummer toont.
6. Zeg Bjorn: op de laptop **F5**, op de iPhone de app **twee keer helemaal sluiten** en weer openen.

## 6. Data
**Supabase** (een eigen project, apart van Bjorns andere apps). Eén tabel `items`:

| kolom | inhoud |
|---|---|
| `user_id` | eigenaar (RLS: elke gebruiker ziet alleen zijn eigen rijen) |
| `soort` | CHECK-constraint: alleen `tx`, `pots`, `balance`, `networth`, `prognose` |
| `id` | sleutel binnen de soort |
| `gegevens` | JSON met de inhoud |

- `tx`: transactie `{date, type (inkomen/uitgave/sparen/overboeking…), amount, cat, potIn, potOut, note, receipt…}`
- `pots`: spaarpotje `{name, goal, start, startDate…}`
- `balance`, `networth`: balans- en vermogensposten
- `prognose`: wordt ook gebruikt voor losse documenten, omdat de constraint geen nieuwe soorten toelaat:
  - `plan`: prognose-instellingen (maanden, gepland, extra, volgorde);
  - `indeling`: categorieën;
  - `dashboard`: volgorde van de vakjes en blokken;
  - `backup`: datum van de laatste back-up;
  - `sale-<id>`: een Sales-artikel `{kind:'sale', name, shop, buyDate, buyPrice (per stuk), qty, status:'voorraad'|'verkocht', inStock, forSale, sellDate, platform, sellPrice (totaal), feeCost, packCost, otherCost, note}`;
  - `pack-<id>`: een verpakkingsaankoop `{kind:'pack', desc, qty, price, date}`.
  - `groep-<id>`: een Delen-groep `{kind:'groep', name, members:[{id, name, me}], created}`;
  - `gtx-<id>`: een boeking in een groep `{kind:'gtx', group, type:'uitgave'|'inkomen'|'terug', desc, amount, date, by, to, split:'gelijk'|'bedrag'|'procent'|'aandeel', w:{lid: waarde}, created}`.
- **Storage**-bucket voor bonnetjes (privé).

**In de browser (localStorage):**
- `bf-data-<uid>`: offline cache;
- `bf-outbox-<uid>`: wijzigingen die nog verstuurd moeten worden;
- `bf-theme`, `bf-email`, `bf-pv` (bedragen verbergen), `bf-cp-skip`, `bf-period` en `bf-month` (gekozen maand, sinds v55).

**Lokaal:** de back-up `bjorn-finance-export-JJJJ-MM-DD.json` (knop *Back-up maken*) en `logboek/*.md`.

## 7. Instellingen en variabelen (alleen namen)
- `SB_URL`, `SB_KEY` in `index.html`: de Supabase-projecturl en de **publishable/anon** sleutel. Die mogen publiek staan, want de beveiliging zit in RLS.
- `CACHE` in `sw.js`.
- `COPY_DAY = 25` (dag van de vaste-lastenbanner), `DASH_DEFAULT` (standaardindeling van het dashboard), `SALE_PLATFORMS`.
- Er is geen `.env`. De **service_role/secret key** en het **databasewachtwoord** worden nooit gevraagd of gebruikt.

## 8. Beslissingen en waarom
- **Eén statisch bestand, geen build.** Eenvoudig voor Bjorn, en direct te hosten op GitHub Pages.
- **Nieuwe data als `prognose`-rij** (sale-, pack-, plan, …). De CHECK-constraint laat geen nieuwe soorten toe, en zo hoeft er niets aan de database te veranderen.
- **Rekenregels** (veranderen alleen op Bjorns vraag):
  - Een overboeking van potje naar rekening is een **opname** en telt in de maandstatistiek als inkomen. Van rekening naar potje is een **storting** en telt als sparen.
  - Alleen op het dashboard: **Gespaard & belegd = sparen − opname** (v49) en **Vrije cashflow = cashflow − opname** (v53). Geld uit een potje is geen echt inkomen. Overzicht, jaaroverzicht en saldo blijven ongewijzigd.
  - Een saldo wordt vanaf november 2026 overgedragen naar de volgende maand (carry-in).
  - **Loon** (v105): Netto loon 1 staat op de dag dat het binnenkomt (± de 24ste, maand van de loonstrook) en telt voor het budget de maand erna (`budgetYm`, `LOON_CATS`). Jaaroverzicht toont het loon grijs bij de loonstrookmaand en telt de regel "Loon van vorige maand". Saldo rekening telt loon dat al binnen is voor volgende maand mee (`loonNext`). Boek het loon dus nooit meer op de 1ste van de maand erna, anders schuift het twee maanden. Wie de cijfers rechtstreeks uit Supabase leest (maandgesprek, midmaandreview, weekreview): een Netto loon 1-transactie hoort bij het budget van de maand ná haar datum.
  - **Saldo rekening** (v107): voorbije maand = potjes eind die maand + eindsaldo + loon dat toen al binnen was; deze en latere maanden = potjes van nu.
  - **Loondag** (v109): vanaf december 2026 telt elke transactie op of na de datum van Netto loon 1 (als die op of na de 15de valt) voor het budget van de maand erna (`payDay`, `afterPay`, `budgetYm`). Zonder loon in die maand telt alles op zijn eigen datum. De datum in Supabase blijft de echte datum: wie de cijfers rechtstreeks leest, moet deze regel zelf toepassen. Sparen naar potjes schuift voor het budget mee, maar de stand van een potje rekent op de echte datum.
  - **Leningen** (v108): een schuld met `loan={pay, rate, day, from}` daalt op elke betaaldag na `from` (`loanState`), op basis van de datum en niet van de transacties. Lees dus nooit rechtstreeks `value` uit Supabase als huidige stand: dat is de stand op `from`. Bij een renteherziening maandbedrag en rente aanpassen op Balans.
  - **Abonnementen** (v107): actief = laatste betaling hoogstens 38 dagen geleden, of vooruit ingegeven.
  - **Prognose** (v48):
    - Voorbije maanden tonen alleen de echte bewegingen in en uit de potjes.
    - De lopende en latere maanden tonen het plan plus extra, min wat die maand al echt gestort is.
    - Bewegingen vóór de startdatum van een potje tellen niet; die zitten al in het startbedrag.
  - **Terugbetaling** (v56): geld terug voor een gedeelde uitgave (Payconiq van Stephanie, collega's). Verlaagt de uitgave in de gekozen categorie, is geen inkomen. Bruto uitgaven − terugbetaald = netto uitgaven; Leven, Vrije cashflow en Over rekenen netto. Oudere app-versies negeren dit type: altijd eerst pushen, dan pas terugbetalingen boeken.
  - **Sales staat volledig los** van het dashboard, het jaaroverzicht, de potjes, de prognose en de balans. "Kosten" telt de aankoopprijs pas als een artikel verkocht is. Bjorn vindt dat goed zo.
- **Vereenvoudiging (v46).** De pagina Inkomsten is opgegaan in Transacties, de Prognose staat onder Spaarpotjes, en Excel is geschrapt. Minder schermen en makkelijker in gebruik.
- **Huisstijl:**
  - kleuren #101418, #2C3E50, #B08D57 (goud), #DCC9A6, #FBF6EE;
  - een donker en een licht thema, met een gloed op de achtergrond en doorschijnende kaarten;
  - mobile-first;
  - Belgische notatie (€ 1.234,56);
  - logo met een gouden €.

  Zie `prompts/Bjorn huisstijl prompt.txt`.

## 9. Bekende bugs en valkuilen
- **De iPhone toont na een update de oude versie** → de app twee keer helemaal sluiten. Vergeet ook nooit `CACHE` in `sw.js` te verhogen.
- **Overschrijven van wijzigingen van elders.** Dat is één keer gebeurd: het glow-design ging verloren en is hersteld in v46. Altijd eerst fetchen en pullen.
- **CRLF.** Zoekstrings in scripts falen als je `\r\n` niet normaliseert.
- **Een native `confirm()`-dialoog bevriest een geautomatiseerd testtabblad.** Overschrijf `window.confirm` in tests.
- **Schrijven van testgegevens naar de echte Supabase wordt (terecht) geblokkeerd.** Test zonder op te slaan.
- **GitHub Pages heeft soms een paar minuten nodig.** Controleer met `?t=` dat de nieuwe versie live is.
- **`statCache`.** De memo van `stats(y,m)` moet leeg na elke wijziging aan de data (render, putLocal, remove, loadAll).

## 10. Volgende stappen
1. **25 november 2026:** het maandgesprek via de geplande taak "Maandgesprek Bjorn Finance". Die staat in `C:\Users\Gebruiker\.claude\scheduled-tasks\bjorn-finance-maandgesprek\SKILL.md` en verwijst naar `…\Magnus Opus\Aurum app\logboek`. Werk `logboek/2026-11 november.md` bij (de waarom-kolom, wat anders). De gegevens alleen lezen.
2. Zet de wijziging van v53 in de gebruiksaanwijzing. Die staat als Claude Doc (https://claude.ai/artifact/WhKpxqJChAQzZ8KcyEVPjf), met een export in `documenten/`.
3. **10 december 2026:** eerste midmaandreview (geplande taak, zie §2). Nakijken of hij goed liep en de cijfers kon lezen.
4. In december: het laatste maandgesprek plus `logboek/2026 jaarsamenvatting.md`.
5. Als zijn vriendin er woont: een plan voor gedeelde kosten. Eerst een plan voorleggen en niets bouwen zonder akkoord. Daarna eventueel het potje "Onvoorzien".

## 11. Samenhang met Bjorns andere apps
Alle apps staan in `C:\Users\Gebruiker\OneDrive\Documenten\Magnus Opus\`. Ze delen dezelfde huisstijl (goud en antraciet, licht en donker) en worden op dezelfde manier gehost op GitHub Pages onder `byornn1993`.

| App | Map | Repo | Supabase |
|---|---|---|---|
| **Bjorn Finance** | `Be finance` | Bjorn-finance | **eigen project, staat los van de andere** |
| Be Strong (fitness) | `Be strong` | Be-strong | gedeeld project (eigenaar) |
| Boodschappenlijst | `B lists` | Boodschappenlijst | gedeeld project, tabellen `lists_` |
| Our Network | `Our Network` | Our-Network | gedeeld project, tabellen `net_` |

Er is geen technische koppeling: Bjorn Finance leest of schrijft niets in de andere apps, en omgekeerd. Raak vanuit dit project nooit het gedeelde Supabase-project aan. Zie `SUPABASE_SHARED.md` in de andere mappen.
