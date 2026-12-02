# DaVinci Agent Discoverability Lab — concept prototype

A static, browser-based concept prototype for the Ridgeline Outdoor case. It demonstrates a closed-loop workflow:

**Simulate → Diagnose → Act → Measure**

## Important scope notes
- All personas, product signals, recommendation outcomes, evidence artefacts and experiment results are synthetic and illustrative.
- No live AI shopping agents, DaVinci APIs, PCM, PDI, Brand Agent, retailer systems or publishing endpoints are connected.
- The prototype demonstrates product workflow and decision logic, not a validated simulation of any specific agent platform.
- The measurement view uses paired, separate catalogue snapshots for the same focal Ridgeline SKU: baseline vs. enriched. Only one Ridgeline focal SKU is evaluated per run, so treatment and control versions are never co-ranked. The same mission, competitor set and evaluator are held constant; run order is intended to be randomised.
- The experiment values are illustrative; repeated runs of a mission are not independent shopper missions.

## Run locally
This is a static site; no build step or package installation is required.

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy to Vercel
1. Create a GitHub repository and upload the contents of this folder to its root.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Framework preset: **Other**. Build command: leave blank. Output directory: `.` (root).
4. Deploy. Vercel will provide a public URL you can add to your slide.

Alternatively, use the Vercel CLI from this folder: `vercel` and follow the prompts. For production deployment, use `vercel --prod`.


## Latest update: channel readiness and recommendation stages

The Diagnostics workspace now separates four checks: (1) channel/catalogue connection, (2) catalogue eligibility, (3) mission-level suitability, and (4) observed recommendation performance. It also distinguishes three product outcomes: discoverable, recommendable, and recommended. A stage filter and a channel selector are included.

The Meta Muse example is explicitly attributed to commercetools' published merchant explainer and is not presented as a universal agent architecture: https://commercetools.com/blog/meta-muse-for-merchants-questions-answered. Switching to the generic agent view removes the Muse-specific catalogue-first/fallback wording.

All statuses and metrics remain illustrative synthetic demo data. No live catalogue connection, agent integration, eligibility validation, publishing, or measurement is performed by this static prototype.


## Cross-channel discoverability workspace
The navigation now includes a dedicated **Channel discoverability** view covering Meta Muse, ChatGPT Shopping, Google AI shopping and Amazon Rufus. It includes channel-specific access paths, potentially observable signals, limitations, readiness checklists and an illustrative product-readiness matrix.

Channel statuses are deliberately not presented as live verification. “Partially observable”, “unverified” and “retailer-dependent” distinguish the evidence available from unknown platform internals. Meta Muse's catalogue / website discovery description is attributed to commercetools; the other channel descriptions are framed as areas to verify against current platform documentation and actual merchant access. All Ridgeline statuses are synthetic demo examples.


## Measurement design update
- Ten distinct missions are each evaluated in ten paired repeats: one baseline and one enriched catalogue evaluation per pair (200 evaluations total).
- Repeats estimate run-to-run variability; they are not independent shoppers. Production analysis should report per-mission paired differences and cluster uncertainty by mission and time block.
- The displayed +17 percentage-point lift is synthetic and illustrative only. It is not observed DaVinci, Meta Muse, ChatGPT, Google or Amazon performance.
- The negative case remains explicit: if price or product suitability is the binding constraint, recommend no content change and route the issue to the appropriate commercial owner.



## Updated product framing
- The proposed workflow starts **after** DaVinci's existing measure → enrich → measure capability. It adds mission-level diagnosis, controllable action routing and post-action closed-loop measurement.
- The shopper mission area starts with pre-populated test cases; users can add custom missions and choose which cases to run.
- All prototype results and channel states remain synthetic/illustrative; no live agent or DaVinci integration is claimed.


## Usability update
- Growth Opportunities uses a concise functional page title.
- Shopper Missions includes a one-click bulk selection control that clears all selected missions, then changes to Select all when the selection is empty.
