# Bjorn Finance: werkafspraken voor Claude

Dit bestand wordt bij elke sessie in deze map gelezen. Houd het actueel. Lees voor de volledige achtergrond eerst [HANDOVER.md](HANDOVER.md).

## Werkmap
- Werk **altijd** in `C:\Users\Gebruiker\OneDrive\Documenten\Magnus Opus\Aurum app` (git, branch `main`).
- Sla alles op in deze map: scripts en back-ups in `werkbestanden/`, documenten in `documenten/`, prompts in `prompts/`, maandverslagen in `logboek/`.
- Live: https://byornn1993.github.io/Bjorn-finance/ (repo `Byornn1993/Bjorn-finance`, **publiek**).

## Communicatie
- Antwoord altijd in het **Nederlands** (Belgisch), kort en concreet. Bjorn is geen programmeur.
- Eén stap per bericht, met de exacte knopnamen uit de app.
- Leg vóór grotere wijzigingen eerst een duidelijk plan voor, en wacht op zijn akkoord.
- Zeg eerlijk wat getest is en wat niet.

## Harde regels
- **Vraag nooit naar en gebruik nooit** de secret- of service_role-sleutel, het databasewachtwoord of Bjorns wachtwoord.
- **Raak bestaande data in Supabase nooit aan zonder het eerst te vragen.** Maak altijd eerst een back-up of een migratieplan. Schrijf geen testgegevens naar de echte database.
- **Verander geen rekenregels** zonder dat Bjorn erom vraagt.
- **Persoonlijke gegevens nooit in git:** `bjorn-finance-export-*.json`, `logboek/`, `documenten/`, `prompts/` en `werkbestanden/` staan in `.gitignore`. Zet geen bedragen of e-mailadressen in code of in md-bestanden in de repo.
- **Pushen doet Bjorn zelf (afspraak 5/12):** Claude commit lokaal zodra een wijziging getest is en zegt Bjorn dat hij `..\Push Aurum.cmd` kan dubbelklikken. Claude pusht niet zelf (wel nog: nieuwe functies eerst plan).
- Kijk vóór het committen op github.com/Byornn1993/Bjorn-finance/commits/main of er commits van elders zijn. Neem die eerst mee.
- Verhoog na elke wijziging `CACHE` in `sw.js`.
- Test eerst op een tijdelijke `test.html` (laptop- en iPhone-breedte), en verwijder die daarna.
- Werk na elke wijziging de gebruiksaanwijzing bij.
- Schrap niets zonder het eerst te vragen.
- Het Supabase-project van Be Strong, Boodschappenlijst en Our Network is een ander project. Raak het vanuit hier nooit aan.

## Codekwaliteit (vanilla JS, aanvulling op `../CLAUDE.md`)
- **Geen bouwstap:** gewone HTML, CSS en JavaScript in `index.html`. Geen frameworks, bundlers of TypeScript.
- **Variabelen:** in nieuwe code `const` en `let`, geen `var`.
- **Kleuren:** alleen via de bestaande CSS-variabelen.
- **Knoppen en gebeurtenissen:**
  - via `addEventListener` of het `el()`-patroon, geen `onclick="…"` in de HTML;
  - geen nieuwe inline `style="…"`, behalve voor berekende waarden.
- **Gebruikersinvoer:** via `textContent`. In `innerHTML` alleen vaste opmaak of iconen, of tekst die door de escape-hulp gaat (`esc()` in Aurum).
- **Plaats:** nieuwe code komt bij de verwante code in het bestand, met een korte commentaarkop per blok.

## Stijl
- Huisstijl:
  - kleuren #101418, #2C3E50, #B08D57 (goud), #DCC9A6, #FBF6EE;
  - een donker en een licht thema, met de gloed op de achtergrond en doorschijnende kaarten;
  - lettertype Inter.
- Mobile-first (iPhone), maar ook netjes op de laptop.
- Bedragen in Belgische notatie: € 1.234,56.
- Eenvoud gaat voor: minder knoppen en minder schermen.
- Commits: `vNN: korte uitleg in het Nederlands`, eindigend met de Co-Authored-By-regel.
