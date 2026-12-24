---
name: pricing-ladder
description: Review a store's currency packs and bundles. Computes value per dollar, bonus over the entry pack, broken steps and missing price points, suggests a smooth ladder, and recommends one bundle. Output is an interactive HTML artifact with editable amounts. Use whenever someone sets IAP prices, currency packs, starter packs, bundles or limited offers.
---

# Offer and pricing ladder

## When to use
Two or more packs or tiers sold for real money. For whether players have too much currency already, use `economy-review`.

## Ask first (only what is missing, one message)
1. Every pack: name, price, amount of currency, extras.
2. Share of purchases per pack, if known.
3. What players most want to buy and what it costs in currency.
4. Offers already running.
5. The goal: more first purchases, bigger baskets or a simpler store.

## Method
1. Put prices in one currency, before tax and platform fee. Say which.
2. Value extras in the same in-game currency (`extraValue`). Be honest: value what players would pay, not the shop's list price.
3. The page computes value per dollar and the bonus over the entry pack. Each step up should give clearly better value. A bigger pack that is worse value than a smaller one is a mistake, not a strategy: fix it first.
4. Give each pack one job in `role`: first purchase, the default choice, the anchor, the top end. If two packs share a job, cut one.
5. Check each pack against what players want to buy. A pack that lands just short of the item annoys players, so say when it does.
6. `topBonus` is the extra value the largest pack gives over the entry pack. 0.5 to 1 is a reasonable starting point. It is a judgement call, so label it as one.
7. Recommend **one** bundle: contents, price, who sees it, when it ends, and what it might cannibalize.
8. Do not invent conversion lifts. Say what to test and which number decides it.

No fake discounts: only show a crossed-out price that was really charged. No countdown that restarts.

{{OUTPUT}}
