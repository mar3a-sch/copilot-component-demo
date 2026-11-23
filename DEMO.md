# Live-Demo-Drehbuch (5 Minuten)

## Vorbereitung (am Abend vorher / 15 Min. vor dem Vortrag)

- [ ] IntelliJ IDEA (Ultimate) öffnen, Plugin „GitHub Copilot“ installiert, mit GitHub angemeldet
      (Copilot-Symbol unten rechts aktiv)
- [ ] Repo geklont, `npm install` ausgeführt, `npm test` grün
- [ ] `npm run dev` läuft im IntelliJ-Terminal (Alt+F12 / ⌥F12), Browser-Tab mit http://localhost:5173 offen
- [ ] Präsentationsmodus: View → Appearance → Enter Presentation Mode
      (oder Settings → Editor → Font auf ~20), dunkles Theme (z. B. „Dark“)
- [ ] Copilot Chat über das Copilot-Symbol in der rechten Seitenleiste geöffnet,
      oben im Chat den Modus **Agent** ausgewählt
- [ ] **Cloud Agent:** Das Issue aus Schritt 3 am Vortag anlegen und Copilot zuweisen,
      damit der Pull Request schon fertig ist (dauert einige Minuten)
- [ ] Benachrichtigungen aus, Do-not-Disturb an
- [ ] Fallback: Branch `demo-solution` ist gepusht

## Schritt 1 – Inline-Vorschläge (≈ 1 Min.)

1. `src/utils/discount.ts` öffnen. Der Kommentar beschreibt die Funktion.
2. Unter dem Kommentar tippen: `export function applyDiscount`
3. Ghost Text erscheint → **Tab** zum Übernehmen.
4. Sagen: *„Copilot nutzt den Kommentar und den offenen Code als Kontext – inklusive der
   Regel mit dem RangeError.“*

## Schritt 2 – Agent Mode baut eine Komponente (≈ 2,5 Min.)

1. Kurz `.github/copilot-instructions.md` zeigen: *„Das sind unsere Komponenten-Konventionen.
   Copilot liest sie bei jeder Anfrage automatisch mit.“*
2. Im Copilot Chat von IntelliJ (Modus **Agent**) eingeben:

   > Erstelle eine RatingStars-Komponente, die eine Bewertung von 0 bis 5 als Sterne anzeigt
   > (halbe Sterne erlaubt, barrierefrei mit aria-label wie „4,5 von 5 Sternen“).
   > Binde sie in die ProductCard ein und schreibe Tests.

3. Zeigen, wie der Agent **mehrere Dateien** anlegt (Ordner, CSS, Test, index.ts) und
   `npm test` ausführt.
4. Änderungen im Chat übernehmen (Accept/Keep), Browser zeigen: Sterne erscheinen
   auf den Produktkarten.
5. Sagen: *„Ich habe nicht beschrieben, wie die Ordnerstruktur aussieht oder dass BEM
   verwendet wird – das kam aus den Instructions.“*

## Schritt 3 – Cloud Agent: Issue → Pull Request (≈ 1 Min.)

Issue (am Vortag anlegen, Copilot als Assignee):

> **Titel:** Warenkorb-Zähler als eigene CartBadge-Komponente
>
> Der Warenkorb-Zähler in `App.tsx` ist aktuell nur Text. Erstelle eine wiederverwendbare
> `CartBadge`-Komponente (Zahl im Kreis, bei 0 ausgegraut, aria-live für Screenreader)
> nach den Konventionen in `.github/copilot-instructions.md`, inklusive Tests.

Live zeigen: den fertigen **Pull Request** von Copilot, Beschreibung, geänderte Dateien,
grüne Checks. Sagen: *„Während ich hier präsentiert habe, hat Copilot in der Cloud gearbeitet.“*

## Schritt 4 – Abschluss (≈ 30 Sek.)

Optional Copilot Code Review auf dem PR anfordern oder einfach zurück zur Folie
„Grenzen & Risiken“: *„Ich bleibe verantwortlich – ich reviewe jeden Vorschlag.“*

## Wenn etwas schiefgeht

- Copilot antwortet langsam → weiterreden, erklären, was im Hintergrund passiert
  (Kontext sammeln, Plan, Tool-Aufrufe)
- Ergebnis falsch → das ist eine **Stärke für die Diskussion**: Folgeprompt
  „Die Tests schlagen fehl, bitte korrigieren“ zeigen
- Komplett offline → `git checkout demo-solution` und Ergebnis erklären
