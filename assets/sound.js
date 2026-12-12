/* 온소리 자막 in YouTube Top-Tier 웹 발표: 장 넘김·등장 효과음, 장마다 다른 배경음악, 화면 아래 소리 자막.
   12/9 성과공유회 웹 발표의 소리 장치(assets/sound.js)를 이 덱에 맞게 옮겼다.
   All sounds are real recordings released under CC0 or CC BY (Freesound, Kenney, Jamendo), trimmed and levelled
   for this deck; their credits are listed in the 출처 panel and in assets/credits.txt.
   The captions follow the product's own rules:
   - music and sound effects are separate, labelled lines; music sits above effects
   - 가치봄 marks: effects in ♪ … ♪, music in ♬ … ♬
   - the same music continuing is shown as ♬♬
   - three depths of information: 간결하게 · 기본 · 자세하게 (keys 1 · 2 · 3)
   - each kind can be switched on and off (Alt+2 effects, Alt+3 music, as in the extension)
   - the captions can be dragged anywhere; double-click puts them back
   web.py fills {"sfx/move.mp3": "16a945b9", "sfx/tap.mp3": "08775344", "sfx/land.mp3": "ebb29639", "sfx/close.mp3": "c0a2b26f", "bgm/calm.mp3": "864a0462", "bgm/keys.mp3": "d5d69db0", "bgm/lofi.mp3": "5d13423d", "bgm/jazz.mp3": "dced9c23", "bgm/lift.mp3": "898c25b6", "bgm/warm.mp3": "3c23bb4e"} (a content hash per file, so a changed sound is never served from an old cache)
   and {"move": -2, "tap": -10, "land": -10, "close": -7} (each effect's gain in dB). */
(() => {
  'use strict';
  const DEPTHS = ['간결하게', '기본', '자세하게'];
  const BASE = (() => { try { return new URL('.', document.currentScript.src).href; } catch (e) { return 'assets/'; } })();
  const VER = {"sfx/move.mp3": "16a945b9", "sfx/tap.mp3": "08775344", "sfx/land.mp3": "ebb29639", "sfx/close.mp3": "c0a2b26f", "bgm/calm.mp3": "864a0462", "bgm/keys.mp3": "d5d69db0", "bgm/lofi.mp3": "5d13423d", "bgm/jazz.mp3": "dced9c23", "bgm/lift.mp3": "898c25b6", "bgm/warm.mp3": "3c23bb4e"};
  const GAIN = {"move": -2, "tap": -10, "land": -10, "close": -7};
  const store = {
    get(k, d) { try { const v = localStorage.getItem('deck-' + k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('deck-' + k, v); } catch (e) { /* private mode */ } },
  };
  const state = {
    sfxOn: store.get('sfx', 'on') !== 'off',
    bgmOn: store.get('bgm', 'on') !== 'off',
    depth: Math.min(2, Math.max(0, parseInt(store.get('depth', '1'), 10) || 0)),
    capSfx: store.get('cap-sfx', 'on') !== 'off',
    capMusic: store.get('cap-music', 'on') !== 'off',
  };
  const dB = x => Math.pow(10, x / 20);

  // ------------------------------------------------------------------ the recordings
  // every file is peak-levelled to -3 dBTP; GAIN (dB) evens out how loud each one feels. text: [간결하게, 기본, 자세하게]
  const SFX = {
    move: { file: 'sfx/move.mp3', text: ['딸깍', '마우스 클릭 소리', '딸깍, 마우스 버튼을 한 번 누르는 소리'],
      credit: ['mouse-click-double-00.flac', 'pbimal', 'CC0', 'https://freesound.org/people/pbimal/sounds/534104'] },
    tap: { file: 'sfx/tap.mp3', text: ['톡', '짧고 낮은 알림음', '톡, 그림이 나타날 때 울리는 낮고 둥근 짧은 소리'],
      credit: ['maximize_008 (Interface Sounds)', 'Kenney', 'CC0', 'https://kenney.nl/assets/interface-sounds'] },
    land: { file: 'sfx/land.mp3', text: ['딩', '낮은 종소리', '딩, 숫자가 다 올라간 순간 낮은 종이 한 번 울리는 소리'],
      credit: ['jingle3', 'soneproject', 'CC0', 'https://freesound.org/people/soneproject/sounds/255102'] },
    close: { file: 'sfx/close.mp3', text: ['띠리링', '따뜻한 차임 소리', '여러 음이 부드럽게 겹쳐 길게 울리는 따뜻한 차임 소리'],
      credit: ['Computer Chimes - Program Start.aif', 'TheAtomicBrain', 'CC0', 'https://freesound.org/people/TheAtomicBrain/sounds/351878'] },
  };

  // music files are levelled to -20 LUFS. native: the file is a seamless loop; otherwise each pass keeps
  // ringing for xf seconds past loopEnd while the next pass starts on the beat at loopStart.
  // Only calm tunes from the 12/9 deck: an evaluation talk needs a quiet bed.
  const TRACKS = {
    calm: { file: 'bgm/calm.mp3', native: true, loopStart: 0.076, loopEnd: 48.013,
      text: ['잔잔한 피아노', '느린 박자의 부드러운 피아노 연주', '피아노 한 대가 느린 박자로 부드러운 선율을 이어 가는 잔잔하고 따뜻한 연주'],
      credit: ['Soft Piano Loop #2', 'ispeakwaves', 'CC BY 4.0', 'https://freesound.org/people/ispeakwaves/sounds/384935'] },
    keys: { file: 'bgm/keys.mp3', loopStart: 0.461, loopEnd: 19.623, xf: 2.5,
      text: ['통기타와 건반', '통기타에 건반을 얹은 편안한 연주', '되풀이되는 통기타 반주 위로 건반이 느긋한 선율을 얹는 평화롭고 여유로운 연주'],
      credit: ['Acoustic Guitar and Keys - Plains Soundtrack', 'tyballer92', 'CC0', 'https://freesound.org/people/tyballer92/sounds/449812'] },
    lofi: { file: 'bgm/lofi.mp3', loopStart: 1.068, loopEnd: 25.269, xf: 1.2,
      text: ['로파이 기타', '차분한 로파이 기타 연주', '빈티지한 질감의 기타가 짧은 단조 선율을 되풀이하는 차분하고 편안한 로파이 연주'],
      credit: ['Lofi Guitar Loop EM 119 BPM(3).wav', 'holizna', 'CC0', 'https://freesound.org/people/holizna/sounds/629150'] },
    jazz: { file: 'bgm/jazz.mp3', native: true, loopStart: 0.02, loopEnd: 33.103,
      text: ['스무드 재즈', '기타와 베이스의 부드러운 재즈 연주', '재즈 기타 선율에 콘트라베이스와 브러시 드럼이 가볍게 스윙 리듬을 맞추는 스무드 재즈'],
      credit: ['Jazzy Vibes #36 - Loop - Smooth Jazz', 'Tri-Tachyon', 'CC BY 4.0', 'https://freesound.org/people/Tri-Tachyon/sounds/466478'] },
    lift: { file: 'bgm/lift.mp3', loopStart: 0.07, loopEnd: 48.065, xf: 1.5,
      text: ['희망찬 앰비언트', '드럼 박자가 이어지는 희망찬 앰비언트 음악', '넓게 퍼지는 신시사이저 위로 일정한 드럼 박자가 이어지며 희망차게 올라가는 앰비언트 음악'],
      credit: ['Overlook (uplifting ambient loop)', 'SondreDrakensson', 'CC0', 'https://freesound.org/people/SondreDrakensson/sounds/506495'] },
    warm: { file: 'bgm/warm.mp3', loopStart: 0.666, loopEnd: 52.635, xf: 3.0,
      text: ['피아노와 현악', '피아노와 현악기의 서정적인 연주', '피아노 선율에 현악기가 부드럽게 겹쳐지는 서정적이고 차분한 클래식풍 연주'],
      credit: ['Prélude', 'Ehma', 'CC BY 3.0', 'https://www.jamendo.com/track/1687390'] },
  };
  const STOP_TEXT = ['음악 멈춤', '음악이 잦아들며 멈춤', '음악이 서서히 잦아들다 멈춤'];
  // one tune per part of the talk; the demo video has its own sound, so the music steps aside there
  const SECTION = { cover: 'calm', problem: 'keys', evidence: 'keys', idea: 'lift', features: 'lofi', ai: 'lofi', demo: null,
    field: 'jazz', survey: 'jazz', plan: 'lift', timeline: 'calm', qna: 'calm', thanks: 'warm' };
  const ORDER = Object.keys(SECTION);
  const SFX_BUS = -9, BGM_BUS = -17;   // the clicks and tones stay audible over a quiet music bed

  // ------------------------------------------------------------------ loading: fetched after the page has loaded, decoded without
  // waiting for a press (an OfflineAudioContext decodes without the autoplay rule); effects first, then music in talk order.
  // Only the tunes of this slide and the slides on either side are decoded; tunes left behind are let go.
  const bufs = {}, packed = {}, decoding = {};
  let decoder = null, lastId = null, musicName = null;
  function decode(ab) {
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    decoder = decoder || new OAC(2, 1, 44100);
    return new Promise((res, rej) => { const p = decoder.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); });
  }
  const fetchFile = file => fetch(BASE + file + '?v=' + (VER[file] || '')).then(r => { if (!r.ok) throw new Error(file + ' ' + r.status); return r.arrayBuffer(); });
  function loadOne(key, file) {
    return fetchFile(file).then(decode).then(b => { bufs[key] = b; return b; }).catch(() => null);   // a missing file only means that sound stays silent
  }
  function decodeTrack(k) {
    if (bufs['bgm:' + k]) return Promise.resolve(bufs['bgm:' + k]);
    if (!packed[k]) return Promise.resolve(null);
    return decoding[k] || (decoding[k] = decode(packed[k].slice(0)).then(b => { delete decoding[k]; bufs['bgm:' + k] = b; return b; },
      () => { delete decoding[k]; return null; }));
  }
  function nearby(id) {
    const i = Math.max(0, ORDER.indexOf(id)), keep = new Set();
    [i, i + 1, i - 1].forEach(j => { const t = SECTION[ORDER[j]]; if (t) keep.add(t); });
    if (musicName) keep.add(musicName);
    return keep;
  }
  let decodeChain = Promise.resolve();
  function want(id) {
    const keep = nearby(id);
    Object.keys(TRACKS).forEach(k => { if (!keep.has(k)) delete bufs['bgm:' + k]; });
    decodeChain = decodeChain.then(() => [...keep].reduce((p, k) => p.then(() => decodeTrack(k)), Promise.resolve()));
    return decodeChain;
  }
  let readyP = null;
  function loadAll() {
    if (readyP) return readyP;
    const fx = Object.keys(SFX).map(k => loadOne('sfx:' + k, SFX[k].file));
    const tunes = [...new Set(ORDER.map(id => SECTION[id]).filter(Boolean))];
    readyP = Promise.all(fx).then(() => tunes.reduce((p, k) => p.then(() => fetchFile(TRACKS[k].file)
      .then(ab => { packed[k] = ab; if (nearby(lastId).has(k)) return want(lastId); }, () => null)), Promise.resolve()));
    return readyP;
  }
  if (document.readyState === 'complete') setTimeout(loadAll, 300); else addEventListener('load', () => setTimeout(loadAll, 300));

  // ------------------------------------------------------------------ playback
  function makeGraph(c) {
    const g = { c };
    g.master = c.createGain(); g.master.gain.value = 1; g.master.connect(c.destination);
    g.sfx = c.createGain(); g.sfx.gain.value = dB(SFX_BUS); g.sfx.connect(g.master);
    g.bgm = c.createGain(); g.bgm.gain.value = dB(BGM_BUS); g.bgm.connect(g.master);
    return g;
  }
  let pending = [];   // effects scheduled for the slide on screen, cancelled when it changes
  // returns how long the effect lasts, or 0 when its file is not ready (then no caption either)
  function playSfx(g, key, t, rate = 1, trim = 0) {
    const b = bufs['sfx:' + key];
    if (!b) return 0;
    const s = g.c.createBufferSource(), a = g.c.createGain();
    s.buffer = b; s.playbackRate.value = rate; a.gain.value = dB((GAIN[key] || 0) + trim);
    s.connect(a); a.connect(g.sfx); s.start(t);
    pending.push({ s, t });
    return b.duration / rate;
  }
  const FADE_IN = 1.2, FLOOR = 0.01;
  function fadeIn(tr, t) {
    const p = tr.gain.gain;
    p.cancelScheduledValues(0); p.setValueAtTime(FLOOR, t); p.exponentialRampToValueAtTime(1, t + FADE_IN);
    tr.fade = [t, t + FADE_IN];
  }
  function gainAt(tr, t) {
    const [a, b] = tr.fade;
    return t <= a ? FLOOR : t >= b ? 1 : FLOOR * Math.pow(1 / FLOOR, (t - a) / (b - a));
  }
  function startTrack(g, name, t0) {
    const gain = g.c.createGain();
    gain.gain.value = 0;
    gain.connect(g.bgm);
    const tr = { name, def: TRACKS[name], gain, next: t0, offset: TRACKS[name].loopStart, sources: [], stopped: false, started: false };
    fadeIn(tr, t0);
    return tr;
  }
  function scheduleUntil(g, tr, until) {
    const d = tr.def, b = bufs['bgm:' + tr.name];
    if (!b || tr.stopped) return false;
    const c = g.c;
    if (!tr.started && tr.next < c.currentTime) {   // the file arrived after the slide began: fade in from here
      tr.next = c.currentTime + 0.05;
      fadeIn(tr, tr.next);
    }
    if (!tr.started) tr.wrapAt = tr.next + d.loopEnd - d.loopStart;
    if (d.native) {
      if (tr.started) return true;
      const s = c.createBufferSource();
      s.buffer = b; s.loop = true; s.loopStart = d.loopStart; s.loopEnd = d.loopEnd;
      s.connect(tr.gain); s.start(tr.next, d.loopStart);
      tr.sources.push(s); tr.started = true;
      return true;
    }
    while (tr.next < until) {
      const s = c.createBufferSource(), e = c.createGain(), t = tr.next, len = d.loopEnd - tr.offset;
      s.buffer = b; s.connect(e); e.connect(tr.gain);
      e.gain.value = 0;
      e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(1, t + 0.03);
      e.gain.setValueAtTime(1, t + len); e.gain.linearRampToValueAtTime(0, t + len + d.xf);
      s.start(t, tr.offset); s.stop(t + len + d.xf + 0.05);
      tr.sources.push(s);
      s.onended = () => { const i = tr.sources.indexOf(s); if (i >= 0) tr.sources.splice(i, 1); };
      tr.next = t + len; tr.offset = d.loopStart; tr.started = true;
    }
    return true;
  }
  function fadeOutAt(tr, t, fade) {
    tr.stopped = true;
    const p = tr.gain.gain;
    const v = gainAt(tr, t);
    p.cancelScheduledValues(t);
    p.setValueAtTime(v, t);
    p.exponentialRampToValueAtTime(Math.min(FLOOR, v), t + fade);
    p.linearRampToValueAtTime(0, t + fade + 0.05);
    tr.sources.forEach(s => { try { s.stop(t + fade + 0.1); } catch (e) { /* already stopping */ } });
  }

  // ------------------------------------------------------------------ live engine
  let g = null, track = null, lastSfx = null;
  function audio() {
    if (!g) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { g = makeGraph(new AC()); } catch (e) { return null; }
      loadAll();
      setInterval(pump, 200);
    }
    if (g.c.state === 'suspended') g.c.resume();
    return g;
  }
  function pump() {
    if (!g || !track) return;
    const was = track.started;
    scheduleUntil(g, track, g.c.currentTime + 1.5);
    if (!was && track.started && track.onStart) { track.onStart(); track.onStart = null; }
    if (track.started && !track.wrapped && g.c.currentTime >= track.wrapAt) { track.wrapped = true; show(lines.music, 'cont', 1500); }
  }
  function setMusic(name, onStart) {
    if (!state.bgmOn) name = null;
    if (name === musicName) return musicName ? 'same' : null;
    const a = audio();
    if (!a) return null;
    const now = a.c.currentTime, prev = musicName;
    if (track) { fadeOutAt(track, now, name ? 1.0 : 2.2); track = null; }
    musicName = name;
    if (name) { track = startTrack(a, name, now + (prev ? 0.3 : 0.05)); track.onStart = onStart; pump(); return 'new'; }
    return prev ? 'stop' : null;
  }

  // ------------------------------------------------------------------ captions
  const cc = document.createElement('div');
  cc.className = 'cc'; cc.setAttribute('aria-hidden', 'true');
  cc.innerHTML = '<p class="cc-line cc-music"><span class="cc-k">음악</span><span class="cc-t"></span></p>'
    + '<p class="cc-line cc-sfx"><span class="cc-k">효과음</span><span class="cc-t"></span></p>';
  const toast = document.createElement('p');
  toast.className = 'cc-toast'; toast.setAttribute('role', 'status');
  document.body.append(cc, toast);
  const lines = {
    music: { kind: 'music', el: cc.children[0], src: null, timer: 0, wait: 0 },
    sfx: { kind: 'sfx', el: cc.children[1], src: null, timer: 0, wait: 0 },
  };
  function text(line) {
    const s = line.src;
    if (line.kind === 'music') return s === 'cont' ? '♬♬' : '♬ ' + s[state.depth] + ' ♬';
    return '♪ ' + s[state.depth] + ' ♪';
  }
  function hide(line) {
    clearTimeout(line.timer);
    if (!line.el.classList.contains('on')) return;
    line.el.classList.add('leave');
    line.timer = setTimeout(() => line.el.classList.remove('on', 'leave'), 200);
  }
  const waits = [];   // captions timed to effects later in the slide, cleared when the slide changes
  function show(line, src, ms, delay) {
    if (!(line.kind === 'music' ? state.capMusic : state.capSfx)) return;
    clearTimeout(line.wait);
    line.wait = setTimeout(() => {
      clearTimeout(line.timer);
      line.src = src;
      const t = text(line);
      line.el.lastChild.textContent = t;
      line.el.classList.remove('on', 'leave');
      void line.el.offsetWidth;            // restart the arrival so every new caption is noticed
      line.el.classList.add('on');
      line.timer = setTimeout(() => hide(line), Math.max(ms, 1000 + t.length * 85));
    }, delay || 0);
  }
  const showTune = () => { if (musicName) show(lines.music, TRACKS[musicName].text, 3200, 250); };
  let toastTimer = 0;
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('on'), 1500);
  }

  // drag the captions anywhere, as in the extension; double-click resets
  let off = (() => { try { return JSON.parse(store.get('cc-pos', '[0,0]')); } catch (e) { return [0, 0]; } })();
  function place() { cc.style.transform = 'translate(calc(-50% + ' + (off[0] * innerWidth) + 'px), ' + (off[1] * innerHeight) + 'px)'; }
  place();
  addEventListener('resize', place);
  let drag = null;
  cc.addEventListener('pointerdown', e => {
    if (!e.target.closest('.cc-line')) return;
    e.preventDefault(); e.stopPropagation();
    drag = { x: e.clientX, y: e.clientY, o: off.slice() };
    cc.setPointerCapture(e.pointerId); cc.classList.add('drag');
    Object.values(lines).forEach(l => { if (l.el.classList.contains('on')) clearTimeout(l.timer); });
  });
  cc.addEventListener('pointermove', e => {
    if (!drag) return;
    off = [Math.max(-0.45, Math.min(0.45, drag.o[0] + (e.clientX - drag.x) / innerWidth)),
      Math.max(-0.88, Math.min(0, drag.o[1] + (e.clientY - drag.y) / innerHeight))];
    place();
  });
  const endDrag = () => {
    if (!drag) return;
    drag = null; cc.classList.remove('drag');
    store.set('cc-pos', JSON.stringify(off));
    Object.values(lines).forEach(l => { if (l.el.classList.contains('on')) l.timer = setTimeout(() => hide(l), 1200); });
  };
  cc.addEventListener('pointerup', endDrag);
  cc.addEventListener('pointercancel', endDrag);
  cc.addEventListener('dblclick', e => { e.stopPropagation(); off = [0, 0]; place(); store.set('cc-pos', '[0,0]'); say('자막 위치를 처음 자리로 돌렸습니다'); });
  cc.addEventListener('click', e => e.stopPropagation());

  // ------------------------------------------------------------------ credits panel (CC BY asks for the credit to travel with the sound)
  const panel = document.createElement('aside');
  panel.className = 'credits'; panel.id = 'credits'; panel.hidden = true; panel.setAttribute('aria-label', '음원 출처');
  const licUrl = lic => lic === 'CC0' ? 'https://creativecommons.org/publicdomain/zero/1.0/'
    : 'https://creativecommons.org/licenses/by/' + lic.split(' ')[2] + '/';
  const row = (kind, [title, who, lic, url]) => {
    const a = document.createElement('li');
    a.innerHTML = '<span class="ck"></span> <a target="_blank" rel="noopener"></a> · <span class="cw"></span> · <a class="cl" target="_blank" rel="noopener"></a>';
    a.children[0].textContent = kind; a.children[1].textContent = title; a.children[1].href = url;
    a.children[2].textContent = who; a.children[3].textContent = lic; a.children[3].href = licUrl(lic);
    return a;
  };
  panel.innerHTML = '<h2>음원 출처</h2><p>Freesound, Kenney, Jamendo에 CC0·CC BY로 공개된 녹음입니다. 발표에 맞게 길이를 자르고 음량을 맞췄습니다.</p><ul></ul>';
  const ul = panel.querySelector('ul');
  Object.keys(TRACKS).forEach(k => ul.append(row('음악 · ' + TRACKS[k].text[0], TRACKS[k].credit)));
  Object.keys(SFX).forEach(k => ul.append(row('효과음 · ' + SFX[k].text[0], SFX[k].credit)));
  panel.addEventListener('click', e => e.stopPropagation());
  document.body.append(panel);

  // ------------------------------------------------------------------ controls
  const hud = document.querySelector('.hud');
  const full = document.getElementById('full');
  function button(label, title, onClick, cls) {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = label; b.title = title; b.setAttribute('aria-label', title);
    if (cls) b.className = cls;
    b.addEventListener('click', e => { e.stopPropagation(); onClick(); });
    hud.insertBefore(b, full);
    return b;
  }
  const bSfx = button('♪', '효과음 소리 켜기·끄기 (M)', () => toggleSfx());
  const bBgm = button('♬', '배경음악 켜기·끄기 (B)', () => toggleBgm());
  const bDepth = button('', '자막 정보의 깊이 바꾸기 (1·2·3)', () => setDepth((state.depth + 1) % 3), 'txt');
  const bCredit = button('출처', '음원 출처 보기', () => toggleCredits(), 'txt');
  bCredit.setAttribute('aria-controls', 'credits'); bCredit.setAttribute('aria-expanded', 'false');
  function toggleCredits(force) {
    panel.hidden = force === undefined ? !panel.hidden : !force;
    bCredit.setAttribute('aria-expanded', String(!panel.hidden));
    document.body.classList.toggle('credits-open', !panel.hidden);
  }
  function sync() {
    bSfx.setAttribute('aria-pressed', String(state.sfxOn));
    bBgm.setAttribute('aria-pressed', String(state.bgmOn));
    bDepth.textContent = DEPTHS[state.depth];
  }
  sync();
  function stopPending() {
    if (g) { const now = g.c.currentTime; pending.forEach(p => { if (p.t > now + 0.01) { try { p.s.stop(); } catch (e) { /* done */ } } }); }
    pending = [];
    waits.splice(0).forEach(clearTimeout);
  }
  function toggleSfx() {
    state.sfxOn = !state.sfxOn; store.set('sfx', state.sfxOn ? 'on' : 'off'); sync();
    if (!state.sfxOn) { stopPending(); hide(lines.sfx); }
    say('효과음 소리 ' + (state.sfxOn ? '켬' : '끔'));
  }
  function toggleBgm() {
    const here = lastId && lastId in SECTION ? SECTION[lastId] : null;
    // music is on but has not started yet (browsers wait for the first press): B starts it instead of switching it off
    if (state.bgmOn && here && !musicName) {
      if (setMusic(here, showTune) === 'new') say('배경음악 시작');
      return;
    }
    state.bgmOn = !state.bgmOn; store.set('bgm', state.bgmOn ? 'on' : 'off'); sync();
    say('배경음악 ' + (state.bgmOn ? '켬' : '끔'));
    setMusic(here, showTune);
    if (!state.bgmOn) hide(lines.music);
  }
  function setDepth(d) {
    state.depth = d; store.set('depth', String(d)); sync();
    say('정보의 깊이 · ' + DEPTHS[d]);
    if (musicName && track && track.started) show(lines.music, TRACKS[musicName].text, 2400);
    if (lastSfx) show(lines.sfx, lastSfx, 2400);
  }
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey) return;
    const k = e.key.toLowerCase(), code = e.code;
    if (e.altKey && (code === 'Digit2' || code === 'Digit3')) {
      e.preventDefault();
      if (code === 'Digit2') { state.capSfx = !state.capSfx; store.set('cap-sfx', state.capSfx ? 'on' : 'off'); if (!state.capSfx) hide(lines.sfx); say('효과음 자막 ' + (state.capSfx ? '켬' : '끔')); }
      else { state.capMusic = !state.capMusic; store.set('cap-music', state.capMusic ? 'on' : 'off'); if (!state.capMusic) hide(lines.music); say('음악 자막 ' + (state.capMusic ? '켬' : '끔')); }
      return;
    }
    if (e.altKey) return;
    if (k === 'escape' && !panel.hidden) { toggleCredits(false); return; }
    if (k === 'm') { e.preventDefault(); audio(); toggleSfx(); }
    else if (k === 'b') { e.preventDefault(); toggleBgm(); }
    else if (k === '1' || k === '2' || k === '3') { e.preventDefault(); setDepth(+k - 1); }
  });
  // browsers only let a page make sound after a press: open the audio on the first one
  ['pointerdown', 'keydown', 'touchstart'].forEach(t => addEventListener(t, () => audio(), { capture: true, passive: true }));

  // ------------------------------------------------------------------ called by the deck on every slide change
  // frame: the slide's element; its [data-sfx][data-at] marks the effects timed to its arrival motion
  function slide(frame, id, prevId, user, back, reduce) {
    lastId = id;
    want(id);
    stopPending();
    if (!user) return;                    // page load or a link: stay quiet until someone presses something
    const a = audio();
    const m = setMusic(id in SECTION ? SECTION[id] : null, showTune);
    if (m === 'same' && track && track.started) show(lines.music, 'cont', 1500);
    else if (m === 'stop') show(lines.music, STOP_TEXT, 2600);
    if (!state.sfxOn || !a || !prevId) return;
    const t0 = a.c.currentTime + 0.02;
    let shownAt = -1;
    const cue = (key, at, rate, trim) => {
      const dur = playSfx(a, key, t0 + at, rate, trim);
      // a caption that would replace the last one within 0.6 s is dropped, so captions never flicker;
      // the bell and the closing chime always get theirs
      if (!dur || (key === 'tap' && at - shownAt < 0.6)) return;
      shownAt = at;
      waits.push(setTimeout(() => { lastSfx = SFX[key].text; show(lines.sfx, lastSfx, Math.max(1500, Math.min(dur, 3) * 1000 + 1000)); }, at * 1000));
    };
    cue('move', 0, back ? 0.94 : 1, back ? -1 : 0);   // 마우스 딸깍(뒤로 가면 살짝 낮게)
    const cues = [...frame.querySelectorAll('[data-sfx]')].map(el => [el.dataset.sfx, reduce ? 0.05 : parseFloat(el.dataset.at) || 0])
      .sort((x, y) => x[1] - y[1]);
    const last = {};   // the same sound twice within 0.09 s plays once
    cues.forEach(([k, at]) => { if (k in last && at - last[k] < 0.09) return; cue(k, at); last[k] = at; });
  }

  window.DeckSound = { slide, test: { bufs, SFX, TRACKS, SECTION, state, lines } };
})();
