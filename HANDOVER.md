# Bjorn Finance: overdracht

> **Naam vanaf 28/11/2026: Aurum** (deel van het ecosysteem Magnum Opus). Zichtbaar in titel, beginscherm en merk; map, webadres, database en back-up-sleutels heten nog Be finance.

Stand: 27 november 2026, app-versie **v62** (lokaal gecommit; Bjorn pusht met `..\Push Be finance.cmd`). Dit document is voor een nieuwe Claude-sessie zonder voorkennis.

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

**v88 (5/12, Bjorns keuze: opstartscherm 3x per dag, alle 4 de apps):** volledige opstartanimatie (3,69 s) nog maar **3x per dag**: de eerste keer 's morgens (5–12u), 's middags (12–18u) en 's avonds (18–5u; na middernacht telt nog als de avond ervoor). Anders **kort**: klasse `.kort` op `#splash` (eindbeeld meteen, zonder beweging en zonder laadbalkje), weg zodra de app klaar is, minstens 0,6 s (+0,4 s vervagen). Bijgehouden per toestel in localStorage `mo-splash-aurum` (bv. `2026-12-5-middag`); elke app heeft een eigen sleutel omdat de vier apps hetzelfde webadres-domein delen. `?seizoen=...` toont altijd de volledige versie. Logica getest met een script (08u, 13u, 20u, 03u: eerste keer vol, tweede keer kort). Nog op de iPhone en laptop te bekijken. CACHE `bjorn-finance-v88`. Lokaal gecommit (dc1fecd); **nog niet gepusht**: dubbelklik `Push Aurum.cmd`.

**v87 (3/12, Bjorn: "opstartscherm hapert op de laptop", in alle 4 de apps):** (1) zolang het opstartscherm alles bedekt, wordt de app eronder niet getekend: `body:has(> #splash:not(.out)) > :not(#splash) { visibility: hidden; }` (de app tekende anders elk beeldje opnieuw, o.a. de glanzende laadblokjes); (2) `render()` wacht tot de animatie klaar is (`splashBusy`, 1,95 s; het scherm blijft toch tot 3,69 s). Gemeten (laptop, 4× tragere processor): geen lange taken meer tijdens de animatie. Opslaan getest: ongewijzigd. CACHE `bjorn-finance-v87`.

**v86 (3/12, Bjorn: "Opslaan werkt niet vlot", video op de laptop):** na Opslaan in Nieuwe transactie kwam het vinkje Bewaard pas na ±1,5 s en sloot het blad na ±2,3 s. Oorzaak: `save()` tekende meteen de hele pagina achter het blad opnieuw (op de laptop de transactietabel met ±170 keuzelijsten en ±2300 opties), en pas daarna kon de knop veranderen; na het sluiten volgde nog een tweede tekenbeurt. Nu in `submitSheet`: eerst het vinkje tonen (`nextPaint`), dan opslaan met `ui.holdRender` (geen hertekenen tijdens het vinkje), blad dicht, en pas daarna één keer tekenen (`flushRender`/`scheduleRender`). Gemeten met een 6× tragere processor en ±1000 nep-transacties: vinkje na 27 ms (was 852 ms), blad dicht na 838 ms (was 1953 ms). Gedrag gelijk: transactie verschijnt en licht op, melding, en bij een weigering van de database blijft het blad open met "Opslaan mislukt". Nog trager deel: de tabel zelf is zwaar (elke regel twee keuzelijsten); eventueel later de keuzelijst pas tonen als je erop tikt. CACHE `bjorn-finance-v86`.

**v85 (3/12):** Bjorn zag op de laptop nog het herfst-opstartbeeld met de vele blaadjes, terwijl de live versie (v84) het originele beeld had. Oorzaak: `splash()` in `sw.js` haalde het beeld op met een gewone `fetch`, dus mocht de browser het oude beeld uit zijn eigen cache (GitHub Pages: ±10 min) nemen en dat in de nieuwe bewaarplek zetten, waar het daarna bleef. Nu `fetch(req, { cache: "no-cache" })` (altijd navragen, kost bijna niets) en bewaarplek `splash-seizoen-4`, zodat alle toestellen opnieuw ophalen. Zelfde fout zit in Ordo, Athanor en Unio (nog niet aangepast). CACHE `bjorn-finance-v85`.

**v84 (3/12):** herfst **terug naar het originele design** (Bjorns keuze 3/12: minder blaadjes vond hij mooier): beelden overdag = origineel, nacht = origineel maar even licht als de andere seizoenen (zelfde lichtere nachtlaag, toegepast op de originele beelden). Winter A en lichtere nacht in alle seizoenen blijven. Bewaarplek nu `splash-seizoen-3` (oude worden opgeruimd), zodat toestellen die de herfst al ophaalden het origineel terugkrijgen. CACHE `bjorn-finance-v84`.

**v83 (3/12):** nieuwe opstartbeelden (Bjorns keuze 3/12 na voorbeelden in `Design apps/`): **nacht duidelijk lichter in alle seizoenen** (de vermenigvuldig-laag `nightOv` 45 % naar wit gemengd; lucht, maan en sterren blijven donker), **herfst**: 22 extra vallende bladeren gelijkmatig verspreid (dubbel zoveel als voorheen, ook onder het logo; logovlak blijft vrij) + hoopjes blad onder de bomen + dichter bladertapijt vooraan, **winter**: meer sneeuw in drie lagen + sneeuwkristallen + fijne sneeuwspikkels op de grond. Lente- en zomerbeelden overdag ongewijzigd. Bron gsm: `Design apps/ordo-opstartscherm-seizoenen.html` + `Design apps/seizoen-details.py` (`python seizoen-details.py 0.45`, variant A); laptop: bestaande beelden bewerkt (nacht: per lijn gedeeld door de oude en vermenigvuldigd met de lichtere laag; herfst/winter: extra laag erbovenop). Zelfde beelden in alle vier de apps. Bewaarplek opstartbeelden hernoemd naar **`splash-seizoen-2`** zodat toestellen de nieuwe beelden één keer opnieuw ophalen; oude `splash-seizoen` wordt opgeruimd. Niet op een echte iPhone getest. CACHE `bjorn-finance-v83`.

**v82 (2/12): toetsenbord sluit na elke actie (Bjorns vraag 2/12, zoals Ordo lists-v79):** op aanraakschermen gaat na een klik op iets dat geen tekst-/keuzeveld is, na het versturen van een formulier en na Enter in een tekstveld de focus weg (`blur` in `setTimeout(0)`, dus ná de eigen code), zodat het iPhone-toetsenbord sluit. In een ander tekstveld tikken laat het open. Laptop ongewijzigd. Code: IIFE bovenaan het grote `<script>` (na supabase.js). Zelfde code als in Ordo getest; Aurum zelf niet in de browser getest (login nodig). CACHE `bjorn-finance-v82`.

**v81 (2/12): geen iPhone-functies meer bij vasthouden (Bjorns vraag 2/12, zoals Ordo lists-v77):** viewport `maximum-scale=1` (geen automatisch inzoomen; knijpen kan op iOS nog), `html { touch-action: manipulation }` (geen dubbeltik-zoom), en op aanraakschermen (`pointer: coarse`) `user-select: none` + `-webkit-touch-callout: none` op alles behalve invoervelden, `[contenteditable]` en `.select-text` (geen blauwe tekstselectie, vergrootglas of iOS-menu bij lang indrukken/slepen). Wil je ergens tekst kopieerbaar houden: class `select-text`. CSS onderaan het grote `<style>`-blok. Getest door bouwen/controle van de CSS; niet op een echte iPhone. CACHE `bjorn-finance-v81`.

**v80 (2/12, Bjorns keuze na voorbeeld `Design apps/aurum-categorieen-hernoemen-voorbeeld.html`):** Jaaroverzicht, naast het oogje twee icoontjes (samen in `.hdicons`, gezet in `render()` via `yrBtns()`): **potloodje** = namen van categorieën rechtstreeks in de tabel aanpassen (`ui.ren`, invulvakjes `.rin`, Annuleren/Bewaren in de kop; Enter = volgende, Esc = terugzetten; wat je typt overleeft een tussentijdse render) en **indeling-icoon** = opent het bestaande Indeling aanpassen (de knop onderaan is weg). Animaties: potloodje wiebelt bij muis erover, schrijft een gouden krulletje bij tikken en blijft zacht schrijven in de bewerkstand; indeling-icoon: middelste rij schuift opzij, rijen wisselen bij tikken (respecteert "beperk beweging"). `saveRenames()`: weigert dubbele of gereserveerde namen (melding in de kaart), legt eerst vast welke transactie/Balans-koppeling welke nieuwe naam krijgt (omwisselen A↔B gaat goed), bewaart de indeling, past `tx.category` en `balance.linkCat` aan, toast "n categorieën hernoemd · m transacties aangepast". Vaste vangnet-categorieën (Overig, Overige inkomsten, Sparen / beleggen) blijven met 🔒. **Nieuw: `names` in `prognose/indeling`** (oorspronkelijke naam → huidige, `chainNames()`, ook bij hernoemen via Indeling aanpassen) en `N(naam)`: vaste verwijzingen in de code volgen de nieuwe naam (standaardcategorie nieuwe transactie Boodschappen/Netto loon 1, terugbetaling, `COPY_VAR` bij Vaste lasten overnemen, `isSubCat` voor Abonnementen). Getest met een nep-Supabase (393×852 en 1440×900, licht/donker): hernoemen, omwisselen, Balans-koppeling, dubbele naam, twee keer na elkaar hernoemen (standaard in het formulier volgt), oude naam niet meer in het menu, indeling-icoon; geen JS-fouten. Niet op een echte iPhone getest. CACHE `bjorn-finance-v80`.

**v79 (2/12):** opstartbeelden **zuinig met data** (Bjorns keuze: altijd internet, offline hoeft niet per se). Niet meer vooraf in de SHELL; `splash()` in `sw.js` haalt een beeld pas op als het getoond wordt (alleen het huidige seizoen, gsm of laptop, licht of donker) en bewaart het in een eigen bewaarplek **`splash-seizoen`** die een update overleeft (wordt niet gewist bij een nieuwe CACHE). Elk beeld wordt dus maar één keer gedownload (± 150–570 kB). Eerste keer van een nieuw seizoen zonder internet = effen donker scherm met logo. Getest in Chromium: alleen herfst/bg-nacht.jpg (gsm) of herfst/bg-laptop-nacht.jpg (laptop) opgehaald; na een versie-update komt het beeld uit `splash-seizoen`. Ook de oude zomerbeelden. CACHE `bjorn-finance-v79`.

**v78 (2/12, Bjorns vraag):** opstartscherm met een **landschap dat het seizoen volgt** (zelfde beelden als Ordo lists-v74): lente vanaf 20/3, zomer vanaf 21/6, herfst vanaf 23/9, winter vanaf 21/12. Een klein script direct na `#splash` zet vóór het eerste beeld `.s-<seizoen>` (klok van het toestel) en `.day` bij licht thema (sleutel `bf-theme`); nachtbeeld bij donker. Gsm rechtop = `bg-dag.jpg`/`bg-nacht.jpg` (1290×2796), liggend/laptop = `bg-laptop-dag.jpg`/`bg-laptop-nacht.jpg` (2880×1800), in `splash/<seizoen>/`. Tekst crème met zachte schaduw. Opstartscherm blijft nu **3,69 s** (was 2 s). Testen: `?seizoen=lente|zomer|herfst|winter` achter het adres. `sw.js`: gsm-beelden van alle seizoenen in de SHELL (offline wissel), laptopbeelden bij eerste gebruik; CACHE `bjorn-finance-v78`. Gebruiksaanwijzing nog niet bijgewerkt. Getest in Chromium (393×852 touch en 1440×900, licht en donker, 4 seizoenen + datum van vandaag = herfst): juiste achtergrond, geen JS-fouten van het opstartscherm. Niet op een echte iPhone getest. iOS-opstartbeelden (heel even vóór de pagina laadt) zijn ongewijzigd.

**Werkt (live):**
- Aanmelden met e-mail en wachtwoord. Nieuwe accounts aanmaken staat uit.
- **Dashboard**:
  - een maandkaart "in één oogopslag" (Binnen / Uit / Over);
  - KPI-vakjes: Vrije cashflow, Leven, Gespaard & belegd, Saldo, Vermogen;
  - blokken: Categorieën, Potjes, Abonnementen.
  
  De vakjes en blokken zijn te verplaatsen via "Dashboard indelen".
- Meldingen: op de 25ste een banner om de vaste lasten te kopiëren, en na 30 dagen een herinnering om een back-up te maken.
- **Transacties**:
  - standaard de lopende maand, met een periodekeuze, filters en zoeken;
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
- **Meer**-menu: Sales, Abonnementen, Balans, Dashboard indelen, Back-up maken/terugzetten, Thema, Bedragen verbergen, Wachtwoord wijzigen, Afmelden.
- Thema donker/licht, offline werken (cache + outbox), werkt op de iPhone als app op het beginscherm.
- **Maandlogboek** (map `logboek/`, alleen lokaal) met een geplande taak elke 25ste om 19:00 (zie §10), en sinds 23 november 2026 een **midmaandreview** elke 10de om 18:31 (geplande taak "Midmaandreview Bjorn Finance", een Claude-taak die deze computer nodig heeft; inhoud in `logboek/LEES MIJ.md`). Alleen lezen, niets wijzigen in de app.

**Half af / open:**
- **v57** (25/11): Dashboard indelen heeft een 🗑-knop per vakje/blok. Verbergt het alleen van het dashboard (bewaard als `hidden:{kpi,blok}` in prognose/dashboard); terugzetten via "Verborgen: + …" of Standaard herstellen. Getest in headless browser (laptop en 375 px).
- **v58** (27/11): knop **Indelen** op het scherm Spaarpotjes, zelfde werking als Dashboard indelen: blokken Potjes, Prognose (wanneer vol), Verloop per potje, Prognose per maand en Prognose instellen verplaatsen (pijltjes of slepen) en met 🗑 verbergen. Bewaard als prognose-item `indeling-potjes` (`{ppart:[...], hidden:{ppart:[...]}}`); dashboard blijft `dashboard`. Code: `LAYOUT`, `TYPE_PAGE`, `layoutEditing()`, `layoutHelp()`, `prognoseParts()` (was `prognoseBody`). Getest in headless browser (laptop en 375 px), met nepdata.
- **v59** (27/11): bij Spaarpotjes indelen is elk potje een eigen blok (`pot-<id>`), apart te verschuiven of te verbergen; het blok 'Potjes' (kaarten) bestaat niet meer. Nieuwe potjes komen vanzelf in de lijst (`dashDefault()`). De volgorde op het scherm verandert de volgorde van de prognose niet (die blijft Safety → Huis & tuin → Fun).
- **v60** (28/11): schermbreedte beter benut: `.main` max. 1800 px (was 1320), jaaroverzicht toont alle 12 maanden + totaal zonder zijwaarts scrollen op een groot scherm; CSS-volgordefout in `.grid3` hersteld (stond altijd op 1 kolom); spaarpotjes 3 naast elkaar vanaf 1000 px (`.pstack` grid, `.pblok.potk`); grafieken max. 340 px hoog vanaf 1400 px.
- **v61** (28/11): iPhone nagekeken (meetscript op 390×844, 430×932, 844×390, 932×430, 780×360, alle schermen: niets buiten beeld). Horizontaal op een laag scherm: menubalk onderaan wordt smalle iconenstrook links met de plusknop onderaan (< 900 px breed), en de laptop-zijbalk wordt een iconenstrook van 64 px (≥ 900 px breed, bv. Pro Max). Rechtop: categoriekolom jaaroverzicht 128 px, naam op 2 regels. Camera-uitsparing (Dynamic Island) getest door safe-area-marges van 59 px links/rechts te simuleren: niets valt eronder. Bedragen in `.kpi .v` breken niet meer midden in een getal (`white-space:nowrap`, kleiner lettertype op een laag scherm).
- **v62** (28/11, rekenregel, akkoord Bjorn): **geld uit spaarpotjes is geen inkomen** (het was al gespaard van het loon). `calcStats`: `inkomen` = echt inkomen + over van vorige maand; nieuw `uitPotjes` (opnames + uitgaven betaald uit een potje) en `beschikbaar` = inkomen + uitPotjes. Cashflow, eindsaldo (Over) en dus de carry blijven **ongewijzigd** (rekenen met `beschikbaar`). Spaar- en levenskosten-% rekenen met echt inkomen. Jaaroverzicht: rij Spaarpotjes weg uit Inkomsten; aparte rij 'Uit spaarpotjes (geen inkomen)' onder Totaal inkomsten; netto saldo = inkomsten + uit potjes − uitgaven. 2026 vóór: Totaal inkomsten € 78.570,52, na: € 66.503,52 (verschil € 11.783 opnames + € 284 uit potje betaald). Getest met nepdata: Over identiek aan v61.
- **v63** (28/11): naam Aurum in titel, merk en laadscherm (back-up-sleutel `app:'Bjorn Finance'` ongewijzigd).
- **v64** (28/11, design, geen rekenregels): bedragen in Transacties altijd met 2 decimalen en duizendtallen, inkomsten met "+ " in het veld (`txAmt()`; `parseAmount` leest dat terug). Lege rijen in de jaartabel smal (`tr.gap`). Jaartabel scrolt in een eigen vak met vaste kop (`.tablebox:has(>table.yr)`, max. schermhoogte − 140px). Meldingen (`.nbar`) volle breedte. Verschil-pilletje op één lijn: "vs vorige maand", op gsm zonder die woorden, % alleen onder 1000%. Tussenruimte cijferkaarten 16px.
- **v65** (28/11): **Themaknop rechtsboven (28/11, Bjorns keuze):** in de paginakop helemaal rechts een vierkant knopje (radius 12 px): zon in donker, maan in licht; één tik = licht ↔ donker (stand "automatisch" kan niet meer via de knop, een oude "auto"-keuze blijft werken tot je tikt). De oude themaknop is weg uit het Meer-menu. `themeBtn()`/`toggleTheme()`, ingevoegd in de eerste `.head` na elke `render()`; CSS `.head>.tbtn` (op gsm blijft hij naast de titel, de maandkeuze gaat eronder).
- **v77** (30/11, Bjorn: "icoon hapert bij het opstartscherm"): het logo en de gloed zijn gescheiden. De gloed is een eigen laag (`.sp-lw::before`, radiale gouden gloed) die alleen doorzichtigheid en schaal animeert, wat op de grafische kaart loopt; vroeger werd de `box-shadow` zelf geanimeerd (bij elk beeldje opnieuw tekenen terwijl de app opstart). Het icoon vaagt kort in (0,6 s), wordt vooraf geladen (`<link rel="preload">`, `decoding="sync"`) en `apple-touch-icon.png?v=6` zit nu in de SHELL van de service worker, zodat het er meteen is. CACHE v77. Getest als losse pagina in Chromium, niet op een echte iPhone.
- **v76** (30/11, Bjorns vraag "vertraag de opstart"): opstartscherm trager, zoals Ordo v62: gloed rond het logo 1,8 s, "Aurum" vanaf 1 s, zin vanaf 1,22 s, laadlijntje vanaf 1,5 s; minstens 2 s zichtbaar (was 1,2 s), max. 4,5 s. Tekst in de systeemletter (Inter kwam later binnen en deed de tekst verspringen), wegvagen alleen doorzichtigheid en pas twee beeldjes na het tekenen van de app. Getest als losse pagina in Chromium (393×852); geen rekenregels gewijzigd.
- **v75** (30/11, Bjorns vraag): **geanimeerd oogje** (Bedragen verbergen). `pvIcon()` tekent `svg.eye` met bovenooglid (`.lid`), onderooglid, pupil (`.iris`) en wimpers (`.lash`); dicht (`.shut`) = bovenooglid klapt om naar het onderooglid (scaleY(-1), 0,38 s), pupil weg, wimpers verschijnen. `togglePv()` zet de klasse op de bestaande knoppen (zodat de overgang speelt) en tekent het scherm pas na de animatie opnieuw: verbergen = `html.pv-anim` laat bedragen 0,4 s vervagen (`pvIn`), tonen = `html.pv-out` laat ze 0,35 s scherp worden en haalt dan `pv` weg. Het schuine streepje is weg. Stil bij "minder beweging". Getest in headless Chromium met nep-Supabase (2 nep-transacties): dicht, open, geen JS-fouten. Gebruiksaanwijzing bijgewerkt (t.e.m. v75) + export. Geen rekenregels gewijzigd.
- **v74** (30/11): geen scale()-animaties meer in het thema-icoon (Bjorns screenshot: titel en knop bovenaan wazig op de iPhone; waarschijnlijk tekende Safari de kop op de laagste schaal van de animatie). Stralen krimpen nu via `stroke-dasharray` (8 losse stralen met `pathLength="1"`, getekend van binnen naar buiten), sterretjes groeien via `stroke-width` en draaien; maan blijft wiegen (alleen rotatie). Nog te bevestigen op de iPhone.
- **v73** (30/11, Bjorns vraag): **geanimeerde themaknop**, zelfde als Ordo lists-v51: zon = 4 straalparen worden om beurten korter en vager (2,4 s), maan = wiegt (−18°/+14°, 3 s) met 5 sterretjes die om de 0,4 s opploppen. `themeBtn()` met `svg.th-anim` (`.th-ry`, `.th-mn`, `.th-st`), CSS na `.head>.tbtn:hover`; stil bij "minder beweging". Getest in headless Chromium (393 px), geen JS-fouten. Geen rekenregels gewijzigd.
- **v72** (30/11, Bjorns vraag): **paginakop op de gsm recht**. Bij Transacties stond "Al je inkomsten…" in een smal kolommetje naast de knoppen (al voor v71). Nu (< 900 px): titel + ondertitel krijgen de volle breedte naast het themaknopje, extra knoppen (bv. Vaste lasten overnemen) staan op een eigen rij eronder. Laptop ongewijzigd. Alle schermen nagekeken op 393×852.
- **v71** (30/11, Bjorns vraag): **premium-bundel** (zie `../PREMIUM-BUNDEL.md`, eerst gebouwd in Ordo).
  - *Typografie:* Inter variabel met optische maat, h1 30/700 (gsm 28), h2 17/650, `.label` 11/700 goud (`--accent-text`) +0,14em, cijfers overal met vaste breedte (`body{font-variant-numeric:tabular-nums}`).
  - *Optimistisch opslaan:* `save()`/`remove()` zetten de wijziging meteen lokaal en in de wachtrij (outbox) en versturen op de achtergrond, per item op volgorde (`sendInOrder`, `opChain`). Geen internet = blijft in de wachtrij zoals vroeger. Echte weigering = terugzetten zoals het was (`restoreLocal`) + melding; bij een transactie blijft het blad dan open met je invoer (`failedIds`). Wat onderweg is telt niet mee in de balk "wacht om verstuurd te worden" (`inflight`). Uploaden van bonnetjes wacht zoals vroeger. **Geen rekenregels gewijzigd.**
  - *Bevestiging:* Opslaan van een transactie: knop wordt 0,75 s een gouden vinkje met ring ("Bewaard", `savedFlair`), dan sluit het blad en licht de regel 1,6 s goud op (`flashRow`, `.flash`). Verwijderen: streep door de regel + wegvagen (0,56 s, `removingFlair`), daarna pas weg; Ongedaan maken werkt zoals vroeger.
  - *Skeletons:* `SKEL()` (titel + 4 kpi's + 2 kaarten met glans) i.p.v. "wordt geladen…"; na het laden schuift de inhoud zacht in (`.just-loaded`).
  - *Opstartscherm:* `#splash` met het app-icoon precies in het midden (gouden gloed), "Aurum" + "Mijn financieel overzicht" + laadlijntje; min 1,2 s, weg zodra dashboard/login/fout klaar is (max 4 s). iOS-opstartbeelden `splash/splash-<w>x<h>.png` (11 formaten) met hetzelfde icoon op dezelfde plek.
  - Getest in de werkruimte van Claude met een nep-Supabase (nepdata, niet de echte database) op 393×852 en 1440×900: opstarten, skelet bij traag laden, transactie toevoegen (blad dicht vóór de server klaar is, daarna echt op de server), weigering (teruggezet, blad blijft open), verwijderen + Ongedaan maken, offline opslaan en versturen zodra online; geen JS-fouten. Niet via `test.html` op GitHub Pages (geen push-toegang vanuit deze sessie). Gebruiksaanwijzing nog bij te werken (loopt al achter sinds v53).
- **v70** (29/11, Bjorns vraag): **Meer-menu schuift op de gsm van onder naar boven** open (0,38 s, scrim vervaagt in) en bij sluiten (✕ of tik naast het menu) weer naar onder (0,24 s). `drawMore()` zet `.slide-in` alleen bij het openen (niet bij hertekenen), `closeMore()` zet `.slide-out` en sluit na 240 ms. Kiezen van een scherm in Meer sluit meteen (de pagina schuift dan opzij). Laptop (≥ 900 px) en 'beperk beweging': zonder animatie. Getest met video-opname (390×844): openen, sluiten met ✕, met tik op de achtergrond, en naar Balans; geen JS-fouten.
- **v69** (29/11): bij het schuiven springen menubalk en zijbalk meteen om (`::view-transition-old(nav/side)` verborgen, geen animatie); de overvloei maakte het glas 0,3 s doorzichtig.
- **v68** (29/11, Bjorns vraag): **pagina's schuiven opzij** bij het wisselen van scherm. `route()` roept `slideTo(prev,next,go)` aan: View Transitions-API, richting volgens `SLIDE_ORDER` (menu-volgorde; naar rechts = nieuwe pagina van rechts). Alleen `#main` schuift (`view-transition-name:page`, groep `overflow:hidden`), `.bottom`/`.side` hebben een eigen naam en blijven staan. 0,34 s, ease-out. Geen animatie zonder API (iOS < 18), met 'beperk beweging', bij eerste laden of als je niet ingelogd bent. Getest met video-opname in headless Chromium (390×844 en 1440×900, nepdata).
- **v67** (29/11, design, Bjorns keuze B): **laptop-zijbalk als zwevend glaspaneel met tekst** (≥ 900 px breed en > 500 px hoog): sticky, volle hoogte min 16 px rondom, radius 30, zelfde glastokens als v66; actieve rij gouden gloed naar rechts + gouden puntje; "Meer" direct onder Sales (niet meer onderaan); "binnenkort"-vak verborgen. Getest in headless Chromium op 1440×900, licht en donker, met nepdata. Afgewezen: alleen icoontjes (A) en een halve, gecentreerde balk (C).
- **v66** (29/11, design, Bjorns keuze): **glazen menubalk (glassmorphism)**. Positie ongewijzigd. Gsm rechtop: zwevende balk onderaan (12 px van de randen, radius 30, wazig doorschijnend `backdrop-filter: blur(24px) saturate(170%)`, dunne gouden rand, lichtrand bovenaan, schaduw); actief icoon goud met gloed + gouden puntje eronder; plusknop rond in de balk. Gsm liggend (< 900 px): zelfde glas als zwevende strook links (64 px), puntje rechts van het icoon. Grote iPhone liggend (≥ 900 px): de icoonstrook `.side` wordt ook zwevend glas (68 px, `position:fixed`). Laptop-zijbalk ongewijzigd. Tokens `--glass`, `--glass-line`, `--glass-hi`, `--glass-shadow`, `--glass-glow` (donker + licht). CSS-blok "v66" onderaan de stijl. Getest in headless Chromium op 390×844, 844×390, 932×430, licht en donker, met nepdata (de gsm-nabootsing van Chromium toont de wazigheid niet; gewone modus wel). Nog niet op Bjorns iPhone gezien.
- **v56** (25/11): nieuw transactietype **Terugbetaling** (`type:'terugbetaling'`, met een uitgavencategorie). Verlaagt de uitgaven in die categorie, telt nooit als inkomen. `stats()` geeft `bruto`, `terug`, `terugCats`; `uitgaven`, levenskosten en eindsaldo zijn netto. Dashboard toont bruto / terugbetaald / netto; categorieën netto met "€ x terugbetaald"; jaaroverzicht netto per categorie plus infoRegel "Terugbetaald"; Transacties: filterchip, groene +. Getest in een headless browser met nepgegevens (laptop en 375 px), niet op Bjorns echte iPhone.
- **v55** (24/11): de gekozen maand wordt onthouden (localStorage `bf-period` en `bf-month`) en is gedeeld tussen Dashboard, Transacties en Sales. Ze blijft staan tot Bjorn zelf een andere kiest, ook bij een nieuwe kalendermaand. Knop **Deze maand** (alleen zichtbaar als je niet op de huidige maand staat) springt terug. Logica getest met node; nog niet visueel getest op laptop en iPhone.
- **v54** (24/11): de "25" vóór de maand is weg in de Prognose (tabel, "vol"-vakjes) en bij Spaarpotjes ("Vol volgens prognose"); er staat nu gewoon "nov 2026". Live sinds 24/11.
- De gebruiksaanwijzing (Claude Doc) is bijgewerkt tot en met v80 (2/12: opstartscherm per seizoen, potloodje en indeling-icoon in het Jaaroverzicht; de export in `documenten/` is nog die van v75). Daarvoor t.e.m. v75 (30/11): naam Aurum, opstartscherm/skelet, glazen menu, Meer-menu, themaknop, terugbetalingen, optimistisch opslaan + Bewaard-vinkje, verwijderen met streep, maand onthouden + Deze maand, Dashboard/Spaarpotjes indelen met 🗑, rekenregels v62 (potjesgeld geen inkomen), Vrije cashflow v53. Export (docx + pdf) overschreven in `documenten/`.
- Het logboek van november 2026 is een tussenstand en wordt op 25 november aangevuld.

**Import januari–augustus 2026 (25/11/2026):** 885 transacties uit het Argenta-jaaruittreksel (`documenten/Rekeninguittreksels_…2026 het hele jaar.pdf`), alle met id `imp26…` en notitie "import bankuittreksel". Regels: loon telt voor de maand erna (op de 1ste); alles na de loondag gaat ook naar de 1ste van de volgende maand; januari kreeg de vaste lasten van februari als "geschat" (het uittreksel begint pas op 7/1). Payconiq, collega's en andere terugstortingen = terugbetaling. Nalijst: `documenten/Nalijst 2026 januari-augustus.xlsx`; scripts en data: `werkbestanden/import2026-*`. Ongedaan maken: `delete from items where soort='tx' and id like 'imp26%'` (alleen met Bjorns akkoord). Januari en de categorieën zijn bij benadering; vanaf september zijn de cijfers nauwkeurig.

**Voorgesteld, nog niet gekozen:**
- een potje "Onvoorzien";
- afspraken voor het samenwonen (kosten verdelen).

**Bekend probleem (nog niet opgelost, eerst plan en akkoord):** de Prognose trekt in de lopende maand alleen de stortingen naar potjes af (`potMoves` → `dep`), niet de opnames. Haal je in een maand ook geld uit een potje, dan toont de prognose te weinig nog te sparen (gezien op 24/11/2026: november toonde 9.500 i.p.v. 10.000). Voorstel: met netto stortingen rekenen.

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
0. Vanuit Cowork kan Claude niet pushen: Bjorn dubbelklikt dan op `..\Push Be finance.cmd` (doet alleen `git push` in deze map).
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
1. **25 november 2026:** het maandgesprek via de geplande taak "Maandgesprek Bjorn Finance". Die staat in `C:\Users\Gebruiker\.claude\scheduled-tasks\bjorn-finance-maandgesprek\SKILL.md` en verwijst naar `…\Magnus Opus\Be finance\logboek`. Werk `logboek/2026-11 november.md` bij (de waarom-kolom, wat anders). De gegevens alleen lezen.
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
