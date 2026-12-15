# Juice Shop · Lösungen für die Kursleitung

Dieses ZIP ist dein separates Playwright-Projekt mit fertigen Tests. Für die Teams verwendest du das Workshop-Repo mit den TODO-Aufgaben.

## Start

ZIP entpacken und im Ordner mit `package.json` ausführen.

```bash
npm ci
npm run setup
npm run reference
```

Der Referenzlauf enthält die zehn Teamlösungen T01–T10 und den T11-Ersatztest zur Preissortierung. Alle elf Tests sollen auf der Referenz bestehen.

## Einzelnen Test oder beide Shops prüfen

```bash
npm run human -- --grep T08 --headed
npm run challenge -- --grep T08 --headed
npm run report
```

Mit `--headed` öffnet sich Chromium und zeigt die Klicks. Ersetze T08 durch die gewünschte ID. Ohne Test-ID umfasst `npm run challenge` alle elf Tests auf beiden Shops. In der Challenge sollen T01–T06 und T08–T11 an der fachlichen Prüfung scheitern. T07 soll auch dort bestehen. Der Gesamtlauf liefert deshalb Exitcode 1.

## Dateien für Person 2

- `tests/human/` enthält je eine fertige Lösung pro Teamaufgabe.
- `tests/ai/T11-ki.spec.ts` enthält den fertigen Ersatz für die Live-Demo. Er prüft für A03, ob nach „Preis aufsteigend“ Zitronensaft als erstes Produkt erscheint.
- `tests/examples/demo-apfelsaft.spec.ts` enthält den kurzen Playwright-Demotest.

## Sichtbare Demos am Beamer

```bash
npm run examples -- --headed
npm run ai -- --headed
```

Der erste Befehl startet die Apfelsaft-Demo. Der zweite startet den fertigen T11-Ersatztest. Für den Inspector startest du mit `npm run examples -- --debug` oder `npm run ai -- --debug`. Mit **Step over** führst du jeweils den nächsten Schritt aus.
