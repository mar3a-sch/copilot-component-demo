# Copilot-Instructions für dieses Repository

Dieses Projekt ist eine **komponentenbasierte React-App** (React 18, TypeScript, Vite, Vitest).
Halte dich bei jedem Vorschlag an diese Konventionen:

## Komponenten
- Jede Komponente liegt in einem eigenen Ordner: `src/components/<Name>/`
- Dateien pro Komponente: `<Name>.tsx`, `<Name>.css`, `<Name>.test.tsx`, `index.ts` (Re-Export)
- Funktionale Komponenten mit **benannten Exports**, keine Default-Exports
- Props als exportiertes `interface <Name>Props` mit JSDoc-Kommentar pro Prop
- CSS-Klassen nach BEM: `.komponente`, `.komponente__element`, `.komponente--modifier`
- Farben nur über die CSS-Variablen aus `src/index.css`
- Barrierefreiheit: semantische HTML-Elemente, `aria-label` wo nötig

## Tests
- Jede Komponente bekommt Tests mit Vitest + React Testing Library
- Teste Verhalten aus Sicht der Nutzenden (`getByRole`, `getByLabelText`), nicht Implementierungsdetails
- Testbeschreibungen auf Deutsch

## Allgemein
- Kommentare und UI-Texte auf Deutsch
- Nach Änderungen `npm test` ausführen und sicherstellen, dass alles grün ist
