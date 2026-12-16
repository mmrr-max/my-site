/* =========================================================
   崩壊モード（COLLAPSE MODE）
   - 隠しコマンドで入るもう一つの見た目。データや仕組みは元のまま
   - index.html の最後で CY_INSTALL() が呼ばれて、見た目だけ差し替える
   - 終わるときは START → SHUTDOWN か、もう一度コマンド
   ========================================================= */
window.CY_INSTALL = function () {
  const R = document.documentElement;
  const calmC = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  /* 元のデザインのまま開くページ（ゲームや隠しページは「互換モード」で表示） */
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const hash = s => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const hex = s => hash(s).toString(16).toUpperCase().padStart(8, '0');
  const noSecret = c => c && c.id !== 'shino';

  /* ---------- ファイル名・アイコン ---------- */
  const NAMES = {home: 'desktop', news: 'news.log', chars: 'characters.dir', worlds: 'worlds.map', relations: 'relation.net', talks: 'talk.chat', gallery: 'gallery.img', prompts: 'prompts.cfg', birthdays: 'birthday.cal', compare: 'compare.exe', favs: 'favorite.lnk', about: 'about.txt', gacha: 'gacha.exe', omikuji: 'fortune.exe', mail: 'letters.msg', shindan: 'diagnosis.exe', collection: 'collection.dat'};
  const SECN = {CHARACTER: 'characters.dir', WORLD: 'worlds.map', NEWS: 'news.log', GALLERY: 'gallery.img', TALK: 'talk.chat', RELATION: 'relation.net', PROMPT: 'prompts.cfg', BIRTHDAY: 'birthday.cal', COMPARE: 'compare.exe', FAVORITE: 'favorite.lnk', VOICE: 'voice.wav', RECENT: 'recent.lst', "TODAY'S OC": 'today.oc', INTRODUCTION: 'readme.txt', DAILY: 'daily.bat', STORY: 'lore.txt', ABOUT: 'about.txt', LINK: 'links.url', PROFILE: 'profile.txt', COLOR: 'palette.pal', PROMPTS: 'prompts.cfg'};
  const fname = (e, fb) => SECN[e] || (e ? e.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') + '.dat' : fb || 'untitled.dat');
  const winT = h => h.startsWith('c-') ? (h.slice(2) + '.oc') : h.startsWith('w-') ? (h.slice(2) + '.world') : (NAMES[h] || h + '.exe');
  const icoOf = n => /\.dir$|\.lnk$|\.lst$/.test(n) ? 'dir' : /\.exe$|\.bat$/.test(n) ? 'exe' : /\.img$/.test(n) ? 'img' : /\.log$|\.txt$|\.cfg$|\.dat$|\.msg$|\.cal$/.test(n) ? 'txt' : /\.net$|\.map$|\.world$/.test(n) ? 'net' : /\.wav$/.test(n) ? 'wav' : 'oc';
  const ICO = {
    dir: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="M1 3h5l1 1h8v10H1z" fill="none" stroke="currentColor"/><path d="M1 6h14" stroke="currentColor"/></svg>',
    exe: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="M1.5 2.5h13v11h-13z" fill="none" stroke="currentColor"/><path d="M1.5 5h13" stroke="currentColor"/><path d="M4 8l2 1.5L4 11M8 11h4" fill="none" stroke="currentColor"/></svg>',
    img: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="M1.5 2.5h13v11h-13z" fill="none" stroke="currentColor"/><path d="M3 12l3-4 2 2 2-3 3 5z" fill="currentColor"/><path d="M11 5h1v1h-1z" fill="currentColor"/></svg>',
    txt: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="M3 1.5h7l3 3v10H3z" fill="none" stroke="currentColor"/><path d="M5 7h6M5 9h6M5 11h4" stroke="currentColor"/></svg>',
    net: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="M8 2v4M8 10v4M3 8h3M10 8h3" stroke="currentColor"/><path d="M6 6h4v4H6zM1 6h2v4H1zM13 6h2v4h-2zM6 1h4v2H6zM6 13h4v2H6z" fill="none" stroke="currentColor"/></svg>',
    wav: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="M1 8h2M3 5v6M5 3v10M7 6v4M9 2v12M11 5v6M13 7v2M15 8h0" stroke="currentColor"/></svg>',
    oc: '<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="M5.5 2.5h5v4h-5zM3.5 8.5h9v6h-9z" fill="none" stroke="currentColor"/></svg>'
  };
  const ico = n => `<i class="cwi" aria-hidden="true">${ICO[icoOf(n)]}</i>`;

  /* ---------- ウインドウの部品 ---------- */
  const win = (title, body, cls, attrs) => `<div class="cw${cls ? ' ' + cls : ''}"${attrs || ''}><div class="cwt">${ico(title)}<span class="cwn">${E(title)}</span><span class="cwb"><button type="button" data-cwmin aria-label="たたむ">_</button><button type="button" data-cwmax aria-label="広げる" tabindex="-1">□</button><button type="button" data-cwx aria-label="閉じる">×</button></span></div><div class="cwc">${body}</div></div>`;
  function mkWin(title, cls) {
    const t = document.createElement('template'); t.innerHTML = win(title, '', cls); return t.content.firstElementChild;
  }
  /* <section class="sec"> の中身をウインドウで包む */
  function wrapSecs(html, h) {
    const t = document.createElement('template'); t.innerHTML = html;
    const secs = [...t.content.children].filter(el => el.matches('section.sec'));
    secs.forEach(s => {
      if (s.querySelector(':scope > .cw')) return;
      const e = s.querySelector('.sh .e'), title = e ? fname(e.textContent.trim(), winT(h)) : winT(h);
      const w = mkWin(title), body = w.querySelector('.cwc');
      while (s.firstChild) body.appendChild(s.firstChild);
      s.appendChild(w); s.classList.add('cysec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- トップ（デスクトップ） ---------- */
  const ext = h => { const n = NAMES[h] || h; const m = n.match(/\.[a-z]+$/); return m ? m[0] : '.exe'; };
  function cyHome() {
    const picks = kvPicks().filter(noSecret);
    const T = E(SITE.en || SITE.title);
    const figs = picks.map((c, i) => `<a class="cyk" href="#c-${E(c.id)}" style="--cc:${E(c.color)};--i:${i}"><span class="cykf">${fig(c)}</span><span class="cykn"><small>0x${hex(c.id).slice(0, 6)}</small>${E(EN(c))}</span></a>`).join('');
    const icons = NAV2.filter(n => n[0] !== 'home').map(([h, e, j]) => { const n = e.toLowerCase() + ext(h); return `<a class="cyi" href="#${h}">${ico(n)}<span>${E(n)}</span><small>${E(j)}</small></a>`; }).join('');
    const boot = ['ARCHIVE KERNEL ......... OK', 'WORLD LAYER ............ <em>DAMAGED</em>', `UNITS FOUND ............ ${CHARS.filter(noSecret).length}`, 'MEMORY ................. RECOVERING'];
    const hero = win('archive.exe', `<div class="cyhero"><div class="kvt"><pre class="cyboot" aria-hidden="true">${boot.map((l, i) => `<span style="--i:${i}">&gt; ${l}</span>`).join('\n')}</pre><h1 class="cyttl" data-t="${T}">${T}</h1><p class="j">${E(SITE.sub || SITE.title)}</p><p class="ushim">……こんな時間に、誰に会いに来たの？</p>${todLine()}<a class="cybtn" href="#chars">&gt; OPEN characters.dir</a></div><div class="kvf cykv">${figs}</div></div>`, 'w-hero');
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>✦&#xFE0E;</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>吉</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i><span class="env"></span></i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '更新履歴')}<ul class="news">${NEWSL().slice(0, 6).map(n => ni(n)).join('')}</ul><a class="more" href="#news">&gt; open news.log</a></section>` : '';
    const worlds = `<section class="sec">${sh('WORLD', '世界観')}<div class="cywl">${WORLDS.map(w => { const n = CHARS.filter(c => c.world === w.id && noSecret(c)).length, k = 40 + hash(w.id) % 55; return `<a href="#w-${E(w.id)}" style="--wacc:${E((w.theme || {}).accent || '#00f0ff')}"><b>${E(EN(w))}</b><span>${E(w.name)}</span><small>${E(w.mood || '')}</small><em>${n} UNITS</em><i class="cybar"><s style="width:${k}%"></s></i><small class="st">SYNC ${k}%</small></a>`; }).join('')}</div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'キャラクター')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">&gt; open characters.dir</a></section>`;
    const intro = `<section class="sec">${sh('INTRODUCTION', 'はじめに')}<p>${E(SITE.intro)}</p><div class="stat"><div><b>${WORLDS.length}</b><span>WORLDS</span></div><div><b>${CHARS.filter(noSecret).length}</b><span>UNITS</span></div>${GALLERY.length ? `<div><b>${GALLERY.length}</b><span>IMAGES</span></div>` : ''}</div></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">&gt; open gallery.img</a></section>` : '';
    const side = wrapSecs(bdayBanner() + seasonBanner() + news + daily + voiceSec() + todaySec() + recentSec(), 'home');
    const main = wrapSecs(intro + worlds + chars + gal, 'home');
    return `<section class="cyd"><nav class="cyicons" aria-label="デスクトップ">${icons}</nav><div class="cyg"><div class="cym">${hero}${main}</div><div class="cys">${side}</div></div></section>`;
  }

  /* ---------- キャラページ ---------- */
  const GRP = {PROFILE: 'profile.txt', COLOR: 'palette.pal', STORY: 'memory.log', RELATION: 'links.net', TALK: 'talk.chat', GALLERY: 'images.dir', PROMPT: 'prompt.cfg'};
  function cyChar(c, html) {
    const t = document.createElement('template'); t.innerHTML = html;
    const cs = t.content.querySelector('.cs'); if (!cs) return html;
    const vis = cs.querySelector('.vis'), info = cs.querySelector('.info'), tabs = cs.querySelector('.tabs'), thumbs = cs.querySelector('.thumbs');
    if (!vis || !info) return html;
    const groups = []; let g = {name: '', nodes: []};
    [...info.childNodes].forEach(n => { if (n.nodeType === 1 && n.matches('h2.h2')) { groups.push(g); g = {name: n.textContent.trim(), nodes: []}; } else g.nodes.push(n); });
    groups.push(g);
    const w = W(c.world) || {name: '', id: ''};
    const out = document.createElement('section'); out.className = 'cs cyc'; out.setAttribute('style', cs.getAttribute('style') || '');
    /* パスと切り替え */
    const bar = document.createElement('div'); bar.className = 'cypath';
    bar.innerHTML = `<span class="cyp">C:\\ARCHIVE\\${E((w.id || 'unknown').toUpperCase())}\\<b>${E(c.id)}.oc</b></span>`;
    if (tabs) bar.appendChild(tabs); out.appendChild(bar);
    if (thumbs) { const tw = mkWin('units.dir', 'w-units'); tw.querySelector('.cwc').appendChild(thumbs); out.appendChild(tw); }
    const grid = document.createElement('div'); grid.className = 'cyg2'; out.appendChild(grid);
    /* ビューア */
    const vw = mkWin('viewer.exe — ' + (EN(c) || c.id).toLowerCase().replace(/\s+/g, '_') + '.img', 'w-view');
    const k = hash(c.id), sig = 52 + k % 44;
    const hud = document.createElement('div'); hud.className = 'cyhud'; hud.setAttribute('aria-hidden', 'true');
    hud.innerHTML = `<i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i><span class="r1">ID 0x${hex(c.id)}</span><span class="r2">SIG ${sig}%</span><span class="r3">${E(c.color || '')}</span><span class="r4">LOC/${E((w.id || '?').toUpperCase())}</span><span class="cyscan"></span>`;
    vis.appendChild(hud); vw.querySelector('.cwc').appendChild(vis);
    const left = document.createElement('div'); left.className = 'cyl'; left.appendChild(vw);
    /* 状態 */
    const st = mkWin('status.sys', 'w-stat');
    const rows = [['INTEGRITY', sig], ['MEMORY', 30 + (k >>> 3) % 66], ['SYNC', 45 + (k >>> 7) % 54]];
    st.querySelector('.cwc').innerHTML = rows.map(([n, v]) => `<div class="cyst"><span>${n}</span><i class="cybar"><s style="width:${v}%"></s></i><b>${v}%</b></div>`).join('') + `<p class="cyhx" aria-hidden="true">${[0, 1, 2].map(i => hex(c.id + i).match(/../g).join(' ')).join('<br>')}</p>`;
    left.appendChild(st); grid.appendChild(left);
    /* 情報 */
    const right = document.createElement('div'); right.className = 'cyr'; grid.appendChild(right);
    groups.forEach((gr, i) => {
      if (!gr.nodes.some(n => n.nodeType === 1 || (n.textContent || '').trim())) return;
      const title = i === 0 ? c.id + '.oc — properties' : (GRP[gr.name] || fname(gr.name));
      const ww = mkWin(title, 'w-' + (i === 0 ? 'head info' : gr.name.toLowerCase()));
      const body = ww.querySelector('.cwc'); gr.nodes.forEach(n => body.appendChild(n));
      right.appendChild(ww);
    });
    return out.outerHTML;
  }

  /* ---------- カード ---------- */
  const _cc = cc;
  cc = c => _cc(c).replace('<span class="dots"></span>', `<span class="cyfn" aria-hidden="true">${E(c.id)}.oc</span>`);

  /* ---------- 差し替え ---------- */
  pages.home = cyHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => wrapSecs(f(...a), k); });
  { const f = worldPage; worldPage = w => wrapSecs(f(w), 'w-' + w.id); }
  { const f = charPage; charPage = c => { const h = f(c); try { return cyChar(c, h); } catch (e) { console.error(e); return h; } }; }
  /* ページ切り替え：ウインドウが開く動き */
  pageFx = (t, app) => {
    if (calmC) return;
    app.animate([{opacity: 0, transform: 'scale(.96,.02)', filter: 'brightness(3)'}, {opacity: 1, transform: 'scale(1,.02)', filter: 'brightness(3)', offset: .35}, {transform: 'scale(1,1)', filter: 'brightness(1.4)', offset: .7}, {opacity: 1, transform: 'none', filter: 'none'}], {duration: LITE ? 260 : 420, easing: 'cubic-bezier(.2,.8,.2,1)'});
    if (!LITE) tear(260);
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  /* 深淵のしるしは崩壊モードのあいだお休み */
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  /* レトロとは同時に使えない */
  { const f = retro; retro = () => toast('崩壊モード中は使えません（START → SHUTDOWN で戻れます）'); }

  /* ---------- 背景 ---------- */
  const bg = document.createElement('div'); bg.id = 'cybg'; bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = '<i class="g"></i><i class="sh"></i><i class="cr"></i><i class="rb"></i><i class="v"></i>' + (calmC ? '' : Array.from({length: LITE ? 6 : 16}, () => `<b style="left:${(Math.random() * 100).toFixed(1)}%;--s:${(4 + Math.random() * 14).toFixed(0)}px;--t:${(14 + Math.random() * 22).toFixed(1)}s;--d:-${(Math.random() * 30).toFixed(1)}s;--o:${(.15 + Math.random() * .45).toFixed(2)}"></b>`).join(''));
  document.body.prepend(bg);
  const gl = document.createElement('div'); gl.id = 'cygl'; gl.setAttribute('aria-hidden', 'true'); document.body.appendChild(gl);
  function tear(ms) {
    if (calmC) return;
    gl.innerHTML = Array.from({length: LITE ? 4 : 8}, () => `<i style="top:${(Math.random() * 96).toFixed(1)}%;height:${(2 + Math.random() * 30).toFixed(0)}px;--x:${(Math.random() * 40 - 20).toFixed(0)}px"></i>`).join('');
    gl.classList.add('on'); clearTimeout(tear.t); tear.t = setTimeout(() => gl.classList.remove('on'), ms || 220);
  }
  if (!calmC) { const loop = () => { if (!document.hidden && !window.OC_PAUSE && !isX(cur())) tear(160 + Math.random() * 160); setTimeout(loop, (LITE ? 12000 : 4500) + Math.random() * 7000); }; setTimeout(loop, 4000); }

  /* ---------- タスクバーとスタートメニュー ---------- */
  const tb = document.createElement('div'); tb.id = 'cytb';
  tb.innerHTML = `<button type="button" id="cyst" aria-expanded="false" aria-controls="cysm"><i aria-hidden="true"></i><span>START</span></button><div id="cytabs"></div><div class="cytray"><span class="cysig" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span id="cycor">CORRUPT --.-%</span><span id="cyclk">--:--:--</span></div>`;
  const sm = document.createElement('div'); sm.id = 'cysm'; sm.hidden = true;
  sm.innerHTML = `<div class="cysmh"><b>COLLAPSE//OS</b><small>USER : ${E(SITE.author || 'guest')}</small></div><nav>${NAV2.map(([h, e, j]) => { const n = h === 'home' ? 'desktop' : e.toLowerCase() + ext(h); return `<a href="#${h}">${ico(n)}<span>${E(n)}</span><small>${E(j)}</small></a>`; }).join('')}</nav><button type="button" data-cyoff class="cyoff"><span>⏻&#xFE0E; SHUTDOWN</span><small>崩壊モードを終わる</small></button>`;
  document.body.append(sm, tb);
  const smOpen = on => { sm.hidden = !on; $('#cyst').setAttribute('aria-expanded', on); };
  $('#cyst').addEventListener('click', e => { e.stopPropagation(); smOpen(sm.hidden); });
  document.addEventListener('click', e => { if (!sm.hidden && !e.target.closest('#cysm')) smOpen(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') smOpen(false); });
  sm.addEventListener('click', e => { if (e.target.closest('a')) smOpen(false); if (e.target.closest('[data-cyoff]')) cyGo(false); });
  /* 開いたウインドウのタブ */
  let TABS = []; try { TABS = JSON.parse(sessionStorage.getItem('oc-cytabs') || '[]'); } catch (e) {}
  const tabsDraw = () => {
    const h = cur(); if (!TABS.includes(h)) TABS.push(h); TABS = TABS.slice(-6);
    try { sessionStorage.setItem('oc-cytabs', JSON.stringify(TABS)); } catch (e) {}
    $('#cytabs').innerHTML = TABS.map(x => `<a href="#${E(x)}" class="${x === h ? 'on' : ''}">${ico(winT(x))}<span>${E(winT(x))}</span>${x === h ? '' : `<b data-cytx="${E(x)}" aria-label="閉じる">×</b>`}</a>`).join('');
  };
  $('#cytabs').addEventListener('click', e => { const x = e.target.closest('[data-cytx]'); if (x) { e.preventDefault(); TABS = TABS.filter(t => t !== x.dataset.cytx); tabsDraw(); } });
  /* 時計と破損率 */
  let cor = 30 + Math.random() * 40;
  const clk = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); $('#cyclk').textContent = `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`; cor = Math.min(99.9, Math.max(3, cor + (Math.random() - .5) * 1.6)); $('#cycor').textContent = `CORRUPT ${cor.toFixed(1)}%`; };
  clk(); setInterval(clk, 1000);

  /* ---------- ウインドウのボタン ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('.cwb button'); if (!b) return; const w = b.closest('.cw'); if (!w) return; e.preventDefault();
    if (b.matches('[data-cwmin]')) { w.classList.toggle('min'); return; }
    if (b.matches('[data-cwx]')) { if (w.classList.contains('cyerr')) { w.remove(); return; } w.classList.remove('deny'); void w.offsetWidth; w.classList.add('deny'); toast('ERROR：このウインドウは閉じられません'); tear(180); }
  });

  /* ---------- ときどき出るエラー ---------- */
  const errs = () => { const cs = CHARS.filter(noSecret), c = cs[Math.floor(Math.random() * cs.length)] || {name: '???'}, w = WORLDS[Math.floor(Math.random() * WORLDS.length)] || {name: '???'};
    return [`記憶の断片「${c.name}」の読み込みに失敗しました。`, `世界「${w.name}」との同期が切れかけています。`, `${(c.id || 'unit')}.oc が、どこか別の場所から参照されています。`, `不明なプロセス 0x${hex(Date.now()).slice(0, 6)} が応答していません。`, `${c.name}の画像データの一部が欠けています。表示を続けますか？`]; };
  function popErr() {
    if (document.querySelector('.cyerr') || document.hidden || isX(cur()) || window.OC_PAUSE) return;
    const L = errs(), m = L[Math.floor(Math.random() * L.length)];
    const t = document.createElement('template'); t.innerHTML = win('system.err', `<p><b class="cyex" aria-hidden="true">!</b>${E(m)}</p><div class="cyeb"><button type="button" data-cyok>IGNORE</button><button type="button" data-cyok>RETRY</button></div>`, 'cyerr', ' role="alert"');
    const el = t.content.firstElementChild; document.body.appendChild(el);
    el.addEventListener('click', e => { if (e.target.closest('[data-cyok]')) { el.remove(); tear(140); } });
    setTimeout(() => el.isConnected && el.remove(), 8000);
  }
  if (!calmC) { const loop = () => { popErr(); setTimeout(loop, 45000 + Math.random() * 60000); }; setTimeout(loop, 25000 + Math.random() * 20000); }


  /* ---------- 崩壊感：ウインドウのゆがみ・欠け・ちらつき・文字化け ---------- */
  const rnd = (seed => () => (seed = (seed * 9301 + 49297) % 233280) / 233280);
  function decorate() {
    document.querySelectorAll('#app .cw:not([data-cyd])').forEach((w, i) => {
      w.setAttribute('data-cyd', '');
      const t = (w.querySelector('.cwn') || {}).textContent || String(i), r = rnd(hash(t + cur()) % 233280);
      const big = Math.min(1, 420 / Math.max(1, w.offsetWidth)); w.style.setProperty('--rot', ((r() - .5) * 1.6 * big).toFixed(2) + 'deg');
      w.style.setProperty('--dx', Math.round((r() - .5) * 14) + 'px');
      w.style.setProperty('--n', i);
      if (r() < .45) { /* 下のふちが割れている */
        const pts = ['0 0', 'calc(100% - 16px) 0', '100% 16px'], n = 5 + Math.floor(r() * 5);
        for (let k = 0; k <= n; k++) pts.push(`${(100 - k * 100 / n).toFixed(1)}% calc(100% - ${Math.round(r() * 14)}px)`);
        w.style.setProperty('--clip', `polygon(${pts.join(',')})`); w.classList.add('torn');
      }
      if (r() < .5) { /* 欠けたピクセル */
        w.classList.add('dead');
        w.style.setProperty('--px', Math.round(62 + r() * 26) + '%'); w.style.setProperty('--py', Math.round(36 + r() * 10) + 'px');
        w.style.setProperty('--pw', Math.round(16 + r() * 40) + 'px'); w.style.setProperty('--ph', Math.round(3 + r() * 6) + 'px');
      }
    });
    document.querySelectorAll('#app .sh .e:not([data-t]), #app .w-head h1:not([data-t]), #app .wk h1:not([data-t])').forEach(e => e.setAttribute('data-t', e.textContent));
    document.querySelectorAll('#app .cc:not([data-cyd])').forEach(c => { c.setAttribute('data-cyd', ''); const h = hash(c.getAttribute('href') || ''); if (h % 4 === 0) { c.classList.add('cbad'); c.style.setProperty('--bd', (h % 7) * -.6 + 's'); const f = c.querySelector('.cyfn'); if (f && f.textContent.length > 4) { const s = f.textContent, k = 1 + h % (s.length - 4); f.textContent = s.slice(0, k) + '▓' + s.slice(k + 1); } } });
  }
  let decT = 0; new MutationObserver(() => { cancelAnimationFrame(decT); decT = requestAnimationFrame(decorate); }).observe($('#app'), {childList: true, subtree: true});
  const vis = el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width > 0; };
  const pick = sel => { const L = [...document.querySelectorAll(sel)].filter(vis); return L[Math.floor(Math.random() * L.length)]; };
  const GL = '▓▒░█#%@$&?!01ｱｸｼﾀﾈﾔ';
  function scramble(el) {
    if (!el || el.dataset.scr || el.children.length) return; const s = el.textContent; if (!s.trim() || s.length > 60) return;
    el.dataset.scr = '1'; let k = 0;
    const T = setInterval(() => { k++; el.textContent = [...s].map((ch, i) => ch.trim() && Math.random() < (k < 4 ? .35 : .15) ? GL[Math.floor(Math.random() * GL.length)] : ch).join(''); if (k > 6) { clearInterval(T); el.textContent = s; delete el.dataset.scr; } }, 70);
  }
  if (!calmC) {
    const busy = () => document.hidden || window.OC_PAUSE || isX(cur());
    /* 文字化け */
    const sLoop = () => { if (!busy()) scramble(pick('#app .sh .e, #app .cwn, #app .cykn, #app .cc .nm b, #app .cyfn, #app .prof dt, #app .w-head .ro, #app .news .tt, #cytabs a.on span')); setTimeout(sLoop, (LITE ? 4200 : 1800) + Math.random() * 2600); };
    setTimeout(sLoop, 2000);
    /* ウインドウがちらつく */
    const wLoop = () => { if (!busy()) { const w = pick('#app .cw'); if (w) { w.classList.remove('cyglt'); void w.offsetWidth; w.classList.add('cyglt'); setTimeout(() => w.classList.remove('cyglt'), 420); } } setTimeout(wLoop, (LITE ? 6000 : 2600) + Math.random() * 3400); };
    setTimeout(wLoop, 3000);
    /* ときどき「応答なし」 */
    const nLoop = () => { if (!busy()) { const w = pick('#app .cw:not(.w-view)'); const n = w && w.querySelector('.cwn'); if (n && !w.classList.contains('nr')) { const s = n.textContent; n.textContent = s + '（応答なし）'; w.classList.add('nr'); setTimeout(() => { n.textContent = s; w.classList.remove('nr'); }, 2600); } } setTimeout(nLoop, 30000 + Math.random() * 40000); };
    setTimeout(nLoop, 15000 + Math.random() * 15000);
    /* マウスの跡にデータのかけら */
    if (!LITE && matchMedia('(pointer:fine)').matches) {
      let last = 0, live = 0;
      addEventListener('pointermove', e => { const t = performance.now(); if (t - last < 45 || live > 24 || isX(cur())) return; last = t; live++;
        const d = document.createElement('i'); d.className = 'cytr'; const s = 3 + Math.random() * 6; d.style.cssText = `left:${e.clientX + (Math.random() - .5) * 16}px;top:${e.clientY + (Math.random() - .5) * 16}px;width:${s}px;height:${s}px`;
        if (Math.random() < .2) d.classList.add('r'); document.body.appendChild(d); setTimeout(() => { d.remove(); live--; }, 650); }, {passive: true});
    }
    /* たまに画面全体がずれる */
    const bLoop = () => { if (!busy() && Math.random() < .5) { R.classList.add('cyshk'); setTimeout(() => R.classList.remove('cyshk'), 260); } setTimeout(bLoop, (LITE ? 30000 : 14000) + Math.random() * 16000); };
    setTimeout(bLoop, 9000);
  }
  /* 破損率がときどき跳ねる */
  setInterval(() => { if (Math.random() < .08) { const c = $('#cycor'); c.classList.add('spk'); c.textContent = 'CORRUPT ' + (90 + Math.random() * 9.9).toFixed(1) + '%'; setTimeout(() => c.classList.remove('spk'), 900); } }, 2500);

  /* ---------- 毎回のページ表示のあと ---------- */
  const after = () => { const h = cur(); R.classList.toggle('cyx', isX(h)); tabsDraw(); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => { R.classList.add('cyok'); }, 30);
  setTimeout(() => { try { ach('collapse'); } catch (e) {} }, 1500);
};
