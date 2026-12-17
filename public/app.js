(() => {
  'use strict';

  const $ = (s) => document.querySelector(s);
  const STORE = 'advent-opened-v1';

  // 1日〜25日の中身：[絵文字, 見出し, 豆知識, ちいさなミッション]
  const DAYS = [
    ['🕯️', 'アドベントのはじまり', '「アドベント」はラテン語で「到来」という意味のことばが語源。クリスマスを待つ期間のことです。', '今日から25日まで、毎日ひとつずつ扉をあけよう'],
    ['🎄', 'ツリーのはじまり', '家の中にモミの木を飾る習慣は、16世紀ごろのドイツで広まったと言われています。', '近くにあるクリスマスの飾りをひとつ探してみよう'],
    ['🍪', 'サンタさんへのおやつ', 'アメリカでは、イブの夜にサンタさんのためにクッキーと牛乳を置いておく家がたくさんあります。', '好きなおやつを、だれかとはんぶんこしよう'],
    ['🦌', '赤い鼻のトナカイ', '赤い鼻のトナカイ「ルドルフ」は、1939年にアメリカで書かれた物語から生まれました。', '自分の「ちょっと変わったところ」をひとつ、ほめてあげよう'],
    ['🍗', '日本のクリスマスごはん', '日本ではクリスマスにフライドチキンを食べる家庭が多く、1970年代の広告がきっかけと言われています。', '今夜のごはんで「おいしい」を3回言おう'],
    ['👢', '聖ニコラウスの日', '12月6日は聖ニコラウスの日。ヨーロッパの一部では、前の晩に靴を出しておくとお菓子が入っているそうです。', '玄関の靴をそろえてみよう'],
    ['⭐', 'てっぺんの星', 'ツリーのてっぺんの星は、イエスの誕生を知らせたという「ベツレヘムの星」を表しています。', '今夜、窓から星か月をさがしてみよう'],
    ['🎶', 'きよしこの夜', '「きよしこの夜」は、1818年にオーストリアの小さな教会で初めて歌われました。', '好きなクリスマスソングを1曲きこう'],
    ['🧦', '靴下のひみつ', '靴下を吊るすのは、聖ニコラウスが落とした金貨が、干してあった靴下に入ったという伝説から。', '引き出しの靴下をそろえてみよう'],
    ['🎅', '赤い服のサンタ', '今のような赤い服のサンタのすがたは、19世紀のアメリカの挿絵などをきっかけに広まりました。', 'だれかの似顔絵をかいてみよう'],
    ['🍰', 'いちごのケーキ', '白いクリームといちごのクリスマスケーキは、日本で生まれ育ったクリスマスの文化です。', '今年いちばんおいしかった食べものを思い出そう'],
    ['🌿', 'ヤドリギの言い伝え', 'イギリスなどには、ヤドリギの下にいる人にはキスをしてもいい、という言い伝えがあります。', '家族や友だちに「ありがとう」を伝えよう'],
    ['👑', 'ルシア祭', 'スウェーデンでは12月13日に「ルシア祭」をお祝いし、ろうそくの冠をかぶって歌います。', '部屋の明かりをひとつ消して、ろうそく気分でのんびりしよう'],
    ['📦', 'ボクシング・デー', 'イギリスなどでは、12月26日を「ボクシング・デー」と呼んでお休みにします。', 'いらなくなった箱をひとつ片づけよう'],
    ['🍞', 'シュトレン', 'ドイツのお菓子シュトレンは、クリスマスまでの日々に少しずつ切って食べるのが楽しみかた。', '楽しみなことを「少しずつ」味わってみよう'],
    ['🔔', 'ジングルベル', '「ジングルベル」は、1857年にアメリカで発表された歌です。', '鼻歌でジングルベルを歌ってみよう'],
    ['🌺', 'ポインセチア', 'クリスマスの花ポインセチアは、メキシコ生まれの植物です。赤いところは花びらではなく葉っぱ。', '身のまわりの「赤いもの」を5つ探そう'],
    ['🗽', 'ニューヨークのツリー', 'ニューヨークのロックフェラー・センターでは、1930年代から毎年大きなツリーの点灯式が行われています。', '大きいものを見上げて深呼吸しよう'],
    ['🏖️', '夏のクリスマス', '南半球のオーストラリアでは、クリスマスは夏。ビーチで過ごす人もいます。', 'あったかい飲みものをゆっくり飲もう'],
    ['🔥', '燃えるプディング', 'イギリスのクリスマス・プディングは、お酒をかけて火をつけてから運ばれることがあります。', '今年がんばったことを3つ書き出そう'],
    ['🌌', '冬至', '12月21〜22日ごろは冬至。北半球では1年でいちばん夜が長い日です。', '今夜は少しだけ早く寝よう'],
    ['🦌', '本物のトナカイ', '本物のトナカイは、オスにもメスにも角が生えます。', '動物の写真をだれかと見せあおう'],
    ['🏔️', 'サンタクロース村', 'フィンランドのロヴァニエミにある「サンタクロース村」は、北極圏の境目の線の上にあります。', 'だれかにクリスマスカードかメッセージを送ろう'],
    ['🌙', 'クリスマス・イブ', '「イブ（eve）」は、夜を意味する古いことば「even」から。イブはクリスマスの前の夜のことです。', '今夜はあったかくして、早めにおやすみ'],
    ['🎁', 'メリークリスマス！', 'ここまで毎日あけてくれてありがとう。すてきなクリスマスを！', 'だれかに「メリークリスマス」と言おう'],
  ];
  // 扉のならび（本物のカレンダーのようにばらばら。25は大きな扉）
  const ORDER = [7, 19, 3, 22, 11, 14, 1, 25, 9, 17, 5, 23, 12, 2, 20, 8, 15, 6, 18, 24, 10, 4, 21, 13, 16];

  // 日本時間の今日
  const jst = new Date(Date.now() + 9 * 3600e3);
  const month = jst.getUTCMonth() + 1, date = jst.getUTCDate();
  const inSeason = month === 12 && date <= 25;
  // 12月1〜25日は日付まで。シーズン外（26日以降・1〜11月）はぜんぶあけられる
  const maxDay = inSeason ? date : 25;
  const today = inSeason ? date : 0;

  let opened = new Set();
  try { opened = new Set(JSON.parse(localStorage.getItem(STORE)) || []); } catch { /* はじめて */ }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify([...opened])); } catch { /* 保存なしでも遊べる */ } };

  // ---------------- 扉 ----------------
  const doorsEl = $('#doors');
  ORDER.forEach((n, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `door c${i % 5}` + (n === 25 ? ' big' : '');
    b.dataset.n = n;
    b.innerHTML = `<span class="inside">${DAYS[n - 1][0]}</span><span class="front"><span class="n">${n}</span></span>`;
    b.addEventListener('click', () => tapDoor(b, n));
    doorsEl.appendChild(b);
  });
  // 25の扉が2×2のマスに入るように、ならびの途中に置く
  doorsEl.insertBefore(doorsEl.querySelector('[data-n="25"]'), doorsEl.children[7]);

  function refresh() {
    doorsEl.querySelectorAll('.door').forEach((b) => {
      const n = Number(b.dataset.n);
      const isOpen = opened.has(n);
      b.classList.toggle('open', isOpen);
      b.classList.toggle('locked', n > maxDay);
      b.classList.toggle('today', n === today && !isOpen);
      b.setAttribute('aria-label', `${n}日の扉` + (n > maxDay ? '（まだあけられません）' : isOpen ? '（あけた）' : ''));
    });
    const s = $('#status');
    s.textContent = '';
    if (inSeason && date === 25) s.append('🎄 メリークリスマス！ 大きな扉をあけよう');
    else if (inSeason) {
      s.append('今日は12月', b(date), '日。クリスマスまで あと', b(25 - date), '日');
    } else s.append('シーズンオフなので、ぜんぶの扉をあけられます');
    $('#bar').style.width = `${(opened.size / 25) * 100}%`;
  }
  function b(t) { const e = document.createElement('b'); e.textContent = t; return e; }

  function tapDoor(btn, n) {
    audio();
    if (n > maxDay) {
      btn.classList.remove('shake');
      void btn.offsetWidth;
      btn.classList.add('shake');
      tone(220, 0.15, 'square', 0.04);
      toast(`この扉は12月${n}日にあけられるよ（あと${n - date}日）`);
      return;
    }
    if (opened.has(n)) { show(n); return; }
    opened.add(n);
    save();
    refresh();
    chime(n);
    if (navigator.vibrate) navigator.vibrate(15);
    setTimeout(() => {
      show(n);
      const r = btn.getBoundingClientRect();
      confetti(r.left + r.width / 2, r.top + r.height / 2, n === 25 ? 60 : 24);
      if (opened.size === 25) setTimeout(() => toast('🎉 25個ぜんぶあけました！'), 600);
    }, 750);
  }

  let current = 0;
  function show(n) {
    const [e, title, fact, mission] = DAYS[n - 1];
    current = n;
    $('#mDay').textContent = `12月${n}日`;
    $('#mEmoji').textContent = e;
    $('#mTitle').textContent = title;
    $('#mFact').textContent = fact;
    $('#mMission').textContent = mission;
    $('#modal').hidden = false;
    $('#close').focus();
  }
  const closeModal = () => { $('#modal').hidden = true; };
  $('#close').addEventListener('click', closeModal);
  $('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') closeModal(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
  $('#share').addEventListener('click', async () => {
    const [e, title] = DAYS[current - 1];
    const text = `🗓️ アドベントカレンダー 12月${current}日の扉\n${e} ${title}\n${location.origin}`;
    try {
      if (navigator.share) { await navigator.share({ text }); return; }
    } catch (err) { if (err.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text); toast('コピーしました'); } catch { toast('コピーできませんでした'); }
  });

  // ---------------- 音と演出 ----------------
  let actx = null;
  function audio() {
    if (!actx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) actx = new AC(); }
    if (actx && actx.state === 'suspended') actx.resume();
  }

  // スマホでは「指を離したとき」がはじめての操作として扱われるので、そこで音を使えるようにする（iOS Safari / Android Chrome）
  {
    const evs = ['pointerup', 'touchend', 'click', 'keydown'];
    const unlockAudio = () => {
      audio();
      if (!actx) return;
      try {
        // 古い iOS は無音を一度鳴らすと音が出せるようになる
        const s = actx.createBufferSource();
        s.buffer = actx.createBuffer(1, 1, 22050);
        s.connect(actx.destination);
        s.start(0);
      } catch { /* 鳴らせなくても続ける */ }
      if (actx.state === 'running') evs.forEach((t) => removeEventListener(t, unlockAudio, true));
    };
    evs.forEach((t) => addEventListener(t, unlockAudio, { capture: true, passive: true }));
  }
  function tone(f, len, type = 'sine', vol = 0.1, delay = 0) {
    if (!actx) return;
    const t0 = actx.currentTime + delay, o = actx.createOscillator(), g = actx.createGain();
    o.type = type;
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + len);
    o.connect(g).connect(actx.destination);
    o.start(t0);
    o.stop(t0 + len + 0.05);
  }
  function chime(n) {
    const base = [523.25, 659.25, 783.99, 1046.5];
    base.forEach((f, i) => tone(f * (n === 25 ? 1 : 1 + (n % 3) * 0.125), 0.6, 'sine', 0.08, i * 0.09));
  }
  let toastT = 0;
  function toast(m) {
    const t = $('#toast');
    t.textContent = m;
    t.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('show'), 2200);
  }
  function confetti(x, y, count) {
    for (let i = 0; i < count; i++) {
      const s = document.createElement('div');
      s.className = 'confetti';
      s.textContent = ['✨', '⭐', '❄️', '🎉'][i % 4];
      s.style.left = `${x}px`;
      s.style.top = `${y}px`;
      document.body.appendChild(s);
      const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 140;
      s.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) scale(1)`, opacity: 0 }], { duration: 900 + Math.random() * 400, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => s.remove();
    }
  }

  // ---------------- 雪 ----------------
  const cv = $('#snow'), ctx = cv.getContext('2d');
  let flakes = [];
  function resize() {
    const r = Math.min(devicePixelRatio || 1, 2);
    cv.width = innerWidth * r;
    cv.height = innerHeight * r;
    ctx.setTransform(r, 0, 0, r, 0, 0);
    flakes = Array.from({ length: Math.round(innerWidth / 10) }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: 0.8 + Math.random() * 2.2, v: 0.3 + Math.random() * 0.8, s: Math.random() * 6 }));
  }
  function snow() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.fillStyle = 'rgba(255,255,255,.75)';
    for (const f of flakes) {
      f.y += f.v; f.s += 0.01; f.x += Math.sin(f.s) * 0.3;
      if (f.y > innerHeight + 4) { f.y = -4; f.x = Math.random() * innerWidth; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(snow);
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { addEventListener('resize', resize); resize(); snow(); }

  refresh();
})();
