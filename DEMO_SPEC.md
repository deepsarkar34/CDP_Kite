<!-- Source of truth for this demo. Saved verbatim from the request. <KITE_REPO> is deepsarkar34/CDP_Kite. -->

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
- Maria, 64, relapsed multiple myeloma, referred to an ATC for anito-cel 12 days ago.
- David, her son and caregiver.
- Tom, a different patient 9 days after infusion (used only in step 13).

## Screens
Step 0 – Setting the scene: Maria's story card and a map of the flow. Say: "Maria has been referred, and she's about to stall."

Step 1 – Capture: four sources arrive, with health data fields flagged.
- Kite Konnect: enrollment, assigned ATC, journey stage, milestone dates, case manager, case notes
- Marketing Cloud: email opens and clicks
- Web and patient programs: support-page form from David, nurse navigator call
- Consent records

Step 2 – Databricks, land, govern, engineer: AWS Glue → Delta Lake Bronze → Silver → Gold via Lakeflow pipelines. Unity Catalog tags and masks health data. A data quality check catches Maria's duplicate enrollment. Delta time travel shows her record "as of day 12."

Step 3 – Databricks, AI and models:
- Case note: "Son may help but works out of state; insurer asked for more documents."
- Databricks AI Functions (ai_extract, ai_classify) output: caregiver = not confirmed; delay reason = payer prior authorization.
- MLflow drop-off risk model: 0.78 (high). Drivers: 12 days approval pending, no caregiver, 140 miles to ATC.

Step 4 – Data 360, data streams and patient space: Gold Delta tables arrive with zero copy as data streams into a dedicated patient data space. Show the HCP and account space as separate and locked.

Step 5 – Data 360, data model: map to Individual, Email, Phone, Kite Konnect patient ID, Consent. Custom objects: Journey Milestone, Caregiver Relationship, Case Manager Assignment.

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

Step 14 – Outcome and learning: day 15 approval clears, day 16 David confirms, day 21 cell collection booked. Pilot dashboard (label "Illustrative"): drop-off before infusion 28% → 19%; median approval days 11 → 7; case manager routine update time down 30%. Outcomes flow back to Databricks to retrain. Measured before vs after. No holdout group.

Put each step's "Say" line in a presenter notes panel, not on the main screen.

## Must NOT appear anywhere
Snowflake, Cortex, Snowpark, Regeneron, Dr. Ortiz, Tiger Analytics, holdout or control groups, paid media or media activation, product promotion to patients, Salesforce CRM as the field tool (Kite uses Veeva), real Kite data.

## Terminology
"Kite Konnect" (not Kite Connect). "ATC" = Authorized Treatment Center. "Data 360" (not Data Cloud). "anito-cel" lowercase in running text. Keep Data 360 feature names generic and accurate; do not imitate the real Salesforce UI pixel for pixel.

## Done when
1. All 15 screens (steps 0–14) render with forward/back and keyboard navigation, and there are no console errors.
2. Every number matches this spec and comes from the data file.
3. A code search for Snowflake, Cortex, Regeneron, Ortiz, Tiger, holdout, media returns nothing (outside DEMO_SPEC.md).
4. The README explains how to run the demo locally.
5. Branch feat/kite-demo-v1 is pushed and a pull request to main is open. Reply with the PR link and a one-paragraph summary of what changed from the Regeneron demo.
