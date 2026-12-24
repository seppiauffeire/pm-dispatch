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
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>A/B test plan</title><style>:root{--bg:#f5f5f7;--card:#fff;--ink:#1d1d1f;--mut:#636366;--line:#e5e5ea;--acc:#1d1d1f;--on:#fff;--soft:#f0f0f2;--good:#17803f;--bad:#c9302c;--warn:#a96a00;--c1:#1d1d1f;--c2:#0a66d6;--c3:#c2570c}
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
@media print{body::before{display:none}}</style></head><body><div class="wrap" id="app"></div>
<script type="application/json" id="data">
{"title":"Shorter Tutorial: Does It Lift D1 Retention?","hypothesis":"Cutting the tutorial from 9 steps to 5 will raise D1 retention because fewer players quit before the first battle","metric":"D1 retention","type":"conversion","baseline":0.38,"mde":0.05,"alpha":0.05,"power":0.8,"dailyTraffic":6000,"variants":2,
"guardrails":["Tutorial completion rate","D7 retention","Day-1 revenue per install"],
"decision":{"ship":"D1 lifts by at least 5% relative and no guardrail drops more than 2%","hold":"Result is inside the noise: extend only if the plan allows, else call it a tie","kill":"D1 drops, or any guardrail falls more than 2%"},
"risks":["Install quality shifts mid-test (a UA campaign starts)","Peeking before the planned end date"]}
</script><footer class="foot"><span>Made with PM Dispatch Skills</span><a href="https://www.pmdispatch.com/skills.html" target="_blank" rel="noopener">pmdispatch.com/skills</a><button type="button" onclick="dl()">Download HTML</button></footer>
<script>
(function(){var t=new URLSearchParams(location.search).get('theme');document.documentElement.dataset.t=t||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');})();
function dl(){var h='<!doctype html>\n'+document.documentElement.outerHTML,a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));a.download=(document.title||'artifact').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.html';a.click();}
var $=function(s,r){return(r||document).querySelector(s)},esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})},D=JSON.parse(document.getElementById('data').textContent);
function tc(s){var n=0;return s.replace(/[^\s]+/g,function(w){var first=!n++;if(/[:.?!]$/.test(w))n=0;return!/^["'(]?[a-z]+(['’-][a-z]+)*[^a-z0-9]*$/.test(w)||!first&&/^(a|an|the|and|or|but|of|to|in|on|at|by|for|from|per|vs|with)$/.test(w)?w:w.replace(/[a-z]/,function(c){return c.toUpperCase()})})}
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('h1,h2').forEach(function(h){h.textContent=tc(h.textContent)});if(D.title)document.title=tc(D.title)});
</script>
<script>
function cdf(z){var t=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2),p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p}
function zq(p){var lo=-8,hi=8,m;for(var i=0;i<60;i++){m=(lo+hi)/2;cdf(m)<p?lo=m:hi=m}return m}
function need(mde){var za=zq(1-D.alpha/(2*Math.max(1,D.variants-1))),zb=zq(D.power),k=1;
 if(D.type==='mean'){var d=D.baseline*mde;return Math.ceil(2*Math.pow(za+zb,2)*D.sd*D.sd/(d*d)*k)}
 var p1=D.baseline,p2=Math.min(.999,p1*(1+mde));return Math.ceil(Math.pow(za+zb,2)*(p1*(1-p1)+p2*(1-p2))/Math.pow(p2-p1,2)*k)}
function days(n){return Math.max(7,Math.ceil(n*D.variants/D.dailyTraffic/7)*7)}
var n=need(D.mde),dd=days(n),pct=function(x){return(x*100).toFixed(1)+'%'};
var sens=[.5,.75,1,1.5,2].map(function(f){var m=D.mde*f,nn=need(m);return'<tr'+(f===1?' style="font-weight:700"':'')+'><td>'+pct(m)+' relative'+(f===1?' (plan)':'')+'</td><td class="num">'+nn.toLocaleString()+'</td><td class="num">'+days(nn)+' days</td></tr>'}).join('');
$('#app').innerHTML='<h1>'+esc(D.title)+'</h1><p class="sub">'+esc(D.hypothesis)+'</p>'+
'<div class="row"><div class="card kpi"><b>'+n.toLocaleString()+'</b><span>users per variant</span></div><div class="card kpi"><b>'+dd+' days</b><span>run time, rounded to full weeks</span></div><div class="card kpi"><b>'+(n*D.variants).toLocaleString()+'</b><span>users in total ('+D.variants+' variants)</span></div></div>'+
'<div class="card"><h2>Setup</h2><table><tr><td>Primary metric</td><td><b>'+esc(D.metric)+'</b></td></tr><tr><td>Baseline</td><td>'+(D.type==='mean'?D.baseline+' (sd '+D.sd+')':pct(D.baseline))+'</td></tr><tr><td>Smallest effect worth detecting</td><td>'+pct(D.mde)+' relative</td></tr><tr><td>Confidence / power</td><td>'+pct(1-D.alpha)+' / '+pct(D.power)+'</td></tr><tr><td>Eligible traffic</td><td>'+D.dailyTraffic.toLocaleString()+' per day</td></tr></table></div>'+
'<div class="card"><h2>If you can detect a different effect</h2><table><tr><th>Effect</th><th class="num">Per variant</th><th class="num">Time</th></tr>'+sens+'</table></div>'+
'<div class="row"><div class="card"><h2>Guardrails</h2><ul class="clean">'+D.guardrails.map(function(g){return'<li>'+esc(g)+'</li>'}).join('')+'</ul></div><div class="card"><h2>Decision rule</h2><ul class="clean"><li><span class="pill good">Ship</span> '+esc(D.decision.ship)+'</li><li><span class="pill warn">Hold</span> '+esc(D.decision.hold)+'</li><li><span class="pill bad">Kill</span> '+esc(D.decision.kill)+'</li></ul></div></div>'+
'<div class="card"><h2>Risks</h2><ul class="clean">'+D.risks.map(function(g){return'<li>'+esc(g)+'</li>'}).join('')+'</ul></div>';
</script></body></html>
```

