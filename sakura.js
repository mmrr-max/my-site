/* =========================================================
   桜モード（桜・和モダンの見た目）
   - ふつうの見た目のとき、ときどき画面にひらりと舞ってくる花びらをつかまえると入る
   - 戻るときはメニューのいちばん下のボタンから
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   - データや仕組みは元のまま。見た目と動きだけ差し替える
   ========================================================= */
window.SK_INSTALL = function () {
  const R = document.documentElement;
  const calmM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const rnd = (a, b) => a + Math.random() * (b - a);
  const KAN = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二', '十三', '十四', '十五'];
  /* 桜の花（五枚の花びら） */
  const PET = 'M50 50C41 42 36 26 42 15L50 21L58 15C64 26 59 42 50 50Z';
  const FLOWER = `<svg viewBox="0 0 100 100" aria-hidden="true"><g class="pt">${[0, 72, 144, 216, 288].map(r => `<path d="${PET}" transform="rotate(${r} 50 50)"/>`).join('')}</g><circle cx="50" cy="50" r="7" class="ce"/><g class="st">${[0, 72, 144, 216, 288].map(r => `<circle cx="50" cy="38" r="2.2" transform="rotate(${r + 36} 50 50)"/>`).join('')}</g></svg>`;
  /* 桜の枝 */
  const blossom = (x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><g class="pt">${[0, 72, 144, 216, 288].map(a => `<path d="M0 0C-9 -8 -14 -24 -8 -35L0 -29L8 -35C14 -24 9 -8 0 0Z" transform="rotate(${a})"/>`).join('')}</g><circle r="6" class="ce"/></g>`;
  const bud = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="8" transform="rotate(${r} ${x} ${y})" class="bd"/>`;
  const BRANCH = `<svg viewBox="0 0 400 300" aria-hidden="true"><g class="br"><path d="M400 18C330 30 280 52 236 90S160 170 92 196" stroke-width="9"/><path d="M300 44C296 80 310 104 330 126" stroke-width="5"/><path d="M236 90C222 60 200 44 170 38" stroke-width="5"/><path d="M180 140C170 170 172 200 186 232" stroke-width="4"/><path d="M130 178C110 170 86 172 60 186" stroke-width="3.5"/></g>
    ${blossom(330, 126, .9, 10)}${blossom(170, 38, .8, -20)}${blossom(186, 232, .85, 30)}${blossom(60, 186, .7, -8)}${blossom(92, 196, 1, 14)}${blossom(262, 70, .75, 40)}${blossom(300, 44, .6, -30)}${blossom(210, 120, .7, 4)}${blossom(140, 168, .55, 50)}
    ${bud(354, 30, 60)}${bud(150, 30, -40)}${bud(196, 250, 10)}${bud(40, 196, -70)}${bud(318, 140, 30)}</svg>`;

  /* ---------- 和紙の区画 ---------- */
  let secN = 0;
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .skp')) return;
      const p = document.createElement('div'); p.className = 'skp';
      while (s.firstChild) p.appendChild(s.firstChild);
      p.insertAdjacentHTML('afterbegin', `<span class="skmon" aria-hidden="true">${FLOWER}</span><span class="sktag" aria-hidden="true">${KAN[secN++ % KAN.length]}ノ間</span>`);
      s.appendChild(p); s.classList.add('sksec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- トップ：丸窓と桜の枝 ---------- */
  function skHome() {
    const picks = kvPicks().filter(noSecret).slice(0, 3), T = E(SITE.en || SITE.title);
    const order = picks.length === 3 ? [picks[1], picks[0], picks[2]] : picks;
    const figs = order.map((c, i) => `<a href="#c-${E(c.id)}" class="skg${i === 1 || order.length === 1 ? ' mid' : ''}" style="--i:${i}"><span class="skfg">${fig(c)}</span><span class="sknm">${E(c.short || c.name)}</span></a>`).join('');
    const pets = calmM ? '' : Array.from({length: LITE ? 6 : 16}, () => `<b style="left:${rnd(0, 100).toFixed(1)}%;--t:${rnd(7, 13).toFixed(1)}s;--d:-${rnd(0, 13).toFixed(1)}s;--x:${rnd(-120, 60).toFixed(0)}px;--s:${rnd(9, 16).toFixed(0)}px"></b>`).join('');
    const hero = `<section class="skk"><div class="skstage"><i class="skmado" aria-hidden="true"></i><i class="skmado2" aria-hidden="true"></i><button type="button" class="skbr" aria-label="桜の枝をゆらす">${BRANCH}</button><span class="skbr2" aria-hidden="true">${BRANCH}</span><span class="skpets" aria-hidden="true">${pets}</span>
        <div class="skfigs">${figs}</div><i class="skkasumi a" aria-hidden="true"></i><i class="skkasumi b" aria-hidden="true"></i></div>
      <div class="sktt"><p class="skpre">Sakura no Ma</p><h1 class="skttl">${T}</h1><p class="j">${E(SITE.sub || SITE.title)}</p><p class="ushim">……こんな時間に、誰に会いに来たの？</p>${todLine()}<a class="skbtn" href="#chars"><span>登場人物を見る</span></a></div>
      <p class="sktate" aria-hidden="true"><span>はなのま</span><b>桜ノ間</b></p></section>`;
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>籤</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>吉</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>文</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '更新履歴')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const worlds = `<section class="sec">${sh('WORLD', '世界観')}<div class="skws">${WORLDS.map((w, i) => { const cs = CHARS.filter(c => c.world === w.id && noSecret(c)); return `<a href="#w-${E(w.id)}" style="--wacc:${E((w.theme || {}).accent || '#c9738b')};--i:${i}"><span class="skfan"><span class="skwf">${cs.slice(0, 1).map(c => fig(c)).join('')}</span></span><span class="skwl"><b>${E(w.name)}</b><em>${cs.length}人</em></span></a>`; }).join('')}</div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'キャラクター')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const intro = `<section class="sec">${sh('INTRODUCTION', 'はじめに')}<p class="skintro">${E(SITE.intro)}</p><div class="stat"><div><b>${WORLDS.length}</b><span>WORLDS</span></div><div><b>${CHARS.filter(noSecret).length}</b><span>CHARACTERS</span></div>${GALLERY.length ? `<div><b>${GALLERY.length}</b><span>ILLUSTRATIONS</span></div>` : ''}</div></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    secN = 0;
    return hero + `<div class="skhome">${wrapSecs(bdayBanner() + seasonBanner())}<div class="skrow">${wrapSecs(news + daily)}</div>${wrapSecs(intro + voiceSec() + worlds + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = skHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => { secN = 0; return wrapSecs(f(...a)); }; });
  { const f = worldPage; worldPage = w => { secN = 0; return wrapSecs(f(w)); }; }
  { const f = charPage; charPage = c => f(c).replace('<div class="vis"', '<div class="vis skvis"').replace(/(<span class="bign">)/, `<i class="skmado" aria-hidden="true"></i><span class="skbr" aria-hidden="true">${BRANCH}</span>$1`).replace(/(<div class="info"[^>]*>)/, `$1<span class="skmon lg" aria-hidden="true">${FLOWER}</span><div class="skrec" aria-hidden="true"><b>人物帖</b></div>`); }
  { const f = cc; cc = c => f(c).replace('<span class="dots"></span>', `<span class="skcm" aria-hidden="true"></span><span class="skcf" aria-hidden="true">${FLOWER}</span>`); }

  /* ページ切り替え：襖（ふすま）がしまって、またひらく */
  const fu = document.createElement('div'); fu.id = 'skfu'; fu.setAttribute('aria-hidden', 'true');
  const door = s => `<div class="dr ${s}"><i class="ks"></i><i class="ks k2"></i><span class="fl f1">${FLOWER}</span><span class="fl f2">${FLOWER}</span><span class="fl f3">${FLOWER}</span><i class="hk"></i></div>`;
  fu.innerHTML = door('l') + door('r') + '<span class="pf">' + Array.from({length: 14}, (_, i) => `<b style="--i:${i};top:${rnd(10, 90).toFixed(0)}%;--y:${rnd(-120, 120).toFixed(0)}px;--r:${rnd(180, 540).toFixed(0)}deg;--dl:${rnd(0, .25).toFixed(2)}s"></b>`).join('') + '</span>';
  document.body.appendChild(fu);
  pageFx = (t, app) => {
    if (calmM) return;
    if (!LITE) { fu.classList.remove('go'); void fu.offsetWidth; fu.classList.add('go');
      setTimeout(() => { try { sfx([[45, .05], [40, .1]], 'triangle'); } catch (x) {} }, 430); setTimeout(() => { try { sfx([[81, .06], [88, .16]], 'sine'); } catch (x) {} }, 760); }
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0}, {opacity: 0, offset: .5}, {opacity: 1}], {duration: LITE ? 400 : 1300, easing: 'ease-out'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('桜モード中は使えません（メニューのいちばん下から戻れます）');

  /* フッターにも出口（PCの広い画面ではメニューが出ないため） */
  const ft = document.querySelector('footer.ft');
  if (ft && !ft.querySelector('.skoff')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'skoff skoff2'; b.textContent = '桜の間をでる（元の見た目）'; b.addEventListener('click', () => skGo(false)); const n = document.getElementById('fnav'); if (n) n.after(b); else ft.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.skoff')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'skoff'; b.textContent = '桜の間をでる（元の見た目）'; b.addEventListener('click', () => skGo(false)); mx.appendChild(b); }

  /* ---------- 背景：和紙と青海波、舞う花びら ---------- */
  const bg = document.createElement('div'); bg.id = 'skbg'; bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = '<i class="wa"></i><i class="sg"></i><i class="ka"></i>' + (calmM ? '' : Array.from({length: LITE ? 8 : 22}, () => `<b style="left:${rnd(-5, 100).toFixed(1)}%;--t:${rnd(12, 22).toFixed(1)}s;--d:-${rnd(0, 22).toFixed(1)}s;--x:${rnd(-160, 80).toFixed(0)}px;--s:${rnd(8, 15).toFixed(0)}px;--o:${rnd(.45, .9).toFixed(2)}"></b>`).join(''));
  document.body.prepend(bg);
  if (!calmM && !LITE) { const fr = document.createElement('div'); fr.id = 'skfr'; fr.setAttribute('aria-hidden', 'true');
    fr.innerHTML = Array.from({length: 5}, () => `<b style="left:${rnd(0, 95).toFixed(1)}%;--t:${rnd(14, 24).toFixed(1)}s;--d:-${rnd(0, 24).toFixed(1)}s;--x:${rnd(-200, 60).toFixed(0)}px;--s:${rnd(18, 26).toFixed(0)}px;--o:.75"></b>`).join('');
    document.body.appendChild(fr); }

  /* 花吹雪：枝や家紋を押すと花びらが散る */
  function fubuki(x, y, n) {
    if (calmM) return;
    for (let i = 0; i < n; i++) { const p = document.createElement('i'); p.className = 'skburst'; const a = rnd(0, Math.PI * 2), d = rnd(60, 180);
      p.style.cssText = `left:${x}px;top:${y}px;--dx:${(Math.cos(a) * d).toFixed(0)}px;--dy:${(Math.sin(a) * d * .6 + 80).toFixed(0)}px;--r:${rnd(-360, 360).toFixed(0)}deg;--s:${rnd(9, 15).toFixed(0)}px;animation-delay:${rnd(0, .12).toFixed(2)}s`;
      document.body.appendChild(p); setTimeout(() => p.remove(), 1700); }
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('.skk .skbr, .skmon, .skcf');
    if (!b) return; if (b.closest('a')) return;
    fubuki(e.clientX, e.clientY, LITE ? 8 : 16);
    if (b.classList.contains('skbr')) { b.classList.remove('sway'); void b.offsetWidth; b.classList.add('sway'); }
    try { sfx([[76, .08], [81, .08], [88, .2]], 'triangle'); } catch (x) {}
  });

  /* 見出しに桜 */
  function decorate() { document.querySelectorAll('#app .sh:not([data-sk])').forEach(s => { s.setAttribute('data-sk', ''); s.insertAdjacentHTML('afterbegin', `<span class="sksi" aria-hidden="true">${FLOWER}</span>`); }); }
  let dT = 0; new MutationObserver(() => { cancelAnimationFrame(dT); dT = requestAnimationFrame(decorate); }).observe($('#app'), {childList: true, subtree: true});

  const io = 'IntersectionObserver' in window && !calmM ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('skin'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'}) : null;
  const watch = () => document.querySelectorAll('#app .sksec:not(.skwa)').forEach(s => { s.classList.add('skwa'); if (io) io.observe(s); else s.classList.add('skin'); });
  new MutationObserver(() => requestAnimationFrame(watch)).observe($('#app'), {childList: true});

  const after = () => { const h = cur(); R.classList.toggle('skx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('skok'), 30);
  setTimeout(() => { try { ach('sakura'); } catch (e) {} }, 1500);
};
