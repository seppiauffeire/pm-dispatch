---
name: gacha-audit
description: Audit a gacha banner, loot box or any random drop. Computes the exact pulls and cost for lucky, typical and unlucky players including soft pity, hard pity and rate-up guarantees, compares alternative designs, and checks odds disclosure. Output is an interactive HTML artifact. Use whenever someone sets or questions drop rates, pity, banners, loot boxes or summon costs.
---

# Gacha and drop-rate audit

## When to use
Any random reward players spend on. For the price of currency packs use `pricing-ladder`.

## Ask first (only what is missing, one message)
1. What are players chasing, and its base drop rate per pull?
2. Pity: at which pull do rates start to rise, by how much per pull, and at which pull is it guaranteed?
3. Is there a rate-up split (for example 50/50), and is the next one guaranteed after losing it?
4. Real-money cost of one pull at the pack most payers buy.
5. Free pulls a non-paying player earns per month.
6. Where the odds are shown in the game today.

## Method
1. The page computes the exact distribution pull by pull. Never estimate percentiles yourself and never use 1 / rate when there is pity.
2. Read the **unlucky** column (90%) before the average. One player in ten pays more than that, and they write the reviews.
3. The guaranteed pull is the most the design can cost. State it in money.
4. Compare designs at the same pull price. Offer at least one that lowers the ceiling and one that lowers the typical cost, and say what each gives up.
5. A design is friendlier when the gap between typical and unlucky shrinks, not only when the average drops.
6. Give the free-player time to a typical win. If it is longer than the banner cycle, saving is a real choice players must make: say so.
7. Do not promise a revenue result. Cheaper ceilings can sell more or fewer pulls: propose a test.

## Disclosure
Fill `disclosure` with `yes`, `no` or `unknown`. At minimum check:
- Odds are visible before purchase. Apple and Google Play both require this for paid random items.
- Pity rules and the current pity count are shown to the player.
- Whether pity carries over to the next banner is stated.
- Launch countries were checked for local loot box rules. South Korea and China require odds disclosure, and Belgium restricts paid loot boxes.

Rules change, and this is not legal advice. Tell the user to confirm with counsel before launch.

## JSON notes
- Rates and shares are decimals: 0.6% is `0.006`, a 50/50 is `0.5`. No split is `1`.
- `soft` is the first pull with a raised rate, `step` is the added rate per pull from there, `hard` is the guaranteed pull. Use `0` for a rule that does not exist.
- `guarantee` is true when the next top pull is always the featured one after a miss.
- The first entry in `options` is the current design.

{{OUTPUT}}
