---
name: liveops-calendar
description: Build a live-ops calendar of events, offers, content drops and marketing as a visual HTML timeline that flags collisions and quiet weeks. Use whenever someone is planning upcoming weeks or months of live service content, an event schedule, or an offer cadence.
---

# Live-ops calendar

## When to use
Planning or reviewing the schedule of a live game: events, offers, content, marketing. Not for one-off launch plans.

## Ask first (max 3 questions)
1. The start date and how many weeks to plan.
2. What is already locked (a season start, a store feature, a holiday).
3. Which lanes matter. Default: Events, Offers, Content, Marketing.

## Method
1. One item per row: name, lane, start date, end date (same date for a single-day drop).
2. Dates are `YYYY-MM-DD`. The first lane is the "heartbeat": the artifact flags weeks where nothing runs in it.
3. Respect the cadence rules below, then show conflicts instead of hiding them.
   - Do not stack two offers at once: players see one deal at a time.
   - Keep an event and a content drop apart by at least a few days, so each gets attention.
   - Leave a quiet week after a very large event so fatigue does not build up.
   - Put marketing pushes on top of strong content, not on gaps.
4. The artifact detects same-lane overlaps and quiet weeks. Do not claim a collision it does not show.
5. Add up to 3 notes with the reasoning for the order, not a restatement of the dates.

{{OUTPUT}}
