---
name: ab-test-plan
description: Plan an A/B test before launch: hypothesis, sample size, run time, guardrails and a ship/hold/kill decision rule, as an HTML artifact. Use whenever someone is about to run an experiment, asks how many users or days they need, or wants to know if a result is significant.
---

# A/B test plan

## When to use
Before an experiment starts. If the test already ran and the user wants to read results, say so and ask for the counts per variant, then interpret them against a plan like this one.

## Ask first (max 4 questions)
1. What changes, and what do you expect to happen? (turns into the hypothesis)
2. The primary metric and its current value (baseline).
3. The smallest improvement worth shipping for (relative %, for example 5%).
4. Eligible new users or sessions per day.

Defaults if unknown: 95% confidence, 80% power, 2 variants. State them.

## Method
1. Write the hypothesis as: change, effect, reason.
2. Pick one primary metric. Everything else is a guardrail: a metric that must not get worse (retention, revenue, crash rate, completion).
3. Metric type is "conversion" (a rate between 0 and 1: pass the baseline as a decimal) or "mean" (revenue per user: also pass `sd`, the standard deviation).
4. Sample size and duration are computed by the artifact. Do not compute them by hand. Run time is rounded up to full weeks so every weekday is covered.
5. Decide before launch, and write down, what "ship", "hold" and "kill" mean in numbers.
6. List the risks that could invalidate the test: peeking early, traffic changes, other experiments on the same users, novelty effect.
7. If the run time is longer than the user can wait, show the trade-off using the sensitivity table: a bigger minimum effect means a shorter test.

{{OUTPUT}}
