# TV Planegg-Krailling - Saison 2025/26

Statische Webseite mit Spielkarten zur Saison 2025/26 von TV Planegg-Krailling in der Sparda 2. Liga Pro.

Die Seite enthält:

- alle 28 Saisonspiele
- Ergebnisse, Satzstände und Ballpunkte
- Tabellenplatz nach dem jeweiligen Spiel
- Spielnummern und matchIds
- Spieldauer, Zuschauer und Spielhalle
- planmäßige Uhrzeit je Spiel
- Teamlogos und Links zu Teamseiten
- MVPs mit Spielerinnenlinks
- Kurzberichte mit drei bis vier Sätzen aus VBL-Nachberichten und offiziellen Spieldaten
- Links zu Spieldetails, offiziellem SAMS-Spielbericht, VBL-Spielstatistik, VBL-Artikeln und YouTube-Video
- Punkteverlauf als Kreis-Kette
- Tabellenverlauf und Abschlusstabellen
- Kreuztabelle
- Saisonbilanz
- Planegger MVP-Auswertung
- bekannte YouTube-Direktlinks sowie Suchlinks als Platzhalter fuer spaeter nachzutragende Direktvideos

## Dateien

Die Seite besteht nur aus statischen Dateien:

- `index.html` - HTML-Struktur
- `styles.css` - Layout und Responsive Design
- `app.js` - Rendering, Filter, Sortierung und Berechnungen
- `games.js` - Spieldaten, Links, VBL-Artikel, Logos, MVPs und YouTube-Aufrufe
- `cross-table.js` - Kreuztabelle der Liga

Es gibt keinen Build-Schritt und keine Server-Abhängigkeit.

## Lokal anschauen

Im Projektordner:

```bash
python3 -m http.server 8000
```

Danach im Browser öffnen:

```text
http://localhost:8000/
```

## Veröffentlichung auf knud-zabrocki.de

Empfohlen ist eine statische Unterseite auf dem Webspace.

1. Per FTP/SFTP oder Webhosting-Dateimanager einen Ordner anlegen, zum Beispiel:

```text
/tv-planegg-krailling-2025-26/
```

2. Diese fünf Dateien in den Ordner hochladen:

```text
index.html
styles.css
app.js
games.js
cross-table.js
```

3. Danach sollte die Seite erreichbar sein unter:

```text
https://knud-zabrocki.de/tv-planegg-krailling-2025-26/
```

## In WordPress einbinden

Wenn die Seite als eigene statische Unterseite auf dem Webspace liegt, kann sie in WordPress per Custom-HTML-Block eingebettet werden:

```html
<iframe
  src="https://knud-zabrocki.de/tv-planegg-krailling-2025-26/"
  style="width:100%; height:900px; border:0;"
  loading="lazy">
</iframe>
```

Bei sehr langer Seite kann die Hoehe erhoeht werden. Alternativ ist ein normaler Link auf die Unterseite oft sauberer.

## GitHub Pages

Falls ein Repository angelegt wird, kann es auch direkt mit GitHub Pages veroeffentlicht werden:

Repository:

```text
https://github.com/Zappi77/tv-planegg-krailling-2025-26
```

1. GitHub-Repository oeffnen.
2. `Settings` -> `Pages`.
3. `Deploy from a branch` auswaehlen.
4. Branch `main`, Ordner `/root` waehlen.
5. Speichern.

Danach stellt GitHub eine Pages-URL bereit, typischerweise:

```text
https://zappi77.github.io/tv-planegg-krailling-2025-26/
```

Diese URL kann ebenfalls in WordPress verlinkt oder per iframe eingebettet werden.

## Daten aktualisieren

Die meisten Inhalte stehen in `games.js`.

Typische Anpassungen:

- YouTube-Aufrufe: `youtubeViews`
- Stichtag der YouTube-Aufrufe: `youtubeViewsDate`
- neue/andere Links: `videoUrl`, `videoUnavailable`, `articleUrl`
- Spieltexte: `gameSummaries`
- MVPs: `mvps`
- Logos: `teamLogoUrls`

Nach Aenderungen:

```bash
git add .
git commit -m "Update season data"
git push
```

## Hinweise

Die Teamlogos, Spieldetails, Statistik-PDFs, Spielartikel und YouTube-Videos werden extern verlinkt. Bildergalerien sind derzeit nicht hinterlegt.

Die VBL-Spielstatistik zu Spiel #3100 ist unter dem offiziellen Saisonpfad nicht verfügbar (HTTP 404). Der offizielle SAMS-Spielbericht ist davon unabhängig verlinkt.

## Änderungshistorie

### 27.06.2026

- Projekt aus der Straubing-Vorlage für TV Planegg-Krailling angelegt
- 28 Planegger Ligaspiele aus der offiziellen VBL-Teamseite übernommen
- Einzelsatzergebnisse, Ballpunkte, Spielnummern und matchIds ergänzt
- planmäßige Uhrzeiten, Spielhallen, Zuschauer und Spieldauer aus VBL-Daten ergänzt
- Tabellenplatz nach jedem Planegger Spiel aus allen 210 Ligaergebnissen berechnet
- MVPs mit Spielerinnenprofilen aus den VBL-Spieldetails ergänzt
- Artikel-Links und Kurzberichte aus den VBL-Spieldetailseiten ergänzt
- zwölf bekannte YouTube-Direktlinks aus den Seiten zu Köln, Leverkusen, Düsseldorf, Vilsbiburg, Straubing und Oythe übernommen
- 14 weitere Direktlinks für die Spiele gegen Grimma, Markkleeberg, Dresden, Stralsund, Waldgirmes, Dingolfing und Hörde ergänzt
- die beiden Direktlinks für die Spiele gegen BBSC Berlin ergänzt; damit sind alle 28 Saisonspiele direkt verlinkt
- Aufrufzahlen aller 28 Direktvideos mit Stichtag 27.06.2026 aus den öffentlichen YouTube-Watchdaten erfasst
- Bildergalerie-Links vorerst nicht hinterlegt
- Punkteverlauf, Tabellenverlauf, Abschlusstabellen, Kreuztabelle und Saisonbilanz angepasst
- externen Linkcheck fuer 117 eindeutige VBL-/SAMS-/Logo-/Teamlinks durchgeführt; alle Ziele erreichbar
- JavaScript-Syntaxcheck und Browsercheck mit 28 Karten, sechs Niederlagen im Filter und fehlerfreier Konsole durchgeführt

### 04.07.2026

- Linkstruktur analog zur veröffentlichten DSHS-Seite auf Spieldetails, offiziellen Spielbericht, Spielstatistik und YouTube vereinheitlicht
- offiziellen SAMS-Spielbericht für alle 28 Spiele separat verlinkt
- 27 erreichbare VBL-Spielstatistiken verlinkt und die fehlende Statistik zu #3100 transparent gekennzeichnet
- 69 VBL-Artikel aus den offiziellen Spieldetailseiten übernommen
- Kurzberichte für alle 28 Spiele auf drei bis vier belastbare Sätze erweitert
- Impressum, Datenschutz und Copyright im Footer ergänzt
- verbliebene Köln-/Straubing-Bezeichner in JavaScript und CSS bereinigt
- Responsive- und Browsercheck für Desktop, Tablet und Smartphone durchgeführt
