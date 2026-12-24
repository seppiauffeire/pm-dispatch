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
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Economy Review</title><style>:root{--bg:#f5f5f7;--card:#fff;--ink:#1d1d1f;--mut:#636366;--line:#e5e5ea;--acc:#1d1d1f;--on:#fff;--soft:#f0f0f2;--good:#17803f;--bad:#c9302c;--warn:#a96a00;--c1:#1d1d1f;--c2:#0a66d6;--c3:#c2570c}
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
@media print{body::before{display:none}}
.zone{display:flex;gap:3px;position:relative;min-width:150px;padding:6px 0}.zone i{flex:1;height:8px;background:currentColor;opacity:.32}.zone i.at{opacity:1}.zone u{position:absolute;top:1px;width:3px;height:18px;margin-left:-1px;background:var(--ink)}
.chk{display:flex;gap:10px;cursor:pointer}.chk input{width:18px;height:18px;flex:none;margin-top:2px;accent-color:var(--acc)}</style></head><body><div class="wrap" id="app"></div>
<script type="application/json" id="data">
{"title":"Is Our Gem Economy Inflating?","context":"Mid-core RPG, 220k DAU. Gem balances keep climbing and summons are flat",
"currencies":[
{"name":"Gems","kind":"hard","median":4000,"p90":21000,"sources":[{"name":"Quests","perDay":90},{"name":"PvP rewards","perDay":60},{"name":"Event rewards","perDay":45},{"name":"Daily login","perDay":40},{"name":"Purchases","perDay":25,"paid":true}],"sinks":[{"name":"Hero summons","perDay":70,"users":46},{"name":"Energy refills","perDay":35,"users":31},{"name":"Cosmetics","perDay":20,"users":9},{"name":"Guild donations","perDay":15,"users":12}]},
{"name":"Gold","kind":"soft","median":180000,"p90":950000,"sources":[{"name":"Battles","perDay":21000},{"name":"Idle income","perDay":9000}],"sinks":[{"name":"Hero upgrades","perDay":22000,"users":81},{"name":"Gear crafting","perDay":7000,"users":44}]},
{"name":"Guild Tokens","kind":"soft","median":900,"p90":5200,"sources":[{"name":"Guild raids","perDay":30}],"sinks":[{"name":"Guild shop","perDay":11,"users":14}]}],
"scenarios":[{"name":"Lunar Festival","currency":"Gems","source":110,"sink":20,"from":3,"to":5}],
"fixes":[{"action":"Weekly limited cosmetic priced in gems","kind":"New sink","currency":"Gems","source":0,"sink":55,"risk":"Feels like a second paywall if priced above two weeks of income","on":true},
{"action":"Hero dupe exchange with a gem fee","kind":"New sink","currency":"Gems","source":0,"sink":35,"risk":"Late-game players clear it in a month","on":true},
{"action":"Trim quest gems by 20%","kind":"Smaller source","currency":"Gems","source":-18,"sink":0,"risk":"Reads as a nerf, so pair it with a one-time gift"},
{"action":"Gold-priced hero skins","kind":"New sink","currency":"Gold","source":0,"sink":1500,"risk":"Low appeal for players who only collect gems"},
{"action":"Rotate the guild shop weekly","kind":"New sink","currency":"Guild Tokens","source":0,"sink":10,"risk":"Needs new stock every week"}],
"risks":[{"risk":"The festival pours in gems with little to spend them on","signal":"Median gem balance","trigger":"Above 6,000 two weeks after launch"},{"risk":"Summon demand softens because everyone can already afford the banner","signal":"Share of players summoning weekly","trigger":"Below 40%"},{"risk":"Gem packs stop selling as free gems pile up","signal":"Gem pack conversion","trigger":"Down 15% on the four-week average"}],
"decisions":[{"type":"remove","currency":"Guild Tokens","into":"Gold","checks":[{"q":"Fewer than a quarter of players spend it weekly","yes":true,"why":"14% use the guild shop"},{"q":"It has one sink or none","yes":true,"why":"Guild shop only"},{"q":"Another currency already does its job","yes":false,"why":"Gold does not reward guild play"},{"q":"Players do not know what it is for","yes":true,"why":"Top guild question in support tickets"}]},
{"type":"add","currency":"Raid Marks","checks":[{"q":"It has its own source","yes":true,"why":"Drops only in ranked raids"},{"q":"It has two sinks that last past month three","yes":false,"why":"Only one raid shop is planned"},{"q":"An existing currency cannot do the job","yes":false,"why":"Capped Guild Tokens would work"},{"q":"It does not undercut paid currency","yes":true,"why":"No conversion to gems"}]}],
"assumptions":["Guild donation and dupe exchange amounts are estimates","The forecast applies average flows to the median player and assumes nothing else changes"]}
</script><footer class="foot"><span>Made with PM Dispatch Skills</span><a href="https://www.pmdispatch.com/skills.html" target="_blank" rel="noopener">pmdispatch.com/skills</a><button type="button" onclick="dl()">Download HTML</button></footer>
<script>
(function(){var t=new URLSearchParams(location.search).get('theme');document.documentElement.dataset.t=t||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');})();
function dl(){var h='<!doctype html>\n'+document.documentElement.outerHTML,a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));a.download=(document.title||'artifact').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.html';a.click();}
var $=function(s,r){return(r||document).querySelector(s)},esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})},D=JSON.parse(document.getElementById('data').textContent);
function tc(s){var n=0;return s.replace(/[^\s]+/g,function(w){var first=!n++;if(/[:.?!]$/.test(w))n=0;return!/^["'(]?[a-z]+(['’-][a-z]+)*[^a-z0-9]*$/.test(w)||!first&&/^(a|an|the|and|or|but|of|to|in|on|at|by|for|from|per|vs|with)$/.test(w)?w:w.replace(/[a-z]/,function(c){return c.toUpperCase()})})}
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('h1,h2').forEach(function(h){h.textContent=tc(h.textContent)});if(D.title)document.title=tc(D.title)});
</script>
<script>
function chart(el,series,o){var W=Math.max(280,el.clientWidth),H=o.h||250,L=o.left||46,B=26,T=10,xs=[],ys=[0];series.forEach(function(s){s.pts.forEach(function(p){xs.push(p[0]);ys.push(p[1])})});
var x0=Math.min.apply(null,xs),x1=Math.max.apply(null,xs)||1,m=Math.max.apply(null,ys)||1,e=Math.pow(10,Math.floor(Math.log10(m))),st=[.2,.5,1,2,5].map(function(k){return k*e}).filter(function(k){return m/k<=5})[0],y1=o.max||Math.ceil(m/st)*st;
var X=function(v){return L+(v-x0)/(x1-x0||1)*(W-L-10)},Y=function(v){return H-B-v/y1*(H-B-T)},s='';
for(var v=0;v<=y1*1.001;v+=o.max?o.max/4:st)s+='<line x1="'+L+'" x2="'+(W-10)+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="var(--line)"/><text x="'+(L-8)+'" y="'+(Y(v)+4)+'" text-anchor="end">'+o.y(v)+'</text>';
var n=W<520?3:6;for(var i=0;i<=n;i++){var q=Math.round(x0+(x1-x0)*i/n);s+='<text x="'+X(q)+'" y="'+(H-6)+'" text-anchor="'+(i===0?'start':i===n?'end':'middle')+'">'+o.x(q)+'</text>'}
s+=series.map(function(r){return'<path d="'+r.pts.map(function(p,i){return(i?'L':'M')+X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)}).join('')+'" fill="none" stroke="'+r.color+'" stroke-width="'+(r.w||2.5)+'" stroke-linejoin="round"'+(r.dash?' stroke-dasharray="6 5"':'')+'/>'}).join('');
el.innerHTML='<svg role="img" aria-label="'+esc(o.label)+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'">'+s+'</svg><div class="key">'+series.map(function(r){return'<span><i style="border-color:'+r.color+(r.dash?';border-top-style:dashed':'')+'"></i>'+esc(r.name)+'</span>'}).join('')+'</div>'}
var at=0,WK=12,n0=function(v){return Math.round(v).toLocaleString('en')},pc=function(v){return isFinite(v)?Math.round(v*100)+'%':'n/a'},sum=function(a,f){return a.reduce(function(t,x){return t+f(x)},0)},per=function(x){return x.perDay};
D.fixes.forEach(function(f){f.on=!!f.on});
function mine(a){return(a||[]).filter(function(x){return x.currency===D.currencies[at].name})}
function band(v,lim,cls,lab){var i=0;while(i<lim.length-1&&v>lim[i])i++;var lo=i?lim[i-1]:0,fr=Math.max(0,Math.min(1,(v-lo)/(lim[i]-lo)));if(!isFinite(v))fr=1;return{c:cls[i],t:lab[i],h:'<div class="zone">'+cls.map(function(c,j){return'<i class="'+c+(j===i?' at':'')+'"></i>'}).join('')+'<u style="left:'+(i+fr)/lim.length*100+'%"></u></div>'}}
function flow(c,ds,dk){return{src:Math.max(0,sum(c.sources,per)+ds),snk:Math.max(0,sum(c.sinks,per)+dk)}}
function path(c,ds,dk,sc){var b=c.median,p=[[0,b]],dbl=0,out=0;for(var w=1;w<=WK;w++){var e=sc&&w>=sc.from&&w<=sc.to,f=flow(c,ds+(e?sc.source:0),dk+(e?sc.sink:0));b=Math.max(0,b+(f.src-f.snk)*7);p.push([w,b]);if(!dbl&&c.median&&b>=2*c.median)dbl=w;if(!out&&b<=0)out=w}return{pts:p,dbl:dbl,out:out,end:b}}
function gauges(c,ds,dk){var f=flow(c,ds,dk),r=f.src?f.snk/f.src:Infinity,top=Math.max.apply(null,c.sinks.map(per).concat([0]))/(sum(c.sinks,per)||1),paid=sum(c.sources,function(x){return x.paid?x.perDay:0})/(f.src||1),days=c.median/(f.src||1);
 var g=[['Inflation',pc(r),'of income is spent',band(r,[.7,.9,1.1,2],['bad','warn','good','warn'],['Inflating','Drifting up','Balanced','Draining'])],
 ['Hoarding',Math.round(days)+' days','of income held',band(days,[14,30,60],['good','warn','bad'],['Healthy','Building up','Hoarding'])],
 ['Velocity',(c.median?(f.snk/c.median*100).toFixed(1):'0')+'%','of the balance spent daily',band(c.median?f.snk/c.median:1,[.02,.05,.15],['bad','warn','good'],['Stuck','Slow','Moving'])],
 ['Sink variety',pc(top),'of spending is one sink',band(top,[.5,.7,1],['good','warn','bad'],['Varied','Narrow','One sink'])]];
 if(c.kind==='hard')g.push(['Purchase pressure',pc(paid),'of income is bought',band(paid,[.05,.35,.6,1],['warn','good','warn','bad'],['Barely sells','Healthy','High','Too high'])]);return g}
function side(name,a){var t=sum(a,per)||1;return'<div class="card"><h2>'+name+': '+n0(sum(a,per))+' a Day</h2><table>'+a.slice().sort(function(x,y){return y.perDay-x.perDay}).map(function(x){return'<tr><td>'+esc(x.name)+(x.paid?' <span class="pill">paid</span>':'')+(x.users!=null?'<div class="mut">'+x.users+'% of players use it</div>':'')+'</td><td class="num">'+n0(x.perDay)+'</td><td style="width:36%"><div class="bar"><i style="width:'+x.perDay/t*100+'%"></i></div></td></tr>'}).join('')+'</table></div>'}
function verdict(d){var y=d.checks.filter(function(c){return c.yes}).length;return d.type==='add'?(y===d.checks.length?['Add it','good']:['Do not add it yet','bad']):y>=3?['Merge into '+d.into,'bad']:y===2?['Watch it','warn']:['Keep it','good']}
$('#app').innerHTML='<h1>'+esc(D.title)+'</h1><p class="sub">'+esc(D.context||'')+'</p><div class="seg" role="group" aria-label="Currency">'+D.currencies.map(function(c,i){return'<button type="button" data-c="'+i+'">'+esc(c.name)+'</button>'}).join('')+'</div><div id="kpi" class="row" aria-live="polite"></div><div class="card"><h2>Health check</h2><div id="g"></div></div><div class="card"><h2>12-Week forecast</h2><div class="chart" id="ch"></div><div id="paths"></div></div><div class="card"><h2>Fixes to try</h2><p class="mut" style="margin-bottom:6px">Tick a fix and the numbers above update</p><div id="fx"></div></div><div class="row" id="flows"></div>'+
(D.decisions&&D.decisions.length?'<div class="row">'+D.decisions.map(function(d){var v=verdict(d);return'<div class="card" style="flex-basis:340px"><h2>'+(d.type==='add'?'Add ':'Remove ')+esc(d.currency)+'?</h2><p style="font-size:1.25rem;font-weight:700;margin-bottom:6px" class="'+v[1]+'">'+esc(v[0])+'</p><table>'+d.checks.map(function(c){return'<tr><td>'+esc(c.q)+'<div class="mut">'+esc(c.why)+'</div></td><td class="num"><b>'+(c.yes?'Yes':'No')+'</b></td></tr>'}).join('')+'</table></div>'}).join('')+'</div>':'')+
'<div class="card"><h2>What could go wrong</h2><table><tr><th>Risk</th><th>Watch</th><th>Act when</th></tr>'+D.risks.map(function(r){return'<tr><td><b>'+esc(r.risk)+'</b></td><td>'+esc(r.signal)+'</td><td>'+esc(r.trigger)+'</td></tr>'}).join('')+'</table></div>'+
'<div class="card"><h2>Assumptions</h2><ul class="clean">'+(D.assumptions||[]).concat(['Health bands are rules of thumb. Adjust them to your genre']).map(function(a){return'<li>'+esc(a)+'</li>'}).join('')+'</ul></div>';
function draw(){var c=D.currencies[at],fx=mine(D.fixes).filter(function(f){return f.on}),ds=sum(fx,function(f){return f.source}),dk=sum(fx,function(f){return f.sink}),now=flow(c,0,0),fix=flow(c,ds,dk),g0=gauges(c,0,0),g1=gauges(c,ds,dk),net=now.src-now.snk,nf=fix.src-fix.snk,sg=function(v){return(v>0?'+':'')+n0(v)};
 var P=[['No change',path(c,0,0),'var(--mut)',1]].concat(mine(D.scenarios).map(function(s){return['With '+s.name,path(c,0,0,s),'var(--c2)']}));if(fx.length)P.push(['With ticked fixes',path(c,ds,dk),'var(--c1)']);
 document.querySelectorAll('[data-c]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.c===at)});
 $('#kpi').innerHTML='<div class="card kpi"><b class="'+g0[0][3].c+'">'+g0[0][3].t+'</b><span>'+(fx.length?g1[0][3].t+' with ticked fixes':esc(c.name)+' today')+'</span></div><div class="card kpi"><b>'+sg(net)+'</b><span>'+esc(c.name)+' per player per day'+(fx.length?', '+sg(nf)+' with fixes':'')+'</span></div><div class="card kpi"><b>'+(net>0?Math.round(c.median/net)+' days':net<0?Math.round(c.median/-net)+' days':'Steady')+'</b><span>until the median balance '+(net>0?'doubles':net<0?'runs out':'changes')+' ('+n0(c.median)+' now, top 10% hold '+n0(c.p90||0)+')</span></div>';
 $('#g').innerHTML='<table><tr><th>Gauge</th><th>Today</th><th></th><th>Reading</th>'+(fx.length?'<th>With fixes</th>':'')+'</tr>'+g0.map(function(g,i){return'<tr><td><b>'+g[0]+'</b></td><td><b>'+g[1]+'</b><div class="mut">'+g[2]+'</div></td><td style="width:30%">'+g[3].h+'</td><td><span class="pill '+g[3].c+'">'+g[3].t+'</span></td>'+(fx.length?'<td>'+(i===3?'<span class="mut">Depends on uptake</span>':g1[i][1]+' <span class="pill '+g1[i][3].c+'">'+g1[i][3].t+'</span>')+'</td>':'')+'</tr>'}).join('')+'</table>';
 chart($('#ch'),P.map(function(p){return{name:p[0],pts:p[1].pts,color:p[2],dash:p[3]}}),{label:'Median '+c.name+' balance over 12 weeks',left:56,x:function(v){return v?'Wk '+v:'Now'},y:function(v){return v>=1e6?v/1e6+'M':v>=1e3?v/1e3+'k':n0(v)}});
 $('#paths').innerHTML='<table style="margin-top:10px"><tr><th>Path</th><th class="num">Week 12 median</th><th class="num">Doubles</th><th class="num">Runs out</th></tr>'+P.map(function(p){return'<tr><td>'+esc(p[0])+'</td><td class="num">'+n0(p[1].end)+'</td><td class="num">'+(p[1].dbl?'Week '+p[1].dbl:'No')+'</td><td class="num">'+(p[1].out?'Week '+p[1].out:'No')+'</td></tr>'}).join('')+'</table>';
 $('#flows').innerHTML=side('Sources',c.sources)+side('Sinks',c.sinks)}
function fixes(){var a=mine(D.fixes);$('#fx').innerHTML=a.length?'<table><tr><th>Fix</th><th class="num">Effect a day</th><th>Risk</th></tr>'+a.map(function(f){return'<tr><td><label class="chk"><input type="checkbox" data-f="'+D.fixes.indexOf(f)+'"'+(f.on?' checked':'')+'><span><b>'+esc(f.action)+'</b><span class="mut" style="display:block">'+esc(f.kind)+'</span></span></label></td><td class="num">'+(f.sink?(f.sink>0?'+':'')+n0(f.sink)+' spent':'')+(f.sink&&f.source?'<br>':'')+(f.source?(f.source>0?'+':'')+n0(f.source)+' earned':'')+'</td><td class="mut">'+esc(f.risk)+'</td></tr>'}).join('')+'</table>':'<p class="mut">No fixes needed here</p>'}
$('#app').addEventListener('click',function(e){var b=e.target.closest('[data-c]');if(b){at=+b.dataset.c;fixes();draw()}});
$('#app').addEventListener('change',function(e){if(e.target.dataset.f){D.fixes[e.target.dataset.f].on=e.target.checked;draw()}});
addEventListener('resize',draw);fixes();draw();
</script></body></html>
```

