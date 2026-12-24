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
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Gacha Audit</title><style>:root{--bg:#f5f5f7;--card:#fff;--ink:#1d1d1f;--mut:#636366;--line:#e5e5ea;--acc:#1d1d1f;--on:#fff;--soft:#f0f0f2;--good:#17803f;--bad:#c9302c;--warn:#a96a00;--c1:#1d1d1f;--c2:#0a66d6;--c3:#c2570c}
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
{"title":"What the Aurora Banner Really Costs","context":"Chasing the featured 5-star hero. Every number below is for one copy","pullPrice":2,"symbol":"$","freePulls":28,"budgets":[25,50,100,200,300],
"options":[{"name":"Current","rate":0.006,"soft":74,"step":0.06,"hard":90,"share":0.5,"guarantee":true},
{"name":"Lower ceiling","rate":0.006,"soft":60,"step":0.06,"hard":75,"share":0.5,"guarantee":true},
{"name":"Better odds, no early boost","rate":0.012,"soft":0,"step":0,"hard":90,"share":0.5,"guarantee":true}],
"findings":["The banner advertises 0.6%, but pity does most of the work: only about one player in five wins before pull 74","Lowering the ceiling helps unlucky players most and barely changes the lucky ones"],
"disclosure":[{"item":"Odds shown before purchase","status":"yes","note":"Info button on the banner"},{"item":"Pity count visible to the player","status":"no","note":"Players track it in spreadsheets"},{"item":"Pity carry-over explained","status":"no","note":"Not mentioned on the banner"},{"item":"Launch countries checked for loot box rules","status":"unknown","note":"Confirm with legal"}]}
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
// exact odds: walk every pity state pull by pull until almost nobody is left
function odds(o){var n=o.hard||(o.soft&&o.step?o.soft+Math.ceil(1/o.step):1),a=[new Float64Array(n),new Float64Array(n)],cdf=[0],mean=0,left=1,k=0;a[0][0]=1;
 var p=[];for(var s=0;s<n;s++)p[s]=o.hard&&s===n-1?1:Math.min(1,o.rate+(o.soft&&s+1>=o.soft?(s+2-o.soft)*o.step:0));
 while(left>1e-6&&k<20000){k++;var b=[new Float64Array(n),new Float64Array(n)],win=0;for(var g=0;g<2;g++)for(s=0;s<n;s++){var m=a[g][s];if(!m)continue;var hit=m*p[s],w=g?hit:hit*o.share;win+=w;b[o.guarantee?1:0][0]+=hit-w;b[g][Math.min(n-1,s+1)]+=m-hit}a=b;left-=win;mean+=left+win;cdf.push(1-left)}
 return{cdf:cdf,mean:mean,ceil:o.hard?(o.share>=1?o.hard:o.guarantee?o.hard*2:0):0,q:function(q){var i=0;while(i<cdf.length-1&&cdf[i]<q)i++;return i}}}
var W=Object.assign({},D.options[0],{name:'Your version'}),M=esc(D.symbol||'$'),usd=function(n){return M+Math.round(n*D.pullPrice).toLocaleString('en')},COL=['var(--mut)','var(--c2)','var(--c3)','var(--c1)'];
var F=[['rate','Drop rate',.001,.05,.001,function(v){return(v*100).toFixed(1)+'%'}],['soft','Rates rise from pull',0,120,1,function(v){return v||'Never'}],['hard','Guaranteed at pull',10,150,1,function(v){return v}],['share','Chance it is the featured one',.25,1,.05,function(v){return Math.round(v*100)+'%'}]];
if(!W.hard)W.hard=150;if(!W.step)W.step=.06;
$('#app').innerHTML='<h1>'+esc(D.title)+'</h1><p class="sub">'+esc(D.context||'')+'</p><div class="row" id="kpi"></div><div class="row"><div class="card" style="flex:2 1 420px"><h2>Chance to have it by now</h2><div class="chart" id="ch"></div></div><div class="card" style="flex:1 1 230px"><h2>Tune your version</h2>'+F.map(function(f){return'<label class="fld"><span>'+f[1]+' <b id="v-'+f[0]+'"></b></span><input type="range" data-k="'+f[0]+'" min="'+f[2]+'" max="'+f[3]+'" step="'+f[4]+'" value="'+W[f[0]]+'"></label>'}).join('')+'</div></div><div class="card"><h2>Cost by luck</h2><div id="tb" aria-live="polite"></div></div><div class="card"><h2>Chance to win by budget</h2><div id="bg"></div></div>'+
'<div class="row"><div class="card" style="flex-basis:300px"><h2>What stands out</h2><ul class="clean">'+D.findings.map(function(x){return'<li>'+esc(x)+'</li>'}).join('')+'<li id="free"></li></ul></div><div class="card" style="flex-basis:300px"><h2>Disclosure check</h2><table>'+D.disclosure.map(function(d){var s={yes:['Done','good'],no:['Missing','bad']}[d.status]||['Check','warn'];return'<tr><td><b>'+esc(d.item)+'</b><div class="mut">'+esc(d.note)+'</div></td><td class="num"><span class="pill '+s[1]+'">'+s[0]+'</span></td></tr>'}).join('')+'</table><p class="note">Not legal advice. Loot box rules differ by country and change</p></div></div>';
var base=D.options.map(odds);
function draw(){F.forEach(function(f){$('#v-'+f[0]).textContent=f[5](W[f[0]])});var all=D.options.concat([W]),R=base.concat([odds(W)]),c=R[0],end=Math.max.apply(null,R.map(function(r){return r.q(.995)}));
 $('#kpi').innerHTML=[[usd(c.q(.5)),'typical player, '+c.q(.5)+' pulls'],[usd(c.q(.9)),'unlucky player (1 in 10 pay more), '+c.q(.9)+' pulls'],[c.ceil?usd(c.ceil):'No limit',c.ceil?'the most it can cost, '+c.ceil+' pulls':'nothing guarantees the featured one']].map(function(k){return'<div class="card kpi"><b>'+k[0]+'</b><span>'+k[1]+'</span></div>'}).join('');
 chart($('#ch'),R.map(function(r,i){var p=[];for(var n=0;n<=end;n++)p.push([n,(r.cdf[Math.min(n,r.cdf.length-1)])*100]);return{name:all[i].name,pts:p,color:COL[i===R.length-1?3:i%3],dash:i===0,w:i===R.length-1?3:2}}),{label:'Chance of having the featured item by number of pulls',max:100,x:function(v){return v+(v?'':' pulls')},y:function(v){return v+'%'}});
 var cell=function(n){return'<td class="num"><b>'+usd(n)+'</b><div class="mut">'+n+' pulls</div></td>'};
 $('#tb').innerHTML='<table><tr><th>Design</th><th class="num">Lucky (10%)</th><th class="num">Typical (50%)</th><th class="num">Average</th><th class="num">Unlucky (90%)</th><th class="num">Very unlucky (99%)</th><th class="num">Ceiling</th></tr>'+R.map(function(r,i){return'<tr><td><b>'+esc(all[i].name)+'</b></td>'+cell(r.q(.1))+cell(r.q(.5))+cell(Math.round(r.mean))+cell(r.q(.9))+cell(r.q(.99))+(r.ceil?cell(r.ceil):'<td class="num bad">None</td>')+'</tr>'}).join('')+'</table>';
 $('#bg').innerHTML='<table><tr><th>Design</th>'+D.budgets.map(function(b){return'<th class="num">'+M+b+'</th>'}).join('')+'</tr>'+R.map(function(r,i){return'<tr><td><b>'+esc(all[i].name)+'</b></td>'+D.budgets.map(function(b){return'<td class="num">'+Math.round(r.cdf[Math.min(r.cdf.length-1,Math.floor(b/D.pullPrice))]*100)+'%</td>'}).join('')+'</tr>'}).join('')+'</table>';
 $('#free').textContent=D.freePulls?'A free player needs about '+(c.q(.5)/D.freePulls).toFixed(1)+' months of saving for a typical win, and '+(c.q(.9)/D.freePulls).toFixed(1)+' if unlucky':'Free pulls per month were not provided'}
$('#app').addEventListener('input',function(e){var k=e.target.dataset.k;if(!k)return;W[k]=+e.target.value;draw()});
addEventListener('resize',draw);draw();
</script></body></html>
```

