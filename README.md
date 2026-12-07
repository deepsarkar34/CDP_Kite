# Kite CAR-T Patient 360 demo

A presenter-driven web demo for Kite data and marketing tech leads. It follows Maria, a synthetic patient referred for anito-cel, from capture through Databricks, Salesforce Data 360 and a proposed next best experience layer to the people and systems that act, and back again.

**Synthetic data only.** Every person, record and number is invented. No real Kite data.

- Source of truth: [`DEMO_SPEC.md`](DEMO_SPEC.md)
- All demo content (persona, numbers, segments, labels, talk track): [`src/data/kiteDemo.json`](src/data/kiteDemo.json). Edit this file to change the story; screens read from it.

## Run it locally

Needs Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173). For a pitch, build once and serve the static files, which also works offline:

```bash
npm run build
npm run preview
```

The `dist/` folder can also be opened from any static host.

## Presenting

| Key | Action |
|---|---|
| → / Space / PageDown | next beat (works with most clickers) |
| ← / PageUp | previous beat |
| 0 to 9 | jump to steps 0 to 9 (click the map for steps 10 to 14) |
| Home / End | first / last step |
| N | presenter notes panel in this window (the "Say" line and talk track) |
| P | separate presenter window with notes, next beat and timer |
| D | technical detail on or off |
| C | David's email consent on or off (changes the next best experience, activation and his journey) |
| T | dark stage |
| F | fullscreen |
| R | reset |

The "Say" line for each step lives only in the notes panel and the presenter window, never on the main screen.

## The 15 screens

| Step | Screen | Zone |
|---|---|---|
| 0 | Setting the scene: Maria's CAR-T journey, day 12 | Story |
| 1 | Capture | Capture (Kite source systems) |
| 2 | Land, govern, engineer | Databricks |
| 3 | AI and models | Databricks |
| 4 | Data streams and patient space | Data 360 |
| 5 | Data model | Data 360 |
| 6 | Identity resolution | Data 360 |
| 7 | Unified profile | Data 360 |
| 8 | Calculated insights | Data 360 |
| 9 | Segments | Data 360 |
| 10 | Next best experience | Next best experience layer (proposed), attached to Data 360 |
| 11 | Activation | Data 360 |
| 12 | Where it acts | Where it acts (Kite's tools) |
| 13 | Safety routing | Outcomes |
| 14 | Maria's Patient 360, day 21 | Outcomes |

The top navigation groups steps by platform, one colour each: Kite source systems grey, Databricks pink, Data 360 purple, next best experience orange, Kite's tools blue. The active step's whole group lights up and the rest dim. On step 14 the navigation follows the section being built.

## Checks

```bash
npm test
```

Unit tests check navigation, that every number matches the spec, the next best experience decision (with and without David's consent), that Data 360 gets about 60% of the beats, and that none of the words the spec forbids appear anywhere outside `DEMO_SPEC.md` (the word list is read from the spec).

```bash
npm run build
npm run preview
```

Then, in a second terminal:

```bash
npm run walkthrough
```

The walkthrough uses Playwright to step through all beats, fails on any console error, checks the key screens, tests a phone-width screen with reduced motion, and saves screenshots to `artifacts/`.

## Code map

- `src/data/kiteDemo.json`: all content
- `src/beats.ts`: steps and beats, built from the data file
- `src/store.ts`, `src/sync.ts`, `src/keyboard.ts`: state, presenter-window sync, keys
- `src/nbe.ts`: next best experience rules and ranking
- `src/stages/*.tsx`: one component per screen
- `src/presenter/`: notes panel and presenter window

Built with React, TypeScript, Vite, framer-motion and zustand. The shell, step framework, animations and presenter flow are carried over from the earlier Data 360 demo.
