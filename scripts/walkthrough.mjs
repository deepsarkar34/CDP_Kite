// Click through every beat; fail on console errors; check key numbers; save screenshots to artifacts/.
// Usage: npm run build && npm run preview   (then in another terminal)   npm run walkthrough
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const url = process.argv[2] || 'http://localhost:4173/';
const out = 'artifacts';
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
const errors = [];
const expect = (cond, msg) => { if (!cond) errors.push(msg); };
page.on('pageerror', e => errors.push(`pageerror: ${e.message}`));
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`console ${m.type()}: ${m.text()}`); });
const stage = () => page.locator('.stage').innerText();
// Map buttons by step number (the map is grouped by platform, so DOM order is not step order).
const stepBtn = (pg, n) => pg.locator('.step').filter({ has: pg.locator('.n', { hasText: new RegExp(`^${String(n).padStart(2, '0')}$`) }) });

await page.goto(url);
await page.waitForTimeout(600);
expect(await page.locator('.step').count() === 15, 'expected 15 steps on the map');
expect((await page.locator('.topbar').innerText()).includes('Synthetic data only'), 'Synthetic data banner');

// Every beat, forward with the keyboard.
let beat = 0;
while (true) {
  await page.waitForTimeout(1400);
  const cur = await page.locator('.step[aria-current="step"] .n').innerText().catch(() => '');
  await page.screenshot({ path: `${out}/beat-${String(beat).padStart(2, '0')}-step-${cur || 'x'}.png` });
  if (await page.locator('.foot .btn.primary').isDisabled()) break;
  await page.keyboard.press('ArrowRight');
  beat++;
}
console.log(`${beat + 1} beats`);

// Back works.
await page.keyboard.press('ArrowLeft'); await page.waitForTimeout(400);
expect((await page.locator('.foot .dots').getAttribute('aria-label')).startsWith(`Beat ${beat} `), 'ArrowLeft goes back one beat');

// Key screens.
await page.keyboard.press('r'); await page.keyboard.press('6');
for (let i = 0; i < 4; i++) { await page.keyboard.press('ArrowRight'); await page.waitForTimeout(300); }
await page.waitForTimeout(1200);
let t = await stage();
expect(t.includes('1 profile') && t.includes('Patient and caregiver'), 'Identity: one profile each, linked');
await page.screenshot({ path: `${out}/identity-after.png` });

await page.keyboard.press('9'); await page.waitForTimeout(4200);
t = await stage();
expect(t.includes('31') && t.includes('Includes Maria Delgado'), 'Segments: builder ends at 31 with Maria');
await page.screenshot({ path: `${out}/segments-builder.png` });
await page.keyboard.press('ArrowRight'); await page.waitForTimeout(2200);
t = await stage();
for (const n of ['31', '18', '64', '22', '47']) expect(t.includes(n), `Segments: count ${n}`);
await page.keyboard.press('ArrowRight'); await page.waitForTimeout(1500);
expect((await stage()).includes('9 patients in both, including Maria'), 'Segments: overlap 9');
await page.screenshot({ path: `${out}/segments-overlap.png` });

// Next best experience (step 10): click it on the map, then play all beats.
await stepBtn(page, 10).click();
await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight'); await page.waitForTimeout(6500);
t = await stage();
expect(t.includes('Today') && t.includes('Tomorrow') && t.includes('Held'), 'NBE: today, tomorrow, held');
expect(t.includes('Written back'), 'NBE: written back to Data 360');
await page.screenshot({ path: `${out}/nbe-decision.png`, fullPage: true });
await page.keyboard.press('c'); await page.waitForTimeout(500);
expect((await stage()).includes('no email consent for David'), 'NBE: consent off blocks the kit');
await page.screenshot({ path: `${out}/nbe-consent-off.png`, fullPage: true });
await page.keyboard.press('c');

// Notes panel shows the Say line; it is not on the stage.
await page.keyboard.press('0'); await page.keyboard.press('n'); await page.waitForTimeout(500);
expect((await page.locator('.notes-panel').innerText()).includes("Maria has been referred, and she's about to stall."), 'Notes: Say line');
expect(!(await stage()).includes("about to stall"), 'Say line is not on the main screen');
await page.screenshot({ path: `${out}/notes-panel.png` });
await page.keyboard.press('n');

// Step 0: journey version, no flow overview, no signal cards.
await page.keyboard.press('r'); await page.keyboard.press('0'); await page.waitForTimeout(3800);
t = await stage();
expect(t.includes('You are here') && t.includes('Will she get here?') && t.includes('What Kite can see today'), 'Step 0: journey line and what Kite can see');
expect(!/flow we will follow/i.test(t) && !new RegExp('stall' + 'ing', 'i').test(t), 'Step 0: no flow overview, no old signal tags');
expect((await page.locator('.cj-node.here').count()) === 2 && (await page.locator('.cj-node.done').count()) === 5, 'Step 0: 5 done, 2 here');
await page.screenshot({ path: `${out}/step0-journey.png` });

// Navigation: active platform group lights up on every step; labels are not cut off.
for (let s = 0; s < 15; s++) {
  await stepBtn(page, s).click(); await page.waitForTimeout(150);
  const litHasCur = await page.evaluate(() => !!document.querySelector('.zone.lit .step[aria-current="step"]'));
  expect(litHasCur, `Nav: step ${s} is inside a lit group`);
  const dims = await page.locator('.zone.dim').count();
  expect(dims >= 5, `Nav: other groups dimmed on step ${s}`);
}
const cut = await page.evaluate(() => [...document.querySelectorAll('.zone-name')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent));
expect(cut.length === 0, `Nav: truncated labels ${cut}`);
const d360 = await page.locator('.zone.pf-d360 .step .n').allInnerTexts();
expect(d360.join(',') === '04,05,06,07,08,09,11', `Nav: Data 360 group is ${d360}`);

// Step 05: Gold table column, four custom objects with source and Maria's row, connectors to Individual.
await stepBtn(page, 5).click(); await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight'); await page.waitForTimeout(2200);
t = await stage();
expect(['Gold table', 'mc_subscribers', 'web_and_program_contacts', 'kk_patient_id', 'linked by Kite Konnect patient ID', 'Risk Score', 'from gold.model_scores', '0.78 · High', 'Not yet confirmed'].every(x => t.includes(x)), 'Step 05: mapping table, custom objects and examples');
expect(!t.includes('Open tasks'), 'Step 05: no Open tasks field');
expect(await page.locator('.dm-lines path').count() === 4, 'Step 05: four connectors to Individual');
expect(await page.locator('.dm-table tr.hl').innerText().then(x => x.includes('Individual')), 'Step 05: Individual row highlighted');
await page.screenshot({ path: `${out}/step05-data-model.png` });

// Step 14: ten sections in order, nav follows the section being built.
await page.keyboard.press('End'); await page.waitForTimeout(450 + 1300 * 1.5);
expect(await page.locator('.zone.pf-dbx.lit').count() === 1, 'Step 14: Databricks group lit while section 2 builds');
await page.waitForTimeout(1300 * 9 + 800);
t = await stage();
expect(t.includes('0.31') && t.includes('Kite saw it happen in one place') && t.includes('Illustrative'), 'Step 14: outcome, closing line and strip');
expect((await page.locator('.p360 .p360-sec, .p360-sec').count()) >= 9, 'Step 14: sections rendered');
expect(await page.locator('.cj').count() === 1, 'Step 14: journey line reused');
expect(await page.locator('.zone.pf-outcome.lit').count() === 1, 'Step 14: back to the Outcomes group when done');
await page.screenshot({ path: `${out}/step14-patient360.png`, fullPage: true });

// Narrow screen and reduced motion: finished states at once, no sideways scroll on any step.
const narrow = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
narrow.on('pageerror', e => errors.push(`pageerror (narrow): ${e.message}`));
narrow.on('console', m => { if (m.type() === 'error') errors.push(`console (narrow): ${m.text()}`); });
await narrow.goto(url); await narrow.bringToFront(); await narrow.waitForTimeout(600);
await narrow.keyboard.press('9'); await narrow.waitForTimeout(500);
expect((await narrow.locator('.stage').innerText()).includes('Includes Maria Delgado'), 'Reduced motion: segment finished at once');
for (let s = 0; s < 15; s++) {
  await stepBtn(narrow, s).click(); await narrow.waitForTimeout(250);
  const overflow = await narrow.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow <= 1, `Narrow: step ${s} scrolls sideways by ${overflow}px`);
}
await narrow.keyboard.press('6'); await narrow.waitForTimeout(400);
await narrow.screenshot({ path: `${out}/narrow-identity.png`, fullPage: true });
await narrow.close(); await page.bringToFront();

// Technical layer on a few steps.
await page.keyboard.press('7'); await page.keyboard.press('d'); await page.waitForTimeout(800);
expect((await stage()).includes('Technical detail'), 'Technical layer opens with D');
await page.screenshot({ path: `${out}/profile-technical.png`, fullPage: true });

await browser.close();
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('Walkthrough OK, no console errors.');
