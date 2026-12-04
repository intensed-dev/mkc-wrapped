# DEEPDEV – MKC Wrapped

Workflow: exactly 10 cycles. Version: `3.1` (prompt 3, repetition 1).

## Prompt 3 – Typografie und Kennzahlen-Folien

### Cycle 3.1 – Diagnose der Typografie
- Review: Space Grotesk plus DM Sans, stark negative Laufweiten und weit gesperrte Labels erzeugten einen künstlich-technischen Eindruck.
- Fix: eine konsistente Schriftfamilie (DM Sans) für Headlines, Zahlen und Fließtext; moderate Laufweiten und natürlichere Zeilenhöhe.

### Cycle 3.2 – Vereinfachung der visuellen Sprache
- Review: Körnung, starke Glow-Flächen und mehrere Akzent-Effekte konkurrierten mit den Inhalten.
- Fix: Grain entfernt, Ambient-Lichter deutlich reduziert und die Gestaltung auf Typografie, Farbe und Weißraum konzentriert.

### Cycle 3.3 – Kennzahlen-Layout prüfen
- Review: `.stat-trio` stellte drei Werte gleichzeitig in kleinen Spalten dar; `.stat-pair` kombinierte zwei Mitgliederwerte auf einer Folie.
- Fix: beide Mehrfach-Kennzahlenlayouts vollständig entfernt.

### Cycle 3.4 – Community aufteilen
- Review: Mitglieder zu Jahresbeginn, Neuzugänge und aktueller Stand waren gleichzeitig auf einer Folie sichtbar.
- Fix: drei eigenständige Folien mit je einer Kennzahl und einem kurzen erklärenden Satz.

### Cycle 3.5 – Redaktion und Gestaltung aufteilen
- Review: redaktionelle Beiträge, Designprojekte und Social Posts waren in einem Trio zusammengefasst.
- Fix: je eine eigene Folie für Redaktion, Gestaltung und Social Media.

### Cycle 3.6 – Aktivitäten aufteilen
- Review: Veranstaltungen, Wettbewerbe und Merch waren in einem Trio zusammengefasst.
- Fix: je eine eigene Folie für Veranstaltungen, Wettbewerbe und Merch.

### Cycle 3.7 – Story-Rhythmus neu ordnen
- Fix: 14 Folien in klarer Reihenfolge: Intro, drei Community-Momente, Print, Redaktion, Gestaltung, Social Media, Veranstaltungen, Wettbewerbe, Merch, JJP, qualitative Highlights, Abschluss.
- Review: jede quantitative Kennzahl hat einen einzigen klaren Auftritt; JJP bleibt ein eigener besonderer Moment.

### Cycle 3.8 – Lesbarkeit und responsive Größen
- Fix: Zahlen auf Mobilgeräten größer, Labels weniger gesperrt, Headlines mit moderater Laufweite und natürlichem Zeilenabstand.
- Review: Layout bleibt zentriert und darf bei kurzen Viewports in der Höhe wachsen.

### Cycle 3.9 – JavaScript und Datenfluss prüfen
- Fix: vorhandene Datenstruktur beibehalten, Eingaben weiterhin escapen, Count-up nur für numerische Werte ausführen, Reduced Motion respektieren.
- Review: keine neue Abhängigkeit und kein Build-Schritt erforderlich.

### Cycle 3.10 – Abschlussprüfung
- Geprüft: HTML lädt nur noch DM Sans; CSS enthält keine Space-Grotesk- oder Mehrfach-Statistikregeln; JS erzeugt für jede Kennzahl eine eigene Folie.
- Geprüft: alle 11 Pflichtfelder bleiben vorhanden; jede Kennzahl wird genau einmal gerendert; drei Mitgliederwerte und sechs kreative/organisatorische Counts sind getrennt.
- Geprüft: Story-Reihenfolge, Scroll-Snap, Reduced Motion, sichere Textausgabe und Fehler-Fallback bleiben erhalten.
- Einschränkung: GitHub-Dateiinhalte wurden statisch geprüft. Ein Browser-/Runtime-Test, lokaler HTTP-Test, Live-Pages-Test und physischer Gerätetest wurden nicht ausgeführt.

## Aktuelle technische Hinweise
- Statisches HTML/CSS/Vanilla-JavaScript; kein Build-Tooling.
- GitHub Pages Deployment aus `main` und Repository-Root.
- Alle Beispielwerte in `data.json` vor Veröffentlichung ersetzen.
