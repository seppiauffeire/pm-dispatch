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
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pricing Ladder</title><style>:root{--bg:#f5f5f7;--card:#fff;--ink:#1d1d1f;--mut:#636366;--line:#e5e5ea;--acc:#1d1d1f;--on:#fff;--soft:#f0f0f2;--good:#17803f;--bad:#c9302c;--warn:#a96a00;--c1:#1d1d1f;--c2:#0a66d6;--c3:#c2570c}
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
.lad{display:flex;align-items:flex-end;gap:clamp(6px,1.6vw,16px);height:210px}.lad div{flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:100%;text-align:center;font-size:.82rem;min-width:0}.lad i{display:block;background:var(--acc);border-radius:8px 8px 0 0;transition:height .3s cubic-bezier(.16,1,.3,1);margin:4px 0 6px}.lad .off i{background:var(--bad)}@media(prefers-reduced-motion:reduce){.lad i{transition:none}}</style></head><body><div class="wrap" id="app"></div>
<script type="application/json" id="data">
{"title":"Gem Pack Ladder Review","context":"Six packs, prices in US dollars before tax and store fee. Goal: more players moving up from the $9.99 pack","currency":"gems","symbol":"$","topBonus":0.75,
"want":{"name":"a ten-pull","cost":1600},
"tiers":[{"name":"Pocketful","price":0.99,"amount":80,"extra":"","extraValue":0,"buyers":34,"role":"First purchase"},
{"name":"Pouch","price":4.99,"amount":450,"extra":"","extraValue":0,"buyers":27,"role":"Easy top-up"},
{"name":"Sack","price":9.99,"amount":1150,"extra":"","extraValue":0,"buyers":21,"role":"Default choice"},
{"name":"Chest","price":19.99,"amount":2000,"extra":"5 energy refills","extraValue":150,"buyers":6,"role":"One ten-pull with change"},
{"name":"Vault","price":49.99,"amount":6200,"extra":"","extraValue":0,"buyers":8,"role":"Banner savers"},
{"name":"Hoard","price":99.99,"amount":14000,"extra":"","extraValue":0,"buyers":4,"role":"Anchor and top end"}],
"bundle":{"name":"First Ten-Pull","price":"$14.99","contents":"1,600 gems, 3 energy refills","who":"Players with one purchase, seen once after a banner starts","ends":"72 hours after it is first seen, and it does not come back","why":"Fills the empty step between $9.99 and $19.99 with the exact amount players want","watch":"Chest purchases: if they fall by more than the bundle adds, stop it"},
"test":"Show the smooth ladder to half of new payers for four weeks. Decide on revenue per payer, with first-purchase rate as the guardrail"}
</script><footer class="foot"><span>Made with PM Dispatch Skills</span><a href="https://www.pmdispatch.com/skills.html" target="_blank" rel="noopener">pmdispatch.com/skills</a><button type="button" onclick="dl()">Download HTML</button></footer>
<script>
(function(){var t=new URLSearchParams(location.search).get('theme');document.documentElement.dataset.t=t||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');})();
function dl(){var h='<!doctype html>\n'+document.documentElement.outerHTML,a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));a.download=(document.title||'artifact').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.html';a.click();}
var $=function(s,r){return(r||document).querySelector(s)},esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})},D=JSON.parse(document.getElementById('data').textContent);
function tc(s){var n=0;return s.replace(/[^\s]+/g,function(w){var first=!n++;if(/[:.?!]$/.test(w))n=0;return!/^["'(]?[a-z]+(['’-][a-z]+)*[^a-z0-9]*$/.test(w)||!first&&/^(a|an|the|and|or|but|of|to|in|on|at|by|for|from|per|vs|with)$/.test(w)?w:w.replace(/[a-z]/,function(c){return c.toUpperCase()})})}
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('h1,h2').forEach(function(h){h.textContent=tc(h.textContent)});if(D.title)document.title=tc(D.title)});
</script>
<script>
var T=D.tiers.slice().sort(function(a,b){return a.price-b.price}),orig=T.map(function(t){return t.amount}),M=esc(D.symbol||'$'),N=function(v){return Math.round(v).toLocaleString('en')},$$=function(v){return M+v.toFixed(2)};
var val=function(t){return(t.amount+(t.extraValue||0))/t.price},nice=function(v){var s=v>=1000?100:10;return Math.round(v/s)*s};
function smooth(i){var a=T[0].price,z=T[T.length-1].price;return Math.max(10,nice(orig[0]/a*T[i].price*(1+D.topBonus*Math.log(T[i].price/a)/Math.log(z/a||2)))-(T[i].extraValue||0))}
function flags(){var f=[];T.forEach(function(t,i){if(!i)return;var p=T[i-1],best=T.slice(0,i).reduce(function(a,b){return val(b)>val(a)?b:a});if(val(t)<val(best))f.push(['bad','Broken step',t.name+' gives less per '+M+'1 than '+best.name+', so buying smaller packs twice is smarter']);else if(val(t)<val(p)*1.03)f.push(['warn','Flat step',t.name+' is barely better value than '+p.name]);if(t.price/p.price>3)f.push(['warn','Big jump',$$(p.price)+' to '+$$(t.price)+' is '+(t.price/p.price).toFixed(1)+' times the price, with nothing between'])});
 if(D.want){var w=D.want;T.forEach(function(t){if(t.amount<w.cost&&t.amount>=w.cost*.85)f.push(['warn','Just short',t.name+' is '+N(w.cost-t.amount)+' '+D.currency+' short of '+w.name])})}return f}
$('#app').innerHTML='<h1>'+esc(D.title)+'</h1><p class="sub">'+esc(D.context||'')+'</p><div class="row" id="kpi"></div><div class="card"><h2>What '+M+'1 buys in each pack</h2><div class="lad" id="lad"></div></div><div class="card"><h2>The ladder</h2><table><tr><th>Pack</th><th class="num">Price</th><th class="num">'+esc(D.currency)+'</th><th class="num">Smooth ladder</th><th class="num">Bonus</th><th class="num">Purchases</th><th class="num">Revenue</th></tr>'+T.map(function(t,i){return'<tr><td><b>'+esc(t.name)+'</b><div class="mut">'+esc(t.role||'')+(t.extra?', plus '+esc(t.extra):'')+'</div></td><td class="num">'+$$(t.price)+'</td><td class="num"><input type="number" min="1" step="10" data-i="'+i+'" aria-label="'+esc(t.name+' '+D.currency)+'"></td><td class="num">'+N(smooth(i))+'</td><td class="num" id="b'+i+'"></td><td class="num">'+(t.buyers==null?'n/a':t.buyers+'%')+'</td><td class="num" id="r'+i+'"></td></tr>'}).join('')+'</table><div class="seg" style="margin:14px 0 0"><button type="button" id="sm">Try the smooth ladder</button><button type="button" id="rs">Back to today</button></div><p class="note">Bonus is the extra value over the smallest pack. The smooth ladder grows it evenly to '+Math.round(D.topBonus*100)+'%. Purchase shares stay as they are today, so this does not predict revenue</p></div><div class="card"><h2>What to fix</h2><div id="fl" aria-live="polite"></div></div>'+
(D.bundle?'<div class="card"><h2>Bundle to try: '+esc(D.bundle.name)+'</h2><table>'+[['Price',D.bundle.price],['Contents',D.bundle.contents],['Who sees it',D.bundle.who],['Ends',D.bundle.ends],['Why',D.bundle.why],['Watch',D.bundle.watch]].map(function(r){return'<tr><td class="mut" style="width:120px">'+r[0]+'</td><td>'+esc(r[1])+'</td></tr>'}).join('')+'</table></div>':'')+(D.test?'<div class="card"><h2>How to test it</h2><p>'+esc(D.test)+'</p></div>':'');
var inp=document.querySelectorAll('[data-i]');
function draw(){var v=T.map(val),mx=Math.max.apply(null,v),rv=T.reduce(function(a,t){return a+t.price*(t.buyers||0)},0),by=T.reduce(function(a,t){return a+(t.buyers||0)},0),f=flags(),br=f.filter(function(x){return x[0]==='bad'}).length,hi=0;
 $('#lad').innerHTML=T.map(function(t,i){var off=i&&v[i]<hi;hi=Math.max(hi,v[i]);return'<div class="'+(off?'off':'')+'"><b>'+N(v[i])+'</b><i style="height:'+v[i]/mx*140+'px"></i><span class="mut">'+$$(t.price)+'</span></div>'}).join('');
 T.forEach(function(t,i){var b=Math.round((v[i]/v[0]-1)*100);$('#b'+i).textContent=i?(b>0?'+':'')+b+'%':'Base';$('#r'+i).textContent=rv?Math.round(t.price*(t.buyers||0)/rv*100)+'%':'n/a'});
 $('#kpi').innerHTML=[[br||'None','broken '+(br===1?'step':'steps')+' where a bigger pack is worse value',br?'bad':'good'],['+'+Math.round((mx/v[0]-1)*100)+'%','best bonus over the smallest pack',''],[rv?$$(rv/by):'n/a','average purchase at today’s mix','']].map(function(k){return'<div class="card kpi"><b class="'+k[2]+'">'+k[0]+'</b><span>'+k[1]+'</span></div>'}).join('');
 $('#fl').innerHTML=f.length?'<table>'+f.map(function(x){return'<tr><td style="width:110px"><span class="pill '+x[0]+'">'+x[1]+'</span></td><td>'+esc(x[2])+'</td></tr>'}).join('')+'</table>':'<p class="good">Every step up is better value and no price is missing</p>'}
function set(fn){T.forEach(function(t,i){t.amount=fn(i);inp[i].value=t.amount});draw()}
$('#app').addEventListener('input',function(e){var i=e.target.dataset.i;if(i!=null&&+e.target.value>0){T[i].amount=+e.target.value;draw()}});
$('#sm').onclick=function(){set(smooth)};$('#rs').onclick=function(){set(function(i){return orig[i]})};set(function(i){return orig[i]});
</script></body></html>
```

