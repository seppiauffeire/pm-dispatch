---
name: economy-review
description: Interview the user about a game economy, then report whether it is healthy, inflating, hoarded or starved, forecast the next 12 weeks, flag risks, propose fixes, and decide whether to add, keep, merge or remove a currency. Output is an interactive HTML artifact. Use whenever someone shares economy data, players hoard or run out of a currency, rewards or prices are about to change, or a new currency is being discussed.
---

# Economy review

## When to use
A game with at least one currency players earn and spend. For real-money price points use `pricing-ladder`. For drop rates use `gacha-audit`.

## Step 1: collect the data
Accept anything: typed answers, a pasted table, a CSV export, a screenshot. Read what the user already gave before asking. Ask only for what is missing, in one message, and let them answer "don't know".

Start with **Quick**. Offer Standard or Deep only if the user has the data or the decision is a big one.

**Quick (6 questions)**
1. What is the game, and what worries you about its economy?
2. Which currencies exist, and is each one earned, bought or both?
3. What is the median balance of the main currency among active players?
4. Where does it come from, and roughly how much per active player per day?
5. Where does it go, and roughly how much per active player per day?
6. What changes in the next 12 weeks (events, features, price or reward changes)?

**Standard (add these)**
7. Balance of the top 10% of players.
8. Share of active players who use each sink.
9. How much of the currency players buy with real money.
10. Same source and sink list for the other currencies.
11. Can one currency be converted into another, and at what rate?
12. Price of the three things players want most, in currency.
13. Are there caps, expiry or trading between players?
14. How has the median balance moved over the last 4 to 8 weeks?

**Deep (add these)**
15. New, mid and late-game players split out: earning, spending and balance for each.
16. Payers against non-payers, same split.
17. What long-term players do with extra currency once they own everything.
18. Past changes to rewards or prices, and what happened.
19. Bots, exploits or multi-accounting that create currency.
20. Any currency the team wants to add or remove, and why.

## Step 2: check the data
- Convert everything to **per active player per day**. Weekly rewards are divided by 7.
- Compare the user's flows with the balance trend if you have it. If sources beat sinks but balances are flat, a flow is missing: say so.
- Fill gaps with labelled estimates and put each one in `assumptions`. Never present an estimate as data.

## Step 3: fill the artifact
The page does the arithmetic. Put raw numbers in the JSON and do not calculate the gauges or forecast yourself.

- `currencies`: one entry each, the most important first. `kind` is `hard` (can be bought) or `soft`. Mark a source bought with real money with `"paid": true`. `users` on a sink is the percent of active players who use it.
- `scenarios`: what is already planned. `source` and `sink` are the change per player per day between week `from` and week `to`.
- `fixes`: 3 to 5 per main currency. `source` and `sink` are the change per player per day. Set `"on": true` on the ones you recommend first. The reader can tick others and watch the forecast move.
- `risks`: what breaks first, the signal to watch and the trigger that means act.
- `decisions`: one entry per currency under discussion. See step 4.

The gauges, in order of importance:

| Gauge | What it measures | Healthy |
|---|---|---|
| Inflation | sinks as a share of sources | 90 to 110% |
| Hoarding | days of income the median player holds | up to 14 days |
| Velocity | share of the balance spent each day | 5% or more |
| Sink variety | share of spending in the biggest sink | up to 50% |
| Purchase pressure | share of income that is bought (hard currency only) | 5 to 35% |

These are rules of thumb, not industry standards. If the genre clearly differs (an idle game holds far bigger balances), say so under the artifact.

## Step 4: add, keep, merge or remove a currency
Fill `checks` with a true or false for each question and a short reason. The page turns them into a verdict.

**Adding one** (`"type": "add"`). All four must be true, otherwise fix the current currencies first:
1. It has its own source that no other currency covers.
2. It has at least two sinks players will still want in month three.
3. An existing currency cannot do the job with a cap or a new price.
4. It cannot be traded for paid currency in a way that undercuts purchases.

**Removing one** (`"type": "remove"`, with `into`). Three or more true means merge it, two means watch it:
1. Fewer than a quarter of active players spend it each week.
2. It has one sink or none.
3. Another currency already does the same job.
4. Players do not know what it is for.

When you recommend a merge, always include the conversion rate, how existing balances are honored, and how it is announced.

## Rules for fixes
1. Prefer an attractive new sink over a reward cut. Players choose a sink, they feel a cut.
2. Every fix has a player-facing risk. Write it down.
3. Change one big flow at a time, so the effect can be read.
4. Name the single fix you would ship first, and the balance or participation number you would check two weeks later.

{{OUTPUT}}
