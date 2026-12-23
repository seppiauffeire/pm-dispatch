---
name: economy-review
description: Review a game's soft-currency economy (sources versus sinks), give a verdict on inflation, hoarding or starvation, and propose levers, as an HTML artifact. Use whenever players hoard or run out of a currency, or someone plans to change rewards, prices or drop rates.
---

# Economy review

## When to use
A free-to-play style economy with at least one soft currency. Not for real-money pricing: that is a separate analysis.

## Ask first (max 4 questions)
1. Which currency, and its median and 90th percentile balance among active players.
2. Every source and sink with an average amount per active player per day. Rough numbers are fine, and say they are rough.
3. ARPDAU, if known.
4. What triggered the review (hoarding, complaints, a planned change).

## Method
1. Use per active player per day for all flows, so sources and sinks are comparable.
2. The artifact compares total sinks to total sources. Under 70% means the economy inflates, 70 to 90% leans to hoarding, 90 to 110% is balanced, and above that players are starved.
3. Never recommend only "give less". For each lever give the expected effect in the same units, plus the player-facing risk.
4. Prefer levers that add attractive sinks over levers that cut rewards. Players feel a cut, and they choose a sink.
5. Name the one flow you would change first and why. Say what you would watch afterwards (balance percentiles, sink participation, session length).
6. Flag every number that is an estimate.

## Output: an HTML artifact

Build one self-contained HTML file from the template at the bottom of this skill.

- Change only the JSON inside `<script type="application/json" id="data">`. Leave the markup, styles and render script exactly as they are, unless the user asks for a change.
- Keep the JSON valid: double quotes, no trailing commas.
- Show it as an artifact if your tool supports artifacts (Claude artifacts, ChatGPT canvas). Otherwise give it as one code block the user can save as `.html` and open in a browser.
- Use the real numbers the user gave. If you assumed a number, list it under the artifact. Never present an assumption as data.
- After the artifact, add three bullets: the main finding, the biggest risk, the next action.

## Template

The example data inside is a placeholder. Replace all of it.

```html
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Economy review</title><style>:root{--bg:#f5f5f7;--card:#fff;--ink:#1d1d1f;--mut:#636366;--line:#e5e5ea;--acc:#1d1d1f;--on:#fff;--soft:#f0f0f2;--good:#17803f;--bad:#c9302c;--warn:#a96a00}
:root[data-t=dark]{--bg:#000;--card:#101011;--ink:#f5f5f7;--mut:#98989d;--line:#2a2a2d;--acc:#f5f5f7;--on:#1d1d1f;--soft:#1a1a1c;--good:#4ade80;--bad:#f87171;--warn:#fbbf24}
@media(prefers-color-scheme:dark){:root:not([data-t=light]){--bg:#000;--card:#101011;--ink:#f5f5f7;--mut:#98989d;--line:#2a2a2d;--acc:#f5f5f7;--on:#1d1d1f;--soft:#1a1a1c;--good:#4ade80;--bad:#f87171;--warn:#fbbf24}}
*{box-sizing:border-box;margin:0;padding:0}
body{font:15px/1.5 'Inter Tight',Inter,system-ui,sans-serif;background:var(--bg);color:var(--ink);padding:clamp(14px,3vw,28px);letter-spacing:-.01em}
.wrap{max-width:980px;margin:0 auto}
h1{font-size:clamp(1.7rem,4.2vw,2.6rem);letter-spacing:-.045em;line-height:1.04;font-weight:700}
h2{font-size:.72rem;text-transform:uppercase;letter-spacing:.12em;color:var(--mut);font-weight:600;margin-bottom:10px}
.sub{color:var(--mut);margin:8px 0 20px;max-width:62ch}
.card{overflow-x:auto;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:18px 20px;margin-bottom:14px}
.row{display:flex;gap:14px;flex-wrap:wrap}.row>*{flex:1 1 200px}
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
@media print{.foot button{display:none}body{padding:0}}</style></head><body><div class="wrap" id="app"></div>
<script type="application/json" id="data">
{"title":"Gem economy: are we inflating?","currency":"gems","medianBalance":4000,"p90Balance":21000,"arpdau":0.14,
"sources":[{"name":"Daily login","perDay":40},{"name":"Quests","perDay":90},{"name":"PvP rewards","perDay":60},{"name":"Event rewards","perDay":45},{"name":"IAP purchases","perDay":25}],
"sinks":[{"name":"Hero summons","perDay":70},{"name":"Energy refills","perDay":35},{"name":"Cosmetics","perDay":20},{"name":"Guild donations","perDay":15}],
"levers":[{"lever":"Add a gem-priced limited cosmetic each week","effect":"Pulls about 30 gems per active player per day","risk":"Feels like a second paywall if priced too high"},
{"lever":"Cut quest gem rewards by 20%","effect":"Reduces faucet by 18 gems per day","risk":"Players read it as a nerf: announce with a compensating event"},
{"lever":"Raise summon pity cost gradually","effect":"Raises sink per summon without touching rewards","risk":"Heavy spenders notice first"}]}
</script><footer class="foot"><span>Made with PM Dispatch Skills</span><a href="https://www.pmdispatch.com/skills.html" target="_blank" rel="noopener">pmdispatch.com/skills</a><button type="button" onclick="dl()">Download HTML</button></footer>
<script>
(function(){var t=new URLSearchParams(location.search).get('theme');if(t)document.documentElement.dataset.t=t;})();
function dl(){var h='<!doctype html>\n'+document.documentElement.outerHTML,a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));a.download=(document.title||'artifact').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.html';a.click();}
var $=function(s,r){return(r||document).querySelector(s)},esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})},D=JSON.parse(document.getElementById('data').textContent);
</script>
<script>
var sum=function(a){return a.reduce(function(t,x){return t+x.perDay},0)},src=sum(D.sources),snk=sum(D.sinks),net=src-snk,mx=Math.max(src,snk),cur=esc(D.currency);
var ratio=snk/src,v=ratio<.7?['Inflating',"bad"]:ratio<.9?['Leaning to hoard','warn']:ratio<=1.1?['Balanced','good']:['Starved','warn'];
var list=function(a,tot){return a.slice().sort(function(x,y){return y.perDay-x.perDay}).map(function(x){return'<tr><td>'+esc(x.name)+'</td><td class="num">'+x.perDay+'</td><td style="width:40%"><div class="bar"><i style="width:'+x.perDay/tot*100+'%"></i></div></td><td class="num mut">'+Math.round(x.perDay/tot*100)+'%</td></tr>'}).join('')};
$('#app').innerHTML='<h1>'+esc(D.title)+'</h1><p class="sub">Average '+cur+' per active player per day.</p>'+
'<div class="row"><div class="card kpi"><b class="'+v[1]+'">'+v[0]+'</b><span>sinks absorb '+Math.round(ratio*100)+'% of what players earn</span></div><div class="card kpi"><b>'+(net>0?'+':'')+net+'</b><span>net '+cur+' per day</span></div>'+(net>0&&D.medianBalance?'<div class="card kpi"><b>'+Math.round(D.medianBalance/net)+' days</b><span>until the median balance doubles ('+D.medianBalance.toLocaleString()+' now, p90 '+(D.p90Balance||0).toLocaleString()+')</span></div>':'')+'</div>'+
'<div class="row"><div class="card"><h2>Sources: '+src+' per day</h2><table>'+list(D.sources,src)+'</table></div><div class="card"><h2>Sinks: '+snk+' per day</h2><table>'+list(D.sinks,snk)+'</table></div></div>'+
'<div class="card"><h2>Levers to rebalance</h2><table><tr><th>Lever</th><th>Effect</th><th>Risk</th></tr>'+D.levers.map(function(l){return'<tr><td><b>'+esc(l.lever)+'</b></td><td>'+esc(l.effect)+'</td><td class="mut">'+esc(l.risk)+'</td></tr>'}).join('')+'</table></div>';
</script></body></html>
```

