/* =========================================================
   水槽モード（海・水族館風の見た目）
   - フッターの月齢を4秒以内に5回タップで入る／もう一度5回で戻る
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   - データや仕組みは元のまま。見た目と動きだけ差し替える
   ========================================================= */
window.AQ_INSTALL = function () {
  const R = document.documentElement;
  const calmA = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const fine = matchMedia('(pointer:fine)').matches;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* クラゲ（SVG） */
  const JELLY = (k) => `<svg viewBox="0 0 80 140" aria-hidden="true"><defs><radialGradient id="jg${k}" cx="50%" cy="35%" r="60%"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset=".45" stop-color="#bfefff" stop-opacity=".55"/><stop offset="1" stop-color="#7fd8ff" stop-opacity=".08"/></radialGradient></defs>
    <path class="bell" d="M6 42C6 18 22 4 40 4S74 18 74 42C68 40 64 46 58 44S50 40 46 45 34 40 30 45 20 41 14 45 8 42 6 42Z" fill="url(#jg${k})" stroke="#dff8ff" stroke-opacity=".5" stroke-width=".8"/>
    <path d="M22 30C26 20 34 16 40 16S54 20 58 30" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.2"/>
    <g class="comb" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="1.5 3"><path d="M16 38C18 20 30 9 40 8" stroke="#9ffcff"/><path d="M64 38C62 20 50 9 40 8" stroke="#ffb3ec"/><path d="M28 41C28 26 34 14 40 12" stroke="#c9b8ff"/><path d="M52 41C52 26 46 14 40 12" stroke="#b8ffd9"/></g>
    <g class="tent" fill="none" stroke="#cdf3ff" stroke-opacity=".45" stroke-width="1" stroke-linecap="round"><path d="M18 46C14 70 24 86 18 112"/><path d="M30 47C28 76 36 92 31 128"/><path d="M40 47C42 80 34 96 40 136"/><path d="M50 47C54 76 44 94 50 126"/><path d="M62 46C66 70 56 88 62 110"/></g>
    <g class="arm" fill="none" stroke="#ffd6f4" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"><path d="M36 46C32 60 42 70 36 86"/><path d="M44 46C48 60 38 72 45 90"/></g></svg>`;
  const FISH = '<svg viewBox="0 0 40 16" aria-hidden="true"><path d="M2 8C8 1 20 0 28 6L38 1 35 8 38 15 28 10C20 16 8 15 2 8Z"/></svg>';
  const SHELL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C6 21 2 16 2 11 2 6 7 3 12 3S22 6 22 11C22 16 18 21 12 21Z" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M12 21V4M12 21L6 6M12 21L18 6M12 21L3 11M12 21L21 11" fill="none" stroke="currentColor" stroke-width=".9" opacity=".7"/></svg>';

  /* ---------- ガラスの区画 ---------- */
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .aqp')) return;
      const p = document.createElement('div'); p.className = 'aqp';
      while (s.firstChild) p.appendChild(s.firstChild);
      p.insertAdjacentHTML('afterbegin', '<i class="aqgl" aria-hidden="true"></i>'); s.appendChild(p); s.classList.add('aqsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- トップ：大きな水槽 ---------- */
  function aqHome() {
    const picks = kvPicks().filter(noSecret).slice(0, 3), T = E(SITE.en || SITE.title);
    const order = picks.length === 3 ? [picks[1], picks[0], picks[2]] : picks;
    const figs = order.map((c, i) => `<a href="#c-${E(c.id)}" class="aqg${i === 1 || order.length === 1 ? ' mid' : ''}" style="--i:${i}">${fig(c)}</a>`).join('');
    const bub = calmA ? '' : Array.from({length: LITE ? 8 : 18}, () => `<b style="left:${rnd(4, 96).toFixed(1)}%;--s:${rnd(4, 14).toFixed(0)}px;--t:${rnd(6, 13).toFixed(1)}s;--d:-${rnd(0, 13).toFixed(1)}s;--sw:${rnd(6, 22).toFixed(0)}px"></b>`).join('');
    const school = calmA ? '' : Array.from({length: 9}, (_, i) => `<i style="--x:${(i % 3) * 26 + rnd(-6, 6)}px;--y:${Math.floor(i / 3) * 16 + rnd(-5, 5)}px;--d:${rnd(0, .8).toFixed(2)}s">${FISH}</i>`).join('');
    const kelp = [8, 14, 82, 90, 95].map((x, i) => `<span class="aqkelp" style="left:${x}%;--h:${[38, 26, 34, 44, 24][i]}%;--d:-${i * 1.3}s"></span>`).join('');
    const hero = `<section class="aqk"><div class="aqtank"><i class="aqray" aria-hidden="true"></i><i class="aqcau" aria-hidden="true"></i><i class="aqsurf" aria-hidden="true"></i><i class="aqsnell" aria-hidden="true"></i>
        <div class="aqbub" aria-hidden="true">${bub}</div><div class="aqschool" aria-hidden="true">${school}</div>
        <span class="aqjelly j0" aria-hidden="true">${JELLY('h0')}</span><span class="aqjelly j1" aria-hidden="true">${JELLY('h1')}</span>
        <div class="kvf aqfigs">${figs}</div><i class="aqcau aqcau2" aria-hidden="true"></i><div class="aqglint" aria-hidden="true">${calmA ? '' : Array.from({length: LITE ? 8 : 22}, () => `<b style="left:${rnd(3, 97).toFixed(1)}%;top:${rnd(6, 90).toFixed(1)}%;--d:-${rnd(0, 6).toFixed(1)}s;--t:${rnd(3, 7).toFixed(1)}s;--s:${rnd(4, 11).toFixed(0)}px"></b>`).join('')}</div><div class="aqsand" aria-hidden="true">${kelp}</div><i class="aqglass" aria-hidden="true"></i></div>
      <div class="kvt aqtt"><p class="aqpre">— the deep blue archive —</p><h1 class="aqttl">${T}</h1><p class="j">${E(SITE.sub || SITE.title)}</p><p class="ushim">……こんな時間に、誰に会いに来たの？</p>${todLine()}<a class="aqbtn" href="#chars"><span>水槽をのぞく</span></a></div>
      <span class="aqscr" aria-hidden="true">DIVE</span></section>`;
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>✦</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>◎</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '更新履歴')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const worlds = `<section class="sec">${sh('WORLD', '世界観')}<div class="aqws">${WORLDS.map((w, i) => { const cs = CHARS.filter(c => c.world === w.id && noSecret(c)); return `<a href="#w-${E(w.id)}" style="--wacc:${E((w.theme || {}).accent || '#7fe8ff')};--i:${i}"><span class="aqport"><span class="aqwf">${cs.slice(0, 1).map(c => fig(c)).join('')}</span><i></i></span><span class="aqwn">${E(w.name)}</span><span class="aqwe">${E(EN(w))}</span><em>${cs.length} 人</em></a>`; }).join('')}</div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'キャラクター')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const intro = `<section class="sec">${sh('INTRODUCTION', 'はじめに')}<p class="aqintro">${E(SITE.intro)}</p><div class="stat"><div><b>${WORLDS.length}</b><span>WORLDS</span></div><div><b>${CHARS.filter(noSecret).length}</b><span>CHARACTERS</span></div>${GALLERY.length ? `<div><b>${GALLERY.length}</b><span>ILLUSTRATIONS</span></div>` : ''}</div></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    return hero + `<div class="aqhome">${wrapSecs(bdayBanner() + seasonBanner())}<div class="aqrow">${wrapSecs(news + daily)}</div>${wrapSecs(intro + voiceSec() + worlds + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = aqHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => wrapSecs(f(...a)); });
  { const f = worldPage; worldPage = w => wrapSecs(f(w)); }
  { const f = charPage; charPage = c => f(c).replace('<div class="vis"', '<div class="vis aqvis"').replace(/(<span class="bign">)/, `<i class="aqray" aria-hidden="true"></i><i class="aqcau" aria-hidden="true"></i><i class="aqsnell" aria-hidden="true"></i><span class="aqvb" aria-hidden="true">${calmA ? '' : Array.from({length: 7}, () => `<b style="left:${rnd(8, 92).toFixed(1)}%;--s:${rnd(4, 11).toFixed(0)}px;--t:${rnd(5, 10).toFixed(1)}s;--d:-${rnd(0, 10).toFixed(1)}s"></b>`).join('')}</span>$1`); }
  { const f = cc; cc = c => f(c).replace('<span class="dots"></span>', '<span class="aqcw" aria-hidden="true"><i></i><i></i><i></i></span><span class="aqrim" aria-hidden="true"></span>'); }

  /* ページ切り替え：水面がせり上がって通りすぎる */
  const wave = document.createElement('div'); wave.id = 'aqwave'; wave.setAttribute('aria-hidden', 'true');
  wave.innerHTML = '<svg viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0 60C150 20 300 100 450 60S750 20 900 60 1100 100 1200 60V120H0Z"/></svg><i></i><span>' + Array.from({length: 14}, () => `<b style="left:${rnd(2, 98).toFixed(1)}%;--s:${rnd(5, 16).toFixed(0)}px;--d:${rnd(0, .35).toFixed(2)}s"></b>`).join('') + '</span>';
  document.body.appendChild(wave);
  pageFx = (t, app) => {
    if (calmA) return;
    if (LITE) { app.animate([{opacity: 0}, {opacity: 1}], {duration: 450}); return; }
    wave.classList.remove('go'); void wave.offsetWidth; wave.classList.add('go');
    app.animate([{opacity: 0, filter: 'blur(6px)', transform: 'translateY(18px)'}, {opacity: 0, offset: .4}, {opacity: 1, filter: 'blur(0)', transform: 'none'}], {duration: 1000, easing: 'cubic-bezier(.3,.7,.2,1)'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('水槽モード中は使えません（月齢を5回タップで戻れます）');

  /* メニューに「水面へ戻る」 */
  /* フッターにも出口（PCの広い画面ではメニューが出ないため） */
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.aqoff')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'aqoff aqoff2'; b.textContent = '水面へ戻る（元の見た目）'; b.addEventListener('click', () => aqGo(false)); const n = document.getElementById('fnav'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.aqoff')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'aqoff'; b.textContent = '水面へ戻る（元の見た目）'; b.addEventListener('click', () => aqGo(false)); mx.appendChild(b); }

  /* ---------- 背景：深い海 ---------- */
  const bg = document.createElement('div'); bg.id = 'aqbg'; bg.setAttribute('aria-hidden', 'true');
  const rays = Array.from({length: LITE ? 3 : 6}, (_, i) => `<i class="ry" style="left:${8 + i * 16 + rnd(-4, 4)}%;--w:${rnd(60, 170).toFixed(0)}px;--r:${rnd(-14, 14).toFixed(1)}deg;--t:${rnd(7, 13).toFixed(1)}s;--d:-${rnd(0, 10).toFixed(1)}s;--o:${rnd(.25, .6).toFixed(2)}"></i>`).join('');
  const bubs = calmA ? '' : Array.from({length: LITE ? 6 : 16}, () => `<b style="left:${rnd(0, 100).toFixed(1)}%;--s:${rnd(3, 12).toFixed(0)}px;--t:${rnd(10, 22).toFixed(1)}s;--d:-${rnd(0, 22).toFixed(1)}s;--sw:${rnd(8, 30).toFixed(0)}px;--o:${rnd(.3, .8).toFixed(2)}"></b>`).join('');
  const jel = calmA || LITE ? '' : [0, 1, 2].map(i => `<span class="jf jf${i}" data-jf>${JELLY('b' + i)}</span>`).join('');
  const bok = calmA ? '' : Array.from({length: LITE ? 5 : 12}, (_, i) => `<i class="bk" style="left:${rnd(0, 100).toFixed(1)}%;top:${rnd(0, 100).toFixed(1)}%;--s:${rnd(30, 140).toFixed(0)}px;--c:${['rgba(160,240,255,.5)', 'rgba(200,190,255,.4)', 'rgba(255,200,240,.35)', 'rgba(190,255,235,.4)'][i % 4]};--t:${rnd(14, 30).toFixed(1)}s;--d:-${rnd(0, 30).toFixed(1)}s;--x:${rnd(-60, 60).toFixed(0)}px;--y:${rnd(-80, 40).toFixed(0)}px"></i>`).join('');
  bg.innerHTML = `<i class="dp"></i>${rays}<i class="cau"></i><i class="cau c2"></i>${bok}<i class="sn"></i><i class="sn s2"></i>${bubs}${jel}<i class="vg"></i>`;
  document.body.prepend(bg);

  /* 水深計（スクロール） */
  const dep = document.createElement('div'); dep.id = 'aqdep'; dep.setAttribute('aria-hidden', 'true'); dep.innerHTML = '<i><b></b></i><span>0 m</span>'; document.body.appendChild(dep);
  const depT = dep.querySelector('span');
  let sT = 0; const onS = () => { const h = document.documentElement.scrollHeight - innerHeight, p = h > 0 ? Math.min(1, scrollY / h) : 0;
    bg.style.setProperty('--p', p.toFixed(4)); dep.style.setProperty('--p', p.toFixed(4)); depT.textContent = `−${Math.round(p * 200 + (cur() === 'home' ? 0 : 20))} m`; };
  addEventListener('scroll', () => { cancelAnimationFrame(sT); sT = requestAnimationFrame(onS); }, {passive: true});

  /* トップ：マウスで水の揺れ */
  if (fine && !calmA) addEventListener('pointermove', e => { const k = document.querySelector('.aqk'); if (!k) return; k.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3)); k.style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3)); }, {passive: true});

  /* クリック：波紋（PC・スマホ共通） */
  if (!calmA) document.addEventListener('pointerdown', e => { if (isX(cur()) || e.target.closest('input,textarea,select')) return;
    const r = document.createElement('i'); r.className = 'aqrip'; r.style.cssText = `left:${e.clientX}px;top:${e.clientY}px`; document.body.appendChild(r); setTimeout(() => r.remove(), 1100); }, {passive: true});

  /* マウスの泡（PC） */
  if (fine && !LITE && !calmA) { let last = 0, live = 0;
    addEventListener('pointermove', e => { const t = performance.now(); if (t - last < 90 || live > 12 || isX(cur())) return; last = t; live++;
      const d = document.createElement('i'); d.className = 'aqmb'; d.style.cssText = `left:${e.clientX + rnd(-6, 6)}px;top:${e.clientY + rnd(-4, 4)}px;--s:${rnd(4, 10).toFixed(0)}px;--x:${rnd(-14, 14).toFixed(0)}px`; document.body.appendChild(d); setTimeout(() => { d.remove(); live--; }, 1400); }, {passive: true}); }

  /* クラゲにさわる */
  const JW = ['ふわり……', 'ゆら、ゆら', 'しずかな水のなか', 'ひかりが、ほどけていく', 'ここは深い青'];
  document.addEventListener('click', e => {
    const j = e.target.closest('.aqjelly'); if (!j) return;
    j.classList.remove('pul'); void j.offsetWidth; j.classList.add('pul');
    try { sfx([[84, .1], [91, .12], [96, .3]], 'sine'); } catch (x) {} toast(JW[Math.floor(Math.random() * JW.length)]);
  });

  /* ときどき魚の群れが横切る */
  if (!calmA && !LITE) { const swim = () => { if (!document.hidden && !isX(cur())) { const s = document.createElement('div'); s.className = 'aqfs' + (Math.random() < .5 ? ' rv' : ''); s.setAttribute('aria-hidden', 'true');
      s.style.cssText = `top:${rnd(15, 75).toFixed(0)}%;--t:${rnd(14, 22).toFixed(1)}s;--sc:${rnd(.6, 1.1).toFixed(2)}`;
      s.innerHTML = Array.from({length: 7 + Math.floor(Math.random() * 6)}, (_, i) => `<i style="--x:${(i % 4) * 30 + rnd(-8, 8)}px;--y:${Math.floor(i / 4) * 18 + rnd(-6, 6)}px;--d:${rnd(0, .9).toFixed(2)}s">${FISH}</i>`).join('');
      bg.appendChild(s); setTimeout(() => s.remove(), 24000); } setTimeout(swim, rnd(16000, 30000)); };
    setTimeout(swim, 4000); }

  /* ---------- 見出しに貝 ---------- */
  function decorate() {
    document.querySelectorAll('#app .sh:not([data-aq])').forEach(s => { s.setAttribute('data-aq', ''); s.insertAdjacentHTML('afterbegin', `<span class="aqsi" aria-hidden="true">${SHELL}</span>`); });
  }
  let dT = 0; new MutationObserver(() => { cancelAnimationFrame(dT); dT = requestAnimationFrame(decorate); }).observe($('#app'), {childList: true, subtree: true});

  /* スクロールで浮かび上がる */
  const io = 'IntersectionObserver' in window && !calmA ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('aqin'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'}) : null;
  const watch = () => document.querySelectorAll('#app .aqsec:not(.aqw)').forEach(s => { s.classList.add('aqw'); if (io) io.observe(s); else s.classList.add('aqin'); });
  new MutationObserver(() => requestAnimationFrame(watch)).observe($('#app'), {childList: true});

  const after = () => { const h = cur(); R.classList.toggle('aqx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); onS(); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('aqok'), 30);
  setTimeout(() => { try { ach('aqua'); } catch (e) {} }, 1500);
};
