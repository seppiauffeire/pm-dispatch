---
name: liveops-calendar
description: Build a live-ops calendar of events, offers, content drops and marketing as a visual HTML timeline that flags collisions and quiet weeks. Use whenever someone is planning upcoming weeks or months of live service content, an event schedule, or an offer cadence.
---

# Live-ops calendar

## When to use
Planning or reviewing the schedule of a live game: events, offers, content, marketing. Not for one-off launch plans.

## Ask first (max 3 questions)
1. The start date and how many weeks to plan.
2. What is already locked (a season start, a store feature, a holiday).
3. Which lanes matter. Default: Events, Offers, Content, Marketing.

## Method
1. One item per row: name, lane, start date, end date (same date for a single-day drop).
2. Dates are `YYYY-MM-DD`. The first lane is the "heartbeat": the artifact flags weeks where nothing runs in it.
3. Respect the cadence rules below, then show conflicts instead of hiding them.
   - Do not stack two offers at once: players see one deal at a time.
   - Keep an event and a content drop apart by at least a few days, so each gets attention.
   - Leave a quiet week after a very large event so fatigue does not build up.
   - Put marketing pushes on top of strong content, not on gaps.
4. The artifact detects same-lane overlaps and quiet weeks. Do not claim a collision it does not show.
5. Add up to 3 notes with the reasoning for the order, not a restatement of the dates.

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
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Live-ops calendar</title><style>:root{--bg:#f5f5f7;--card:#fff;--ink:#1d1d1f;--mut:#636366;--line:#e5e5ea;--acc:#1d1d1f;--on:#fff;--soft:#f0f0f2;--good:#17803f;--bad:#c9302c;--warn:#a96a00;--c1:#1d1d1f;--c2:#0a66d6;--c3:#c2570c}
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
.num+td:not(.num),.num+th:not(.num){padding-left:18px}
.cal{display:grid;gap:0;min-width:640px;align-items:center;font-size:.8rem;overflow-x:auto}.cal .h{color:var(--mut);font-size:.7rem;text-align:center}.cal .l{font-weight:600;padding-right:8px;white-space:nowrap;align-self:start;padding-top:9px}
.ev{background:var(--acc);color:var(--on);border-radius:8px;padding:5px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600}.ev.x{outline:2px solid var(--bad);outline-offset:1px}
.cell{border-left:1px solid var(--line);height:100%}.ev{margin-right:2px}</style></head><body><div class="wrap" id="app"></div>
<script type="application/json" id="data">
{"title":"Jan to Feb Live-Ops Plan","start":"2026-01-05","weeks":8,"lanes":["Events","Offers","Content","Marketing"],"items":[
{"name":"Winter Raid","lane":"Events","start":"2026-01-05","end":"2026-01-18"},
{"name":"Lunar Festival","lane":"Events","start":"2026-01-26","end":"2026-02-08"},
{"name":"Starter pack refresh","lane":"Offers","start":"2026-01-05","end":"2026-01-25"},
{"name":"Raid bundle","lane":"Offers","start":"2026-01-12","end":"2026-01-19"},
{"name":"Season 4 drop","lane":"Content","start":"2026-02-02","end":"2026-02-02"},
{"name":"UA push","lane":"Marketing","start":"2026-01-19","end":"2026-02-01"}],
"notes":["Offers should not overlap in the same lane: players see one deal at a time"]}
</script><footer class="foot"><span>Made with PM Dispatch Skills</span><a href="https://www.pmdispatch.com/skills.html" target="_blank" rel="noopener">pmdispatch.com/skills</a><button type="button" onclick="dl()">Download HTML</button></footer>
<script>
(function(){var t=new URLSearchParams(location.search).get('theme');document.documentElement.dataset.t=t||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');})();
function dl(){var h='<!doctype html>\n'+document.documentElement.outerHTML,a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));a.download=(document.title||'artifact').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.html';a.click();}
var $=function(s,r){return(r||document).querySelector(s)},esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})},D=JSON.parse(document.getElementById('data').textContent);
function tc(s){var n=0;return s.replace(/[^\s]+/g,function(w){var first=!n++;if(/[:.?!]$/.test(w))n=0;return!/^["'(]?[a-z]+(['’-][a-z]+)*[^a-z0-9]*$/.test(w)||!first&&/^(a|an|the|and|or|but|of|to|in|on|at|by|for|from|per|vs|with)$/.test(w)?w:w.replace(/[a-z]/,function(c){return c.toUpperCase()})})}
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('h1,h2').forEach(function(h){h.textContent=tc(h.textContent)});if(D.title)document.title=tc(D.title)});
</script>
<script>
var day=864e5,S=new Date(D.start+'T00:00:00Z').getTime(),W=D.weeks,col=function(d){return Math.min(W*7-1,Math.max(0,Math.floor((new Date(d+'T00:00:00Z').getTime()-S)/day)))};
var fm=function(d){return new Date(d+'T00:00:00Z').toLocaleDateString('en',{month:'short',day:'numeric',timeZone:'UTC'})},coll=[];
D.items.forEach(function(a,i){D.items.forEach(function(b,j){if(j>i&&a.lane===b.lane&&a.start<=b.end&&b.start<=a.end){a.x=b.x=1;coll.push(a.name+' and '+b.name+' overlap in '+a.lane+' ('+fm(a.start>b.start?a.start:b.start)+' to '+fm(a.end<b.end?a.end:b.end)+')')}})});
var cols='84px repeat('+W*7+',minmax(0,1fr))',head='<div></div>',N=W*7,place=[],hs=[];
for(var w=0;w<W;w++)head+='<div class="h" style="grid-column:span 7;text-align:left;padding-left:4px">Wk '+(w+1)+' · '+new Date(S+w*7*day).toLocaleDateString('en',{month:'short',day:'numeric',timeZone:'UTC'})+'</div>';
D.lanes.forEach(function(l){var rows=[],h=1;D.items.filter(function(x){return x.lane===l}).forEach(function(x){var a=col(x.start),b=Math.max(col(x.end),Math.min(N-1,a+3)),k=0;while(rows[k]!==undefined&&rows[k]>=a)k++;rows[k]=b;h=Math.max(h,k+1);place.push([x,l,a,b,k])});hs.push(h*30+8)});
var g=head;D.lanes.forEach(function(l,r){g+='<div class="l" style="grid-row:'+(r+2)+'">'+esc(l)+'</div>';for(var c=0;c<N;c+=7)g+='<div class="cell" style="grid-row:'+(r+2)+';grid-column:'+(c+2)+'/span 7"></div>'});
place.forEach(function(p){var x=p[0],r=D.lanes.indexOf(p[1]);g+='<div class="ev'+(x.x?' x':'')+'" title="'+esc(x.name+': '+fm(x.start)+' to '+fm(x.end))+'" style="grid-row:'+(r+2)+';grid-column:'+(p[2]+2)+'/'+(p[3]+3)+';align-self:start;margin-top:'+(4+p[4]*30)+'px">'+esc(x.name)+'</div>'});
var quiet=[];for(var w2=0;w2<W;w2++){var s0=new Date(S+w2*7*day).toISOString().slice(0,10),e0=new Date(S+(w2*7+6)*day).toISOString().slice(0,10);if(!D.items.some(function(x){return x.lane===D.lanes[0]&&x.start<=e0&&x.end>=s0}))quiet.push('Wk '+(w2+1))}
$('#app').innerHTML='<h1>'+esc(D.title)+'</h1><p class="sub">'+D.items.length+' items across '+W+' weeks</p><div class="card"><div class="cal" style="grid-template-columns:'+cols+';grid-template-rows:22px '+hs.join('px ')+'px">'+g+'</div></div>'+
'<div class="row"><div class="card"><h2>Collisions ('+coll.length+')</h2>'+(coll.length?'<ul class="clean">'+coll.map(function(c){return'<li class="bad">'+esc(c)+'</li>'}).join('')+'</ul>':'<p class="good">None. Every lane is clear</p>')+'</div><div class="card"><h2>Quiet weeks in '+esc(D.lanes[0])+'</h2>'+(quiet.length?'<p>'+quiet.join(', ')+'</p><p class="mut">No '+esc(D.lanes[0]).toLowerCase()+' running: a gap players can feel</p>':'<p class="good">Always something running</p>')+'</div></div>'+(D.notes||[]).map(function(n){return'<p class="mut" style="font-size:.82rem">'+esc(n)+'</p>'}).join('');
</script></body></html>
```

