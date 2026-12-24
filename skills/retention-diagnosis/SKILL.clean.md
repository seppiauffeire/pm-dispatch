---
name: retention-diagnosis
description: Diagnose a retention change: compare cohort curves to a benchmark, find the segment driving the gap, and rank hypotheses with a next test, as an HTML artifact. Use whenever D1, D7 or D30 retention dropped, improved or looks off, or someone asks why players are leaving.
---

# Retention diagnosis

## When to use
A retention metric moved or underperforms. If the user has no numbers, ask for them: do not invent a diagnosis from nothing.

## Ask first (max 4 questions)
1. D1, D7 and D30 for the affected cohort and for a healthy comparison (before the change, or a benchmark).
2. When it changed, and what shipped around then (release, campaign, event, store change).
3. Any split they already have: source, platform, country, spend, new versus returning.
4. Cohort sizes, so you can say if a gap is noise.

## Method
1. Compare like for like: same install-date window length, same day offsets.
2. Find where the curve separates: D1 is first session and onboarding, D1 to D7 is habit and early content, D7 to D30 is depth and meta. Say which phase the gap lives in.
3. Split by segment and find the biggest gap weighted by share of players. A big drop in a tiny segment is a footnote.
4. Write hypotheses that can be wrong. Each needs evidence from the data given, a confidence (High, Medium, Low) and the cheapest next test.
5. Rank by confidence, then by cost to test. Put the cause that explains the most players first.
6. The verdict is one or two sentences: where, who, what to do first. No hedging, no list.
7. Do not claim causation from timing alone: say "consistent with".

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
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Retention diagnosis</title><style>:root{--bg:#f5f5f7;--card:#fff;--ink:#1d1d1f;--mut:#636366;--line:#e5e5ea;--acc:#1d1d1f;--on:#fff;--soft:#f0f0f2;--good:#17803f;--bad:#c9302c;--warn:#a96a00;--c1:#1d1d1f;--c2:#0a66d6;--c3:#c2570c}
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
.num+td:not(.num),.num+th:not(.num){padding-left:18px}svg text{fill:var(--mut);font:11px 'Inter Tight',system-ui,sans-serif}</style></head><body><div class="wrap" id="app"></div>
<script type="application/json" id="data">
{"title":"Why D7 Fell from 18% to 14%","verdict":"The drop is concentrated in players who joined after the v2.4 tutorial change. Fix onboarding before touching the economy",
"benchmark":{"d1":40,"d7":18,"d30":7},
"cohorts":[{"label":"Before v2.4 (Sep)","d1":41,"d7":18,"d30":7},{"label":"After v2.4 (Oct)","d1":39,"d7":14,"d30":5}],
"segments":[{"name":"Organic","share":38,"d1":42,"d7":17,"d30":7},{"name":"Paid, new tutorial","share":47,"d1":36,"d7":11,"d30":3},{"name":"Returners","share":15,"d1":55,"d7":30,"d30":16}],
"hypotheses":[{"h":"New tutorial drops players before the first guild invite","evidence":"D1 is flat but D3 to D7 falls only in the new-tutorial cohort","confidence":"High","test":"Ship the old tutorial to 20% of new installs for 2 weeks"},
{"h":"Paid traffic quality changed","evidence":"CPI dropped 22% the same week","confidence":"Medium","test":"Compare organic cohorts before and after; check by campaign"},
{"h":"Event fatigue","evidence":"No change in event participation","confidence":"Low","test":"None for now"}]}
</script><footer class="foot"><span>Made with PM Dispatch Skills</span><a href="https://www.pmdispatch.com/skills.html" target="_blank" rel="noopener">pmdispatch.com/skills</a><button type="button" onclick="dl()">Download HTML</button></footer>
<script>
(function(){var t=new URLSearchParams(location.search).get('theme');document.documentElement.dataset.t=t||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');})();
function dl(){var h='<!doctype html>\n'+document.documentElement.outerHTML,a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));a.download=(document.title||'artifact').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.html';a.click();}
var $=function(s,r){return(r||document).querySelector(s)},esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})},D=JSON.parse(document.getElementById('data').textContent);
function tc(s){var n=0;return s.replace(/[^\s]+/g,function(w){var first=!n++;if(/[:.?!]$/.test(w))n=0;return!/^["'(]?[a-z]+(['’-][a-z]+)*[^a-z0-9]*$/.test(w)||!first&&/^(a|an|the|and|or|but|of|to|in|on|at|by|for|from|per|vs|with)$/.test(w)?w:w.replace(/[a-z]/,function(c){return c.toUpperCase()})})}
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('h1,h2').forEach(function(h){h.textContent=tc(h.textContent)});if(D.title)document.title=tc(D.title)});
</script>
<script>
var X=[1,7,30],K=['d1','d7','d30'],W=560,H=240,P=34,mx=Math.max.apply(null,D.cohorts.map(function(c){return c.d1}).concat([D.benchmark.d1]))*1.1;
var px=function(i){return P+i*(W-2*P)/2},py=function(v){return H-P-v/mx*(H-2*P)},path=function(o){return K.map(function(k,i){return(i?'L':'M')+px(i)+','+py(o[k])}).join('')};
var gray=['#8e8e93','#c7c7cc'],svg='<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;height:auto">'+
[0,10,20,30,40].filter(function(v){return v<=mx}).map(function(v){return'<line x1="'+P+'" x2="'+(W-P)+'" y1="'+py(v)+'" y2="'+py(v)+'" stroke="var(--line)"/><text x="4" y="'+(py(v)+4)+'">'+v+'%</text>'}).join('')+
X.map(function(d,i){return'<text x="'+px(i)+'" y="'+(H-8)+'" text-anchor="middle">D'+d+'</text>'}).join('')+
'<path d="'+path(D.benchmark)+'" fill="none" stroke="var(--mut)" stroke-dasharray="5 4" stroke-width="2"/>'+
D.cohorts.map(function(c,i){var last=i===D.cohorts.length-1,col=last?'var(--acc)':'var(--mut)';return'<path d="'+path(c)+'" fill="none" stroke="'+col+'" stroke-width="'+(last?3:2)+'" opacity="'+(last?1:.55)+'"/>'+K.map(function(k,j){return'<circle cx="'+px(j)+'" cy="'+py(c[k])+'" r="4" fill="'+col+'"/>'}).join('')}).join('')+'</svg>';
var b=D.benchmark,worst=D.segments.slice().sort(function(a,c){return(a.d7-b.d7)-(c.d7-b.d7)})[0];
var dl=function(v,r){var d=v-r;return'<span class="'+(d<0?'bad':d>0?'good':'mut')+'">'+(d>0?'+':'')+d+'</span>'};
$('#app').innerHTML='<h1>'+esc(D.title)+'</h1><p class="sub">'+esc(D.verdict)+'</p>'+
'<div class="card"><h2>Retention curves</h2>'+svg+'<p class="mut" style="font-size:.8rem">Dashed: benchmark. '+D.cohorts.map(function(c){return esc(c.label)}).join(' · ')+' (latest is solid)</p></div>'+
'<div class="card"><h2>By segment (vs benchmark)</h2><table><tr><th>Segment</th><th class="num">Share</th><th class="num">D1</th><th class="num">D7</th><th class="num">D30</th></tr>'+D.segments.map(function(s){return'<tr'+(s===worst?' style="font-weight:700"':'')+'><td>'+esc(s.name)+(s===worst?' <span class="pill bad">biggest gap</span>':'')+'</td><td class="num">'+s.share+'%</td>'+K.map(function(k){return'<td class="num">'+s[k]+'% '+dl(s[k],b[k])+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>'+
'<div class="card"><h2>Hypotheses, strongest first</h2><table><tr><th>Hypothesis</th><th>Evidence</th><th>Confidence</th><th>Next test</th></tr>'+D.hypotheses.map(function(h){return'<tr><td><b>'+esc(h.h)+'</b></td><td>'+esc(h.evidence)+'</td><td><span class="pill '+(h.confidence==='High'?'good':h.confidence==='Medium'?'warn':'')+'">'+esc(h.confidence)+'</span></td><td>'+esc(h.test)+'</td></tr>'}).join('')+'</table></div>';
</script></body></html>
```

