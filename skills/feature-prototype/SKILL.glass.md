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
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Feature Prototype</title><style>:root{--bg:#f5f5f7;--card:#fff;--ink:#1d1d1f;--mut:#636366;--line:#e5e5ea;--acc:#1d1d1f;--on:#fff;--soft:#f0f0f2;--good:#17803f;--bad:#c9302c;--warn:#a96a00;--c1:#1d1d1f;--c2:#0a66d6;--c3:#c2570c}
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
.play{display:grid;grid-template-columns:minmax(0,1fr) 250px;gap:22px}@media(max-width:760px){.play{grid-template-columns:1fr}}
.scr{position:relative}.scr canvas{display:block;width:100%;aspect-ratio:16/10;touch-action:none;cursor:pointer}
.ov{position:absolute;left:0;right:0;bottom:1%;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}.ov[hidden]{display:none}.ov b{font-size:1.2rem}.ov .btn{padding:12px 30px}</style></head><body><div class="wrap" id="app"></div>
<script type="application/json" id="data">
{"title":"Guild Boss Rush","hook":"Strike the weak spot as the needle crosses it. Chain hits to fell the boss before the clock runs out",
"loop":["Watch the needle and the weak spot","Tap or press space as they meet","A hit moves the weak spot, flips the needle and grows the combo","A miss heals the boss and costs a second"],
"win":"Boss health reaches zero","lose":"The clock reaches zero",
"tuning":[{"key":"hp","label":"Boss health","min":100,"max":1500,"step":50,"value":350},{"key":"speed","label":"Needle speed","min":0.2,"max":1.4,"step":0.05,"value":0.5,"unit":" turns/s"},{"key":"window","label":"Weak spot size","min":12,"max":90,"step":2,"value":50,"unit":"°"},{"key":"heal","label":"Heal on a miss","min":0,"max":80,"step":5,"value":15},{"key":"time","label":"Round length","min":10,"max":60,"step":5,"value":30,"unit":" s"}],
"target":[40,60],
"playtest":[{"question":"Do players get it without help?","measure":"First hit inside 5 seconds","good":"8 of 10 testers"},{"question":"Is losing fair?","measure":"They blame themselves, not the game","good":"7 of 10 testers"},{"question":"Do they want another go?","measure":"Rounds played with no prompt","good":"4 or more"}],
"kill":"Drop it if fewer than half the testers start a third round on their own","cut":["Guild chat and shared boss health","Hero abilities","Rewards and ranking"]}
</script><footer class="foot"><span>Made with PM Dispatch Skills</span><a href="https://www.pmdispatch.com/skills.html" target="_blank" rel="noopener">pmdispatch.com/skills</a><button type="button" onclick="dl()">Download HTML</button></footer>
<script>
(function(){var t=new URLSearchParams(location.search).get('theme');document.documentElement.dataset.t=t||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');})();
function dl(){var h='<!doctype html>\n'+document.documentElement.outerHTML,a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));a.download=(document.title||'artifact').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.html';a.click();}
var $=function(s,r){return(r||document).querySelector(s)},esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})},D=JSON.parse(document.getElementById('data').textContent);
function tc(s){var n=0;return s.replace(/[^\s]+/g,function(w){var first=!n++;if(/[:.?!]$/.test(w))n=0;return!/^["'(]?[a-z]+(['’-][a-z]+)*[^a-z0-9]*$/.test(w)||!first&&/^(a|an|the|and|or|but|of|to|in|on|at|by|for|from|per|vs|with)$/.test(w)?w:w.replace(/[a-z]/,function(c){return c.toUpperCase()})})}
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('h1,h2').forEach(function(h){h.textContent=tc(h.textContent)});if(D.title)document.title=tc(D.title)});
</script>
<script id="game">
// Rewrite this function for your idea. The page handles the loop, input, scaling, sliders and log
function createGame(api){
  var c=api.ctx,W=api.W,H=api.H,X=W/2,Y=H/2+6,R=122,T=Math.PI*2;
  var s={hp:api.v('hp'),time:api.v('time'),a:-2.2,dir:1,spot:-.7,combo:0,best:0,hits:0,miss:0,shake:0,flash:0,bits:[],pops:[]};
  function gap(){var d=(s.a-s.spot)%T;if(d>Math.PI)d-=T;if(d<-Math.PI)d+=T;return Math.abs(d)}
  function pop(t,col){s.pops.push({t:t,c:col,x:X+Math.cos(s.a)*R,y:Y+Math.sin(s.a)*R,l:.8})}
  function done(win){api.end({win:win,stats:{Accuracy:Math.round(s.hits/Math.max(1,s.hits+s.miss)*100)+'%','Best combo':s.best,'Time left':Math.max(0,s.time).toFixed(1)+' s'}})}
  return{
    tick:function(dt){
      s.time-=dt;s.a+=s.dir*api.v('speed')*T*dt;s.shake=Math.max(0,s.shake-dt*40);s.flash=Math.max(0,s.flash-dt*5);
      s.bits=s.bits.filter(function(b){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=500*dt;return(b.l-=dt)>0});
      s.pops=s.pops.filter(function(p){p.y-=50*dt;return(p.l-=dt)>0});
      if(s.time<=0)done(false);
    },
    down:function(){
      var g=gap(),w=api.v('window')*Math.PI/360;
      if(g<=w){
        var perfect=g<w*.35,d=Math.round(10*(1+Math.min(20,s.combo)*.1)*(perfect?2:1));
        s.combo++;s.hits++;s.best=Math.max(s.best,s.combo);s.hp-=d;s.shake=perfect?12:6;s.flash=1;pop((perfect?'Perfect ':'')+d,perfect?'c2':'acc');
        for(var i=0;i<(perfect?22:12);i++){var q=Math.random()*T,v=80+Math.random()*220;s.bits.push({x:X+Math.cos(s.a)*R,y:Y+Math.sin(s.a)*R,vx:Math.cos(q)*v,vy:Math.sin(q)*v,l:.3+Math.random()*.4})}
        s.dir*=-1;s.spot=s.a+s.dir*(1.4+Math.random()*3);
        if(s.hp<=0){s.hp=0;done(true)}
      }else{s.combo=0;s.miss++;s.time-=1;s.hp=Math.min(api.v('hp'),s.hp+api.v('heal'));s.shake=4;pop('Miss','bad')}
    },
    draw:function(){
      var max=api.v('hp'),f=Math.max(0,Math.min(1,s.hp/max)),w=api.v('window')*Math.PI/360;
      c.save();c.translate((Math.random()-.5)*s.shake,(Math.random()-.5)*s.shake);c.lineCap='butt';
      c.globalAlpha=.18;c.strokeStyle=api.color('ink');c.lineWidth=20;c.beginPath();c.arc(X,Y,R,0,T);c.stroke();c.globalAlpha=1;
      c.strokeStyle=api.color('acc');c.lineWidth=20;c.beginPath();c.arc(X,Y,R,s.spot-w,s.spot+w);c.stroke();
      c.strokeStyle=api.color('c2');c.lineWidth=20;c.beginPath();c.arc(X,Y,R,s.spot-w*.35,s.spot+w*.35);c.stroke();
      // boss: a stone golem that cracks and shrinks as it loses health
      var z=58+f*18+s.flash*5;c.fillStyle=api.color(s.flash>.5?'c2':'ink');c.beginPath();
      [[-.55,-1],[.5,-.95],[1,-.35],[.86,.6],[.4,1],[-.45,.96],[-.95,.5],[-1,-.3]].forEach(function(p,i){c[i?'lineTo':'moveTo'](X+p[0]*z,Y+p[1]*z)});c.fill();
      c.fillStyle=api.color('on');[-1,1].forEach(function(k){c.beginPath();c.moveTo(X+k*z*.6,Y-z*.34);c.lineTo(X+k*z*.16,Y-z*.12);c.lineTo(X+k*z*.56,Y-z*.04);c.fill()});
      c.fillRect(X-z*.36,Y+z*.34,z*.72,z*.12);
      c.strokeStyle=api.color('on');c.lineWidth=3;[[.75,-.7,.4,-.45,.5,-.2],[-.8,.4,-.55,.25,-.6,.02],[.2,.98,.28,.7,.1,.55]].forEach(function(p,i){if(f<.8-i*.25){c.beginPath();c.moveTo(X+p[0]*z,Y+p[1]*z);c.lineTo(X+p[2]*z,Y+p[3]*z);c.lineTo(X+p[4]*z,Y+p[5]*z);c.stroke()}});
      c.strokeStyle=api.color('ink');c.lineWidth=6;c.beginPath();c.moveTo(X+Math.cos(s.a)*(R-22),Y+Math.sin(s.a)*(R-22));c.lineTo(X+Math.cos(s.a)*(R+22),Y+Math.sin(s.a)*(R+22));c.stroke();
      s.bits.forEach(function(b){c.fillStyle=api.color('c2');c.globalAlpha=Math.min(1,b.l*3);c.fillRect(b.x-3,b.y-3,6,6)});c.globalAlpha=1;
      c.textAlign='center';c.font='700 20px system-ui,sans-serif';s.pops.forEach(function(p){c.fillStyle=api.color(p.c);c.globalAlpha=Math.min(1,p.l*2);c.fillText(p.t,p.x,p.y)});c.globalAlpha=1;c.restore();
      c.globalAlpha=.18;c.fillStyle=api.color('ink');c.fillRect(20,18,W-40,12);c.globalAlpha=1;c.fillStyle=api.color('bad');c.fillRect(20,18,(W-40)*f,12);
      c.fillStyle=api.color('ink');c.font='600 15px system-ui,sans-serif';c.textAlign='left';c.fillText(Math.ceil(s.hp)+' health',20,50);c.textAlign='right';c.fillText(Math.max(0,s.time).toFixed(1)+' s',W-20,50);
      if(s.combo>1){c.font='700 26px system-ui,sans-serif';c.fillText(s.combo+' combo',W-20,H-22)}
    }
  };
}
</script>
<script>
var V={},runs=[],G,live=false,last=0,CW=640,CH=400,ul=function(a){return'<ul class="clean">'+a.map(function(x){return'<li>'+esc(x)+'</li>'}).join('')+'</ul>'};
D.tuning.forEach(function(t){V[t.key]=t.value});
$('#app').innerHTML='<h1>'+esc(D.title)+'</h1><p class="sub">'+esc(D.hook)+'</p><div class="card play"><div class="scr"><canvas id="cv" tabindex="0" aria-label="'+esc(D.title)+' game. '+esc(D.loop.join('. '))+'"></canvas><div class="ov" id="ov"><b id="msg" role="status"></b><button type="button" class="btn on" id="go">Play</button></div></div><div><h2>Tune it</h2>'+D.tuning.map(function(t){return'<label class="fld"><span>'+esc(t.label)+' <b id="v-'+t.key+'"></b></span><input type="range" data-k="'+t.key+'" min="'+t.min+'" max="'+t.max+'" step="'+t.step+'" value="'+t.value+'"></label>'}).join('')+'<button type="button" class="btn" id="rs" style="margin-top:8px">Reset sliders</button></div></div>'+
'<div class="row"><div class="card" style="flex-basis:300px"><h2>How it plays</h2>'+ul(D.loop)+'</div><div class="card" style="flex-basis:300px"><h2>Win and lose</h2><table><tr><td class="mut">Win</td><td>'+esc(D.win)+'</td></tr><tr><td class="mut">Lose</td><td>'+esc(D.lose)+'</td></tr><tr><td class="mut">Target</td><td>'+D.target[0]+' to '+D.target[1]+'% wins for a first-time player</td></tr></table></div></div>'+
'<div class="card"><h2>Your runs</h2><div id="log"></div></div>'+
'<div class="card"><h2>Playtest plan</h2><table><tr><th>Question</th><th>Measure</th><th>Good result</th></tr>'+D.playtest.map(function(p){return'<tr><td><b>'+esc(p.question)+'</b></td><td>'+esc(p.measure)+'</td><td>'+esc(p.good)+'</td></tr>'}).join('')+'</table></div><div class="row"><div class="card"><h2>When to drop it</h2><p>'+esc(D.kill)+'</p></div><div class="card"><h2>Left out on purpose</h2>'+ul(D.cut)+'</div></div>';
var cv=$('#cv'),api={ctx:cv.getContext('2d'),W:CW,H:CH,v:function(k){return V[k]},color:function(n){return getComputedStyle(document.documentElement).getPropertyValue('--'+n).trim()||'#888'},end:function(r){if(!live)return;live=false;runs.push({win:r.win,stats:r.stats||{},v:Object.assign({},V)});$('#msg').textContent=r.win?'You won':'You lost';$('#go').textContent='Play again';$('#ov').hidden=false;log();$('#go').focus({preventScroll:true})}};
function paint(){var k=Math.min(2,devicePixelRatio||1)*cv.clientWidth/CW;if(cv.width!==Math.round(CW*k)){cv.width=Math.round(CW*k);cv.height=Math.round(CH*k)}api.ctx.setTransform(k,0,0,k,0,0);api.ctx.clearRect(0,0,CW,CH);G.draw()}
function step(dt){if(live)G.tick(dt);paint()}
function loop(t){if(!live){paint();return}step(Math.min(.05,(t-last)/1000||0));last=t;requestAnimationFrame(loop)}
function start(){G=createGame(api);live=true;last=performance.now();$('#ov').hidden=true;cv.focus({preventScroll:true});requestAnimationFrame(loop)}
function labels(){D.tuning.forEach(function(t){$('#v-'+t.key).textContent=V[t.key]+(t.unit||'')})}
function log(){var n=runs.length;if(!n){$('#log').innerHTML='<p class="mut">Play a round and it shows up here with the settings you used</p>';return}var w=runs.filter(function(r){return r.win}).length,p=Math.round(w/n*100),ks=Object.keys(runs[n-1].stats);
$('#log').innerHTML='<p style="margin-bottom:8px"><b>'+w+' of '+n+' won ('+p+'%)</b> <span class="mut">'+(n<5?'Play '+(5-n)+' more for a first read':p<D.target[0]?'Harder than the target':p>D.target[1]?'Easier than the target':'Inside the target')+'</span></p><table><tr><th>Run</th><th>Result</th>'+ks.map(function(k){return'<th class="num">'+esc(k)+'</th>'}).join('')+'<th>Changed settings</th></tr>'+runs.slice(-8).reverse().map(function(r,i){var ch=D.tuning.filter(function(t){return r.v[t.key]!==t.value}).map(function(t){return t.label+' '+r.v[t.key]});return'<tr><td>'+(n-i)+'</td><td><span class="pill '+(r.win?'good':'bad')+'">'+(r.win?'Won':'Lost')+'</span></td>'+ks.map(function(k){return'<td class="num">'+esc(r.stats[k])+'</td>'}).join('')+'<td class="mut">'+esc(ch.join(', ')||'None')+'</td></tr>'}).join('')+'</table>'}
function at(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*CW,(e.clientY-r.top)/r.height*CH]}
['down','move','up'].forEach(function(n){cv.addEventListener('pointer'+n,function(e){if(live&&G[n]){var p=at(e);G[n](p[0],p[1])}})});
cv.addEventListener('keydown',function(e){if([' ','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].indexOf(e.key)<0)return;e.preventDefault();if(e.repeat&&e.key===' ')return;if(!live){if(e.key===' ')start();return}if(G.key)G.key(e.key);else if(e.key===' ')G.down(CW/2,CH/2)});
$('#go').onclick=start;$('#rs').onclick=function(){D.tuning.forEach(function(t){V[t.key]=t.value;$('[data-k="'+t.key+'"]').value=t.value});fresh()};
function fresh(){labels();if(!live){G=createGame(api);paint()}}
$('#app').addEventListener('input',function(e){var k=e.target.dataset.k;if(k){V[k]=+e.target.value;fresh()}});
addEventListener('resize',paint);log();fresh();
</script></body></html>
```
