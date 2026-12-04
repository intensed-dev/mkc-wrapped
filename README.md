# MKC Wrapped 2026

Mobile-first Fullscreen-Jahresrückblick-Experience für den MKC. Die Umsetzung ist statisch und direkt mit klassischem GitHub Pages kompatibel.

## Lokal ansehen
Die Seite muss über einen lokalen HTTP-Server oder GitHub Pages geöffnet werden, weil `data.json` per `fetch()` geladen wird. Es ist kein npm und kein Build-Schritt erforderlich.

## Inhalte bearbeiten
Alle Kennzahlen und Texte befinden sich in [`data.json`](data.json). Die Zahlen im ersten Entwurf sind Demodaten und müssen vor Veröffentlichung ersetzt werden.

Wichtige Felder: `newspapers`, `membersStart`, `newMembers`, `membersNow`, `events`, `competitions`, `jjpPlacement`, `socialPosts`, `merchItems`, `editorialPieces`, `designProjects`. Die Highlights werden im Array `highlights` gepflegt.

## Navigation und Accessibility
- Scrollen oder Wischen zwischen Kapiteln
- Vor/Zurück-Buttons und Tastatur (Pfeiltasten, Leertaste, Home, End)
- Kapitel-Fortschritt und Motion-Schalter
- `prefers-reduced-motion` wird berücksichtigt

## GitHub Pages
Repository Settings → Pages → **Deploy from a branch** → Branch `main` → Ordner `/ (root)`.

## Projektstruktur
```
.
├── index.html
├── data.json
├── css/style.css
├── js/app.js
└── map/DEEPDEV.md
```