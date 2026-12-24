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
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>RICE prioritization</title><style>:root{--bg:#f5f5f7;--card:#fff;--ink:#1d1d1f;--mut:#636366;--line:#e5e5ea;--acc:#1d1d1f;--on:#fff;--soft:#f0f0f2;--good:#17803f;--bad:#c9302c;--warn:#a96a00;--c1:#1d1d1f;--c2:#0a66d6;--c3:#c2570c}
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
:root{--bg:#fff;--card:transparent;--ink:#111;--mut:#5a5a5a;--line:#d4d4d4;--acc:#1b3fbf;--on:#fff;--soft:#eee;--good:#11663a;--bad:#b3231b;--warn:#875100;--c1:#1b3fbf;--c2:#b3231b;--c3:#11663a}
:root[data-t=dark]{--bg:#141414;--card:transparent;--ink:#f0f0f0;--mut:#a8a8a8;--line:#3a3a3a;--acc:#93aaff;--on:#111;--soft:#262626;--good:#74cf9b;--bad:#ff8f85;--warn:#e9b45c;--c1:#93aaff;--c2:#ff8f85;--c3:#74cf9b}
body{font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;letter-spacing:0;padding:clamp(18px,4vw,44px)}
.wrap{border-top:5px solid var(--ink);padding-top:18px}
h1,h2,.kpi b{font-family:'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif;font-weight:400}
h1{font-size:clamp(2.1rem,5.4vw,3.5rem);letter-spacing:-.025em;line-height:1.02;max-width:18ch;text-wrap:balance}
h2{font-size:1.4rem;line-height:1.2;text-transform:none;letter-spacing:-.01em;color:var(--ink);margin-bottom:8px}
.sub{font-size:1.02rem;margin:12px 0 26px}
.card{border:0;border-top:1px solid var(--ink);border-radius:0;padding:12px 0 24px;margin:0}
.row,.two{gap:0 32px!important}
.kpi b{font-size:2.5rem;letter-spacing:-.02em}
th{text-transform:none;letter-spacing:0;font-size:.8rem;font-weight:400;padding-left:0}td{padding-left:0}
.bar,.bar i,.ev,input[type=number],.btn,.seg button,.foot button{border-radius:0!important}
.bar{background:none}
.pill{background:none;padding:0;font-weight:700;font-size:.8rem}
.foot{border-top:1px solid var(--line);padding-top:12px}
.num+td:not(.num),.num+th:not(.num){padding-left:18px}</style></head><body><div class="wrap" id="app"></div>
<script type="application/json" id="data">
{"title":"Q1 Backlog: What to Build First","context":"Mid-core RPG, 220k DAU. Goal this quarter: lift D7 retention","items":[
{"name":"Guild chat rework","reach":60000,"impact":2,"confidence":70,"effort":4,"note":"Guild members retain 2x; chat is the top complaint"},
{"name":"New-player day-3 reward","reach":90000,"impact":1,"confidence":80,"effort":1,"note":"Cheap; targets the D3 drop"},
{"name":"Battle pass v2","reach":150000,"impact":1,"confidence":50,"effort":6,"note":"Revenue play, retention effect unproven"},
{"name":"Tutorial skip for returners","reach":25000,"impact":0.5,"confidence":90,"effort":0.5,"note":"Small but nearly free"},
{"name":"PvP ranked season","reach":40000,"impact":3,"confidence":40,"effort":8,"note":"Big bet, thin evidence"}],
"notes":["Reach = players per quarter. Impact: 0.25 minimal, 0.5 low, 1 medium, 2 high, 3 massive. Effort in person-months"]}
</script><footer class="foot"><span>Made with PM Dispatch Skills</span><a href="https://www.pmdispatch.com/skills.html" target="_blank" rel="noopener">pmdispatch.com/skills</a><button type="button" onclick="dl()">Download HTML</button></footer>
<script>
(function(){var t=new URLSearchParams(location.search).get('theme');document.documentElement.dataset.t=t||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');})();
function dl(){var h='<!doctype html>\n'+document.documentElement.outerHTML,a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));a.download=(document.title||'artifact').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.html';a.click();}
var $=function(s,r){return(r||document).querySelector(s)},esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})},D=JSON.parse(document.getElementById('data').textContent);
function tc(s){var n=0;return s.replace(/[^\s]+/g,function(w){var first=!n++;if(/[:.?!]$/.test(w))n=0;return!/^["'(]?[a-z]+(['’-][a-z]+)*[^a-z0-9]*$/.test(w)||!first&&/^(a|an|the|and|or|but|of|to|in|on|at|by|for|from|per|vs|with)$/.test(w)?w:w.replace(/[a-z]/,function(c){return c.toUpperCase()})})}
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('h1,h2').forEach(function(h){h.textContent=tc(h.textContent)});if(D.title)document.title=tc(D.title)});
</script>
<script>
var it=D.items.map(function(x){x.score=x.reach*x.impact*(x.confidence/100)/x.effort;return x}).sort(function(a,b){return b.score-a.score}),mx=it[0].score;
var tier=function(i){return i<Math.ceil(it.length/3)?['Do now','good']:i<Math.ceil(it.length*2/3)?['Next','warn']:['Later','']};
$('#app').innerHTML='<h1>'+esc(D.title)+'</h1><p class="sub">'+esc(D.context||'')+'</p>'+
'<div class="card"><h2>Ranked by RICE score</h2><table><tr><th>#</th><th>Item</th><th class="num">Reach</th><th class="num">Impact</th><th class="num">Conf.</th><th class="num">Effort</th><th>Score</th><th></th></tr>'+
it.map(function(x,i){var t=tier(i);return'<tr><td>'+(i+1)+'</td><td><b>'+esc(x.name)+'</b><div class="mut">'+esc(x.note||'')+'</div></td><td class="num">'+x.reach.toLocaleString()+'</td><td class="num">'+x.impact+'</td><td class="num">'+x.confidence+'%</td><td class="num">'+x.effort+'</td><td style="min-width:110px"><b>'+Math.round(x.score).toLocaleString()+'</b><div class="bar"><i style="width:'+x.score/mx*100+'%"></i></div></td><td><span class="pill '+t[1]+'">'+t[0]+'</span>'+(x.confidence<60?' <span class="pill warn">validate first</span>':'')+'</td></tr>'}).join('')+'</table></div>'+
'<div class="row"><div class="card kpi"><b>'+esc(it[0].name)+'</b><span>Highest score</span></div><div class="card kpi"><b>'+it.filter(function(x){return x.confidence<60}).length+'</b><span>items under 60% confidence: test before committing</span></div><div class="card kpi"><b>'+it.reduce(function(a,x){return a+x.effort},0)+' pm</b><span>total effort if you build everything</span></div></div>'+
(D.notes||[]).map(function(n){return'<p class="mut" style="font-size:.82rem">'+esc(n)+'</p>'}).join('');
</script></body></html>
```

