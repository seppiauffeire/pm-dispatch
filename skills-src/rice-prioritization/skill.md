---
name: rice-prioritization
description: Prioritize a backlog with RICE (Reach, Impact, Confidence, Effort) and produce a ranked HTML board. Use whenever someone has a list of features, ideas or tickets and asks what to build first, how to rank them, or to score a roadmap.
---

# RICE prioritization

## When to use
A list of candidate work and a decision to make. Not for a single yes or no on one idea: use `ab-test-plan` or `design-brief` for that.

## Ask first (only what is missing, max 3 questions)
1. The items. Names are enough to start.
2. The goal this period ("lift D7", "grow revenue"). Impact is judged against it.
3. The team size or time window, so effort is in the same unit for every item.

If the user cannot answer, make clearly labelled assumptions and continue.

## Method
1. **Reach**: players or users affected per period. Use a real count, not a percentage.
2. **Impact** on the stated goal, per person reached: 3 massive, 2 high, 1 medium, 0.5 low, 0.25 minimal.
3. **Confidence**: 100% only with data, 80% with strong signals, 50% with a hunch. Below 50% means "go and learn first".
4. **Effort** in person-months, the same unit for every item.
5. Score is Reach x Impact x Confidence / Effort. The artifact computes it: do not do the arithmetic by hand.
6. Sanity check the ranking against the goal. If the top item feels wrong, one input is wrong: say which and fix it, do not tweak the formula.
7. Items under 60% confidence get a "validate first" flag. Suggest the cheapest test for each.

{{OUTPUT}}
