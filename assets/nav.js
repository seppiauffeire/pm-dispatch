/* Shared top nav for sub pages (skills.html, game.html). Mirrors the pill nav in index.html.
   Usage: <pmd-nav section="Games" current="game" fixed-dark></pmd-nav> */
(function () {
  var I = function (d) { return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var ICO = {
    star: I('<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>'),
    games: I('<rect x="2" y="6" width="20" height="12" rx="3"/><path d="M6 12h4M8 10v4"/><circle cx="15.5" cy="11" r="1" fill="currentColor"/><circle cx="18" cy="13" r="1" fill="currentColor"/>'),
    tools: I('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2" fill="currentColor"/>'),
    learn: I('<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>'),
    user: I('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
    flag: I('<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>'),
    medal: I('<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>'),
    bars: I('<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>'),
    trend: I('<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>'),
    flask: I('<path d="M9 3h6m-1 0v5.5l3.5 6A4 4 0 0 1 14 21H10a4 4 0 0 1-3.5-6.5L10 8.5V3"/><line x1="6.5" y1="14" x2="17.5" y2="14"/>'),
    news: I('<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-4 0v2m-5 4h8m-8 4h5"/>')
  };
  var GROUPS = [
    { k: 'Games', i: 'games', items: [
      ['game', 'Ship It', '/game.html', 'games', 'Idle game', 'Ship features, grow the studio, beat the backlog.'],
      ['challenge', 'PM Challenge', '/#challenge', 'flag', '', 'A daily product case. Score points.'],
      ['leaderboard', 'Leaderboard', '/#leaderboard', 'medal', '', 'Best runs and daily challenge scores.']] },
    { k: 'Tools', i: 'tools', items: [
      ['rice', 'Prioritization', '/#rice', 'tools', '', 'RICE, ICE, weighted score, MoSCoW, Kano.'],
      ['stats', 'Stats Lab', '/#stats', 'bars', '', 'Significance, Bayesian tests, ARPU.'],
      ['growth', 'Growth Tools', '/#growth', 'trend', '', 'ROAS, LTV, ad revenue, cohorts.'],
      ['samplesize', 'A/B Sample Size', '/#samplesize', 'flask', '', 'How many players does a test need?']] },
    { k: 'Learn', i: 'learn', items: [
      ['skills', 'Skills', '/skills.html', 'star', 'For your LLM', 'Free skills that turn your LLM into a PM, design or live-ops tool.'],
      ['guides', 'PM Playbook', '/#guides', 'learn', '', 'Step-by-step guides for games PMs.'],
      ['news', 'Gaming News', '/#news', 'news', '', 'Headlines from across the industry.']] }
  ];
  var CSS = ':host{display:block;position:sticky;top:0;z-index:150;height:62px;font-family:"Inter Tight",system-ui,sans-serif;letter-spacing:-.005em;' +
    '--bg:#000;--bg2:#101011;--bg3:#1a1a1c;--b2:#3a3a3f;--t1:#f5f5f7;--t2:#c7c7cc;--t3:#98989d;--glass:rgba(28,28,30,.55);--hair:rgba(245,245,247,.14);--on:#1d1d1f}' +
    ':host(.light){--bg:#f5f5f7;--bg2:#fff;--bg3:#f0f0f2;--b2:#d2d2d7;--t1:#1d1d1f;--t2:#515154;--t3:#636366;--glass:rgba(255,255,255,.5);--hair:rgba(29,29,31,.1);--on:#fff}' +
    '*{box-sizing:border-box;margin:0;padding:0}a,button{font:inherit;color:inherit;text-decoration:none;background:none;border:0;cursor:pointer}' +
    'nav{position:relative;display:flex;align-items:center;gap:2px;height:52px;margin:10px 16px 0;padding:0 1.1rem;border:1px solid var(--hair);border-radius:999px;background:var(--glass);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);color:var(--t1)}' +
    '.brand{font-weight:700;font-size:1.05rem;letter-spacing:-.03em;margin-right:1.4rem;white-space:nowrap}.brand span{color:var(--t2)}.brand em{font-style:normal;font-weight:500;color:var(--t3);margin-left:.4em}' +
    '.tab,.gb{display:flex;align-items:center;gap:6px;height:52px;padding:0 .85rem;font-size:.85rem;font-weight:500;color:var(--t2);border-bottom:2px solid transparent;margin-bottom:-1px}.tab:hover,.gb:hover,.grp.open .gb{color:var(--t1)}.tab.on,.grp.on .gb{color:var(--t1);border-bottom-color:var(--t1)}' +
    '.ic{width:15px;height:15px;opacity:.75;flex-shrink:0}.car{width:10px;height:10px;transition:transform .18s}.grp.open .car{transform:rotate(180deg)}.grp{position:relative}' +
    '.menu{position:absolute;top:calc(100% - 4px);left:0;min-width:320px;padding:6px;background:var(--bg2);border:1px solid var(--b2);border-radius:14px;box-shadow:0 18px 40px rgba(0,0,0,.3)}.menu[hidden]{display:none}' +
    '.it{display:flex;gap:12px;align-items:flex-start;padding:10px 12px;border-radius:8px;color:var(--t1)}.it:hover,.it.on{background:var(--bg3)}.it .ic{width:18px;height:18px;margin-top:2px;opacity:1;color:var(--t2)}' +
    '.nm{display:flex;gap:8px;align-items:center;font-size:.9rem;font-weight:700}.tg{font-style:normal;font-size:.75rem;font-weight:700;padding:1px 8px;border-radius:99px;background:var(--t1);color:var(--on)}.ds{display:block;font-size:.8rem;color:var(--t2);line-height:1.35;margin-top:1px;font-weight:400}' +
    '.sp{margin-left:auto;display:flex;align-items:center;gap:8px}.th{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;color:var(--t3)}.th:hover{color:var(--t1)}.th[hidden]{display:none}.th .ic{width:20px;height:20px;opacity:1}' +
    '.tabs{display:contents}@media(max-width:700px){nav{margin:8px;padding:0 .8rem;background:var(--bg);backdrop-filter:none;-webkit-backdrop-filter:none}.brand em{display:none}.tabs{position:fixed;left:0;right:0;bottom:0;z-index:160;display:grid;grid-template-columns:repeat(5,1fr);background:var(--bg);border-top:1px solid var(--hair)}' +
    '.tab,.gb{flex-direction:column;justify-content:center;gap:3px;height:60px;padding:0;font-size:.7rem;width:100%;border-bottom:0}.car{display:none}.grp{position:static}.menu{position:fixed;left:8px;right:8px;top:auto;bottom:68px;min-width:0}}';
  var tabs = function (cur) {
    var h = '<a class="tab' + (cur === 'skills' ? ' on' : '') + '" href="/skills.html">' + ICO.star + '<span>Skills</span></a>';
    GROUPS.forEach(function (g) {
      var on = g.items.some(function (x) { return x[0] === cur && x[0] !== 'skills'; });
      h += '<div class="grp' + (on ? ' on' : '') + '"><button class="gb" type="button" aria-haspopup="true" aria-expanded="false">' + ICO[g.i] + '<span>' + g.k + '</span><svg class="car" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4.5l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="menu" hidden>';
      g.items.forEach(function (x) {
        h += '<a class="it' + (x[0] === cur ? ' on' : '') + '" href="' + x[2] + '">' + ICO[x[3]] + '<span><span class="nm">' + x[1] + (x[4] ? '<em class="tg">' + x[4] + '</em>' : '') + '</span><span class="ds">' + x[5] + '</span></span></a>';
      });
      h += '</div></div>';
    });
    return h + '<a class="tab" href="/#about">' + ICO.user + '<span>About</span></a>';
  };
  class PmdNav extends HTMLElement {
    connectedCallback() {
      var s = this.attachShadow({ mode: 'open' }), me = this, fixed = this.hasAttribute('fixed-dark');
      var sec = this.getAttribute('section') || '';
      s.innerHTML = '<style>' + CSS + '</style><nav aria-label="Main"><a class="brand" href="/">PM<span>Dispatch</span>' + (sec ? '<em>/ ' + sec + '</em>' : '') + '</a><div class="tabs">' + tabs(this.getAttribute('current')) + '</div>' +
        '<div class="sp"><button class="th" type="button" aria-label="Toggle theme"></button></div></nav>';
      var th = s.querySelector('.th');
      function paint() {
        var light = !fixed && localStorage.getItem('pmd-theme') !== 'dark';
        me.classList.toggle('light', light);
        th.innerHTML = I(light ? '<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/>' : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>');
      }
      paint();
      if (fixed) th.hidden = true;
      th.onclick = function () {
        localStorage.setItem('pmd-theme', localStorage.getItem('pmd-theme') === 'dark' ? 'light' : 'dark');
        paint(); window.dispatchEvent(new Event('pmd-theme'));
      };
      function close() { s.querySelectorAll('.grp').forEach(function (g) { g.classList.remove('open'); g.querySelector('.menu').hidden = true; g.querySelector('.gb').setAttribute('aria-expanded', 'false'); }); }
      s.querySelectorAll('.gb').forEach(function (b) {
        b.onclick = function (e) { e.stopPropagation(); var g = b.parentNode, was = g.classList.contains('open'); close(); if (!was) { g.classList.add('open'); g.querySelector('.menu').hidden = false; b.setAttribute('aria-expanded', 'true'); } };
      });
      document.addEventListener('click', close);
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    }
  }
  customElements.define('pmd-nav', PmdNav);
})();
