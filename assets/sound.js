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
  const FREE = {"cell":20,"cols":96,"rows":54,"masks":{"0":"00000000000000000000000000000000000000000000000007ffffffff800000000fffe007ffffffff800000000fffe007ffffffff800000000fffe007ffffffff800000000fffe003c00000000000000000000000000000000000000000000000000000000000000fffffe000ee0000000000000fffffe007fffffffe0000000fffffe007fffffffe0000000fffffe007fffffffe0000000fffffe007ffffffff8780000fffffe003fef3ffffff807fffffffe003fffbfeffffc07fffffffe003fffffeffffc07fffffffe007fffffeffffc07ffffff80007fffffeffffc07ffffffc0007ffffffffff803ffffffe0007ffffffffff80007ffffe0003ffffffffff8000ffffff0003fffe1ee7878000ffffff0007ffc3ff87878000ffffff0007fffffff8000001ffffff8007fffffffc000003ffffffc007fffffffc000003ffffffc007fffffffc000003ffffffc007fffffffc000003ffffffc007fffffffc000003ffffffc00000000000000003ffffffc007ffffffffff0003ffffffc007ffffffffff0001ffffffc007ffffffffff0001ffffff8007ffffffffff00007fffff0007ffffffffff00000ffff00007ffffffffc000000ffff00007ffffffffc000000ffff00007ffffff87c000000ffff00007ffffff800000000ffff00007ffffff800000000ffff00007ffffff800000000ffff00007ffffff800000000ffff00007ffffff8000000007ffe00003ffffff0000000003ffc000000000000000000003ffc00007ffbff7ffdfffe00000000007ffffffffdfffe00000000007ffffffffdfffe00000000007ffffffffdfffe00000000007ffbfe7ffdfffe000000000000000000000000000000000000000000000000000000000000000000000000000000000","1":"00000000000000000000000000000000000000000000000001fff700001f80000000000007ffffffffffc00000000fe007ffffffffffc00000001fe007ffffffffffc00000001fe007ffffffffffc00000001fe007ffffffffff800000001fe001fcff00001f80000000000003fffffffffffc000000000007fffffffffffc000000000007fffffffffffc000000000007fffffffffffc000000000007fffffffffffc000000000007fffffffffe00000000000007fffffffffe00000000000007fffffffffe00000000000007ffffffffff7ffff000000007ffffffffff7ffff000000007ffffffffff7ffff000000007fffe0000077ffff000000007fffe0000077ffffe00000007fffe0000077ffffe00000007fff80000077fffff80000007fff80000077fffff80000007fff80000077fffff80000007fff00000077fffff80000007fff00000077fffc000000007fff00000077ffff800000007fff00000077ffff800000007ffff0000077ffff800000007ffff0000077ffff800000007ffffffffe77ffe0000000007ffffffffe77ffff000000007ffffffffe77ffff000000007ffffffffe77ffff000000007ffffffffe77ffff800000007ffffffffe77ffff800000007fffffff0077ffff800000007fffffff0077ffff800000007ffffffffff7ffff000000007ffffffffff7ffff000000007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffff0000000000000000e007ffff0000000000000000e007ffff0000000000000000e0000000000000000000000000","2":"00000000000000000000000000000000000000000000000007ffffe1c00000000000000007ffffffc000000000000fe007ffffffc000000000001fe007ffffffc000000000001fe007ffffffc000000000001fe007ffffffc000000000001fe007fffffff9fff0000000000007fffffffffff0000000000007fffffffffff0000000000007fffffffffff0000000000007ffffc01fffffffffffffe007ffffc01fffffffffffffe007ffffc01fffffffffffffe007ffffc01fffffff800000e007ffffc01fffffff800000e007ffff801fffffff800000e007ffffe01ffffffffc0000e007ffffe01ffffffffc0000e007ffffffffffffffff8000e007ffffffffffffffffc000e007ffffffffffffffffc000e007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffc01fffffffffffffe007ffffc01fffffffffffffe007ffffc01ffffff0000000e007ffffc01ffffff0000000e007ffffc01ffffff0000000e007ffffe01ffffffffff800e007fffffc1ffffffffff800e007fffffc1ffffffffff800e007fffffc3ffffffffff800e007ffffffffffffffff8000e007ffffffffffffffffffffe007fffffffbffffffffffffe007ffffe003ffffffffffffe007fc0000000000000000000007fc0000000000000000000007fc0000000000000000000007fc00007800000f0000000007ffffffffffffff0000000007fffffffffffffffff0000007fffffffffffffffff0000007fffc007ffffe0ffffff00007fffc007ffffe0ffffff00007fffc007ffffe0ffffff00007fffc007ffffe0ffffff00007ffff0000000000000000e007ffff0000000000000000e007ffff0000000000000000e007ffff0000000000000000e0000000000000000000000000","3":"000000000000000000000000000000000000000000000000003ffff7e00000000000000003ffffffff8000000001ffe007ffffffffc000000003ffe007ffffffffc000000003ffe007ffffffffc000000003ffe007ffffffffc000000003ffe0003fbff7e00000000000000007fffffffffffffffc00000007fffffffffffffffc00000007fffffffffffffffc00000007ffffffffffffffffff000007ffffffffffffffffff000007fffffffffffffffffff00007ffffffffffe1fffffff80007ffffffffffe1fffffff80007ffffffffffe1fffffff80007ffffffffffe0000000000007ffffffffffffffffe0000007ffffffffffffffffe0000007ffffffffffffffffe0000007fffffffffffffffffff80007fffffffffffffffffff80007ffffffffffffffffffff8007ffffffffffe1ffffffff8007ffffffffffe1ffffffff8007ffffffffffe1ffffffff8007ffffffffffe0000000000007fffffffffffffffc00000007fffffffffffffffc00000007fffffffffffffffc00000007ffffffffffffffffff000007ffffffffffffffffff000007ffffffffffffffffff000007ffffffffffe1ffffff000007ffffffffffe1fffffe000007ffffffffffe1fffffe000007ffffffffffe0000000000007fffff8000000000000000007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffff0000000000000000e007ffff0000000000000000e007ffff0000000000000000e0000000000000000000000000","4":"00000000000000000000000000000000000000000000000003ffe000000000000000000007fff8000000000000007fe007fff8000000000000007fe007fff8000000000000007fe007fff8000000000000007fe003fff8000000000000007fe001fff000000000000000000007fffffffffffffffffe000007fffffffffffffffffe000007ffffffffffffffffffffc007ffffffffffffffffffffc007ffffffffffffffffffffc007ffffffffffffffffffffc007ffffffffffffff0000000007fffffffffffffffff8000007fffffffffffffffff8000007ffffffffffffffffffff8007ffffffffffffffffffff8007ffffffffffffffffffff8007ffffffffffffffffffff8007ffffffffffffc1fff0000007fffffffffffffffff0000007fffffffffffffffff0000007fffffffffffffffffffe0007fffffffffffffffffffe0007fffffffffffffffffffe0007fffffffffffffffffffe0007fffffffffffffffff8000007fffffffffffffffff8000007fffffffffffffffff8000007ffffffffffffffffffff8007ffffffffffffffffffff8007ffffffffffffffffffff8007ffffffffffffffffffff8007ffffffffffffffffff000007ffffffffffffffffff000007ffffffffffffffffffffc007ffffffffffffbfffffffc007fffffffff0003fffffffc007ffffffffffffffffffffc007ffffffffffffff0e00000007fffffffffffffffff0000007fffffffffffffffff0000007ffffffffffffffffffff8007ffffffffffffffffffff8007ffffffffffffffffffff8007ffffffffffffffffffff8007ffffffffffffc0000000e007ffff0000000000000000e007ffff0000000000000000e007ffff0000000000000000e0000000000000000000000000","5":"000000000000000000000000000000000000000000000000003fbf80000000000000000007ffff800000000000007fe007ffff800000000000007fe007ffff800000000000007fe007ffff800000000000007fe007ffff800000000000007fe0003ffb80000000000000000007fffffff00000000fffffe007fffffff00000000fffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffbeffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffff80000fffffe007ffffffffff80000fffffe007ffffffffff80000fffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007fffbffbffffff07fffffe007fffbffbffffff07fffffe007fffbffbffffffc7fffffe007fffffffffffffc7fffffe007fffffffffffffc7fffffe007fffffffffffff87fffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffe000000000000000000007ffe000000000000000000007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffff0000000000000000e007ffff0000000000000000e007ffff0000000000000000e0000000000000000000000000","6":"00000000000000000000000000000000000000000000000001fff800000000000000000003fff8000000000000007fe007fff80000000000ffffffe007fff80000000000ffffffe007fff80000000000ffffffe007fff80000000000ffffffe001e7f000000000000000000007ffffffffffffffffdf000007ffffffffffffffffdfe00007ffffffffffffffffdfe00007ffffffffffffffffdfe00007ffffffffffffffffdff80007ffffffffffffffffdff80007ffffffffffffffffdff80007ffffffffffffffffdff80007ffffffffffffffffdffe0007ffffffffffffffffdffe0007ffffffffffffffffdffe0007ffffffffffffffffdffe0007ffffffffffffffffdffc0007ffffffffffffffffdffc0007ffffffffffffffffdffc0007ffffffffffffffffdffc0007ffffffffffffffffdfffe007ffffffffffffffffdfffe007ffffffffffffffffdfffe007ffffffffffffffffdfffe007ffffffffffffffffdffc0007ffffffffffffffffdffc0007ffffffffffffffffdffc0007ffffffffffffffffdffe0007ffffffffffffffffdffe0007ffffffffffffffffdffe0007ffffffffffffffffdffe0007ffffffffffffffffdffe0007ffffffffffffffffdffe0007ffffffffffffffffdffe0007ffffffffffffffffdffe0007ffffffffffffffffdffc0007ffffffffffffffffdffc0007ffffffffffffffffdffc0007ffffffffffffffffdffe0007ffffffffffffffffdffe0007ffffffffffffffffdffe0007ffffffffffffffffdffe0007ffffffffffffffffdffc0007ffffffffffffffffc0000007ffff0000000000000000e007ffff0000000000000000e007ffff0000000000000000e007ffff0000000000000000e0000000000000000000000000","7":"000000000000000000000000000000000000000000000000003e3fffc00000000000000007fffffff800000000000fe007fffffff800000000001fe007fffffff800000000001fe007fffffff800000000001fe007fffffff800000000001fe0007e3e7ff00000000000000007fffffffe03fffffff0000007fffffffe03fffffff0000007fffffffff3fffffff8000007fffffffff3fffffff8000007fffffffff3fffffff8000007fffffffff3fffffff8000007fffffffc01ffffffff000007fffffffe03ffffffff000007fffffffe03ffffffff000007ffffffffffffffffff000007ffffffffffffffffff000007ffffffffffffffff00000007fffffffffffffffe00000007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffff0000000000000000e007ffff0000000000000000e007ffff0000000000000000e0000000000000000000000000","8":"00000000000000000000000000000000000000000000000001e0f7cffc0000000000000007ffffffff80000000000fe007ffffffff80000000001fe007ffffffff80000000001fe007ffffffff80000000001fe007ffffffff80000000001fe0003cf7cffc0000000000000007fffffffffffffc0000000007fffffffffffffc0000000007fffffffffffffc0000000007ffffffffffffffffffc00007fffffc1fffffffffffc00007fffffc1ffffffffffffe0007fffffc1ffffffffffffe0007fffffc1ffffffffffffe0007fffffc001ffffffffffe0007fffffffffffffffffff00007fffffffffffffffffff80007fffffffffffffffffff80007fffffffffffffffffff80007fffffc001ffffffffff80007fffffc3fffffffffffe00007fffffc3fffffffffffff8007fffffc3fffffffffffff8007fffffc3fffffffffffff8007ffffffffffffffffffff8007fffffffffffff80000000007fffffffffffff80000000007fffffffffffff80000000007fffffc000000000000000007ff0000000000000000000007ff8000000000000000000007ffffffffffffffffffffc007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007fffc00fffffe0ffffe00e007fffc00fffffe0ffffe00e007fffff0fffffffffffff8e007fffff0fffffffffffff8e007fffffffffffffffffffce007fffffffffffffffffffee007fffffffffffffffffffee007fffffffffffffffffffee007ff8001f000000f800000e007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffff0000000000000000e007ffff0000000000000000e007ffff0000000000000000e0000000000000000000000000","9":"00000000000000000000000000000000000000000000000003ffffff0efe00000000000007fffffffffe000000007fe007fffffffffe000000007fe007fffffffffe000000007fe007fffffffffe000000007fe007fffffffffe000000007fe00079e1ff00fe00000000000007fff800000000007fffffe007fff800000000007fffffe007fff800000000007fffffe007fff800000000007fffffe007fffffffffffc007fffffe003fffffffffffc007fffffe0003ffffffffffc007fffffe0003ffffffffffc007fffffe0003ffffffff800007fffffe003c000000e0000007fffffe007ffe000000000007fffffe007ffe000000000007fffffe007ffe000000000007fffffe007ffffffffff80007fffffe007ffffffffff80007fffffe003ffffffffff80007fffffe0003fffffffff80007fffffe0003ffffffff380007fffffe0003ffffffff000007fffffe003c00000000000007fffffe007ffff00000000007fffffe007ffff00000000007fffffe007ffff00000000007fffffe007ffffffffe000007fffffe007ffffffffe000007fffffe0003ffffffff000007fffffe0003ffffffff000007fffffe0003ffffffff000007fffffe0003ffffffff000007fffffe000000000000000007fffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffff0000000000000001e007ffff0000000000000001e007ffff0000000000000001e0000000000000000000000000","10":"00000000000000000000000000000000000000000000000001fff87e000000000000000007fffffe0000000000000fe007fffffe00000000001fffe007fffffe00000000001fffe007fffffe00000000001fffe007fffffe00000000001fffe001fffe7e000000000000000007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007fc0fe07f01f80fe07fe0e007fc0fe07f01f80fe07fe0e007fc0fe07f01f80fe07fe0e007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffff7fffffffe07fffe007ffffff7fffffffe07fffe007ffffff7fffffffffffffe007ff8ffe7ffdf80fffffe0e007ff8ffe7ffdf80fffffe0e007ff8ffe7ffdf80fffffe0e007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007fc0fe07ff9f80fc07f00e007fc0fe07ff9f80fc07f00e007fc0fe07ff9f80fc07f00e007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007f80ff87ff1fffffc7fe0e007f80ff87ff1fffffc7fe0e007ffcfffffffffffff7ffce007ffcfffffffffffff7ffce007ffcfffffffffffff7ffce007ffcfffffffffffff7ffce007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe000000000000000000000000007ffff0000000000000001e007ffff0000000000000001e007ffff0000000000000001e007ffff0000000000000001e0000000000000000000000000","11":"00000000000000000000000000000000000000000000000001ffff00000000000000000007ffffe00000000000000fe007ffffe00000000000001fe007ffffe00000000000001fe007ffffe00000000000001fe003ffffe00000000000001fe003ffffffffffffffffffffc007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007fffc01ffffe00fffe000e007fffc00ffffe00fffe000e007fffc00ffffe00fffe000e007fffffeffffffefffffffe007fffffeffffffefffffffe007ffffffffffffefffffffe007ffffffffffffefffffffe007fffffff7ffffef7fff00e007fffffff7ffffef7fff00e007000000f1c0000f000000e007fffffcf7ffff8f7fffffe007fffffcffffff8fffffffe007ffffffffffff8fffffffe007ffffffffffff8fffffffe007fffffff7ffff0f7fffffe007fffffff7ffffcf7ffff0e007fffffff7ffffcf7ffff0e007ffc000f7ffffcf7f8000e007ffc000f7ffffcf7f8000e007000000f000000f000000e007fffffefffffffffffffce007fffffefffffffffffffce007fffffffffffffffffffce007fffffffffffffffffffee007fffffff7ffffcf7ffffee007fffffff7ffffcf7ffffee007000000f7f8000f000000e007000000f7f8000f000000e007000000f000000f000000e007fffffcffffffeffffff8e007fffffcffffffeffffff8e007ffffffffffffeffffff8e007ffffffffffffeffffff8e007fffffff7fffe0f7fffe0e007fffffffffffe1fffffe0e007ffffffffffffffffffffe007ffffffffffffffffffffe007ffffffffffffffffffffe007ffff0000000000000001e007ffff0000000000000001e007ffff0000000000000001e0000000000000000000000000","12":"00000000000000000000000000000000000000000000000007ffffffff800000000fffe007ffffffff800000000fffe007ffffffff800000000fffe007ffffffff800000000fffe003c0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001fffe00000000000000000001fffe00000000000000000001fffe00000000000000000001fffe0000000000000000003ffffe0003c3dfe1e1e00000ffff00007fdffffdffe00001ffff80007ffffffdffe00001ffff80007ffffffdfff00003ffffc0007ffffffdfff00007ffffe0007ffffffffff00007ffffe0007ffffffffff0000ffffff0007fffffffffe0000ffffff0003fffffffffe0000ffffff0003ffbffe1e1e0001ffffff8003fc3ffe1e1e0003ffffffc00000000000000003ffffffc007ffffff00000003ffffffc007ffffff00000003ffffffc007ffffff00000003ffffffc007ffffff00000003ffffffc000ee000000000003ffffffc00000000000000001ffffffc007ff8ffb80000001ffffff8007fffffff00000007fffff0007fffffff00000000ffff00007fffffffe0000000ffff00007fffffffe0000000ffff00007fffffffe0000000ffff00007fffffffe0000000ffff00003ff0f8f1c0000000ffff00000000000000000000ffff00000000000000000000ffff000000000000000000007ffe000000000000000000003ffc000000000000000000003ffc00007ffbff7ffdfffe00000000007ffffffffdfffe00000000007ffffffffdfffe00000000007ffffffffdfffe00000000007ffbfe7ffdfffe000000000000000000000000000000000000000000000000000000000000000000000000000000000"}};   // 장마다 20px 칸의 내용 지도(1 = 내용 있음), web_free.py가 웹 렌더에서 만든다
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
    line.timer = setTimeout(() => { line.el.classList.remove('on', 'leave'); line.placed = false; line.prev = null; }, 200);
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
      line.prev = line.placed && !manual ? line.at : null;   // words change in place: keep the same spot if it still fits
      line.placed = false;
      line.el.classList.remove('on', 'leave');
      line.el.style.visibility = 'hidden';
      line.el.classList.add('on');           // measured and placed while hidden, so it never shows anywhere else first
      layout();
      line.el.classList.remove('on');
      void line.el.offsetWidth;            // restart the arrival so every new caption is noticed
      line.el.style.visibility = '';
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

  // ------------------------------------------------------------------ where the captions sit
  // Auto: on every change the captions move to empty space on the slide, never over its text or pictures.
  // Both lines go together (music above effects) where a spot is big enough; otherwise each line takes the
  // nearest empty spot of its own, the effects line as close under the music line as the slide allows.
  // Dragging pins them where they are dropped (as in the extension); double-click goes back to auto.
  let curIdx = 0, manual = (() => { try { return JSON.parse(store.get('cc-pin', 'null')); } catch (e) { return null; } })();
  const grids = {};
  function grid(i) {      // summed-area table of the slide's content map, for O(1) overlap counts
    if (grids[i]) return grids[i];
    const C = FREE.cols, R = FREE.rows, hex = FREE.masks[String(i)] || '';
    const sat = new Int32Array((C + 1) * (R + 1));
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      const k = r * C + c, bit = (parseInt(hex[k >> 2] || '0', 16) >> (3 - (k & 3))) & 1;
      sat[(r + 1) * (C + 1) + c + 1] = bit + sat[r * (C + 1) + c + 1] + sat[(r + 1) * (C + 1) + c] - sat[r * (C + 1) + c];
    }
    return (grids[i] = sat);
  }
  const view = () => { const s = Math.min(innerWidth / 1920, innerHeight / 1080); return { s, ox: (innerWidth - 1920 * s) / 2, oy: (innerHeight - 1080 * s) / 2 }; };
  function overlap(sat, x, y, w, h, extra) {   // stage px rectangle → how many content cells it covers
    const C = FREE.cols, R = FREE.rows, z = FREE.cell;
    const c0 = Math.max(0, Math.floor(x / z)), r0 = Math.max(0, Math.floor(y / z));
    const c1 = Math.min(C, Math.ceil((x + w) / z)), r1 = Math.min(R, Math.ceil((y + h) / z));
    let n = c1 > c0 && r1 > r0 ? sat[r1 * (C + 1) + c1] - sat[r0 * (C + 1) + c1] - sat[r1 * (C + 1) + c0] + sat[r0 * (C + 1) + c0] : 0;
    extra.forEach(e => { const ix = Math.min(x + w, e.x + e.w) - Math.max(x, e.x), iy = Math.min(y + h, e.y + e.h) - Math.max(y, e.y); if (ix > 0 && iy > 0) n += Math.ceil(ix / z) * Math.ceil(iy / z); });
    return n;
  }
  // best top-left for a w×h box: no overlap first, then closest to the target (the box's bottom centre),
  // then closest to where it was, so captions do not jump around within a slide
  function find(sat, w, h, tx, ty, extra, prev) {
    let best = null, bs = Infinity;
    for (let y = 8; y + h <= 1072; y += 10) for (let x = 8; x + w <= 1912; x += 10) {
      const n = overlap(sat, x, y, w, h, extra);
      const d = Math.hypot(x + w / 2 - tx, (y + h - ty) * 1.6) + (prev ? 0.5 * Math.hypot(x - prev.x, y - prev.y) : 0);
      const sc = n * 1e6 + d;
      if (sc < bs) { bs = sc; best = { x, y, n }; }
    }
    return best;
  }
  const visible = () => Object.values(lines).filter(l => l.el.classList.contains('on') && !l.el.classList.contains('leave'));
  function put(line, x, y) { line.el.style.translate = Math.round(x) + 'px ' + Math.round(y) + 'px'; }   // own property: the arrival animation uses transform and adds to it
  function layout(force) {
    const on = Object.values(lines).filter(l => l.el.classList.contains('on') && !l.el.classList.contains('leave'));
    if (!on.length) return;
    const v = view(), gapPx = 6 * v.s;
    const size = l => ({ w: l.el.offsetWidth, h: l.el.offsetHeight });
    const m = lines.music, x = lines.sfx;
    const order = [m, x].filter(l => on.includes(l));
    if (manual) {        // pinned: stacked, centred on the pinned point, bottom edge at it
      let y = manual[1] * innerHeight;
      [...order].reverse().forEach(l => { const z = size(l); y -= z.h; put(l, manual[0] * innerWidth - z.w / 2, y); y -= gapPx; l.placed = true; });
      return;
    }
    const fresh = order.filter(l => force || !l.placed);
    if (!fresh.length) return;
    const sat = grid(curIdx), hud = document.querySelector('.hud').getBoundingClientRect();
    const extra = [{ x: (hud.left - v.ox) / v.s - 8, y: (hud.top - v.oy) / v.s - 8, w: hud.width / v.s + 16, h: hud.height / v.s + 16 }];
    const st = l => { const z = size(l); return { w: z.w / v.s, h: z.h / v.s }; };
    const fits = (r, ex) => r.x >= 8 && r.y >= 8 && r.x + r.w <= 1912 && r.y + r.h <= 1072 && overlap(sat, r.x, r.y, r.w, r.h, ex) === 0;
    const set = (l, r) => { l.at = r; l.placed = true; put(l, v.ox + r.x * v.s, v.oy + r.y * v.s); };
    if (fresh.length === 2) {          // both new: one block, music above effects
      const a = st(m), b = st(x), W = Math.max(a.w, b.w), H = a.h + b.h + 6;
      const blk = find(sat, W, H, 960, 1060, extra, null);
      if (blk.n === 0) { set(m, { x: blk.x + (W - a.w) / 2, y: blk.y, w: a.w, h: a.h }); set(x, { x: blk.x + (W - b.w) / 2, y: blk.y + a.h + 6, w: b.w, h: b.h }); return; }
      const pm = find(sat, a.w, a.h, 960, 1060, extra, null); set(m, { x: pm.x, y: pm.y, w: a.w, h: a.h });
      const px = find(sat, b.w, b.h, pm.x + a.w / 2, pm.y + a.h + 6 + b.h, extra.concat([{ x: pm.x - 4, y: pm.y - 4, w: a.w + 8, h: a.h + 8 }]), null);
      set(x, { x: px.x, y: px.y, w: b.w, h: b.h }); return;
    }
    const l = fresh[0], z = st(l), o = l === m ? x : m, isM = l === m;
    const other = order.includes(o) && o.placed ? o.at : null;
    const ex = other ? extra.concat([{ x: other.x - 4, y: other.y - 4, w: other.w + 8, h: other.h + 8 }]) : extra;
    const tries = [];
    if (l.prev) tries.push({ x: l.prev.x + l.prev.w / 2 - z.w / 2, y: l.prev.y + (isM ? l.prev.h - z.h : 0) });   // same spot, new words
    if (other) tries.push({ x: other.x + other.w / 2 - z.w / 2, y: isM ? other.y - 6 - z.h : other.y + other.h + 6 });   // stacked on the line already shown
    for (const t of tries) { const r = { x: t.x, y: t.y, w: z.w, h: z.h }; if (fits(r, ex)) return set(l, r); }
    if (!other) {                      // alone: keep room for the other line, music on top, effects below
      const blk = find(sat, z.w, z.h * 2 + 6, 960, 1060, ex, null);
      if (blk.n === 0) return set(l, { x: blk.x, y: isM ? blk.y : blk.y + z.h + 6, w: z.w, h: z.h });
    }
    const tx = other ? other.x + other.w / 2 : 960, ty = other ? (isM ? other.y - 6 : other.y + other.h + 6 + z.h) : 1060;
    const p = find(sat, z.w, z.h, tx, ty, ex, null);
    set(l, { x: p.x, y: p.y, w: z.w, h: z.h });
  }
  addEventListener('resize', () => layout(true));
  let drag = null;
  cc.addEventListener('pointerdown', e => {
    const el = e.target.closest('.cc-line');
    if (!el) return;
    e.preventDefault(); e.stopPropagation();
    const r = el.getBoundingClientRect();
    drag = { x: e.clientX, y: e.clientY, p: manual ? manual.slice() : [(r.left + r.width / 2) / innerWidth, (visible().reduce((b, l) => Math.max(b, l.el.getBoundingClientRect().bottom), 0)) / innerHeight] };
    cc.setPointerCapture(e.pointerId); cc.classList.add('drag');
    Object.values(lines).forEach(l => { if (l.el.classList.contains('on')) clearTimeout(l.timer); });
  });
  cc.addEventListener('pointermove', e => {
    if (!drag) return;
    manual = [Math.max(0.05, Math.min(0.95, drag.p[0] + (e.clientX - drag.x) / innerWidth)), Math.max(0.12, Math.min(1, drag.p[1] + (e.clientY - drag.y) / innerHeight))];
    layout();
  });
  const endDrag = () => {
    if (!drag) return;
    drag = null; cc.classList.remove('drag');
    store.set('cc-pin', JSON.stringify(manual));
    Object.values(lines).forEach(l => { if (l.el.classList.contains('on')) l.timer = setTimeout(() => hide(l), 1200); });
  };
  cc.addEventListener('pointerup', endDrag);
  cc.addEventListener('pointercancel', endDrag);
  cc.addEventListener('dblclick', e => { e.stopPropagation(); manual = null; store.set('cc-pin', 'null'); layout(true); say('자막이 다시 빈 자리에 뜹니다'); });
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
    curIdx = +frame.dataset.i || 0;
    Object.values(lines).forEach(l => { l.at = null; l.prev = null; hide(l); });   // a new slide: captions start fresh in its own empty space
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

  window.DeckSound = { slide, test: { bufs, SFX, TRACKS, SECTION, state, lines, layout, grid, overlap, FREE, get curIdx() { return curIdx; } } };
})();
