/* =========================================================
   少女漫画モード（トーン・集中線・花しょい・ふきだし）
   - 画面を2本の指で同時にタップすると入る／もう一度で戻る（PCは Shift を押しながらダブルクリック）
   - 戻るときはフッターかメニューの「とじる（元の見た目）」からでも
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   - データや仕組みは元のまま。見た目と動きだけ差し替える
   ========================================================= */
window.MG_INSTALL = function () {
  const R = document.documentElement;
  const calmG = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const rnd = (a, b) => a + Math.random() * (b - a);
  const SFX = ['ドキッ', 'キラッ', 'ときめき', 'ふわっ', 'トクン'];

  /* 集中線（SVG） */
  function focus(n, inner) {
    n = n || 90; inner = inner || .34; let d = '';
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + rnd(-.02, .02), w = rnd(.004, .016), r0 = inner * rnd(.85, 1.25), r1 = 1.6;
      const p = (r, t) => `${(50 + Math.cos(t) * r * 50).toFixed(2)},${(50 + Math.sin(t) * r * 50).toFixed(2)}`;
      d += `M${p(r1, a - w)}L${p(r0, a)}L${p(r1, a + w)}Z`; }
    return `<svg class="mgfl" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`;
  }
  /* 花（バラのつぼみっぽい円と花びら） */
  const ROSE = '<svg viewBox="0 0 60 60" aria-hidden="true"><g fill="none" stroke="#1a1a1a" stroke-width="1.4" stroke-linecap="round"><circle cx="30" cy="30" r="26" fill="#fff"/><path d="M30 30c-4-6 4-12 9-7s1 14-9 14-15-8-12-16 14-11 21-6"/><path d="M14 22c4-10 18-14 28-8M46 38c-4 8-14 12-24 9M13 36c2 6 6 10 12 12"/></g></svg>';
  const flowers = k => Array.from({length: k}, (_, i) => `<i class="mgrose" style="--x:${rnd(-6, 100).toFixed(0)}%;--y:${rnd(-6, 96).toFixed(0)}%;--s:${rnd(46, 110).toFixed(0)}px;--r:${rnd(-40, 40).toFixed(0)}deg;--d:${(i * .06).toFixed(2)}s">${ROSE}</i>`).join('');
  const sparks = k => Array.from({length: k}, () => `<i class="mgsp" style="--x:${rnd(0, 100).toFixed(0)}%;--y:${rnd(0, 100).toFixed(0)}%;--s:${rnd(10, 26).toFixed(0)}px;--d:-${rnd(0, 3).toFixed(1)}s"></i>`).join('');

  /* ---------- コマの区画 ---------- */
  let secN = 0;
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .mgp')) return;
      const n = secN++;
      const p = document.createElement('div'); p.className = 'mgp k' + (n % 4);
      while (s.firstChild) p.appendChild(s.firstChild);
      p.insertAdjacentHTML('afterbegin', `<span class="mgno" aria-hidden="true">P.${String(n + 1).padStart(2, '0')}</span>`);
      s.appendChild(p); s.classList.add('mgsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }
  const lineOf = c => { const L = (c.lines && c.lines.length ? c.lines : [String(c.catch || '').replace(/^「|」$/g, '')]).filter(Boolean); return L.length ? L[Math.floor(Math.random() * L.length)] : ''; };

  /* ---------- トップ：扉絵 ---------- */
  function mgHome() {
    const picks = kvPicks().filter(noSecret).slice(0, 3), T = E(SITE.en || SITE.title);
    const order = picks.length === 3 ? [picks[1], picks[0], picks[2]] : picks;
    const mid = order[order.length === 3 ? 1 : 0];
    const figs = order.map((c, i) => `<a href="#c-${E(c.id)}" class="mgg${c === mid ? ' mid' : ''}" style="--i:${i}"><span class="mgfg">${fig(c)}</span></a>`).join('');
    const say = mid ? lineOf(mid) : '';
    const hero = `<section class="mgk"><div class="mgpanel mgsplash">
        <div class="mgbg" aria-hidden="true">${focus(110, .42)}<span class="mgtone"></span>${flowers(LITE ? 5 : 9)}${calmG ? '' : sparks(LITE ? 8 : 16)}</div>
        <div class="mgfigs">${figs}</div>
        ${say ? `<p class="mgbal"><span>${E(say)}</span><small>── ${E(mid.short || mid.name)}</small></p>` : ''}
        <p class="mgnar" aria-hidden="false"><span>${E(SITE.sub || SITE.title)}</span></p>
        <span class="mgsfx s1" aria-hidden="true">${SFX[Math.floor(Math.random() * SFX.length)]}</span>
        <div class="mgttl"><small>shoujo comic</small><h1>${T}</h1><p class="j">${E(SITE.sub || SITE.title)}</p><p class="ushim">……こんな時間に、誰に会いに来たの？</p>${todLine()}<a class="mgbtn" href="#chars">第1話を読む ▸ 登場人物</a></div>
      </div></section>`;
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>♡</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>☆</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '更新履歴')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const worlds = `<section class="sec">${sh('WORLD', '世界観')}<div class="mgws">${WORLDS.map((w, i) => { const cs = CHARS.filter(c => c.world === w.id && noSecret(c)); return `<a href="#w-${E(w.id)}" style="--wacc:${E((w.theme || {}).accent || '#f39ab6')};--i:${i}"><span class="mgwf">${focus(40, .5)}${cs.slice(0, 1).map(c => fig(c)).join('')}</span><span class="mgwl"><small>第${i + 1}巻</small><b>${E(w.name)}</b><em>登場人物 ${cs.length}人</em></span></a>`; }).join('')}</div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'キャラクター')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const intro = `<section class="sec">${sh('INTRODUCTION', 'はじめに')}<p class="mgintro">${E(SITE.intro)}</p><div class="stat"><div><b>${WORLDS.length}</b><span>WORLDS</span></div><div><b>${CHARS.filter(noSecret).length}</b><span>CHARACTERS</span></div>${GALLERY.length ? `<div><b>${GALLERY.length}</b><span>ILLUSTRATIONS</span></div>` : ''}</div></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    secN = 0;
    return hero + `<div class="mghome">${wrapSecs(bdayBanner() + seasonBanner())}<div class="mgrow">${wrapSecs(news + daily)}</div>${wrapSecs(intro + voiceSec() + worlds + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = mgHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => { secN = 0; return wrapSecs(f(...a)); }; });
  { const f = worldPage; worldPage = w => { secN = 0; return wrapSecs(f(w)); }; }
  { const f = charPage; charPage = c => f(c).replace('<div class="vis"', '<div class="vis mgvis"').replace(/(<span class="bign">)/, `<div class="mgbg" aria-hidden="true">${focus(90, .4)}<span class="mgtone"></span>${flowers(LITE ? 3 : 6)}${calmG ? '' : sparks(LITE ? 6 : 10)}</div>$1`).replace(/(<div class="info"[^>]*>)/, `$1<span class="mgno" aria-hidden="true">CHARACTER FILE</span>`); }
  { const f = cc; cc = c => f(c).replace('<span class="dots"></span>', `<span class="mgcb" aria-hidden="true">${focus(36, .55)}</span><i class="mgsp c1" aria-hidden="true"></i><i class="mgsp c2" aria-hidden="true"></i>`); }

  /* ページ切り替え：集中線とオノマトペ（白く光らせない） */
  const ld = document.createElement('div'); ld.id = 'mgld'; ld.setAttribute('aria-hidden', 'true');
  ld.innerHTML = `<i class="pg"></i>${focus(120, .3)}<b class="sfx"></b><i class="mgsp a"></i><i class="mgsp b"></i><i class="mgsp c"></i>`;
  document.body.appendChild(ld);
  pageFx = (t, app) => {
    if (calmG) return;
    if (!LITE) { ld.querySelector('.sfx').textContent = SFX[Math.floor(Math.random() * SFX.length)];
      ld.classList.remove('go'); void ld.offsetWidth; ld.classList.add('go');
      setTimeout(() => { try { sfx([[88, .05], [93, .05], [100, .12]], 'sine'); } catch (x) {} }, 180); }
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0}, {opacity: 0, offset: .45}, {opacity: 1}], {duration: LITE ? 350 : 950, easing: 'ease-out'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('少女漫画モード中は使えません（フッターの「とじる」から戻れます）');

  /* 出口：メニューとフッター */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = '本をとじる（元の見た目）'; b.addEventListener('click', () => mgGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.mgoff')) { const n = document.getElementById('fnav'); const b = mk('mgoff mgoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.mgoff')) mx.appendChild(mk('mgoff'));

  /* ---------- 背景：紙とトーン ---------- */
  const bg = document.createElement('div'); bg.id = 'mgbgp'; bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = '<i class="tn"></i><i class="tn2"></i>';
  document.body.prepend(bg);

  /* タップ：キラキラ */
  if (!calmG) document.addEventListener('pointerdown', e => {
    if (e.target.closest('input,textarea,select')) return;
    for (let i = 0; i < 3; i++) { const s = document.createElement('i'); s.className = 'mgpop'; s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${rnd(-34, 34).toFixed(0)}px;--dy:${rnd(-40, -8).toFixed(0)}px;--s:${rnd(10, 18).toFixed(0)}px`; document.body.appendChild(s); setTimeout(() => s.remove(), 700); }
  }, {passive: true});

  /* 見出しにキラキラ */
  function decorate() { document.querySelectorAll('#app .sh:not([data-mg])').forEach(s => { s.setAttribute('data-mg', ''); s.insertAdjacentHTML('beforeend', '<i class="mgsp h" aria-hidden="true"></i>'); }); }
  let dT = 0; new MutationObserver(() => { cancelAnimationFrame(dT); dT = requestAnimationFrame(decorate); }).observe($('#app'), {childList: true, subtree: true});

  const io = 'IntersectionObserver' in window && !calmG ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('mgin'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'}) : null;
  const watch = () => document.querySelectorAll('#app .mgsec:not(.mgwa)').forEach(s => { s.classList.add('mgwa'); if (io) io.observe(s); else s.classList.add('mgin'); });
  new MutationObserver(() => requestAnimationFrame(watch)).observe($('#app'), {childList: true});

  const after = () => { const h = cur(); R.classList.toggle('mgx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('mgok'), 30);
  setTimeout(() => { try { ach('manga'); } catch (e) {} }, 1500);
};
