---
name: design-brief
description: Write a one-page design or product brief with problem, audience, goals, success metrics, scope, flows, risks, open questions and timeline, as an HTML artifact. Use whenever someone is starting a design or product piece of work, needs alignment between design, product and engineering, or asks for a brief, one-pager or kickoff doc.
---

# Design brief

## When to use
Kickoff of a feature, redesign or experiment where more than one person has to share the same picture. Not for a PRD with requirements per ticket.

## Ask first (max 4 questions)
1. What problem does the player or user have, and how do you know?
2. Who is it for, specifically?
3. What number should move, from what to what?
4. What is explicitly not part of this?

If an answer is missing, write the section with a clear "Assumed:" prefix instead of leaving it empty.

## Method
1. **Problem**: one short paragraph with evidence. Describe the problem, not the solution.
2. **Goals**: two or three outcomes, each measurable. No goal without a metric.
3. **Metrics**: baseline and target. Use real numbers; if the baseline is unknown, write "to measure" and put the measurement in the open questions.
4. **Scope**: "out of scope" is as important as "in scope". It is where arguments get settled early.
5. **Flows**: the two or three journeys that matter, written as arrows between screens or steps.
6. **Risks**: each with a mitigation, not just a worry.
7. **Open questions**: the decisions that block the team, each phrased so it can be answered with yes, no or a choice.
8. **Timeline**: phases and dates, not a task list.
9. Keep it to one printed page. Cut before you add.

## Output: an HTML artifact

Build one self-contained HTML file from the template at the bottom of this skill.

- Change only the JSON inside `<script type="application/json" id="data">`. Leave the markup, styles and render script exactly as they are, unless the user asks for a change.
- Write the title in Title Case ("Q1 Backlog", not "Q1 backlog"). No trailing period on titles, labels or one-line notes.
- Keep the JSON valid: double quotes, no trailing commas.
- Show it as an artifact if your tool supports artifacts (Claude artifacts, ChatGPT canvas). Otherwise give it as one code block the user can save as `.html` and open in a browser.
- Use the real numbers the user gave. If you assumed a number, list it under the artifact. Never present an assumption as data.
- After the artifact, add three bullets: the main finding, the biggest risk, the next action.

## Template

The example data inside is a placeholder. Replace all of it.

```html
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Design brief</title><style>:root{--bg:#f5f5f7;--card:#fff;--ink:#1d1d1f;--mut:#636366;--line:#e5e5ea;--acc:#1d1d1f;--on:#fff;--soft:#f0f0f2;--good:#17803f;--bad:#c9302c;--warn:#a96a00;--c1:#1d1d1f;--c2:#0a66d6;--c3:#c2570c}
:root[data-t=dark]{--bg:#000;--card:#101011;--ink:#f5f5f7;--mut:#98989d;--line:#2a2a2d;--acc:#f5f5f7;--on:#1d1d1f;--soft:#1a1a1c;--good:#4ade80;--bad:#f87171;--warn:#fbbf24;--c1:#f5f5f7;--c2:#6db1ff;--c3:#ff9f5a}
*{box-sizing:border-box;margin:0;padding:0}
body{font:15px/1.5 'Inter Tight',Inter,system-ui,sans-serif;background:var(--bg);color:var(--ink);padding:clamp(14px,3vw,28px);letter-spacing:-.01em}
.wrap{max-width:980px;margin:0 auto}
h1{font-size:clamp(1.7rem,4.2vw,2.6rem);letter-spacing:-.045em;line-height:1.04;font-weight:700}
h2{font-size:.72rem;text-transform:uppercase;letter-spacing:.12em;color:var(--mut);font-weight:600;margin-bottom:10px}
.sub{color:var(--mut);margin:8px 0 20px;max-width:62ch}
.card{overflow-x:auto;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:18px 20px;margin-bottom:14px}
.row{display:flex;gap:0 14px;flex-wrap:wrap}.row>*{flex:1 1 200px}
.kpi b{display:block;font-size:1.9rem;letter-spacing:-.04em;line-height:1.1;font-weight:700}
.kpi span{color:var(--mut);font-size:.82rem}
table{width:100%;border-collapse:collapse;font-size:.9rem}
th{text-align:left;font-size:.7rem;text-transform:uppercase;letter-spacing:.1em;color:var(--mut);font-weight:600;padding:6px 8px;border-bottom:1px solid var(--line)}
td{padding:9px 8px;border-bottom:1px solid var(--line);vertical-align:top}
tr:last-child td{border-bottom:0}
.num{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.bar{height:8px;border-radius:99px;background:var(--soft);overflow:hidden;min-width:60px}.bar i{display:block;height:100%;background:var(--acc);border-radius:99px}
.pill{display:inline-block;font-size:.72rem;font-weight:600;padding:2px 9px;border-radius:99px;background:var(--soft);color:var(--ink);white-space:nowrap}
.pill.good{color:var(--good)}.pill.bad{color:var(--bad)}.pill.warn{color:var(--warn)}
.good{color:var(--good)}.bad{color:var(--bad)}.warn{color:var(--warn)}
ul.clean{list-style:none}ul.clean li{padding:7px 0;border-bottom:1px solid var(--line)}ul.clean li:last-child{border:0}
.mut{color:var(--mut)}
.foot{max-width:980px;margin:22px auto 0;display:flex;gap:14px;align-items:center;flex-wrap:wrap;color:var(--mut);font-size:.8rem}
.foot a{color:var(--ink)}.foot button{margin-left:auto;font:inherit;font-weight:600;padding:7px 14px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}
@media print{.foot button{display:none}body{padding:0}}
::selection{background:var(--acc);color:var(--on)}:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
button,input{font:inherit;color:inherit}input[type=range]{width:100%;accent-color:var(--acc)}
input[type=number]{width:92px;padding:5px 8px;border:1px solid var(--line);border-radius:8px;background:var(--soft);text-align:right;font-variant-numeric:tabular-nums}
.btn,.seg button{font-weight:600;padding:8px 16px;border-radius:99px;border:0;background:var(--soft);color:var(--ink);cursor:pointer}
.btn.on,.seg button[aria-pressed=true]{background:var(--acc);color:var(--on)}
.seg{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}
.fld{display:block;padding:7px 0;font-size:.88rem}.fld span{display:flex;justify-content:space-between;gap:10px}.fld b{font-variant-numeric:tabular-nums}
.key{display:flex;gap:6px 18px;flex-wrap:wrap;font-size:.82rem;color:var(--mut);margin-top:8px}.key i{display:inline-block;width:18px;height:0;border-top:3px solid;vertical-align:middle;margin-right:6px}
.chart svg{display:block;width:100%}.chart text{fill:var(--mut);font-size:11px;font-variant-numeric:tabular-nums}
.note{color:var(--mut);font-size:.82rem;margin-top:10px;max-width:75ch}
.num+td:not(.num),.num+th:not(.num){padding-left:18px}
:root{--bg:#bfdcee;--card:rgba(255,255,255,.5);--ink:#0c1c2b;--mut:#35485a;--line:rgba(12,28,43,.13);--acc:#0b57c9;--on:#fff;--soft:rgba(255,255,255,.6);--good:#07592f;--bad:#a01813;--warn:#6b4100;--c1:#0b57c9;--c2:#b93a00;--c3:#00695f;--edge:rgba(255,255,255,.85);--sh:rgba(20,60,95,.2)}
:root[data-t=dark]{--bg:#081521;--card:rgba(20,40,58,.5);--ink:#f2f8fc;--mut:#b3c6d4;--line:rgba(255,255,255,.14);--acc:#7cc4ff;--on:#06131e;--soft:rgba(255,255,255,.12);--good:#6ee7a0;--bad:#ff9c92;--warn:#ffd074;--c1:#7cc4ff;--c2:#ffa873;--c3:#6be3cf;--edge:rgba(255,255,255,.24);--sh:rgba(0,0,0,.4)}
body::before{content:'';position:fixed;inset:0;z-index:-1;background:radial-gradient(circle at 87% 10%,#ffd9a0 0,#ff9a62 9vmax,transparent 13vmax),radial-gradient(circle at 5% 60%,#9af0d4 0,#4cc6b6 11vmax,transparent 18vmax),radial-gradient(circle at 72% 88%,#a9d4ff 0,#6fb0f5 12vmax,transparent 24vmax),linear-gradient(160deg,#e4f2f8,#a9d2ea 55%,#f6dcc6)}
:root[data-t=dark] body::before{background:radial-gradient(circle at 87% 10%,#ffb469 0,#c4501c 9vmax,transparent 13vmax),radial-gradient(circle at 5% 60%,#2fc4ae 0,#0b5a59 11vmax,transparent 18vmax),radial-gradient(circle at 72% 88%,#3f8eea 0,#123f86 12vmax,transparent 24vmax),linear-gradient(160deg,#0a1a28,#0b2436 60%,#1d1a1c)}
h1{font-weight:650;letter-spacing:-.04em}
h2{font-size:1.05rem;text-transform:none;letter-spacing:-.02em;color:var(--ink);font-weight:650}
.sub{color:var(--ink)}
.card{border:1px solid var(--edge);border-radius:26px;padding:20px 22px;-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5);box-shadow:inset 0 1px 0 var(--edge),0 14px 34px var(--sh)}
.kpi b{font-size:2.3rem;font-weight:600}
th{text-transform:none;letter-spacing:0;font-size:.8rem}
.bar{height:10px}.pill{border:1px solid var(--edge)}
.foot{color:var(--ink)}
@media print{body::before{display:none}}.two{display:grid;grid-template-columns:1fr 1fr;gap:14px}@media(max-width:640px){.two{grid-template-columns:1fr}}</style></head><body><div class="wrap" id="app"></div>
<script type="application/json" id="data">
{"title":"Guild Hub Redesign","owner":"Maya Chen, Product","date":"2026-01-12","status":"Draft for review",
"problem":"Guild members retain twice as well, but only 14% of players join one. The guild entry point is buried three taps deep and chat feels empty",
"audience":"Players at day 2 to 14 who have not joined a guild; secondary: guild officers",
"goals":["Raise guild join rate from 14% to 22% within 30 days of launch","Make an empty guild feel alive on first visit"],
"metrics":[{"name":"Guild join rate (D14)","baseline":"14%","target":"22%"},{"name":"D7 retention of joiners","baseline":"31%","target":"33%"},{"name":"Messages per guild per day","baseline":"6","target":"20"}],
"scope":{"in":["New guild hub entry from the home screen","Suggested guilds list","Onboarding prompt at day 2"],"out":["Guild wars rework","Voice chat","Monetization of guild perks"]},
"flows":["Home → Guild hub → Suggested guilds → Join → Welcome message","Officer: create welcome message and pin rules"],
"risks":[{"risk":"Auto-suggested guilds are inactive","mitigation":"Only suggest guilds with 5+ active members this week"},{"risk":"Dev capacity is shared with the Season 4 drop","mitigation":"Cut officer flow if needed; keep the join path"}],
"questions":["Do we allow joining without approval?","Where does the day-2 prompt sit relative to the daily reward?"],
"timeline":[{"phase":"Design review","date":"Jan 20"},{"phase":"Build","date":"Feb 3 to Feb 21"},{"phase":"Playtest and tune","date":"Feb 24"},{"phase":"Launch","date":"Mar 3"}]}
</script><footer class="foot"><span>Made with PM Dispatch Skills</span><a href="https://www.pmdispatch.com/skills.html" target="_blank" rel="noopener">pmdispatch.com/skills</a><button type="button" onclick="dl()">Download HTML</button></footer>
<script>
(function(){var t=new URLSearchParams(location.search).get('theme');document.documentElement.dataset.t=t||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');})();
function dl(){var h='<!doctype html>\n'+document.documentElement.outerHTML,a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));a.download=(document.title||'artifact').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.html';a.click();}
var $=function(s,r){return(r||document).querySelector(s)},esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})},D=JSON.parse(document.getElementById('data').textContent);
function tc(s){var n=0;return s.replace(/[^\s]+/g,function(w){var first=!n++;if(/[:.?!]$/.test(w))n=0;return!/^["'(]?[a-z]+(['’-][a-z]+)*[^a-z0-9]*$/.test(w)||!first&&/^(a|an|the|and|or|but|of|to|in|on|at|by|for|from|per|vs|with)$/.test(w)?w:w.replace(/[a-z]/,function(c){return c.toUpperCase()})})}
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('h1,h2').forEach(function(h){h.textContent=tc(h.textContent)});if(D.title)document.title=tc(D.title)});
</script>
<script>
var ul=function(a){return'<ul class="clean">'+a.map(function(x){return'<li>'+esc(x)+'</li>'}).join('')+'</ul>'};
$('#app').innerHTML='<h1>'+esc(D.title)+'</h1><p class="sub">'+esc(D.owner)+' · '+esc(D.date)+' · <span class="pill">'+esc(D.status)+'</span></p>'+
'<div class="two"><div class="card"><h2>Problem</h2><p>'+esc(D.problem)+'</p></div><div class="card"><h2>Who it is for</h2><p>'+esc(D.audience)+'</p></div></div>'+
'<div class="card"><h2>Goals</h2>'+ul(D.goals)+'</div>'+
'<div class="card"><h2>Success metrics</h2><table><tr><th>Metric</th><th class="num">Baseline</th><th class="num">Target</th></tr>'+D.metrics.map(function(m){return'<tr><td>'+esc(m.name)+'</td><td class="num">'+esc(m.baseline)+'</td><td class="num"><b>'+esc(m.target)+'</b></td></tr>'}).join('')+'</table></div>'+
'<div class="two"><div class="card"><h2>In scope</h2>'+ul(D.scope.in)+'</div><div class="card"><h2>Out of scope</h2>'+ul(D.scope.out)+'</div></div>'+
'<div class="card"><h2>Key flows</h2>'+ul(D.flows)+'</div>'+
'<div class="card"><h2>Risks</h2><table><tr><th>Risk</th><th>Mitigation</th></tr>'+D.risks.map(function(r){return'<tr><td>'+esc(r.risk)+'</td><td class="mut">'+esc(r.mitigation)+'</td></tr>'}).join('')+'</table></div>'+
'<div class="two"><div class="card"><h2>Open questions</h2>'+ul(D.questions)+'</div><div class="card"><h2>Timeline</h2><table>'+D.timeline.map(function(t){return'<tr><td>'+esc(t.phase)+'</td><td class="num">'+esc(t.date)+'</td></tr>'}).join('')+'</table></div></div>';
</script></body></html>
```

