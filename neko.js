/* =========================================================
   ネコウインドウモード（黒猫・かわいくて少し上品）
   - フッターのすみに座っている小さな黒猫を、3秒以内に3回なでる（タップ）と入る／もう一度で戻る
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   - データや仕組みは元のまま。見た目と動きだけ差し替える
   ========================================================= */
window.NK_INSTALL = function () {
  const R = document.documentElement;
  const calmN = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const fine = matchMedia('(pointer:fine)').matches;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const rnd = (a, b) => a + Math.random() * (b - a);
  const PAW = '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="16" rx="5.2" ry="4.4"/><ellipse cx="5.6" cy="10" rx="2.2" ry="2.8"/><ellipse cx="9.6" cy="6" rx="2.2" ry="2.9"/><ellipse cx="14.4" cy="6" rx="2.2" ry="2.9"/><ellipse cx="18.4" cy="10" rx="2.2" ry="2.8"/></svg>';
  /* 座っている黒猫（しっぽ・目・耳が動く） */
  const CAT = (k) => `<svg class="nkcat" viewBox="0 0 120 130" aria-hidden="true">
    <path class="tail" d="M78 116C102 116 112 98 104 80 100 72 92 72 92 80" fill="none" stroke="#1b1820" stroke-width="7" stroke-linecap="round"/>
    <path d="M30 124C24 96 30 72 44 62 36 52 34 40 36 26L46 38C52 34 68 34 74 38L84 26C86 40 84 52 76 62 90 72 96 96 90 124Z" fill="#1b1820"/>
    <path class="earl" d="M36 26L46 38 40 40Z" fill="#e8a5b4" opacity=".55"/><path class="earr" d="M84 26L74 38 80 40Z" fill="#e8a5b4" opacity=".55"/>
    <g class="eyes"><ellipse cx="50" cy="48" rx="4.6" ry="5.4" fill="#f3d27a"/><ellipse cx="70" cy="48" rx="4.6" ry="5.4" fill="#f3d27a"/><ellipse class="pu" cx="50" cy="48.4" rx="1.4" ry="4.4" fill="#1b1820"/><ellipse class="pu" cx="70" cy="48.4" rx="1.4" ry="4.4" fill="#1b1820"/></g>
    <path d="M58 56L60 58 62 56" fill="none" stroke="#e8a5b4" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M42 70C52 76 68 76 78 70" fill="none" stroke="#c9a46a" stroke-width="3"/><circle cx="60" cy="76" r="4.2" fill="#c9a46a"/><circle cx="60" cy="76" r="1.6" fill="#8a6a2a"/>
  </svg>`;
  /* 寝ている黒猫（窓のふちに乗る） */
  const SLEEP = `<svg class="nksleep" viewBox="0 0 140 60" aria-hidden="true"><path class="tail" d="M108 52C128 52 134 40 128 32" fill="none" stroke="#1b1820" stroke-width="6" stroke-linecap="round"/><path d="M14 58C10 38 30 24 56 24 70 24 86 26 100 32 114 38 118 50 112 58Z" fill="#1b1820"/><path d="M18 40C16 30 18 22 22 16L30 26C36 24 42 24 46 26L52 16C56 24 56 32 52 40Z" fill="#1b1820"/><path d="M26 36Q30 39 34 36M40 36Q44 39 48 36" fill="none" stroke="#c9a46a" stroke-width="1.6" stroke-linecap="round"/><text class="zz" x="54" y="14" font-size="11" fill="#9b8aa6" font-family="serif">z</text><text class="zz z2" x="62" y="8" font-size="8" fill="#9b8aa6" font-family="serif">z</text></svg>`;
  const EARS = '<i class="nkear l" aria-hidden="true"></i><i class="nkear r" aria-hidden="true"></i>';
  const BTN = '<span class="nkbtn" aria-hidden="true"><i></i><i></i><i></i></span>';

  /* ---------- 窓 ---------- */
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .nkw')) return;
      const sh0 = s.querySelector('.sh .e'); const ttl = sh0 ? sh0.textContent.trim().toLowerCase().replace(/[^a-z0-9']+/g, '_') : 'window';
      const w = document.createElement('div'); w.className = 'nkw';
      const body = document.createElement('div'); body.className = 'nkwb';
      while (s.firstChild) body.appendChild(s.firstChild);
      w.innerHTML = `${EARS}<div class="nkwt"><span class="nkwi">${PAW}</span><span class="nkwn">${E(ttl)}.cat</span>${BTN}</div>`;
      w.appendChild(body); s.appendChild(w); s.classList.add('nksec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- トップ：デスクトップ ---------- */
  function nkHome() {
    const picks = kvPicks().filter(noSecret).slice(0, 3), T = E(SITE.en || SITE.title);
    const order = picks.length === 3 ? [picks[1], picks[0], picks[2]] : picks;
    const figs = order.map((c, i) => `<a href="#c-${E(c.id)}" class="nkg${i === 1 || order.length === 1 ? ' mid' : ''}" style="--i:${i}">${fig(c)}</a>`).join('');
    const icons = [['chars', 'キャラクター'], ['worlds', '世界観'], ['gallery', 'ギャラリー'], ['talks', '掛け合い'], ['gacha', 'ガチャ'], ['collection', 'コレクション']].map(([h, n]) => `<a class="nkico" href="#${h}"><span>${PAW}</span><b>${n}</b></a>`).join('');
    const hero = `<section class="nkk"><nav class="nkicons" aria-label="ショートカット">${icons}</nav>
      <div class="nkmain">${EARS}<div class="nkwt"><span class="nkwi">${PAW}</span><span class="nkwn">oc_archive.cat</span>${BTN}</div>
        <div class="nkmb"><span class="nksl">${SLEEP}</span><i class="nkdots" aria-hidden="true"></i><div class="kvf nkfigs">${figs}</div><i class="nkcush" aria-hidden="true"></i>
        <div class="kvt nktt"><p class="nkpre">— a little black cat's archive —</p><h1 class="nkttl">${T}</h1><p class="j">${E(SITE.sub || SITE.title)}</p><p class="ushim">……こんな時間に、誰に会いに来たの？</p>${todLine()}<a class="nkbtn2" href="#chars"><span>${PAW}</span>のぞいてみる</a></div></div></div>
      <button class="nkmascot" type="button" aria-label="黒猫">${CAT(0)}</button></section>`;
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>✦</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>◎</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>✉</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '更新履歴')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const worlds = `<section class="sec">${sh('WORLD', '世界観')}<div class="nkws">${WORLDS.map((w, i) => { const cs = CHARS.filter(c => c.world === w.id && noSecret(c)); return `<a href="#w-${E(w.id)}" style="--wacc:${E((w.theme || {}).accent || '#e8a5b4')};--i:${i}"><span class="nkfold">${EARS}<span class="nkwf">${cs.slice(0, 1).map(c => fig(c)).join('')}</span></span><span class="nkwn2">${E(w.name)}</span><em>${cs.length} 匹……じゃなくて人</em></a>`; }).join('')}</div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'キャラクター')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const intro = `<section class="sec">${sh('INTRODUCTION', 'はじめに')}<p class="nkintro">${E(SITE.intro)}</p><div class="stat"><div><b>${WORLDS.length}</b><span>WORLDS</span></div><div><b>${CHARS.filter(noSecret).length}</b><span>CHARACTERS</span></div>${GALLERY.length ? `<div><b>${GALLERY.length}</b><span>ILLUSTRATIONS</span></div>` : ''}</div></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    return hero + `<div class="nkhome">${wrapSecs(bdayBanner() + seasonBanner())}<div class="nkrow">${wrapSecs(news + daily)}</div>${wrapSecs(intro + voiceSec() + worlds + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = nkHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => wrapSecs(f(...a)); });
  { const f = worldPage; worldPage = w => wrapSecs(f(w)); }
  { const f = charPage; charPage = c => f(c).replace('<div class="vis"', `<div class="vis nkvis"`).replace(/(<span class="bign">)/, `<span class="nkvt" aria-hidden="true">${EARS}<span class="nkwt"><span class="nkwi">${PAW}</span><span class="nkwn">${E(c.id)}.png</span>${BTN}</span></span><i class="nkdots" aria-hidden="true"></i>$1`); }
  { const f = cc; cc = c => f(c).replace('<span class="dots"></span>', `${EARS}<span class="nkct" aria-hidden="true">${BTN}</span><i class="nkdots" aria-hidden="true"></i>`); }

  /* ページ切り替え：肉球が歩いて、窓がぽんと開く */
  const walk = document.createElement('div'); walk.id = 'nkwalk'; walk.setAttribute('aria-hidden', 'true');
  walk.innerHTML = Array.from({length: 8}, (_, i) => `<i style="--i:${i};left:${8 + i * 11}%;top:${i % 2 ? 54 : 46}%">${PAW}</i>`).join('');
  document.body.appendChild(walk);
  pageFx = (t, app) => {
    if (calmN) return;
    if (!LITE) { walk.classList.remove('go'); void walk.offsetWidth; walk.classList.add('go'); }
    app.animate([{opacity: 0, transform: 'translateY(14px) scale(.985)'}, {opacity: 1, transform: 'none'}], {duration: LITE ? 380 : 620, easing: 'cubic-bezier(.3,1.4,.5,1)'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('ネコウインドウモード中は使えません（フッターの黒猫を3回なでると戻れます）');

  /* フッターにも出口（PCの広い画面ではメニューが出ないため） */
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.nkoff')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'nkoff nkoff2'; b.textContent = '猫の窓をとじる（元の見た目）'; b.addEventListener('click', () => nkGo(false)); const n = document.getElementById('fnav'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.nkoff')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'nkoff'; b.textContent = '猫の窓をとじる（元の見た目）'; b.addEventListener('click', () => nkGo(false)); mx.appendChild(b); }

  /* ---------- 背景 ---------- */
  const bg = document.createElement('div'); bg.id = 'nkbg'; bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = '<i class="pt"></i><i class="dt"></i><i class="yarn"></i>';
  document.body.prepend(bg);

  /* ときどき黒猫が画面の下を歩いていく */
  const WALKER = `<svg viewBox="0 0 120 70" aria-hidden="true"><path class="tl" d="M98 26C112 20 116 8 110 2" fill="none" stroke="#1b1820" stroke-width="5" stroke-linecap="round"/><path d="M22 34C22 26 30 22 40 24L88 24C100 24 104 32 102 42L100 50H24Z" fill="#1b1820"/><g class="lg"><rect x="30" y="46" width="6" height="20" rx="3" fill="#1b1820"/><rect x="88" y="46" width="6" height="20" rx="3" fill="#1b1820"/></g><g class="lg2"><rect x="42" y="46" width="6" height="20" rx="3" fill="#1b1820"/><rect x="78" y="46" width="6" height="20" rx="3" fill="#1b1820"/></g><path d="M8 22C6 10 10 4 14 0L20 10C24 8 30 8 34 10L38 0C42 6 42 16 38 24 34 34 14 34 8 22Z" fill="#1b1820"/><ellipse cx="17" cy="18" rx="2.4" ry="2.8" fill="#f3d27a"/><ellipse cx="29" cy="18" rx="2.4" ry="2.8" fill="#f3d27a"/></svg>`;
  if (!calmN && !LITE) { const go = () => { if (!document.hidden && !isX(cur())) { const w = document.createElement('div'); w.className = 'nkwalker' + (Math.random() < .5 ? ' rv' : ''); w.innerHTML = WALKER; document.body.appendChild(w); setTimeout(() => w.remove(), 17000); } setTimeout(go, rnd(26000, 50000)); }; setTimeout(go, 9000); }

  /* マスコット：目が追いかける・なでると鳴く */
  const NYA = ['にゃ', 'にゃーん', 'ごろごろ……', 'みゃ？', 'ふみふみ', 'ねむい……', 'なでてくれてありがと'];
  let petN = 0;
  document.addEventListener('click', e => {
    const m = e.target.closest('.nkmascot'); if (!m) return;
    m.classList.remove('pet'); void m.offsetWidth; m.classList.add('pet'); petN++;
    try { sfx([[84, .08], [88, .14]], 'triangle'); } catch (x) {} toast(NYA[Math.floor(Math.random() * NYA.length)]);
    const r = m.getBoundingClientRect(); for (let i = 0; i < 5; i++) { const h = document.createElement('i'); h.className = 'nkheart'; h.style.cssText = `left:${r.left + r.width / 2 + rnd(-30, 30)}px;top:${r.top + rnd(0, 20)}px;--d:${i * .08}s`; h.textContent = '♥'; document.body.appendChild(h); setTimeout(() => h.remove(), 1400); }
    if (petN === 10) toast('すっかりなついたみたい');
  });
  if (fine && !calmN) addEventListener('pointermove', e => { document.querySelectorAll('.nkcat .pu').forEach((p, i) => { const s = p.ownerSVGElement.getBoundingClientRect(); const cx = s.left + s.width * (i % 2 ? .58 : .42), cy = s.top + s.height * .37; const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 300)), dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 300)); p.setAttribute('transform', `translate(${(dx * 2.4).toFixed(2)} ${(dy * 1.4).toFixed(2)})`); }); }, {passive: true});

  /* 肉球のあしあと（PC） */
  if (fine && !LITE && !calmN) { let last = 0, live = 0, side = 0, lx = 0, ly = 0;
    addEventListener('pointermove', e => { const t = performance.now(); if (t - last < 140 || live > 10 || isX(cur())) return; const dx = e.clientX - lx, dy = e.clientY - ly; if (dx * dx + dy * dy < 900) return; last = t; live++; lx = e.clientX; ly = e.clientY; side ^= 1;
      const a = Math.atan2(dy, dx) * 180 / Math.PI + 90; const p = document.createElement('i'); p.className = 'nkpaw'; p.innerHTML = PAW; p.style.cssText = `left:${e.clientX + (side ? 8 : -8)}px;top:${e.clientY + 12}px;rotate:${a.toFixed(0)}deg`; document.body.appendChild(p); setTimeout(() => { p.remove(); live--; }, 1300); }, {passive: true}); }

  /* 窓をつかんで動かせる（PC・見出しバー）。ダブルクリックで元の位置 */
  if (fine) { let drag = null;
    document.addEventListener('pointerdown', e => { const t = e.target.closest('.nksec .nkwt'); if (!t || e.button) return; const w = t.closest('.nkw'); const m = (w.style.translate || '0px 0px').split(' ').map(parseFloat); drag = {w, x: e.clientX - (m[0] || 0), y: e.clientY - (m[1] || 0)}; w.classList.add('drag'); t.setPointerCapture(e.pointerId); });
    document.addEventListener('pointermove', e => { if (!drag) return; drag.w.style.translate = `${e.clientX - drag.x}px ${e.clientY - drag.y}px`; });
    document.addEventListener('pointerup', () => { if (drag) { drag.w.classList.remove('drag'); drag = null; } });
    document.addEventListener('dblclick', e => { const t = e.target.closest('.nksec .nkwt'); if (t) t.closest('.nkw').style.translate = ''; }); }
  /* 窓のボタン：とじる＝ちいさくなる、もう一度でもどる */
  document.addEventListener('click', e => { const b = e.target.closest('.nksec .nkbtn i'); if (!b) return; const w = b.closest('.nkw'); w.classList.toggle('mini'); });

  /* スクロールでぽんと開く */
  const io = 'IntersectionObserver' in window && !calmN ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('nkin'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'}) : null;
  const watch = () => document.querySelectorAll('#app .nksec:not(.nkwa)').forEach(s => { s.classList.add('nkwa'); if (io) io.observe(s); else s.classList.add('nkin'); });
  new MutationObserver(() => requestAnimationFrame(watch)).observe($('#app'), {childList: true});

  const after = () => { const h = cur(); R.classList.toggle('nkx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('nkok'), 30);
  setTimeout(() => { try { ach('neko'); } catch (e) {} }, 1500);
};
