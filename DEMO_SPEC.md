<!-- Source of truth for this demo. Original request, updated with the round 2 changes (platform colours, navigation, step 0 journey, step 14 Patient 360). <KITE_REPO> is deepsarkar34/CDP_Kite. -->

# Task: Build the Kite CAR-T Patient 360 demo by adapting the Regeneron demo

## Repos
- SOURCE (read only, do not modify): deepsarkar34/CDP, branch feat/cdp-demo-v1. This is the Regeneron Data 360 demo you built earlier.
- TARGET: <KITE_REPO>. Work on a new branch feat/kite-demo-v1, push it, and open a pull request to main. Do not push to main.

## Step 1: Set up
1. Copy the Regeneron demo code from SOURCE into TARGET. Keep the shell, navigation, step framework, animations, styling and presenter flow.
2. Save this entire prompt into TARGET as DEMO_SPEC.md and treat it as the source of truth.
3. Move ALL demo content (persona, numbers, segment names and counts, labels, talk track) into one data file (e.g. src/data/kiteDemo.json). Screens read from it. No hard-coded story text in components.

## Context
- Client: Kite Pharma (Gilead's CAR-T company). Use case: Patient 360, Kite's priority.
- Audience: Kite data and marketing tech leads. Business-friendly, technically credible.
- Kite stack: Kite Konnect (patient services portal on Salesforce, holds health data), AWS Glue, Databricks with Delta Lake, Unity Catalog, Salesforce Data 360, Marketing Cloud, Veeva CRM, Tableau, Informatica MDM.
- Flow: Capture → Databricks (engineer, AI and models) → Data 360 (streams, model, identity, profile, insights, segments) → Next best experience layer (sits AFTER Data 360; reads model scores from Databricks) → Data 360 activation → Kite Konnect case managers, Marketing Cloud, Tableau (Veeva shown greyed out) → outcomes back to Databricks.
- Data 360 should get about 60% of the demo's emphasis.

## Persona (synthetic data only; show a "Synthetic data only" banner)
- Maria, 64, relapsed/refractory multiple myeloma (RRMM), referred to an ATC for anito-cel 12 days ago.
- David, her son and caregiver.
- Tom, a different patient 9 days after infusion (used only in step 13).
- Care team (synthetic): referring oncologist Dr. Alan Reyes (community practice); ATC Bayview Cancer Institute, 140 miles away; case manager Priya Shah (Kite Konnect). David lives in Phoenix, AZ.

## Platform colours (navigation, step headers, final recap)
- Kite source systems: slate grey
- Databricks: pink/magenta
- Salesforce Data 360: purple
- Next best experience layer (proposed): orange
- Kite's tools (Kite Konnect, Marketing Cloud, Tableau; Veeva greyed): blue
- Story and Outcomes groups: neutral cyan

## Navigation
Steps are grouped by platform in the top navigation (step numbers are not changed):
- Story: 00 Scene
- Capture (Kite source systems): 01 Capture
- Databricks: 02 Engineer, 03 AI and models
- Salesforce Data 360: 04 Streams, 05 Data model, 06 Identity, 07 Profile, 08 Insights, 09 Segments, 11 Activation
- Next best experience layer (proposed): 10 Next best experience, shown as a loop attached above the Data 360 group, not as a stage in the left-to-right line
- Where it acts (Kite's tools): 12 Where it acts
- Outcomes: 13 Safety, 14 Patient 360
No group label is truncated. The active step's button and its whole platform group are highlighted in the platform colour; the other groups are dimmed. Each step also shows a platform chip above its heading.

## Screens
Step 0 – Setting the scene (Maria's CAR-T journey, day 12). No flow overview screen and no separate signal cards.
- Compact patient header: Maria Delgado, 64, relapsed/refractory multiple myeloma (RRMM), anito-cel, Bayview Cancer Institute (ATC, 140 miles), caregiver David Delgado (son, Phoenix AZ).
- Main visual: the 11-step CAR-T journey line in four phases (A Diagnosis, B Referral, C Getting to treatment, D Treatment and after): 1 Diagnosed with multiple myeloma, 2 Treated by the local oncologist, 3 Cancer returns or stops responding, 4 Oncologist considers CAR-T, 5 Refers patient to an ATC, 6 ATC evaluation and caregiver plan, 7 Insurance approval, 8 Cell collection (apheresis), 9 Cells made; bridging if needed, 10 Conditioning and infusion, 2 week stay, 11 Home; follow up for up to 15 years. Steps 1–5 done; steps 6–7 "You are here", pulsing amber, with pins "Approval pending 12 days" and "No caregiver confirmed"; steps 8–11 greyed, "Will she get here?".
- "What Kite can see today", separate unconnected boxes with grey source tags: journey steps 1–3 "At the local oncologist. Kite can't see this."; journey steps 4–7 "Kite Konnect: referral, approval status, case notes"; "Marketing Cloud: 1 email opened in 14 days"; "Web and patient programs: David's support form, nurse navigator call".
- Closing line: "Kite's goal: see Maria's whole journey in one place, and act before she stalls. The next 14 steps show how."
- The journey line is a reusable component; step 14 uses it again.
- Say (presenter notes only): "Maria has been referred, and she's about to stall."

Step 1 – Capture: four sources arrive, with health data fields flagged.
- Kite Konnect: enrollment, assigned ATC, journey stage, milestone dates, case manager, case notes
- Marketing Cloud: email opens and clicks
- Web and patient programs: support-page form from David, nurse navigator call
- Consent records
- Presenter note (Notes panel only): "Follow along at the top: Maria's data goes from capture, through Databricks, into Data 360, gets a decision, and lands in Kite's tools."

Step 2 – Databricks, land, govern, engineer: AWS Glue → Delta Lake Bronze → Silver → Gold via Lakeflow pipelines. Unity Catalog tags and masks health data. A data quality check catches Maria's duplicate enrollment. Delta time travel shows her record "as of day 12."

Step 3 – Databricks, AI and models:
- Case note: "Son may help but works out of state; insurer asked for more documents."
- Databricks AI Functions (ai_extract, ai_classify) output: caregiver = not confirmed; delay reason = payer prior authorization.
- MLflow drop-off risk model: 0.78 (high). Drivers: 12 days approval pending, no caregiver, 140 miles to ATC.

Step 4 – Data 360, data streams and patient space: nine Gold Delta tables arrive with zero copy as data streams into a dedicated patient data space: gold.patient_profile, gold.mc_subscribers, gold.web_and_program_contacts, gold.consent, gold.email_engagement, gold.journey_milestones, gold.caregiver_links, gold.case_manager_assignments, gold.model_scores. Show the HCP and account space as separate and locked.

Step 5 – Data 360, data model. Every Gold table from step 4 appears on this screen.
- Left table, columns Gold table · Source field → Data 360 object:
  - patient_profile · first_name, last_name → Individual
  - patient_profile, mc_subscribers, web_and_program_contacts · email → Email (contact point)
  - patient_profile, web_and_program_contacts · phone → Phone (contact point)
  - patient_profile · kk_patient_id → Kite Konnect patient ID (party identification)
  - consent · channel, purpose, status → Consent
  - email_engagement · event_type, event_date → Email Engagement (standard)
- Right side, caption "Custom objects: CAR-T information Salesforce has no standard box for." Each object shows "from gold.<table>", its fields as chips and Maria's example row:
  - Journey Milestone (from gold.journey_milestones): Milestone, Date, Status, ATC → "Insurance approval requested · Day 2 · Pending · Bayview Cancer Institute"
  - Caregiver Relationship (from gold.caregiver_links): Patient, Caregiver, Relation, Confirmed → "Maria Delgado → David Delgado · Son · Not yet confirmed"
  - Case Manager Assignment (from gold.case_manager_assignments): Patient, Case manager, Assigned since, Status → "Maria Delgado → Priya Shah · Day 1 · Active". No "Open tasks": tasks live in Kite Konnect, not in a Gold table.
  - Risk Score (from gold.model_scores): Score, Band, Drivers, Scored on → "0.78 · High · approval pending, no caregiver, 140 miles"
- Beat 3 draws a thin connector from each custom object to the Individual row, labelled "linked by Kite Konnect patient ID". On narrow screens the connector becomes a line of text under each object.
- The ID field is labelled kk_patient_id everywhere.

Step 6 – Data 360, identity resolution (key screen):
- Rule 1: exact Kite Konnect ID. Rule 2: name plus exact email. Rule 3: cleaned phone plus last name.
- Kite Konnect wins on name and address.
- Before: 4 records for Maria, 2 for David. After: 1 profile each, linked as patient and caregiver.

Step 7 – Data 360, unified profile (key screen): milestone timeline, assigned ATC, case manager, consent by channel, David linked, email activity (1 open in 14 days), risk score 0.78 from Databricks.

Step 8 – Data 360, calculated insights: days approval pending 12 (usual 7), caregiver confirmed No, days in current stage 12, engagement low. One real-time insight: "cells shipped" fires when that milestone lands.

Step 9 – Data 360, segments (key screen). 240 enrolled anito-cel patients, consent filter applied:
- Approval pending too long: 31
- No caregiver confirmed: 18
- Waiting for cells: 64
- Infusion scheduled: 22
- Home after the 2 week watch: 47
- Overlap: 9 patients in the first two, including Maria.

Step 10 – Next best experience (key screen). Label the layer "Next best experience layer (proposed)". No product name.
- Candidates: case manager call to ATC financial team; caregiver kit to David; education email; financial support info.
- Rules first: safety first; at high risk a person acts before email; max one message a day; hold education while approval is open; consent per channel.
- Then rank by predicted chance of keeping Maria on track.
- Decision with reasons: Today = case manager call. Tomorrow = caregiver kit to David. Held = education email.
- Written back to Maria's profile in Data 360.

Step 11 – Data 360, activation: data action creates a case manager task in Kite Konnect; Marketing Cloud caregiver readiness journey with consent check; Tableau. Veeva greyed out with the note "HCP and account space only. Patient data never goes to the field."

Step 12 – Where it acts, three panels:
- Kite Konnect task: "Approval pending 12 days, no caregiver. Call the ATC financial team today."
- Marketing Cloud: David's caregiver readiness journey (day 1 email, day 3 checklist).
- Tableau: referral-to-infusion funnel, patients stalled by stage, days per stage.

Step 13 – Safety routing: Tom replies to a follow-up survey "Fever since yesterday." AI flags a possible side effect → safety team intake, case manager alerted. Never used for marketing.

Step 14 – Maria's Patient 360, day 21 (replaces "Outcome and learning"). Step 7 is day 12, before anything happened; step 14 is day 21, what Kite did and what changed. Maria at the centre; ten sections animate in once on entering the step (with a Replay control), in demo order, each tagged with the step(s) it came from and in its platform colour. While a section animates in, it and its platform group in the navigation are highlighted.
1. Sources (step 1, grey): Kite Konnect, Marketing Cloud, web and patient programs, consent.
2. Databricks signals (steps 2–3, pink): duplicate removed; caregiver not confirmed and prior authorization delay read from case notes; risk 0.78.
3. Identity (step 6, purple): 4 records → 1 Maria; 2 → 1 David, linked as caregiver.
4. Profile (step 7, purple): who she is; care team (Dr. Alan Reyes, community practice; Bayview Cancer Institute, 140 miles; Priya Shah, Kite Konnect; David, now confirmed); consent: email yes (David), phone yes, SMS no. Note: "Care team shown for context only; patient data is never used to target HCPs."
5. Insights (step 8, purple): approval pending 12 days → cleared day 15.
6. Segments (step 9, purple): Approval pending too long entered day 8, left day 15; No caregiver confirmed entered day 3, left day 16; Waiting for cells from day 21.
7. Decisions (step 10, orange): case manager call day 12; caregiver kit to David day 13; education email held, then released day 16.
8. Actions delivered (steps 11–12, purple then blue): Data 360 sent the actions; case manager task completed in Kite Konnect; David's Marketing Cloud journey completed.
9. Outcome (blue): the step 0 journey line with steps 6, 7 and 8 complete; drop-off risk 0.78 → 0.31, recalculated in Databricks after outcomes flowed back.
10. Closing line: "Maria is back on the path to infusion, and Kite saw it happen in one place."
Bottom strip labelled "Illustrative": drop-off before infusion 28% → 19%; typical approval days 11 → 7; case manager routine update time down 30%. Measured before vs after. No holdout group is used (and the word is not shown, see Done when).
Wording note: "median" is written as "typical" on screen, because "median" contains a forbidden search term.

Put each step's "Say" line in a presenter notes panel, not on the main screen.

## Must NOT appear anywhere
Snowflake, Cortex, Snowpark, Regeneron, Dr. Ortiz, Tiger Analytics, holdout or control groups, paid media or media activation, product promotion to patients, Salesforce CRM as the field tool (Kite uses Veeva), "Stalling" tags on step 0, real Kite data.

## Terminology
Maria's current diagnosis is "Relapsed/refractory multiple myeloma (RRMM)" on every screen and in every presenter note; use "RRMM" alone only where space is tight, after the full term has appeared once on that screen. The journey line keeps step 1 "Diagnosed with multiple myeloma" and step 3 "Cancer returns or stops responding": relapsed/refractory describes her current state, not the original diagnosis.
"Kite Konnect" (not Kite Connect). "ATC" = Authorized Treatment Center. "Data 360" (not Data Cloud). "anito-cel" lowercase in running text. Keep Data 360 feature names generic and accurate; do not imitate the real Salesforce UI pixel for pixel.

## Done when
1. All 15 screens (steps 0–14) render; the flow overview screen is gone and step 0 shows the journey version; with forward/back and keyboard navigation, and there are no console errors.
2. Every number matches this spec and comes from the data file.
3. A code search for Snowflake, Cortex, Regeneron, Ortiz, Tiger, holdout, media and Stalling returns nothing (outside DEMO_SPEC.md).
3a. Navigation groups match the Navigation section, labels are not truncated, and the active platform group highlights on every step.
3b. Step 14 animates its 10 sections in order, with step tags and platform colours, and reuses the journey line.
3c. Step 5 shows the Gold table for every mapped field, all four custom objects with source labels and Maria's example rows, and connectors to Individual; every Gold table from step 4 appears on step 5.
3d. A code search for "Relapsed multiple myeloma" and for "patient_id" as a display label returns nothing (outside DEMO_SPEC.md).
4. The README explains how to run the demo locally.
5. Branch feat/kite-demo-v1 is pushed and a pull request to main is open. Reply with the PR link and a one-paragraph summary of what changed from the Regeneron demo.
