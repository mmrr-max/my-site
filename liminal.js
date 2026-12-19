/* =========================================================
   境界モード（リミナルスペース＋インターネットのコラージュ）
   - アドレスの最後に #liminal（または #backrooms / #nowhere）をつけて開くと入る／もう一度で戻る
   - 戻るときはフッターかメニューの「ログアウト（元の見た目）」からでも
   - index.html の最後で、このブロックの中身がページのスクリプトの中で動く
   - データや仕組みは元のまま。見た目と動きだけ差し替える
   ========================================================= */
window.LM_INSTALL = function () {
  const R = document.documentElement;
  const calmL = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LITE = !!window.OC_LITE;
  const fine = matchMedia('(pointer:fine)').matches;
  const X = new Set(['abyss', 'shino', 'secret', 'debug']);
  const cur = () => location.hash.slice(1) || 'home';
  const isX = h => X.has(h);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
  const noSecret = c => c && c.id !== 'shino';
  const rnd = (a, b) => a + Math.random() * (b - a);
  const BARS = [['#000080', '#1084d0'], ['#7b0099', '#ff71ce'], ['#006b6b', '#01cdfe'], ['#3a0ca3', '#b967ff'], ['#5a2a00', '#d68a2e']];
  const bar = n => `--t1:${BARS[n % BARS.length][0]};--t2:${BARS[n % BARS.length][1]}`;

  /* 誰もいない廊下（一点透視の SVG） */
  function hall(o) {
    o = o || {};
    const back = o.kind !== 'pool';
    const C = back ? {ce: '#e9e2b4', fl: ['#a99a58', '#bdae6c'], wl: '#d7c77c', wr: '#d0bf72', bw: '#cdbd70', ln: 'rgba(110,92,30,.32)', door: '#8f8348', vg: '#3a2c06'}
      : {ce: '#eef0e4', fl: ['#bfe3df', '#e3f3ef'], wl: '#dff0ec', wr: '#d6ebe6', bw: '#d2e7e2', ln: 'rgba(80,140,140,.42)', door: '#9ab8b2', vg: '#1d3b3a'};
    const W = 1000, H = 700, B = [418, 258, 582, 386], L = (a, b, f) => a + (b - a) * f;
    const sec = f => [L(0, B[0], f), L(0, B[1], f), L(W, B[2], f), L(H, B[3], f)];
    const fs = Array.from({length: 11}, (_, i) => 1 - 1 / (1 + (i + 1) * .38));
    const ln = (a, b, c, d) => `<line x1="${a.toFixed(1)}" y1="${b.toFixed(1)}" x2="${c.toFixed(1)}" y2="${d.toFixed(1)}"/>`;
    let g = '', st = '';
    fs.forEach(f => { const [x0, y0, x1, y1] = sec(f); g += ln(x0, y0, x1, y0) + ln(x0, y0, x0, y1) + ln(x1, y0, x1, y1) + (back ? '' : ln(x0, y1, x1, y1)); });
    for (let k = 1; k < 12; k++) { const t = k / 12; g += ln(W * t, 0, L(B[0], B[2], t), B[1]) + (back ? '' : ln(W * t, H, L(B[0], B[2], t), B[3])); }
    if (!back) for (let k = 1; k < 8; k++) { const t = k / 8; g += ln(0, H * t, B[0], L(B[1], B[3], t)) + ln(W, H * t, B[2], L(B[1], B[3], t)); }
    if (back) { for (let k = 0; k < 60; k++) { const f = k / 60 * .97, [x0, y0, x1, y1] = sec(f); st += ln(x0, y0, x0, y1) + ln(x1, y0, x1, y1); }
      const [a0, , , a3] = sec(0), [b0, , , b3] = sec(.97); st += ln(0, H * .74, B[0], L(B[1], B[3], .74)) + ln(W, H * .74, B[2], L(B[1], B[3], .74)); }
    const lamp = (fa, fb, flo) => { const q = f => { const [x0, y0, x1, y1] = sec(f), w = (x1 - x0) * .12; return flo ? [500 - w, y1, 500 + w] : [500 - w, y0, 500 + w]; };
      const a = q(fa), b = q(fb); return `<polygon points="${a[0].toFixed(1)},${a[1].toFixed(1)} ${a[2].toFixed(1)},${a[1].toFixed(1)} ${b[2].toFixed(1)},${b[1].toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)}"/>`; };
    const lamps = [0, 2, 4, 6, 8].map(i => lamp(fs[i] - .02, fs[i] + (fs[i + 1] - fs[i]) * .55)).join('');
    const refl = [0, 2, 4, 6].map(i => lamp(fs[i] - .02, fs[i] + (fs[i + 1] - fs[i]) * .55, true)).join('');
    const pool = !back ? (() => { const a = sec(.06), b = sec(.55), w0 = (a[2] - a[0]) * .3, w1 = (b[2] - b[0]) * .3;
      return `<polygon class="pl" points="${500 - w0},${a[3]} ${500 + w0},${a[3]} ${500 + w1},${b[3]} ${500 - w1},${b[3]}"/>`; })() : '';
    const id = 'h' + Math.random().toString(36).slice(2, 7);
    return `<svg class="lmsv ${back ? 'bk' : 'po'}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.fl[0]}"/><stop offset="1" stop-color="${C.fl[1]}"/></linearGradient><radialGradient id="${id}v" cx="50%" cy="46%" r="72%"><stop offset=".45" stop-color="${C.vg}" stop-opacity="0"/><stop offset="1" stop-color="${C.vg}" stop-opacity=".55"/></radialGradient><filter id="${id}g" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="9"/></filter></defs>
      <polygon points="0,0 ${W},0 ${B[2]},${B[1]} ${B[0]},${B[1]}" fill="${C.ce}"/><polygon points="0,${H} ${W},${H} ${B[2]},${B[3]} ${B[0]},${B[3]}" fill="url(#${id}f)"/>
      <polygon points="0,0 ${B[0]},${B[1]} ${B[0]},${B[3]} 0,${H}" fill="${C.wl}"/><polygon points="${W},0 ${B[2]},${B[1]} ${B[2]},${B[3]} ${W},${H}" fill="${C.wr}"/>
      <rect x="${B[0]}" y="${B[1]}" width="${B[2] - B[0]}" height="${B[3] - B[1]}" fill="${C.bw}"/>${pool}
      <g class="st" stroke="${C.ln}" stroke-width=".8" opacity=".55">${st}</g><g class="tl" stroke="${C.ln}" stroke-width="1.3">${g}</g><rect x="482" y="314" width="36" height="72" fill="${C.door}"/><rect x="489" y="300" width="22" height="9" fill="#3fd27a"/>
      <g class="lp" filter="url(#${id}g)">${lamps}</g><g class="lp2">${lamps}</g>${back ? '' : `<g class="rf">${refl}</g>`}<rect width="${W}" height="${H}" fill="url(#${id}v)"/></svg>`;
  }

  /* ---------- ウインドウの区画 ---------- */
  let secN = 0;
  const fileOf = s => { const m = /<span class="e">([^<]+)<\/span>/.exec(s.innerHTML); return (m ? m[1].trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') : 'page_' + String(secN + 1).padStart(2, '0')) + '.html'; };
  function wrapSecs(html) {
    const t = document.createElement('template'); t.innerHTML = html;
    [...t.content.children].filter(el => el.matches('section.sec')).forEach(s => {
      if (s.querySelector(':scope > .lmw')) return;
      const fn = fileOf(s), n = secN++;
      const p = document.createElement('div'); p.className = 'lmw'; p.style.cssText = bar(n);
      const body = document.createElement('div'); body.className = 'lmwb';
      while (s.firstChild) body.appendChild(s.firstChild);
      p.innerHTML = `<div class="lmtb" aria-hidden="true"><span class="lmfn">${E(fn)}</span><span class="lmbt"><i>_</i><i>□</i><i>×</i></span></div>`;
      p.appendChild(body); p.insertAdjacentHTML('afterbegin', `<i class="lmtape t${n % 3}" aria-hidden="true"></i>`);
      s.appendChild(p); s.classList.add('lmsec'); s.removeAttribute('style');
    });
    return t.innerHTML;
  }

  /* ---------- トップ：誰もいない廊下と、貼りつけたウインドウ ---------- */
  const CURSOR = '<svg viewBox="0 0 12 19" aria-hidden="true"><path d="M1 1v15l4-4 3 6 2-1-3-6h5z" fill="#fff" stroke="#111" stroke-width="1.2" stroke-linejoin="round"/></svg>';
  function lmHome() {
    const picks = kvPicks().filter(noSecret).slice(0, 3), T = E(SITE.en || SITE.title);
    const order = picks.length === 3 ? [picks[1], picks[0], picks[2]] : picks;
    const figs = order.map((c, i) => `<a href="#c-${E(c.id)}" class="lmg${i === 1 || order.length === 1 ? ' mid' : ''}" style="--i:${i}"><span class="lmfg">${fig(c)}</span><span class="lmnm">${E(c.id)}.png</span></a>`).join('');
    const vis = String(typeof VISITS === 'number' ? VISITS : 1).padStart(6, '0');
    const tick = '★彡 ようこそ ★彡 ＷＥＬＣＯＭＥ　ＴＯ　ＴＨＥ　ＬＩＭＩＮＡＬ　ＡＲＣＨＩＶＥ ★彡 ここは、どこでもない場所。 ★彡 リンクフリー ★彡 相互リンク募集中 ★彡 ＮＯＷ　ＬＯＡＤＩＮＧ... ';
    const ICONS = {pc: '<svg viewBox="0 0 32 32"><rect x="4" y="4" width="24" height="17" fill="#c0c0c0" stroke="#000"/><rect x="7" y="7" width="18" height="11" fill="#008080"/><rect x="10" y="22" width="12" height="3" fill="#c0c0c0" stroke="#000"/><rect x="6" y="25" width="20" height="4" fill="#c0c0c0" stroke="#000"/></svg>',
      dir: '<svg viewBox="0 0 32 32"><path d="M3 8h10l2 3h14v16H3z" fill="#ffd84a" stroke="#000"/><path d="M3 13h26" stroke="#c9a000"/></svg>',
      txt: '<svg viewBox="0 0 32 32"><path d="M7 3h14l5 5v21H7z" fill="#fff" stroke="#000"/><path d="M10 11h12M10 15h12M10 19h12M10 23h8" stroke="#000080"/></svg>',
      bin: '<svg viewBox="0 0 32 32"><path d="M8 9h16l-2 20H10z" fill="#d8d8d8" stroke="#000"/><path d="M6 7h20v3H6z" fill="#c0c0c0" stroke="#000"/><path d="M13 13v12M16 13v12M19 13v12" stroke="#808080"/></svg>'};
    const icon = (k, t, h) => h ? `<a class="lmic" href="${h}"><span>${ICONS[k]}</span><em>${t}</em></a>` : `<span class="lmic"><span>${ICONS[k]}</span><em>${t}</em></span>`;
    const hero = `<section class="lmk">
      <div class="lmdesk">${icon('pc', 'マイ コンピュータ', '#home')}${icon('dir', 'characters', '#chars')}${icon('dir', 'worlds', '#worlds')}${icon('txt', 'README.TXT', '#about')}${icon('bin', 'ごみ箱', '')}</div>
      <div class="lmwin lmhw" style="${bar(0)}"><div class="lmtb"><span class="lmfn">Netscape - [liminal.net : ${T}]</span><span class="lmbt"><i>_</i><i>□</i><i>×</i></span></div>
        <div class="lmmb" aria-hidden="true"><span>ファイル(F)</span><span>編集(E)</span><span>表示(V)</span><span>移動(G)</span><span>ブックマーク(B)</span><span>ヘルプ(H)</span></div>
        <div class="lmadr" aria-hidden="true"><b>◀</b><b>▶</b><b>⟳</b><b>⌂</b><em>場所:</em><span>http://www.oc-archive.liminal/~you/index.html</span></div>
        <div class="lmhall">${hall({kind: 'back'})}<div class="lmfigs">${figs}</div><div class="lmrec" aria-hidden="true"><b>▶ PLAY</b><span>SP</span></div></div>
        <div class="lmsb" aria-hidden="true"><span>ドキュメント: 完了</span><span class="pg"><i></i></span></div></div>
      <div class="lmtt lmwin" style="${bar(1)}"><div class="lmtb"><span class="lmfn">welcome.txt</span><span class="lmbt"><i>×</i></span></div><div class="lmtc"><i class="lmtape t1" aria-hidden="true"></i><p class="lmpre">ＷＥＬＣＯＭＥ　ＴＯ</p><h1 class="lmttl">${T}</h1><p class="lmkata" aria-hidden="true">オーシー・アーカイブ</p><p class="j">${E(SITE.sub || SITE.title)}</p><p class="ushim">……こんな時間に、誰に会いに来たの？</p>${todLine()}
        <a class="lmbtn" href="#chars">ENTER ▸ 登場人物</a><div class="lmcnt">あなたは <b>${vis}</b> 人目の訪問者です</div><p class="lmbv">Best viewed with Netscape Navigator 4.0<br>800×600 / 256 colors</p></div></div>
      <div class="lmsky" aria-hidden="true"><i class="sun"></i><i class="gd"></i><i class="lmtape t2"></i></div><span class="lmstar" aria-hidden="true">NEW!</span><span class="lmchk" aria-hidden="true"></span><span class="lmcur" aria-hidden="true">${CURSOR}</span>
    </section><div class="lmuc" aria-hidden="true"><span>⚠ 工事中 ／ UNDER CONSTRUCTION ⚠</span></div><div class="lmtick" aria-hidden="true"><span>${tick.repeat(3)}</span></div>`;
    const daily = `<section class="sec">${sh('DAILY', '毎日のおたのしみ')}<div class="daily"><a href="#gacha" class="${GA.last === dayKey() ? 'done' : ''}"><i>G</i><span><b>GACHA</b><small>${GA.last === dayKey() ? '今日は引きました' : '今日のガチャを引く'}</small></span></a><a href="#omikuji" class="${KJ.day === dayKey() ? 'done' : ''}"><i>F</i><span><b>FORTUNE</b><small>${KJ.day === dayKey() ? '今日の運勢：' + E(KJ.f) : 'おみくじを引く'}</small></span></a><a href="#mail"><i>@</i><span><b>LETTERS</b><small>${Object.values(MAIL).filter(m => !m.read).length ? '未読の手紙があります' : '届いた手紙'}</small></span></a></div></section>`;
    const news = NEWSL().length ? `<section class="sec">${sh('NEWS', '更新履歴')}<ul class="news">${NEWSL().slice(0, 5).map(n => ni(n)).join('')}</ul><a class="more" href="#news">すべて見る</a></section>` : '';
    const worlds = `<section class="sec">${sh('WORLD', '世界観')}<div class="lmws">${WORLDS.map((w, i) => { const cs = CHARS.filter(c => c.world === w.id && noSecret(c)); return `<a href="#w-${E(w.id)}" style="--wacc:${E((w.theme || {}).accent || '#7fd6d0')};--i:${i};${bar(i + 2)}"><span class="lmwt">C:\\ARCHIVE\\${E(w.id)}</span><span class="lmwf">${cs.slice(0, 1).map(c => fig(c)).join('')}</span><span class="lmwl"><b>${E(w.name)}</b><em>${cs.length} files</em></span></a>`; }).join('')}</div></section>`;
    const chars = `<section class="sec">${sh('CHARACTER', 'キャラクター')}<div class="cgrid">${CHARS.filter(noSecret).map(cc).join('')}</div><a class="more" href="#chars">すべてのキャラクター</a></section>`;
    const intro = `<section class="sec">${sh('INTRODUCTION', 'はじめに')}<p class="lmintro">${E(SITE.intro)}</p><div class="stat"><div><b>${WORLDS.length}</b><span>WORLDS</span></div><div><b>${CHARS.filter(noSecret).length}</b><span>CHARACTERS</span></div>${GALLERY.length ? `<div><b>${GALLERY.length}</b><span>ILLUSTRATIONS</span></div>` : ''}</div></section>`;
    const gal = GALLERY.length ? `<section class="sec">${sh('GALLERY', 'ギャラリー')}<div class="gal">${GALLERY.slice(0, 3).map((g, k) => gi(g, k)).join('')}</div><a class="more" href="#gallery">すべて見る</a></section>` : '';
    secN = 0;
    return hero + `<div class="lmhome">${wrapSecs(bdayBanner() + seasonBanner())}<div class="lmrow">${wrapSecs(news + daily)}</div>${wrapSecs(intro + voiceSec() + worlds + chars + todaySec() + recentSec() + gal)}</div>`;
  }

  /* ---------- 差し替え ---------- */
  pages.home = lmHome;
  Object.keys(pages).forEach(k => { if (k === 'home' || isX(k)) return; const f = pages[k]; pages[k] = (...a) => { secN = 0; return wrapSecs(f(...a)); }; });
  { const f = worldPage; worldPage = w => { secN = 0; return wrapSecs(f(w)); }; }
  { const f = charPage; charPage = c => f(c).replace('<div class="vis"', '<div class="vis lmvis"').replace(/(<span class="bign">)/, `<div class="lmtb lmvt" aria-hidden="true" style="${bar(3)}"><span class="lmfn">${E(c.id)}.bmp - イメージ ビューア</span><span class="lmbt"><i>_</i><i>□</i><i>×</i></span></div><div class="lmhall">${hall({kind: 'pool'})}</div><div class="lmrec v" aria-hidden="true"><b>▶ PLAY</b><span>SP</span></div>$1`).replace(/(<div class="info"[^>]*>)/, `$1<div class="lmtb lmit" aria-hidden="true" style="${bar(0)}"><span class="lmfn">profile.txt - メモ帳</span><span class="lmbt"><i>_</i><i>□</i><i>×</i></span></div><i class="lmtape t0" aria-hidden="true"></i>`); }
  { const f = cc; cc = c => f(c).replace('<span class="dots"></span>', `<span class="lmcg" aria-hidden="true"></span><span class="lmcf" aria-hidden="true">${E(c.id)}.jpg</span><span class="lmcx" aria-hidden="true">×</span>`); }

  /* ページ切り替え：色紙が重なって、読みこみ中のウインドウ */
  const ld = document.createElement('div'); ld.id = 'lmld'; ld.setAttribute('aria-hidden', 'true');
  ld.innerHTML = '<i class="bs"></i><i class="tr a"></i><i class="tr b"></i><i class="tr c"></i><b class="play">▶ PLAY</b><b class="ch">CH 03</b>';
  document.body.appendChild(ld);
  pageFx = (t, app) => {
    if (calmL) return;
    if (!LITE) { ld.classList.remove('go'); void ld.offsetWidth; ld.classList.add('go');
      setTimeout(() => { try { sfx([[40, .04], [52, .03]], 'square'); } catch (x) {} }, 120); setTimeout(() => { try { sfx([[88, .04]], 'square'); } catch (x) {} }, 520); }
    app.animate(LITE ? [{opacity: 0}, {opacity: 1}] : [{opacity: 0}, {opacity: 0, offset: .62}, {opacity: 1}], {duration: LITE ? 300 : 1100, easing: 'steps(6, end)'});
  };
  { const f = specialFx; specialFx = (h, w, app) => { if (isX(h)) return f(h, w, app); lastWorld = w ? w.id : null; return false; }; }
  auApply = () => { R.classList.remove('abyssui'); try { auFx(false); auBg(false); auDepth(false); auWhisper(false); auCursor(false); } catch (e) {} const s = document.querySelector('.ft .ausign'); if (s) s.remove(); };
  try { auApply(); } catch (e) {}
  retro = () => toast('境界モード中は使えません（フッターの「ログアウト」から戻れます）');

  /* 出口：メニューとフッター */
  const mk = cls => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = 'ログアウト（元の見た目）'; b.addEventListener('click', () => lmGo(false)); return b; };
  const ftx = document.querySelector('footer.ft');
  if (ftx && !ftx.querySelector('.lmoff')) { const n = document.getElementById('fnav'); const b = mk('lmoff lmoff2'); if (n) n.after(b); else ftx.appendChild(b); }
  const mx = document.getElementById('menu');
  if (mx && !mx.querySelector('.lmoff')) mx.appendChild(mk('lmoff'));

  /* ---------- 背景：プールのタイルと空 ---------- */
  const bg = document.createElement('div'); bg.id = 'lmbg'; bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = '<i class="sky"></i><i class="sun"></i><i class="grid"></i><i class="haze"></i>';
  document.body.prepend(bg);
  const vhs = document.createElement('div'); vhs.id = 'lmvhs'; vhs.setAttribute('aria-hidden', 'true');
  vhs.innerHTML = '<i class="sl"></i><i class="gr"></i><b class="pl">▶ PLAY</b><b class="tm">SP 0:00:00</b>';
  document.body.appendChild(vhs);
  const t0 = Date.now(), tm = vhs.querySelector('.tm');
  const tick2 = () => { const s2 = Math.floor((Date.now() - t0) / 1000); tm.textContent = `SP ${Math.floor(s2 / 3600)}:${String(Math.floor(s2 / 60) % 60).padStart(2, '0')}:${String(s2 % 60).padStart(2, '0')}`; };
  setInterval(() => { if (!document.hidden) tick2(); }, 1000);
  /* タスクバー：スタートでメニューがひらく */
  const tb = document.createElement('div'); tb.id = 'lmtask';
  tb.innerHTML = '<button type="button" class="st"><i></i>スタート</button><span class="sep"></span><span class="cur"></span><span class="tray"><i></i><b></b></span>';
  document.body.appendChild(tb);
  tb.querySelector('.st').addEventListener('click', () => { try { menu(true); } catch (e) { const b = document.querySelector('.burger'); if (b) b.click(); } });
  const clk = () => { const d = new Date(); tb.querySelector('.tray b').textContent = `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`; tb.querySelector('.cur').textContent = (document.title.split(' | ')[0] || 'OC ARCHIVE') + ' - Netscape'; };
  clk(); setInterval(clk, 20000); addEventListener('hashchange', () => setTimeout(clk, 60));

  /* クリック：ぱちっと星 */
  if (!calmL) document.addEventListener('pointerdown', e => {
    if (e.target.closest('input,textarea,select')) return;
    const s = document.createElement('i'); s.className = 'lmclk'; s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px'; s.textContent = ['✦', '★', '+', '✶'][Math.floor(Math.random() * 4)];
    document.body.appendChild(s); setTimeout(() => s.remove(), 600);
  }, {passive: true});

  /* 見出しにカーソル */
  function decorate() { document.querySelectorAll('#app .sh:not([data-lm])').forEach(s => { s.setAttribute('data-lm', ''); s.insertAdjacentHTML('afterbegin', `<span class="lmsi" aria-hidden="true">${CURSOR}</span>`); }); }
  let dT = 0; new MutationObserver(() => { cancelAnimationFrame(dT); dT = requestAnimationFrame(decorate); }).observe($('#app'), {childList: true, subtree: true});

  const io = 'IntersectionObserver' in window && !calmL ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('lmin'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'}) : null;
  const watch = () => document.querySelectorAll('#app .lmsec:not(.lmwa)').forEach(s => { s.classList.add('lmwa'); if (io) io.observe(s); else s.classList.add('lmin'); });
  new MutationObserver(() => requestAnimationFrame(watch)).observe($('#app'), {childList: true});

  const after = () => { const h = cur(); R.classList.toggle('lmx', isX(h)); if (R.classList.contains('abyssui')) R.classList.remove('abyssui'); };
  addEventListener('hashchange', () => setTimeout(after, 0)); after();
  setTimeout(() => R.classList.add('lmok'), 30);
  setTimeout(() => { try { ach('liminal'); } catch (e) {} }, 1500);
};
