---
name: retention-diagnosis
description: Diagnose a retention change: compare cohort curves to a benchmark, find the segment driving the gap, and rank hypotheses with a next test, as an HTML artifact. Use whenever D1, D7 or D30 retention dropped, improved or looks off, or someone asks why players are leaving.
---

# Retention diagnosis

## When to use
A retention metric moved or underperforms. If the user has no numbers, ask for them: do not invent a diagnosis from nothing.

## Ask first (max 4 questions)
1. D1, D7 and D30 for the affected cohort and for a healthy comparison (before the change, or a benchmark).
2. When it changed, and what shipped around then (release, campaign, event, store change).
3. Any split they already have: source, platform, country, spend, new versus returning.
4. Cohort sizes, so you can say if a gap is noise.

## Method
1. Compare like for like: same install-date window length, same day offsets.
2. Find where the curve separates: D1 is first session and onboarding, D1 to D7 is habit and early content, D7 to D30 is depth and meta. Say which phase the gap lives in.
3. Split by segment and find the biggest gap weighted by share of players. A big drop in a tiny segment is a footnote.
4. Write hypotheses that can be wrong. Each needs evidence from the data given, a confidence (High, Medium, Low) and the cheapest next test.
5. Rank by confidence, then by cost to test. Put the cause that explains the most players first.
6. The verdict is one or two sentences: where, who, what to do first. No hedging, no list.
7. Do not claim causation from timing alone: say "consistent with".

{{OUTPUT}}
