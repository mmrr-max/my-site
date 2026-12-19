/* =========================================================
   書斎モード（アンティーク書斎／博物館の見た目）
   - フッターの大きな館名「OC ARCHIVE」を、2秒ほど押したままにすると入る／もう一度で戻る
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   - データや仕組みは元のまま。見た目と動きだけ差し替える
   ========================================================= */
window.MU_INSTALL = function () {
  const R = document.documentElement;
  const calmM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const fine = matchMedia('(pointer:fine)').matches;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const rnd = (a, b) => a + Math.random() * (b - a);
  const NO = c => 'No.' + String(Math.max(1, CHARS.indexOf(c) + 1)).padStart(3, '0');
  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'];
  /* 真鍮の角金具 */
  const CORNER = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M2 38V8Q2 2 8 2H38V8H12Q8 8 8 12V38Z"/><circle cx="14" cy="14" r="2.4"/><path d="M8 26Q14 26 14 20M26 8Q26 14 20 14" fill="none" stroke-width="1.4"/></svg>';
  const SEAL = '<svg viewBox="0 0 80 80" aria-hidden="true"><path class="wx" d="M40 4C46 4 48 9 53 10S63 8 67 13 68 23 71 27 77 34 76 40 71 47 70 52 72 62 67 67 57 68 53 71 46 76 40 76 34 72 28 71 18 72 13 67 12 57 9 52 4 46 4 40 9 32 10 27 8 17 13 13 23 12 28 9 34 4 40 4Z"/><circle cx="40" cy="40" r="25" fill="none" class="rg"/><text x="40" y="48" text-anchor="middle" class="tx">OC</text></svg>';

  /* ---------- 紙の区画 ---------- */
  let secN = 0;
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .mup')) return;
      const p = document.createElement('div'); p.className = 'mup';
      while (s.firstChild) p.appendChild(s.firstChild);
      p.insertAdjacentHTML('afterbegin', `<i class="muc tl">${CORNER}</i><i class="muc tr">${CORNER}</i><i class="muc bl">${CORNER}</i><i class="muc br">${CORNER}</i><span class="mutag" aria-hidden="true">Room ${ROMAN[secN++ % ROMAN.length]}</span>`);
      s.appendChild(p); s.classList.add('musec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- トップ：展示ケース ---------- */
  function muHome() {
    const picks = kvPicks().filter(noSecret).slice(0, 3), T = E(SITE.en || SITE.title);
    const order = picks.length === 3 ? [picks[1], picks[0], picks[2]] : picks;
    const figs = order.map((c, i) => `<a href="#c-${E(c.id)}" class="mug${i === 1 || order.length === 1 ? ' mid' : ''}" style="--i:${i}"><span class="mufg">${fig(c)}</span><span class="muped"><b>${E(c.short || c.name)}</b><small>${NO(c)}</small></span></a>`).join('');
    const motes = calmM ? '' : Array.from({length: LITE ? 8 : 22}, () => `<b style="left:${rnd(20, 80).toFixed(1)}%;top:${rnd(5, 85).toFixed(1)}%;--t:${rnd(9, 18).toFixed(1)}s;--d:-${rnd(0, 18).toFixed(1)}s;--x:${rnd(-40, 40).toFixed(0)}px;--y:${rnd(-60, -10).toFixed(0)}px;--s:${rnd(1.5, 3.4).toFixed(1)}px"></b>`).join('');
    const hero = `<section class="muk"><div class="mucase"><i class="mulamp" aria-hidden="true"></i><span class="mumote" aria-hidden="true">${motes}</span>
        <div class="kvf mufigs">${figs}</div><i class="muglass" aria-hidden="true"></i><i class="mucf tl">${CORNER}</i><i class="mucf tr">${CORNER}</i><i class="mucf bl">${CORNER}</i><i class="mucf br">${CORNER}</i></div>
      <div class="kvt mutt"><p class="mupre">Cabinet of Curiosities</p><h1 class="muttl">${T}</h1><p class="j">${E(SITE.sub || SITE.title)}</p><p class="mutt2">— 驚異の部屋 —</p><p class="ushim">……こんな時間に、誰に会いに来たの？</p>${todLine()}<a class="mubtn" href="#chars"><span>収蔵品を見る</span></a><span class="museal" aria-hidden="true">${SEAL}</span></div></section>`;
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>✦</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>◎</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '更新履歴')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const worlds = `<section class="sec">${sh('WORLD', '世界観')}<div class="muws">${WORLDS.map((w, i) => { const cs = CHARS.filter(c => c.world === w.id && noSecret(c)); return `<a href="#w-${E(w.id)}" style="--wacc:${E((w.theme || {}).accent || '#b08d57')};--i:${i}"><span class="muoval"><span class="muwf">${cs.slice(0, 1).map(c => fig(c)).join('')}</span></span><span class="muwl"><small>Gallery ${ROMAN[i % ROMAN.length]}</small><b>${E(w.name)}</b><em>${cs.length} items</em></span></a>`; }).join('')}</div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'キャラクター')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const intro = `<section class="sec">${sh('INTRODUCTION', 'はじめに')}<p class="muintro">${E(SITE.intro)}</p><div class="stat"><div><b>${WORLDS.length}</b><span>WORLDS</span></div><div><b>${CHARS.filter(noSecret).length}</b><span>CHARACTERS</span></div>${GALLERY.length ? `<div><b>${GALLERY.length}</b><span>ILLUSTRATIONS</span></div>` : ''}</div></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    secN = 0;
    return hero + `<div class="muhome">${wrapSecs(bdayBanner() + seasonBanner())}<div class="murow">${wrapSecs(news + daily)}</div>${wrapSecs(intro + voiceSec() + worlds + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = muHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => { secN = 0; return wrapSecs(f(...a)); }; });
  { const f = worldPage; worldPage = w => { secN = 0; return wrapSecs(f(w)); }; }
  { const f = charPage; charPage = c => f(c).replace('<div class="vis"', '<div class="vis muvis"').replace(/(<span class="bign">)/, `<i class="mulamp" aria-hidden="true"></i><span class="muplate" aria-hidden="true"><b>${E(c.name)}</b><small>${NO(c)}</small></span>$1`).replace(/(<div class="info"[^>]*>)/, `$1<div class="murec" aria-hidden="true"><span>収蔵品記録</span><b>CATALOGUE ${NO(c)}</b></div><span class="museal sm" aria-hidden="true">${SEAL}</span>`); }
  { const f = cc; cc = c => f(c).replace('<span class="dots"></span>', `<span class="mumat" aria-hidden="true"></span><span class="munum" aria-hidden="true">${NO(c)}</span>`); }

  /* ページ切り替え：封筒の封蝋を割って、中の手紙を取り出す */
  const env = document.createElement('div'); env.id = 'muenv'; env.setAttribute('aria-hidden', 'true');
  env.innerHTML = `<i class="dim"></i><div class="env"><i class="back"></i><div class="letter"><b>Catalogue</b><i>❦</i><s></s><s></s><s></s><s></s><s></s><s></s><s></s><s></s><em>— OC ARCHIVE —</em></div><i class="front"></i><i class="flap"></i><span class="seal"><span class="sl">${SEAL}</span><span class="sr">${SEAL}</span></span><span class="chip c1"></span><span class="chip c2"></span><span class="chip c3"></span></div>`;
  document.body.appendChild(env);
  pageFx = (t, app) => {
    if (calmM) return;
    if (!LITE) { env.classList.remove('go'); void env.offsetWidth; env.classList.add('go');
      setTimeout(() => { try { sfx([[52, .04], [47, .08]], 'square'); } catch (x) {} }, 380); setTimeout(() => { try { sfx([[88, .05], [91, .05], [95, .12]], 'sine'); } catch (x) {} }, 820); }
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0}, {opacity: 0, offset: .66}, {opacity: 1}], {duration: LITE ? 400 : 1900, easing: 'ease-out'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('書斎モード中は使えません（フッターの館名を長押しで戻れます）');

  /* フッターにも出口（PCの広い画面ではメニューが出ないため） */
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.muoff')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'muoff muoff2'; b.textContent = '書斎の灯りを消す（元の見た目）'; b.addEventListener('click', () => muGo(false)); const n = document.getElementById('fnav'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.muoff')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'muoff'; b.textContent = '書斎の灯りを消す（元の見た目）'; b.addEventListener('click', () => muGo(false)); mx.appendChild(b); }

  /* ---------- 背景：木の壁とランプの光 ---------- */
  const bg = document.createElement('div'); bg.id = 'mubg'; bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = '<i class="wd"></i><i class="gl"></i>' + (calmM ? '' : Array.from({length: LITE ? 6 : 16}, () => `<b style="left:${rnd(0, 100).toFixed(1)}%;top:${rnd(0, 100).toFixed(1)}%;--t:${rnd(14, 26).toFixed(1)}s;--d:-${rnd(0, 26).toFixed(1)}s;--x:${rnd(-50, 50).toFixed(0)}px;--y:${rnd(-90, -20).toFixed(0)}px;--s:${rnd(1.5, 3).toFixed(1)}px"></b>`).join('')) + '<i class="vg"></i>';
  document.body.prepend(bg);
  /* マウスのまわりだけランプで明るく（PC） */
  if (fine && !LITE && !calmM) { const lamp = document.createElement('i'); lamp.id = 'mulight'; lamp.setAttribute('aria-hidden', 'true'); document.body.appendChild(lamp);
    let raf = 0, mx2 = innerWidth / 2, my2 = innerHeight / 3; addEventListener('pointermove', e => { mx2 = e.clientX; my2 = e.clientY; if (raf) return; raf = requestAnimationFrame(() => { raf = 0; lamp.style.transform = `translate(${mx2}px,${my2}px)`; }); }, {passive: true}); }

  /* 封蝋を押す */
  document.addEventListener('click', e => { const s = e.target.closest('.museal'); if (!s) return; s.classList.remove('st'); void s.offsetWidth; s.classList.add('st'); try { sfx([[45, .08], [40, .2]], 'triangle'); } catch (x) {} toast(['確かに、収蔵しました', '記録に封をしました', 'この記録は館の宝です', '閲覧ありがとうございました'][Math.floor(Math.random() * 4)]); });

  /* 見出しに番号札 */
  function decorate() { document.querySelectorAll('#app .sh:not([data-mu])').forEach(s => { s.setAttribute('data-mu', ''); s.insertAdjacentHTML('afterbegin', '<span class="musi" aria-hidden="true">❦</span>'); }); }
  let dT = 0; new MutationObserver(() => { cancelAnimationFrame(dT); dT = requestAnimationFrame(decorate); }).observe($('#app'), {childList: true, subtree: true});

  const io = 'IntersectionObserver' in window && !calmM ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('muin'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'}) : null;
  const watch = () => document.querySelectorAll('#app .musec:not(.muwa)').forEach(s => { s.classList.add('muwa'); if (io) io.observe(s); else s.classList.add('muin'); });
  new MutationObserver(() => requestAnimationFrame(watch)).observe($('#app'), {childList: true});

  const after = () => { const h = cur(); R.classList.toggle('mux', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('muok'), 30);
  setTimeout(() => { try { ach('museum'); } catch (e) {} }, 1500);
};
