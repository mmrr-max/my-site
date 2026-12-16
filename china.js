/* =========================================================
   華モード（中華風の見た目）
   - フッターの「© ○○」を4秒以内に8回タップで入る／もう一度8回で戻る
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   - データや仕組みは元のまま。見た目と動きだけ差し替える
   ========================================================= */
window.CN_INSTALL = function () {
  const R = document.documentElement;
  const calmC = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';

  /* ---------- 呼び名（漢字） ---------- */
  const NK = {home: '正殿', news: '告示', chars: '人物', worlds: '天地', relations: '縁', talks: '対話', gallery: '画廊', prompts: '秘伝', birthdays: '生辰', compare: '対照', gacha: '抽籤', omikuji: '占卜', mail: '書簡', favs: '珍蔵', shindan: '相性', collection: '宝庫', about: '縁起'};
  const SK = {CHARACTER: '人物', CHARACTERS: '人物', WORLD: '天地', NEWS: '告示', GALLERY: '画廊', TALK: '対話', RELATION: '縁', PROMPT: '秘伝', PROMPTS: '秘伝', BIRTHDAY: '生辰', COMPARE: '対照', FAVORITE: '珍蔵', VOICE: '声', RECENT: '近見', "TODAY'S OC": '今日', INTRODUCTION: '序', DAILY: '日課', STORY: '由来', ABOUT: '縁起', LINK: '縁起', PROFILE: '素性', COLOR: '彩', GACHA: '抽籤', FORTUNE: '占卜', LETTERS: '書簡', DIAGNOSIS: '相性', COLLECTION: '宝庫', ACHIEVEMENTS: '功', 'CARD BOOK': '図鑑', LIST: '一覧', RADIO: '夜話', LORE: '由来'};
  const kOf = e => SK[e] || (e ? '記' : '');

  /* ---------- 枠つきの区画 ---------- */
  const CORN = '<i class="cnco tl"></i><i class="cnco tr"></i><i class="cnco bl"></i><i class="cnco br"></i>';
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .cnp')) return;
      const p = document.createElement('div'); p.className = 'cnp';
      while (s.firstChild) p.appendChild(s.firstChild);
      p.insertAdjacentHTML('afterbegin', CORN); s.appendChild(p); s.classList.add('cnsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- トップ ---------- */
  function cnHome() {
    const picks = kvPicks().filter(noSecret).slice(0, 3), T = E(SITE.en || SITE.title);
    const order = picks.length === 3 ? [picks[1], picks[0], picks[2]] : picks;
    const figs = order.map((c, i) => `<a href="#c-${E(c.id)}" class="cng${i === 1 || order.length === 1 ? ' mid' : ''}" style="--i:${i}">${fig(c)}</a>`).join('');
    const lan = [0, 1, 2, 3].map(i => `<span class="cnlan" style="--i:${i}"><i></i><b>${['福', '華', '縁', '夢'][i]}</b><s></s></span>`).join('');
    const hero = `<section class="cnk"><div class="cnlans" aria-hidden="true">${lan}</div><div class="cnclouds" aria-hidden="true"></div>
      <div class="cngate"><div class="cnzod" aria-hidden="true">${[...'子丑寅卯辰巳午未申酉戌亥'].map((z, i) => `<span style="--a:${i * 30}deg">${z}</span>`).join('')}</div><div class="cnring" aria-hidden="true"></div><div class="kvf cnfigs">${figs}</div></div>
      <div class="kvt cntt"><p class="cnpre">— うちの子 総合アーカイブ —</p><h1 class="cnttl">${T}</h1><p class="j">${E(SITE.sub || SITE.title)}</p><p class="ushim">……こんな時間に、誰に会いに来たの？</p>${todLine()}<a class="cnbtn" href="#chars"><span>人物を見る</span></a></div>
      <span class="cnscr" aria-hidden="true">請往下</span><div class="cnpond" aria-hidden="true">${[0, 1].map(i => `<span class="cnkoi k${i}"><svg viewBox="0 0 64 24"><defs><linearGradient id="kg${i}" x1="0" x2="1"><stop offset="0" stop-color="${i ? '#fff4e6' : '#ff8a3d'}"/><stop offset=".55" stop-color="${i ? '#ffd2b0' : '#ffe6cc'}"/><stop offset="1" stop-color="${i ? '#e04a2a' : '#f06a28'}"/></linearGradient></defs><path d="M2 12C10 3 28 2 40 9L56 2 52 12 56 22 40 15C28 22 10 21 2 12Z" fill="url(#kg${i})"/><path d="M20 6l6-5 3 6M20 18l6 5 3-6" fill="${i ? '#ffd2b0' : '#ff9a55'}" opacity=".8"/><circle cx="8" cy="10.5" r="1.2" fill="#2a1a14"/></svg></span>`).join('')}</div></section>`;
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>籤</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>吉</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>書</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '更新履歴')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const worlds = `<section class="sec">${sh('WORLD', '世界観')}<div class="cnws">${WORLDS.map((w, i) => { const cs = CHARS.filter(c => c.world === w.id && noSecret(c)); return `<a href="#w-${E(w.id)}" style="--wacc:${E((w.theme || {}).accent || '#c8312b')};--i:${i}"><span class="cnwn">${E(w.name)}</span><span class="cnwe">${E(EN(w))}</span><small>${E(w.mood || '')}</small><em>${cs.length}人</em><span class="cnwf">${cs.slice(0, 1).map(c => fig(c)).join('')}</span></a>`; }).join('')}</div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'キャラクター')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">すべての人物</a></section>`;
    const intro = `<section class="sec">${sh('INTRODUCTION', 'はじめに')}<p class="cnintro">${E(SITE.intro)}</p><div class="stat"><div><b>${WORLDS.length}</b><span>世界</span></div><div><b>${CHARS.filter(noSecret).length}</b><span>人物</span></div>${GALLERY.length ? `<div><b>${GALLERY.length}</b><span>画</span></div>` : ''}</div></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">画廊へ</a></section>` : '';
    return hero + `<div class="cnhome">${wrapSecs(bdayBanner() + seasonBanner())}<div class="cnrow">${wrapSecs(news + daily)}</div>${wrapSecs(intro + voiceSec() + worlds + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = cnHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => wrapSecs(f(...a)); });
  { const f = worldPage; worldPage = w => wrapSecs(f(w)); }
  { const f = charPage; charPage = c => f(c).replace(/<span class="bign">[^<]*<\/span>/, `<span class="bign cnvn">${E(c.name || '')}</span>`).replace(/(<h1>[^<]*)(<\/h1>)/, `$1<span class="cnstamp" aria-hidden="true">${E((c.name || '').replace(/\s/g, '').slice(0, 2))}</span>$2`); }
  { const f = cc; cc = c => f(c).replace('<span class="dots"></span>', '<span class="cnarch" aria-hidden="true"></span>'); }

  /* ページ切り替え：格子の扉が閉じて開く */
  const door = document.createElement('div'); door.id = 'cndoor'; door.setAttribute('aria-hidden', 'true'); door.innerHTML = '<i class="l"></i><i class="r"></i><b>華</b>'; document.body.appendChild(door);
  pageFx = (t, app) => {
    if (calmC) return;
    if (LITE) { app.animate([{opacity: 0}, {opacity: 1}], {duration: 350}); return; }
    door.classList.remove('go'); void door.offsetWidth; door.classList.add('go');
    app.animate([{opacity: 0, transform: 'scale(.985)'}, {opacity: 0, offset: .45}, {opacity: 1, transform: 'none'}], {duration: 900, easing: 'cubic-bezier(.3,.7,.2,1)'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('華モード中は使えません（署名を8回タップで戻れます）');

  /* ---------- 横の帯（メニュー） ---------- */
  const nav = document.createElement('nav'); nav.id = 'cnnav'; nav.setAttribute('aria-label', 'メニュー');
  nav.innerHTML = `<a class="cnlogo" href="#home" aria-label="トップへ"><b>${E((SITE.en || 'OC').split(/\s+/)[0].slice(0, 4))}</b><small>${E((SITE.en || '').split(/\s+/).slice(1).join(' ') || 'ARCHIVE')}</small></a><div class="cnni">${NAV.map(([h, , j]) => `<a href="#${h}" data-nav="${h}"><b>${NK[h] || '記'}</b><small>${E(j)}</small></a>`).join('')}</div><button type="button" class="cnmb" aria-expanded="false" aria-controls="cnmenu"><b>門</b><small>すべて</small></button>`;
  const menu = document.createElement('div'); menu.id = 'cnmenu'; menu.hidden = true;
  menu.innerHTML = `<div class="cnmi"><p class="cnmh"><b>${E(SITE.en || SITE.title)}</b><small>— 門をくぐる —</small></p><div class="cnmg">${NAV2.map(([h, , j]) => `<a href="#${h}"><b>${NK[h] || '記'}</b><small>${E(j)}</small></a>`).join('')}</div><button type="button" class="cnoff" data-cnoff>元の世界に戻る</button><button type="button" class="cnmx" aria-label="閉じる">×</button></div>`;
  document.body.append(nav, menu);
  const mOpen = on => { menu.hidden = !on; nav.querySelector('.cnmb').setAttribute('aria-expanded', on); R.style.overflow = on ? 'hidden' : ''; };
  nav.querySelector('.cnmb').addEventListener('click', () => mOpen(menu.hidden));
  menu.addEventListener('click', e => { if (e.target.closest('a') || e.target.closest('.cnmx') || e.target === menu) mOpen(false); if (e.target.closest('[data-cnoff]')) cnGo(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) mOpen(false); });

  /* ---------- 背景：花びら ---------- */
  const bg = document.createElement('div'); bg.id = 'cnbg'; bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = '<i class="pt"></i><i class="cl"></i><i class="vg"></i>' + (calmC ? '' : Array.from({length: LITE ? 4 : 12}, () => `<b style="left:${(Math.random() * 100).toFixed(1)}%;--s:${(8 + Math.random() * 9).toFixed(0)}px;--t:${(12 + Math.random() * 14).toFixed(1)}s;--d:-${(Math.random() * 26).toFixed(1)}s;--sw:${(30 + Math.random() * 70).toFixed(0)}px;--o:${(.35 + Math.random() * .5).toFixed(2)}"></b>`).join(''));
  document.body.prepend(bg);


  /* ---------- 凝った演出 ---------- */
  const fine = matchMedia('(pointer:fine)').matches;
  /* 背景：山と月 */
  bg.insertAdjacentHTML('beforeend', '<i class="mn"></i><i class="mt2"></i><i class="mt1"></i>');
  let sT = 0; addEventListener('scroll', () => { cancelAnimationFrame(sT); sT = requestAnimationFrame(() => { bg.style.setProperty('--sy', scrollY); const h = document.documentElement.scrollHeight - innerHeight; rail.style.setProperty('--p', h > 0 ? (scrollY / h).toFixed(4) : 0); }); }, {passive: true});
  /* 右の飾り紐（スクロール位置） */
  const rail = document.createElement('div'); rail.id = 'cnrail'; rail.setAttribute('aria-hidden', 'true'); rail.innerHTML = '<i><b></b></i>'; document.body.appendChild(rail);
  /* トップ：マウスで奥行き */
  if (fine && !calmC) addEventListener('pointermove', e => { const k = document.querySelector('.cnk'); if (!k) return; k.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3)); k.style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3)); }, {passive: true});
  /* 提灯をさわる */
  const LW = {'福': '福が舞いこみますように', '華': '今日のあなたが、いちばん華やか', '縁': 'すてきな縁が結ばれますように', '夢': '今夜は、いい夢が見られますように'};
  document.addEventListener('click', e => {
    const b = e.target.closest('.cnlan b'); if (!b) return; const l = b.parentNode;
    l.classList.remove('hit'); void l.offsetWidth; l.classList.add('hit');
    sfx([[84, .09], [88, .09], [91, .25]], 'sine'); toast(LW[b.textContent] || '吉');
    if (!calmC) { const r = b.getBoundingClientRect(); for (let i = 0; i < 14; i++) { const d = document.createElement('i'); d.className = 'cncoin'; const a = Math.random() * Math.PI * 2, v = 40 + Math.random() * 70;
      d.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;--x:${Math.cos(a) * v}px;--y:${Math.sin(a) * v + 50}px`; document.body.appendChild(d); setTimeout(() => d.remove(), 1100); } }
  });
  /* 金のきらめき（PCのマウス） */
  if (fine && !LITE && !calmC) { let last = 0, live = 0;
    addEventListener('pointermove', e => { const t = performance.now(); if (t - last < 70 || live > 14 || isX(cur())) return; last = t; live++;
      const d = document.createElement('i'); d.className = 'cnsp'; d.style.cssText = `left:${e.clientX + (Math.random() - .5) * 14}px;top:${e.clientY + (Math.random() - .5) * 14}px`; document.body.appendChild(d); setTimeout(() => { d.remove(); live--; }, 900); }, {passive: true}); }

  /* ---------- 見出しに印 ---------- */
  function decorate() {
    document.querySelectorAll('#app .sh:not([data-k])').forEach(s => { const e = s.querySelector('.e'); s.setAttribute('data-k', kOf(e ? e.textContent.trim().toUpperCase() : '')); });
    document.querySelectorAll('#app .h2:not([data-k])').forEach(s => s.setAttribute('data-k', kOf(((s.firstChild || {}).textContent || s.textContent).trim().toUpperCase())));
  }
  let dT = 0; new MutationObserver(() => { cancelAnimationFrame(dT); dT = requestAnimationFrame(decorate); }).observe($('#app'), {childList: true, subtree: true});

  /* スクロールでふわりと出る（区画） */
  const io = 'IntersectionObserver' in window && !calmC ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('cnin'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'}) : null;
  const watch = () => document.querySelectorAll('#app .cnsec:not(.cnw)').forEach(s => { s.classList.add('cnw'); if (io) io.observe(s); else s.classList.add('cnin'); });
  new MutationObserver(() => requestAnimationFrame(watch)).observe($('#app'), {childList: true});

  const after = () => { const h = cur(); R.classList.toggle('cnx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui');
    nav.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === (h.startsWith('c-') ? 'chars' : h.startsWith('w-') ? 'worlds' : h))); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('cnok'), 30);
  setTimeout(() => { try { ach('china'); } catch (e) {} }, 1500);
};
