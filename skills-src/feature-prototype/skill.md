---
name: feature-prototype
description: Turn a game mode, mechanic or feature idea into a playable single-file HTML prototype with live tuning sliders, a one-page design summary, a run log and a playtest plan. Use whenever someone describes a game idea, asks to prototype or mock up a mode, mechanic, minigame or event, or wants to test whether something is fun before building it.
---

# Feature prototype

## When to use
An idea for a game mode, mechanic, minigame or interactive feature. For a written brief with no prototype, use `design-brief`.

## Ask first (only what is missing, max 4 questions)
1. What does the player do second to second?
2. How is a round won and lost, and how long should it last?
3. Which game is it for, and who plays it?
4. What question must the prototype answer? ("Is the timing fun?", "Is 30 seconds too short?")

If the user only has one line, choose sensible answers, label them as assumptions and build. A playable guess beats a second round of questions.

## Method
1. **Cut to one mechanic.** Prototype the riskiest part only. No menus, no meta progression, no shop. List what you left out in `cut`.
2. **Round length** 20 to 60 seconds, so a tester plays five rounds in a sitting.
3. **One input.** Tap, drag or arrow keys. It must work with touch and with a keyboard.
4. **Feedback on every action** within a frame: movement, a number, a flash, a shake. Fun cannot be judged without it.
5. **3 to 6 tuning values** that change how it feels: speed, window size, health, time, penalty. Each gets a slider with a range wide enough to break the game at both ends.
6. **Set a target win rate** for a first-time player before anyone plays.
7. **Write the kill rule** before the playtest: what result means the idea is dropped.
8. Draw with shapes. Do not load images, fonts, sounds or libraries.

## Output: a playable HTML artifact

Build one self-contained HTML file from the template at the bottom of this skill. Change two parts and leave the rest as it is.

**1. The JSON** in `<script type="application/json" id="data">`: title, summary, `tuning`, `target`, `playtest`, `kill` and `cut`. Write the title in Title Case. No trailing period on titles, labels or one-line notes.

**2. The game** in `<script id="game">`. Rewrite `createGame(api)` for the user's idea. The example is a timing game: do not reskin it unless the idea is a timing game.

`api` gives you:
- `ctx`, `W`, `H`: a 2D canvas context and its fixed logical size (640 x 400). Scaling is handled.
- `v(key)`: the current value of a tuning slider. Read it every frame so sliders work mid-round.
- `color(name)`: a theme color, one of `ink`, `mut`, `acc`, `on`, `good`, `bad`, `warn`, `c2`, `c3`. Use these, so the game works in light and dark.
- `end({win, stats})`: call once when the round is over. `stats` is a small object such as `{Accuracy: '82%'}` and must have the same keys every time.

Return an object with:
- `tick(dt)`: advance the game by `dt` seconds. Put all movement here, never in `draw`.
- `draw()`: draw the current state. It is also called once before the first round, so it must look good at rest.
- `down(x, y)`, and optionally `move(x, y)` and `up(x, y)`: pointer input in logical pixels.
- `key(name)`: optional, receives `' '`, `ArrowLeft`, `ArrowRight`, `ArrowUp` or `ArrowDown`. Space calls `down` at the center if `key` is missing.

Before you answer, trace one winning round and one losing round in the code and check that both reach `end`. Say plainly that you have not playtested it unless you ran it.

- Show it as an artifact if your tool supports artifacts (Claude artifacts, ChatGPT canvas). Otherwise give it as one code block the user can save as `.html` and open in a browser.
- After the artifact, add three bullets: what to feel for in the first round, the slider to move first, and the biggest assumption.

## Template

```html
{{ARTIFACT}}
```
