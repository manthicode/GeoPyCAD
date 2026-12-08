<p align="center">
  <img src="logo.png" alt="GeoPyCAD" width="320">
</p>

<p align="center">
  <a href="https://www.geopycad.com/"><b>Website</b></a> ·
  <a href="https://github.com/manthicode/geopycad-releases/releases"><b>Download (Releases)</b></a> ·
  <a href="#english">English</a> ·
  <a href="#deutsch">Deutsch</a>
</p>

---

<a id="english"></a>

# GeoPyCAD

**GeoPyCAD** is a free CAD application for surveying, construction and technical drawing, written in Python.
It combines CAD drawing, surveying calculations and 2D/3D visualisation in one standalone desktop program.

- 🌐 Website: **https://www.geopycad.com/**
- ⬇️ Download: **https://github.com/manthicode/geopycad-releases/releases**
- ✉️ Support: support@geopycad.com

> **Status:** Release. The first beta is **v1.1.2**; the first full release has happend **v2026.12**.

## Why GeoPyCAD?

I have been working in construction and cadastral surveying for many years, which is where my CAD background and my
knowledge of reduction and calculation parameters come from. CAD programs are fun to work with, so I wanted one at home –
but few of them are **free, easy to use and useful for viewing, quick measurements and small construction jobs**.
So I wrote one myself.

I am not a professional programmer. I write the program myself and use AI assistants (ChatGPT and Claude) for
troubleshooting and for finding suitable methods and libraries.

I began this hobby CAD project in January 2026 and have already spent over 500 hours working on it.
The code is not yet public, though that could change. Follow the development progress so you don’t miss anything.

**Who is it for?** Experienced users and learners – e.g. for practising, for studying, or for designing your own house.

## Features

**Viewing and import**
- DXF import with layers, colours, texts and circles; PKT/PNT point import
- OpenGL rendering in 2D and 3D (switchable), grid, fit to window, black/white background
- Layer manager (catalog layers, own layers, imported layers)

**Projects and catalog**
- Projects are saved as a database (`.gpproj`), the catalog as `.gpcat`
- Catalog for layers, point types, line types, object types, hatch types and text types
- Undo / redo

**Construction**
- Points: free, orthogonal, intersection of two lines, circle–line, circle–circle
- Lines: point to point, orthogonal, arcs and circles (3 points, centre–radius, start–end–radius), split, join,
  reverse, change end point, extrude (2D/3D), parallel, polyline, trim
- Objects (areas from a polyline or from a text inside a closed boundary), edit boundary, cut out areas
- Hatches: draw, change boundary, change type, extrude, cut out
- Texts: create, move/rotate, edit, align, flip, dimension
- Architecture: room, window, door (with live preview)
- **Element info (Ei):** shows the database data of any clicked element

**Measuring**
- Distance, point to line, angle, polyline length, area, sloped/roof area, volume
- Calculations take **scale, earth curvature and refraction** into account (e.g. UTM), including
  area reduction depending on the mean ellipsoidal height

**Output**
- Plot / print with layout settings
- German and English user interface (language files)
- User manual (`Benutzerhandbuch.html`) included

## Installation

1. Download the latest version from the **[Releases](https://github.com/manthicode/geopycad-releases/releases)** page
   (currently `GeoPyCAD-windows-x64.zip`).
2. Unzip it into a folder of your choice.
3. Start `GeoPyCAD.exe`. Optionally create a desktop shortcut.

No installation and no Python are required. Keep the folders `data`, `icons`, `language` and `projekte`
next to the program.

**Platforms**

| Platform | Status |
|---|---|
| Windows (x64) | ✅ Actively supported |
| Linux | ⏳ Planned, pending |
| macOS | ⏳ Planned, pending |

## Roadmap

> The order is **not** an implementation order – features are implemented at my own discretion.

| # | Feature | Description |
|---:|---|---|
| 1 | **PDF and image plugin** | Load PDF files, bitmaps and images and fit them in like a background map |
| 2 | **Background map** | Background maps, e.g. via WMS |
| 3 | **DTM plugin** | Digital terrain models: compare surfaces, volume calculation, cut and fill |
| 4 | **Architecture plugin** | Extend architecture tools (stairs, walls, …) |
| 5 | **Block editing** | Recognise and edit blocks from `.dxf` and `.dwg` files |
| 6 | **Swept path analysis** | Calculate and display vehicle swept paths according to DIN (or custom) |
| 7 | **DWG import** | First version of `.dwg` import |
| 8 | **Improve DXF import** | More entities, higher accuracy |
| 9 | **Bug fixes** | Ongoing |

## Versioning

| Version | Meaning |
|---|---|
| `vYYYY.MM` – e.g. **v2027.01** | Release of that month |
| `vYYYY.MM.a`, `.b`, … – e.g. **v2026.12.a** | Monthly update / beta |

Earlier development versions used a `1.x.x` numbering (last: 1.1.2-beta).

## License

GeoPyCAD is **free to use**, but it is **proprietary software** – the source code is not public.

You may download and use the official, unmodified version according to the
[GeoPyCAD Proprietary Software License](LIZENZ.pdf).
Redistribution, resale, modification and publication of GeoPyCAD itself are not permitted without prior
written permission. Only releases published by the copyright holder at
[geopycad-releases](https://github.com/manthicode/geopycad-releases/releases) are official versions.

## Third-party software

| Component | Purpose |
|---|---|
| Python Standard Library | Core Python functionality |
| PySide6 (Qt for Python) | User interface and OpenGL widget |
| PyOpenGL | OpenGL rendering |
| NumPy | Numerical and vertex data processing |
| ezdxf | DXF processing |

Copyright notices and license texts: [`THIRD-PARTY-LICENSES/`](THIRD-PARTY-LICENSES/) and
[`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md). These licenses are not affected by the GeoPyCAD license.

## Disclaimer

GeoPyCAD is provided “as is”. It is a technical tool; results should be checked professionally where required.

## Copyright and contact

Copyright © 2026 Marc Büchau (manthicode). All rights reserved.
“GeoPyCAD” is the product name of this software.

Website: https://www.geopycad.com/ · Support and licence requests: support@geopycad.com

---

<a id="deutsch"></a>

# GeoPyCAD (Deutsch)

**GeoPyCAD** ist ein kostenloses CAD-Programm für Vermessung, Konstruktion und technisches Zeichnen, geschrieben in Python.
Es verbindet CAD-Zeichnen, vermessungstechnische Berechnungen und 2D/3D-Darstellung in einem eigenständigen Desktop-Programm.

- 🌐 Webseite: **https://www.geopycad.com/**
- ⬇️ Download: **https://github.com/manthicode/geopycad-releases/releases**
- ✉️ Support: support@geopycad.com

> **Stand:** Release. Die erste Beta ist **v1.1.2**, das erste vollständige Release ist veröffentlicht **v2026.12**.

## Warum GeoPyCAD?

Ich arbeite seit vielen Jahren in der Bau- und Katastervermessung – daher kommen mein CAD-Wissen und meine Kenntnisse
der Reduktions- und Rechenparameter. CAD-Programme machen Spaß, also wollte ich eines für zu Hause. Aber nur wenige sind
**kostenlos, einfach zu bedienen und praktisch zum Anschauen, für schnelle Messungen und kleine Konstruktionen**.
Also habe ich es selbst geschrieben.

Ich bin kein Berufsprogrammierer. Ich schreibe das Programm selbst und nutze KI-Assistenten (ChatGPT und Claude) zur
Fehlersuche und um passende Methoden und Bibliotheken zu finden.

Begonnen habe ich dieses Hobby-CAD-Projekt im Januar 2026 und habe bereits über 500 Stunden daran getüftelt. 
Noch ist der Code nicht öffentlich. Dies könnte sich ändern. Verfolge den Entwicklungsstand um nichts zu verpassen.

**Für wen?** Für Geübte und Lernende – z. B. zum Üben, fürs Studium oder um das eigene Haus zu konstruieren.

## Funktionen

**Anzeige und Import**
- DXF-Import mit Ebenen, Farben, Texten und Kreisen; Punktimport PKT/PNT
- OpenGL-Darstellung in 2D und 3D (umschaltbar), Gitter, Einpassen, schwarzer/weißer Hintergrund
- Ebenenmanager (Katalog-Ebenen, eigene Ebenen, importierte Ebenen)

**Projekte und Katalog**
- Projekte werden als Datenbank gespeichert (`.gpproj`), der Katalog als `.gpcat`
- Katalog für Ebenen, Punktarten, Linienarten, Objektarten, Schraffurarten und Textarten
- Rückgängig / Wiederholen

**Konstruktion**
- Punkte: frei, orthogonal, Schnitt zweier Geraden, Kreis–Linie, Kreis–Kreis
- Linien: Punkt zu Punkt, orthogonal, Bögen und Kreise (3 Punkte, Mittelpunkt–Radius, Anfang–Ende–Radius), teilen,
  verbinden, umkehren, Linienpunkt ändern, extrudieren (2D/3D), Parallele, Polylinie, trimmen
- Objekte (Flächen aus Linienzug oder aus Text im geschlossenen Umring), Umring ändern, Flächen ausschneiden
- Schraffuren: zeichnen, Umring ändern, Art ändern, extrudieren, ausschneiden
- Texte: erzeugen, verschieben/drehen, ändern, ausrichten, klappen, bemaßen
- Architektur: Raum, Fenster, Tür (mit Live-Vorschau)
- **Element-Info (Ei):** zeigt die Datenbankdaten jedes angeklickten Elements

**Messen**
- Strecke, Punkt zu Linie, Winkel, Linienzuglänge, Fläche, schräge Fläche/Dachfläche, Volumen
- Berechnungen berücksichtigen **Maßstab, Erdkrümmung und Refraktion** (z. B. UTM), einschließlich
  Flächenreduktion abhängig von der mittleren ellipsoidischen Höhe

**Ausgabe**
- Plotten / Drucken mit Layout-Einstellungen
- Deutsche und englische Oberfläche (Sprachdateien)
- Benutzerhandbuch (`Benutzerhandbuch.html`) inklusive

## Installation

1. Die neueste Version auf der **[Releases](https://github.com/manthicode/geopycad-releases/releases)**-Seite herunterladen
   (derzeit `GeoPyCAD-windows-x64.zip`).
2. In einen beliebigen Ordner entpacken.
3. `GeoPyCAD.exe` starten. Bei Bedarf eine Verknüpfung auf dem Desktop anlegen.

Keine Installation und kein Python nötig. Die Ordner `data`, `icons`, `language` und `projekte` müssen neben dem
Programm liegen bleiben.

**Plattformen**

| Plattform | Stand |
|---|---|
| Windows (x64) | ✅ Aktiver Support |
| Linux | ⏳ Geplant, ausstehend |
| macOS | ⏳ Geplant, ausstehend |

## Roadmap

> Die Reihenfolge ist **keine** Umsetzungsreihenfolge – umgesetzt wird nach meinem Ermessen.

| # | Funktion | Beschreibung |
|---:|---|---|
| 1 | **Plugin PDF und Bilder** | PDF, Bitmaps und Bilder laden und wie eine Hintergrundkarte einpassen |
| 2 | **Hintergrundkarte** | Hintergrundkarten, z. B. über WMS |
| 3 | **Plugin DGM** | Digitale Geländemodelle: Vergleichen, Massenberechnung, Auftrag/Abtrag |
| 4 | **Plugin Architektur** | Architektur erweitern (Treppen, Wände, …) |
| 5 | **Block-Bearbeitung** | Blöcke aus `.dxf`- und `.dwg`-Dateien erkennen und bearbeiten |
| 6 | **Schleppkurven** | Schleppkurven nach DIN (oder individuell) berechnen und anzeigen |
| 7 | **DWG-Import** | Erste Version des `.dwg`-Imports |
| 8 | **DXF-Import verbessern** | Mehr Elemente, höhere Genauigkeit |
| 9 | **Fehlerbehebung** | Laufend |

## Versionsnummern

| Version | Bedeutung |
|---|---|
| `vJJJJ.MM` – z. B. **v2027.01** | Release des Monats |
| `vJJJJ.MM.a`, `.b`, … – z. B. **v2026.12.a** | Monats-Update / Beta |

Frühere Entwicklungsstände hatten eine `1.x.x`-Nummerierung (zuletzt 1.1.2-beta).

## Lizenz

GeoPyCAD ist **kostenlos nutzbar**, aber **proprietäre Software** – der Quellcode ist nicht öffentlich.

Die offizielle, unveränderte Version darf gemäß der
[GeoPyCAD Proprietary Software License](LIZENZ.pdf) heruntergeladen und genutzt werden.
Weitergabe, Verkauf, Veränderung und Veröffentlichung von GeoPyCAD selbst sind ohne vorherige schriftliche Erlaubnis
nicht gestattet. Offizielle Versionen sind nur die vom Rechteinhaber unter
[geopycad-releases](https://github.com/manthicode/geopycad-releases/releases) veröffentlichten Releases.

## Software von Drittanbietern

| Komponente | Zweck |
|---|---|
| Python-Standardbibliothek | Grundfunktionen von Python |
| PySide6 (Qt for Python) | Benutzeroberfläche und OpenGL-Widget |
| PyOpenGL | OpenGL-Darstellung |
| NumPy | Zahlen- und Vertexdaten |
| ezdxf | DXF-Verarbeitung |

Urheberrechtshinweise und Lizenztexte: [`THIRD-PARTY-LICENSES/`](THIRD-PARTY-LICENSES/) und
[`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md). Diese Lizenzen bleiben von der GeoPyCAD-Lizenz unberührt.

## Haftungsausschluss

GeoPyCAD wird „wie besehen“ bereitgestellt. Es ist ein technisches Werkzeug; Ergebnisse sollten, wo nötig,
fachlich geprüft werden.

## Copyright und Kontakt

Copyright © 2026 Marc Büchau (manthicode). Alle Rechte vorbehalten.
„GeoPyCAD“ ist der Produktname dieser Software.

Webseite: https://www.geopycad.com/ · Support und Lizenzanfragen: support@geopycad.com
