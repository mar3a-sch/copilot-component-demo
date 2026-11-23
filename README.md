# Copilot Component Demo

Live-Demo-Repository zur Präsentation **„GitHub Copilot – vom Autocomplete zum KI-Teammitglied“**
im Modul Komponentenbasierte Entwicklung.

Eine kleine React-App („Component Shop“), an der gezeigt wird, wie GitHub Copilot
komponentenbasierte Entwicklung beschleunigt – von der Inline-Vervollständigung über den
Agent Mode bis zum Cloud Agent, der selbstständig einen Pull Request öffnet.

## Starten

In IntelliJ IDEA: **File → Open…** → diesen Ordner wählen, dann im Terminal:

```bash
npm install
npm run dev     # App auf http://localhost:5173
npm test        # Tests mit Vitest
```

## Struktur

```
.github/
  copilot-instructions.md       ← Projektregeln, die Copilot bei jeder Anfrage befolgt
  prompts/new-component.prompt.md ← wiederverwendbarer Prompt (/new-component)
src/
  components/
    Button/                     ← Referenzkomponente (Konventionen)
    ProductCard/                ← zusammengesetzte Komponente
  utils/
    formatPrice.ts
    discount.ts                 ← Demo Schritt 1 (Inline-Vorschläge)
```

## Demo-Ablauf

Siehe [DEMO.md](DEMO.md). Der Branch `demo-solution` enthält das erwartete Ergebnis
als Fallback, falls während der Live-Demo etwas schiefgeht.
