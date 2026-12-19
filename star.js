/* =========================================================
   星空モード（宇宙・天体の見た目）
   - 検索欄に「ほしぞら」「星空」「stargaze」と入れると入る／もう一度入れると戻る（PCは stars と打つだけでも）
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   - データや仕組みは元のまま。見た目と動きだけ差し替える
   ========================================================= */
window.SP_INSTALL = function () {
  const R = document.documentElement;
  const calmS = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const fine = matchMedia('(pointer:fine)').matches;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const rnd = (a, b) => a + Math.random() * (b - a);
  const STAR4 = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0C10.6 6.4 13.6 9.4 20 10 13.6 10.6 10.6 13.6 10 20 9.4 13.6 6.4 10.6 0 10 6.4 9.4 9.4 6.4 10 0Z"/></svg>';
  /* 星座（0〜100の座標） */
  const CONS = [
    [[8, 30], [22, 18], [38, 24], [52, 12], [66, 22], [80, 14], [92, 28]],
    [[12, 70], [28, 52], [46, 60], [58, 40], [74, 52], [88, 36]],
    [[20, 20], [34, 42], [50, 30], [64, 56], [80, 44], [70, 76], [46, 84]],
    [[10, 50], [26, 32], [44, 46], [60, 26], [78, 40], [90, 62], [72, 80]]];
  const conSVG = (k, cls) => { const P = CONS[k % CONS.length]; return `<svg class="${cls}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${P.map(p => p.join(',')).join(' ')}" pathLength="1"/>${P.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${i % 3 ? .9 : 1.4}"/>`).join('')}</svg>`; };

  /* ---------- 星図の区画 ---------- */
  let secN = 0;
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .spp')) return;
      const p = document.createElement('div'); p.className = 'spp';
      while (s.firstChild) p.appendChild(s.firstChild);
      p.insertAdjacentHTML('afterbegin', `<i class="spc tl" aria-hidden="true">${STAR4}</i><i class="spc tr" aria-hidden="true">${STAR4}</i><i class="spc bl" aria-hidden="true">${STAR4}</i><i class="spc br" aria-hidden="true">${STAR4}</i>${conSVG(secN++, 'spcon')}`);
      s.appendChild(p); s.classList.add('spsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- トップ：天球儀 ---------- */
  function spHome() {
    const picks = kvPicks().filter(noSecret).slice(0, 3), T = E(SITE.en || SITE.title);
    const order = picks.length === 3 ? [picks[1], picks[0], picks[2]] : picks;
    const figs = order.map((c, i) => `<a href="#c-${E(c.id)}" class="spg${i === 1 || order.length === 1 ? ' mid' : ''}" style="--i:${i}">${fig(c)}</a>`).join('');
    const zod = [...'♈♉♊♋♌♍♎♏♐♑♒♓'].map((z, i) => `<span style="--a:${i * 30}deg">${z}&#xFE0E;</span>`).join('');
    const ticks = Array.from({length: 72}, (_, i) => `<i style="--a:${i * 5}deg"${i % 6 ? '' : ' class="l"'}></i>`).join('');
    const hero = `<section class="spkv"><div class="spsky" aria-hidden="true"><i class="spmw"></i><i class="spneb n1"></i><i class="spneb n2"></i><i class="spneb n3"></i>${conSVG(0, 'spkc c0')}${conSVG(2, 'spkc c1')}</div>
      <div class="sporr" aria-hidden="true"><div class="spring r0">${ticks}</div><div class="spring r1"><b class="pl p1"></b></div><div class="spring r2">${zod}<b class="pl p2"></b></div><div class="spring r3"><b class="pl p3"></b></div><i class="spsun"></i></div>
      <i class="spplanet" aria-hidden="true"><i></i></i>
      <div class="kvf spfigs">${figs}</div><i class="sphor" aria-hidden="true"></i>
      <div class="kvt sptt"><p class="sppre">✦ a star chart of the little ones ✦</p><h1 class="spttl">${T}</h1><p class="j">${E(SITE.sub || SITE.title)}</p><p class="ushim">……こんな時間に、誰に会いに来たの？</p>${todLine()}<a class="spbtn" href="#chars"><span>星をたどる</span></a></div>
      <span class="spscr" aria-hidden="true">SCROLL</span></section>`;
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>✦</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>☾</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '更新履歴')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const worlds = `<section class="sec">${sh('WORLD', '世界観')}<div class="spws">${WORLDS.map((w, i) => { const cs = CHARS.filter(c => c.world === w.id && noSecret(c)); return `<a href="#w-${E(w.id)}" style="--wacc:${E((w.theme || {}).accent || '#cfd8ff')};--i:${i}"><span class="spglobe"><span class="spwf">${cs.slice(0, 1).map(c => fig(c)).join('')}</span><i></i><s></s></span><span class="spwn">${E(w.name)}</span><span class="spwe">${E(EN(w))}</span><em>${cs.length} STARS</em></a>`; }).join('')}</div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'キャラクター')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const intro = `<section class="sec">${sh('INTRODUCTION', 'はじめに')}<p class="spintro">${E(SITE.intro)}</p><div class="stat"><div><b>${WORLDS.length}</b><span>WORLDS</span></div><div><b>${CHARS.filter(noSecret).length}</b><span>CHARACTERS</span></div>${GALLERY.length ? `<div><b>${GALLERY.length}</b><span>ILLUSTRATIONS</span></div>` : ''}</div></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    secN = 0;
    return hero + `<div class="sphome">${wrapSecs(bdayBanner() + seasonBanner())}<div class="sprow">${wrapSecs(news + daily)}</div>${wrapSecs(intro + voiceSec() + worlds + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = spHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => { secN = 0; return wrapSecs(f(...a)); }; });
  { const f = worldPage; worldPage = w => { secN = 1; return wrapSecs(f(w)); }; }
  { const f = charPage; charPage = c => f(c).replace('<div class="vis"', '<div class="vis spvis"').replace(/(<span class="bign">)/, `<span class="sporb" aria-hidden="true"><i class="o1"><b></b></i><i class="o2"><b></b></i><i class="o3"></i></span>${conSVG(c.id.length, 'spvc')}$1`); }
  { let k = 0; const f = cc; cc = c => f(c).replace('<span class="dots"></span>', `<span class="spcs" aria-hidden="true"></span>${conSVG(k++, 'spccon')}`); }

  /* ページ切り替え：星が流れて光にとける */
  const warp = document.createElement('div'); warp.id = 'spwarp'; warp.setAttribute('aria-hidden', 'true');
  warp.innerHTML = Array.from({length: 46}, () => `<i style="--a:${rnd(0, 360).toFixed(0)}deg;--l:${rnd(60, 220).toFixed(0)}px;--d:${rnd(0, .25).toFixed(2)}s;--o:${rnd(.4, 1).toFixed(2)}"></i>`).join('') + '<b></b>';
  document.body.appendChild(warp);
  pageFx = (t, app) => {
    if (calmS) return;
    if (LITE) { app.animate([{opacity: 0}, {opacity: 1}], {duration: 450}); return; }
    warp.classList.remove('go'); void warp.offsetWidth; warp.classList.add('go');
    app.animate([{opacity: 0, transform: 'scale(1.03)', filter: 'blur(5px) brightness(1.6)'}, {opacity: 0, offset: .35}, {opacity: 1, transform: 'none', filter: 'none'}], {duration: 950, easing: 'cubic-bezier(.3,.7,.2,1)'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('星空モード中は使えません（検索欄に「ほしぞら」で戻れます）');

  /* フッターにも出口（PCの広い画面ではメニューが出ないため） */
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.spoff')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'spoff spoff2'; b.textContent = '地上へ戻る（元の見た目）'; b.addEventListener('click', () => spGo(false)); const n = document.getElementById('fnav'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.spoff')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'spoff'; b.textContent = '地上へ戻る（元の見た目）'; b.addEventListener('click', () => spGo(false)); mx.appendChild(b); }

  /* ---------- 背景：またたく星（canvas） ---------- */
  const bg = document.createElement('div'); bg.id = 'spbg'; bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = '<i class="neb a"></i><i class="neb b"></i><i class="neb c"></i><i class="mw"></i><canvas></canvas><i class="vg"></i>';
  document.body.prepend(bg);
  const cv = bg.querySelector('canvas'), cx = cv.getContext('2d');
  let W = 0, H = 0, DPR = 1, STARS = [];
  const COLS = ['255,255,255', '210,225,255', '255,236,210', '200,215,255', '255,220,245'];
  const mk = () => { DPR = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * DPR; cv.height = H * DPR; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    const n = Math.round((LITE ? 110 : 260) * Math.min(1.6, W * H / (1280 * 800)));
    STARS = Array.from({length: n}, () => { const z = Math.random(); return {x: Math.random() * W, y: Math.random() * H * 1.6, r: .3 + z * z * 1.7, z, c: COLS[Math.random() < .7 ? 0 : 1 + Math.floor(Math.random() * 4)], p: Math.random() * 6.28, s: .6 + Math.random() * 2.2}; }); };
  const draw = (t) => { cx.setTransform(DPR, 0, 0, DPR, 0, 0); cx.clearRect(0, 0, W, H); const sy = scrollY;
    for (const s of STARS) { const y = ((s.y - sy * (.04 + s.z * .16)) % (H * 1.6) + H * 1.6) % (H * 1.6); if (y > H + 4) continue;
      const a = calmS ? .8 : .45 + .55 * Math.abs(Math.sin(s.p + t * .001 * s.s)); cx.globalAlpha = a; cx.fillStyle = `rgb(${s.c})`;
      cx.beginPath(); cx.arc(s.x, y, s.r, 0, 6.283); cx.fill();
      if (s.r > 1.5) { cx.globalAlpha = a * .35; cx.fillRect(s.x - s.r * 4, y - .4, s.r * 8, .8); cx.fillRect(s.x - .4, y - s.r * 4, .8, s.r * 8); } }
    cx.globalAlpha = 1; };
  let raf = 0, lastT = 0; const loop = (t) => { raf = requestAnimationFrame(loop); if (document.hidden || isX(cur()) || t - lastT < (LITE ? 66 : 33)) return; lastT = t; draw(t); };
  mk(); addEventListener('resize', () => { mk(); draw(performance.now()); }); if (calmS) { draw(0); addEventListener('scroll', () => draw(0), {passive: true}); } else raf = requestAnimationFrame(loop);

  /* 流れ星 */
  const shoot = (manual) => { if (document.hidden || isX(cur())) return; const s = document.createElement('i'); s.className = 'spsh'; s.style.cssText = `left:${rnd(15, 95).toFixed(0)}%;top:${rnd(-5, 40).toFixed(0)}%;--r:${rnd(20, 40).toFixed(0)}deg;--l:${rnd(120, 260).toFixed(0)}px;--t:${rnd(.8, 1.5).toFixed(2)}s`;
    bg.appendChild(s); setTimeout(() => s.remove(), 1800); };
  if (!calmS) { const tick = () => { shoot(); setTimeout(tick, rnd(LITE ? 9000 : 5000, LITE ? 18000 : 12000)); }; setTimeout(tick, 2500); }

  /* クリック：星がはじけて、つないだ点が星座になる */
  const PTS = []; const link = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); link.id = 'splink'; link.setAttribute('aria-hidden', 'true'); document.body.appendChild(link);
  if (!calmS) document.addEventListener('pointerdown', e => { if (isX(cur()) || e.target.closest('input,textarea,select')) return;
    const b = document.createElement('i'); b.className = 'spburst'; b.style.cssText = `left:${e.clientX}px;top:${e.clientY}px`; b.innerHTML = STAR4 + '<s></s>'.repeat(8); document.body.appendChild(b); setTimeout(() => b.remove(), 900);
    const now = Date.now(); while (PTS.length && now - PTS[0].t > 3500) PTS.shift(); const prev = PTS[PTS.length - 1]; PTS.push({x: e.clientX, y: e.clientY, t: now});
    if (prev) { const l = document.createElementNS('http://www.w3.org/2000/svg', 'line'); l.setAttribute('x1', prev.x); l.setAttribute('y1', prev.y); l.setAttribute('x2', e.clientX); l.setAttribute('y2', e.clientY); link.appendChild(l); setTimeout(() => l.remove(), 3200);
      if (PTS.length >= 5) { PTS.length = 0; toast('あなたの星座ができました'); } } }, {passive: true});

  /* マウスの星くず（PC） */
  if (fine && !LITE && !calmS) { let last = 0, live = 0;
    addEventListener('pointermove', e => { const t = performance.now(); if (t - last < 60 || live > 16 || isX(cur())) return; last = t; live++;
      const d = document.createElement('i'); d.className = 'spdust'; d.style.cssText = `left:${e.clientX + rnd(-8, 8)}px;top:${e.clientY + rnd(-8, 8)}px;--s:${rnd(3, 8).toFixed(0)}px`; d.innerHTML = Math.random() < .35 ? STAR4 : ''; document.body.appendChild(d); setTimeout(() => { d.remove(); live--; }, 1000); }, {passive: true}); }

  /* トップ：マウスで天球が傾く */
  if (fine && !calmS) addEventListener('pointermove', e => { const k = document.querySelector('.spkv'); if (!k) return; k.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3)); k.style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3)); }, {passive: true});
  /* 惑星にさわる */
  const PW = ['きょうの星は、あなたの味方', 'どこかで、だれかが同じ星を見てる', '願いごとは、三回となえて', '星の光は、むかしの光', 'おやすみ前に、空を見上げて'];
  document.addEventListener('click', e => { const p = e.target.closest('.spplanet'); if (!p) return; p.classList.remove('hit'); void p.offsetWidth; p.classList.add('hit'); try { sfx([[88, .1], [93, .1], [100, .35]], 'sine'); } catch (x) {} toast(PW[Math.floor(Math.random() * PW.length)]); for (let i = 0; i < 3; i++) setTimeout(() => shoot(true), i * 260); });

  /* ---------- 見出しに星 ---------- */
  function decorate() { document.querySelectorAll('#app .sh:not([data-sp])').forEach(s => { s.setAttribute('data-sp', ''); s.insertAdjacentHTML('afterbegin', `<span class="spsi" aria-hidden="true">${STAR4}<i></i></span>`); }); }
  let dT = 0; new MutationObserver(() => { cancelAnimationFrame(dT); dT = requestAnimationFrame(decorate); }).observe($('#app'), {childList: true, subtree: true});

  /* スクロールで星座が描かれる */
  const io = 'IntersectionObserver' in window && !calmS ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('spin'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'}) : null;
  const watch = () => document.querySelectorAll('#app .spsec:not(.spw)').forEach(s => { s.classList.add('spw'); if (io) io.observe(s); else s.classList.add('spin'); });
  new MutationObserver(() => requestAnimationFrame(watch)).observe($('#app'), {childList: true});

  const after = () => { const h = cur(); R.classList.toggle('spx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('spok'), 30);
  setTimeout(() => { try { ach('space'); } catch (e) {} }, 1500);
};
