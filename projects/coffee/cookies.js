/* Lucian UX/UI Prompt #409 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#409 */
(function () {
  var root = document.getElementById('cookies');
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T;
  const settings = document.getElementById('cookieSettings');
  const key = 'offset-consent-v1';
  let choice = null;
  try { choice = localStorage.getItem(key); } catch {}
  if (!['all','ess'].includes(choice)) choice = null;
  function translate() {
    const zh = document.documentElement.lang.startsWith('zh');
    T = zh ? {all:'已允许可选 Cookie',ess:'仅保留必要 Cookie'} : {all:'Optional cookies allowed',ess:'Essential cookies only'};
    root.querySelector('.u409-t').textContent = zh ? '可以使用 Cookie 吗？' : 'Mind if we use cookies?';
    root.querySelector('.u409-s').textContent = zh ? '可选 Cookie 用于了解哪些页面内容最受欢迎。' : 'Optional cookies help us understand which stories you enjoy.';
    root.querySelector('.u409-ok').textContent = zh ? '允许' : 'Allow';
    root.querySelector('.u409-ess').textContent = zh ? '仅必要项' : 'Essential only';
    pillTx.textContent = zh ? '谢谢' : 'Thanks';
    for(const [id,sel] of [['all','.u409-ok'],['ess','.u409-ess']]){
      const btn = root.querySelector(sel);
      btn.setAttribute('aria-pressed',choice === id);
      btn.textContent = (choice === id ? '✓ ' : '') + btn.textContent;
    }
  }
  function save(value){
    choice = value;
    try { localStorage.setItem(key,value); } catch {}
    if(main.contains(document.activeElement) && settings.getBoundingClientRect().top < innerHeight) settings.focus({preventScroll:true});
    window.dispatchEvent(new CustomEvent('offset:consent',{detail:value}));
  }
  var wrap = root.querySelector('.u409-wrap'), card = root.querySelector('.u409-card'), main = root.querySelector('.u409-main');
  var ck = root.querySelector('.u409-ck'), pillTx = root.querySelector('.u409-pill span'), live = root.querySelector('.u409-live');
  var uid = 'u409' + Math.random().toString(36).slice(2, 7), gen = 0;
  var DOUGH = 'M32 5C40 4.6 47.5 8 52.6 13.6C57.8 19.3 60 26 59.4 33.2C58.8 41 55.6 47.6 49.6 52.8C44 57.6 37.6 59.6 30.6 59.2C23 58.8 16.4 55.6 11.6 49.8C6.8 44 4.8 37.4 5.2 30.4C5.6 23.4 8.6 16.8 13.8 11.8C19 6.9 25.2 5.3 32 5Z';
  var CHIPS = ['M19.5 19.8c1.6-1.4 4.4-1.2 5.6.5 1.1 1.6.6 4-1 5.1-1.7 1.1-4.3.8-5.3-.9-.9-1.5-.6-3.4.7-4.7z', 'M37.6 15.4c1.2-.9 3.2-.8 4.1.4 1 1.3.5 3.2-.9 3.9-1.3.7-3.1.4-3.8-.8-.6-1.1-.4-2.6.6-3.5z', 'M41.4 33.6c1.9-1.3 4.7-.7 5.5 1.3.8 1.9-.3 4.1-2.3 4.6-1.8.5-3.9-.4-4.4-2.1-.4-1.4.1-2.9 1.2-3.8z', 'M24.2 37.9c1.4-1.5 4-1.6 5.3-.2 1.3 1.4 1 3.8-.6 4.8-1.6 1-4 .6-4.9-.9-.7-1.2-.6-2.7.2-3.7z', 'M12.3 30.2c.9-.9 2.6-.9 3.4.1.8 1 .5 2.6-.6 3.2-1.1.6-2.6.3-3.1-.7-.4-.8-.3-1.9.3-2.6z', 'M33 49.4c1-.8 2.7-.6 3.4.5.6 1-.1 2.5-1.2 2.9-1.1.4-2.5-.2-2.8-1.2-.2-.8.1-1.6.6-2.2z', 'M49.2 24.1c.7-.6 1.9-.5 2.4.3.5.8.1 1.9-.8 2.2-.8.3-1.8-.1-2-.9-.1-.6.1-1.2.4-1.6z', 'M31.2 26.6c.9-.7 2.3-.6 2.9.3.6.9.2 2.2-.8 2.6-.9.4-2.2.1-2.6-.8-.3-.7-.1-1.6.5-2.1z'];
  var BITE = [[55, 9, 10], [60.5, 21, 7.2], [45.5, 3, 7]];
  function cookie(id) {
    var chips = CHIPS.map(function (d) { return '<path d="' + d + '" fill="#4A2817"/>'; }).join('');
    var hi = CHIPS.map(function (d) { var m = d.match(/^M([\d.]+) ([\d.]+)/); return '<ellipse cx="' + (+m[1] + 1.6) + '" cy="' + (+m[2] - .1) + '" rx="1.2" ry=".7" fill="#8A5634" opacity=".75"/>'; }).join('');
    var specks = [[16, 18], [27, 13], [46, 22], [21, 47], [44, 46], [37, 39], [14, 40], [50, 40], [28, 32], [39, 9]].map(function (p, k) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (k % 3 ? .55 : .8) + '" fill="#A8642C" opacity=".45"/>'; }).join('');
    var bite = BITE.map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#000"/>'; }).join('');
    var edge = BITE.map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="none" stroke="#F8DDA6" stroke-width="2.4"/>'; }).join('');
    return '<svg viewBox="0 0 64 64"><defs>' +
      '<radialGradient id="' + id + 'd" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="#F5CF8E"/><stop offset=".55" stop-color="#E2A95E"/><stop offset="1" stop-color="#BC7A3A"/></radialGradient>' +
      '<radialGradient id="' + id + 'h" cx="34%" cy="28%" r="40%"><stop offset="0" stop-color="#FFF6E0" stop-opacity=".55"/><stop offset="1" stop-color="#FFF6E0" stop-opacity="0"/></radialGradient>' +
      '<mask id="' + id + 'm" maskUnits="userSpaceOnUse" x="-10" y="-10" width="84" height="84"><rect x="-10" y="-10" width="84" height="84" fill="#fff"/><g class="bt">' + bite + '</g></mask>' +
      '<clipPath id="' + id + 'c"><path d="' + DOUGH + '"/></clipPath></defs>' +
      '<g mask="url(#' + id + 'm)">' +
      '<path d="' + DOUGH + '" fill="url(#' + id + 'd)"/>' +
      '<g clip-path="url(#' + id + 'c)"><path d="' + DOUGH + '" fill="none" stroke="#9E5E26" stroke-opacity=".35" stroke-width="3"/>' +
      '<path d="M16.5 27.6l2-.9 1.6.5 1.9-.8M35.6 21.4l1.5 1.2.4 1.7M28.4 46.4l1.8-.5 1.3.8 1.7-.4M47.6 30.4l-.5 1.8.6 1.6" fill="none" stroke="#A9682F" stroke-opacity=".45" stroke-width=".8" stroke-linecap="round" stroke-linejoin="round"/>' +
      specks + '<ellipse cx="25" cy="20" rx="17" ry="13" fill="url(#' + id + 'h)"/>' + chips + hi +
      '<g class="ed">' + edge + '</g></g></g></svg>';
  }
  var CR = [[64, 13, 10, 18, 118, 230], [73, 23, 8, 34, 104, -180], [58, 6, 9, -10, 128, 260], [79, 31, 7, 42, 92, -140], [68, 10, 8, 6, 136, 200], [56, 19, 7, -22, 112, -230]];
  var CRUMB = '<svg viewBox="0 0 8 8"><path d="M1 3.1 3.1.9l3 .7 1.1 2.9-2.4 2.6L1.3 6z" fill="#DFA45B"/><path d="M4.8 7.1 7.2 4.5l-1.1-2.9-1.9 2.6z" fill="#B87436" opacity=".75"/><path d="M2.6 2.4h1.6" stroke="#F8DDA6" stroke-width=".7" stroke-linecap="round"/></svg>';
  ck.innerHTML = cookie(uid);
  var crs = root.querySelector('.u409-crs');
  crs.innerHTML = CR.map(function (c) { return '<i class="u409-cr" style="left:' + c[0] + 'px;top:' + c[1] + 'px;--s:' + c[2] + 'px">' + CRUMB + '</i>'; }).join('');
  var crumbs = [].slice.call(crs.querySelectorAll('.u409-cr'));
  function later(fn, ms) { var g = gen; setTimeout(function () { if (root.isConnected && g === gen) fn(); }, ms); }
  function dropCrumbs() {
    if (rm || !crumbs[0].animate) return;
    crumbs.forEach(function (c, k) {
      var p = CR[k];
      c.animate([
        { opacity: 1, transform: 'translate(0,0) rotate(0deg)', easing: 'cubic-bezier(.2,.6,.4,1)' },
        { opacity: 1, transform: 'translate(' + (p[3] * .25) + 'px,-7px) rotate(' + (p[5] * .2) + 'deg)', offset: .18, easing: 'cubic-bezier(.45,0,.85,.55)' },
        { opacity: 1, offset: .86 },
        { opacity: 0, transform: 'translate(' + p[3] + 'px,' + p[4] + 'px) rotate(' + p[5] + 'deg)' }
      ], { duration: 1020 + k * 40, delay: 15 + k * 25, fill: 'both' });
    });
  }
  function setCk(tx, ty, sc, rt) { ck.style.setProperty('--tx', tx + 'px'); ck.style.setProperty('--ty', ty + 'px'); ck.style.setProperty('--sc', sc); ck.style.setProperty('--rt', (rt || 0) + 'deg'); }
  function shrink(dot) {
    var w = dot ? 40 : Math.round(pillTx.offsetWidth + 60);
    card.style.height = card.offsetHeight + 'px'; void card.offsetWidth;
    root.classList.add(dot ? 'is-dot' : 'is-pill');
    card.style.setProperty('--w', w + 'px'); card.style.height = '40px'; card.style.padding = '0';
    if (dot) setCk(0, 20, .2, -30); else setCk(-w / 2 + 24, 20, .24, -10);
  }
  function hide(){
    root.hidden = true;
    settings.setAttribute('aria-expanded','false');
  }
  function show() {
    gen++;
    rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.hidden = false;
    settings.setAttribute('aria-expanded','true');
    live.textContent = '';
    translate();
    wrap.className = 'u409-wrap is-reset'; card.style.cssText = ''; ck.style.cssText = '';
    root.classList.remove('is-bite', 'is-tiny', 'is-pill', 'is-dot');
    crumbs.forEach(function (c) { if (c.getAnimations) c.getAnimations().forEach(function (a) { a.cancel(); }); });
    void wrap.offsetWidth; wrap.classList.remove('is-reset'); wrap.classList.add('is-in');
    main.inert = false;
    later(function () { wrap.classList.remove('is-in'); }, rm ? 0 : 900);
  }
  function busy() { return main.inert; }
  root.querySelector('.u409-ok').addEventListener('click', function () {
    if (busy()) return;
    save('all'); gen += 1; main.inert = true; live.textContent = T.all;
    wrap.classList.remove('is-in');
    root.classList.add('is-bite'); dropCrumbs();
    later(function () { shrink(false); }, rm ? 300 : 1250);
    later(function () { wrap.classList.add('is-fly'); }, rm ? 1000 : 2450);
    later(hide, rm ? 1600 : 3150);
  });
  root.querySelector('.u409-ess').addEventListener('click', function () {
    if (busy()) return;
    save('ess'); gen += 1; main.inert = true; live.textContent = T.ess;
    wrap.classList.remove('is-in');
    root.classList.add('is-tiny'); setCk(0, 0, .2, -30);
    later(function () { shrink(true); }, rm ? 200 : 560);
    later(function () { wrap.classList.add('is-tuck'); }, rm ? 900 : 1550);
    later(hide, rm ? 1500 : 2350);
  });
  settings.onclick = () => {
    if (!root.hidden && !busy()) return hide();
    show();
    root.querySelector('.u409-ess').focus({preventScroll:true});
  };
  root.addEventListener('keydown', e => {
    if(e.key==='Escape' && !busy()){
      hide();
      if(settings.getBoundingClientRect().top < innerHeight) settings.focus({preventScroll:true});
    }
  });
  new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.offsetCookies = {
    get choice(){ return choice; },
    request(){ if(!choice && root.hidden) show(); }
  };
  if(document.documentElement.hasAttribute('data-request-cookies')) window.offsetCookies.request();
})();
