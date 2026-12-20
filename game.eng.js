// GHOST MUSIC BOX — runs directly inside the Strudel REPL (strudel.cc)
// Load:  import('<url of this file>').then(g => g.open())
const URLS = {
  three: 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
  hands: 'https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/hands.js',
  font: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500;1,700&display=swap'
};
const loadScript = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.crossOrigin = 'anonymous'; s.onload = ok; s.onerror = () => no(new Error('Could not load ' + src)); document.head.appendChild(s); });
let api = globalThis.__hnmApi;
if (!api) {
  const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = URLS.font; document.head.appendChild(link);
  const style = document.createElement('style'); style.textContent = `#hnm{--ink:#f1efe8;--dim:#8f8c84;--line:rgba(241,239,232,.28)}
#hnm *{box-sizing:border-box;margin:0;padding:0}
#hnm{height:100%;background:#000;color:var(--ink);font-family:'Cormorant Garamond','Iowan Old Style',Georgia,serif;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:manipulation}
#hnm #gl{position:fixed;inset:0;width:100%;height:100%;display:block}
#hnm .hidden{display:none!important}
#hnm button{font:inherit;color:var(--ink);background:transparent;border:1px solid var(--ink);padding:.7em 1.5em;font-size:1.25rem;letter-spacing:.04em;cursor:pointer;transition:background .15s,color .15s}
#hnm button:hover:not(:disabled){background:var(--ink);color:#000}
#hnm button:disabled{opacity:.35;cursor:default}
#hnm button.solid{background:var(--ink);color:#000}
#hnm button.solid:hover:not(:disabled){background:#fff}
#hnm #hud{position:fixed;inset:0;pointer-events:none}
#hnm #hearts{position:absolute;left:22px;top:16px;font-size:30px;letter-spacing:.12em;text-shadow:0 0 8px #000}
#hnm #hearts .off{color:#444}
#hnm #scorebox{position:absolute;right:22px;top:12px;text-align:right;text-shadow:0 0 8px #000}
#hnm #score{font-size:42px;font-weight:700;line-height:1;font-variant-numeric:tabular-nums}
#hnm #combo{font-size:22px;font-style:italic;color:var(--dim);min-height:1.2em}
#hnm #prog{position:absolute;left:50%;top:18px;width:min(36vw,420px);transform:translateX(-50%);text-align:center}
#hnm #prog .bar{height:2px;background:var(--line);position:relative}
#hnm #prog .bar i{position:absolute;left:0;top:0;bottom:0;background:var(--ink);width:0}
#hnm #sect{margin-top:7px;font-size:17px;font-style:italic;color:var(--dim);letter-spacing:.14em;text-transform:uppercase}
#hnm #judge{position:absolute;left:50%;top:58%;transform:translate(-50%,-50%);font-size:clamp(28px,5vw,58px);font-style:italic;font-weight:700;text-shadow:0 0 14px #000,0 0 2px #000;opacity:0;white-space:nowrap}
#hnm #judge.show{animation:pop .7s ease-out}
@keyframes pop{0%{opacity:0;transform:translate(-50%,-30%) scale(.7)}15%{opacity:1;transform:translate(-50%,-50%) scale(1.1)}70%{opacity:1}100%{opacity:0;transform:translate(-50%,-80%) scale(1)}}
#hnm #hint{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);font-size:22px;font-style:italic;color:var(--ink);text-shadow:0 0 10px #000;text-align:center;opacity:0;transition:opacity .5s}
#hnm #hint.on{opacity:1}
#hnm #camwrap{position:fixed;right:18px;bottom:18px;width:240px;border:1px solid var(--line);background:#000;z-index:5}
#hnm #camview{display:block;width:240px;height:180px;filter:grayscale(1) contrast(1.35) brightness(.9)}
#hnm #camstat{display:flex;justify-content:space-between;gap:8px;padding:5px 8px;font-size:15px;font-style:italic;color:var(--dim);border-top:1px solid var(--line)}
#hnm #pinchbar{height:3px;background:var(--line);position:relative}
#hnm #pinchbar i{position:absolute;left:0;top:0;bottom:0;width:0;background:var(--ink)}
#hnm .overlay{position:fixed;inset:0;display:block;overflow-y:auto;background:radial-gradient(ellipse at center,rgba(0,0,0,.55),rgba(0,0,0,.93));z-index:10;text-align:center;padding:clamp(16px,4vh,40px) 24px 32px}
#hnm .card{max-width:640px;margin:0 auto}
#hnm .card h1{font-size:clamp(40px,min(9vw,12vh),92px);letter-spacing:.06em;font-weight:700;line-height:1.08;padding-top:.08em;text-transform:uppercase}
#hnm .card .sub{margin-top:.5em;font-size:clamp(20px,2.6vw,27px);font-style:italic;color:var(--dim)}
#hnm .card ol{margin:1.6em auto 1.4em;max-width:30em;text-align:left;font-size:clamp(18px,2.2vw,22px);line-height:1.45;padding-left:1.4em;color:#d9d6cd}
#hnm .card ol b{color:#fff}
@media (max-height:800px){#hnm .card ol{margin:1em auto;font-size:18px;line-height:1.35}#hnm .card .sub{font-size:20px}}
#hnm .btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
#hnm #status{margin-top:1.1em;font-size:18px;font-style:italic;color:var(--dim);min-height:1.4em}
#hnm #status.err{color:#fff;border:1px solid var(--ink);padding:.5em .8em;display:inline-block}
#hnm details{margin-top:1.3em;text-align:left;color:var(--dim);font-size:17px}
#hnm details summary{cursor:pointer;text-align:center;font-style:italic}
#hnm details label{display:flex;align-items:center;gap:10px;margin-top:.6em}
#hnm details input[type=range]{flex:1;accent-color:#f1efe8}
#hnm details output{width:5em;text-align:right;font-variant-numeric:tabular-nums;color:var(--ink)}
#hnm #endtitle{font-size:clamp(40px,7vw,76px)}
#hnm .stats{display:grid;grid-template-columns:auto auto;gap:.2em 2em;justify-content:center;margin:1.4em 0 1.6em;font-size:24px;text-align:left}
#hnm .stats span:nth-child(odd){color:var(--dim);font-style:italic}
#hnm .stats span:nth-child(even){text-align:right;font-variant-numeric:tabular-nums;font-weight:700}
#hnm #rank{font-size:96px;font-weight:700;line-height:1;margin-top:.1em}
@media (max-width:700px){#hnm #camwrap{width:150px}
#hnm #camview{width:150px;height:112px}
#hnm #prog{display:none}}
@media (prefers-reduced-motion:reduce){#hnm *,#hnm *::before,#hnm *::after{animation:none!important;transition:none!important}}
#hnm{position:fixed;inset:0;z-index:2147483000;background:#000;color:var(--ink);font-family:'Cormorant Garamond','Iowan Old Style',Georgia,serif;overflow:hidden;user-select:none;-webkit-user-select:none}
#hnm .x{position:fixed;left:14px;top:12px;z-index:20;padding:.25em .7em;font-size:1rem}
#hnm #hudbtns{position:absolute;left:22px;top:62px;display:flex;gap:8px;pointer-events:auto}
#hnm #hudbtns button{padding:.3em .8em;font-size:1rem;background:rgba(0,0,0,.6)}
#hnm #hudbtns button:hover:not(:disabled){background:var(--ink)}
`; document.head.appendChild(style);
  const root = document.createElement('div'); root.id = 'hnm'; root.innerHTML = `<canvas id="gl"></canvas>
<video id="cam" playsinline muted style="position:fixed;left:0;top:0;width:2px;height:2px;opacity:0;pointer-events:none"></video>

<div id="hud" class="hidden">
  <div id="hearts"></div>
  <div id="prog"><div class="bar"><i id="progfill"></i></div><div id="sect"></div></div>
  <div id="scorebox"><div id="score">0</div><div id="combo"></div></div>
  <div id="judge"></div>
  <div id="hint"></div>
  <div id="hudbtns"><button id="btnRestart">↻ Restart (R)</button><button id="btnCam">📷 Camera: off</button></div>
</div>

<div id="camwrap" class="hidden">
  <canvas id="camview" width="240" height="180"></canvas>
  <div id="pinchbar"><i id="pinchfill"></i></div>
  <div id="camstat"><span id="handstat">looking for a hand…</span><span id="pinchstat">—</span></div>
</div>

<div id="menu" class="overlay">
  <div class="card">
    <h1>Ghost<br>Music Box</h1>
    <p class="sub">run to the beat · played with your hand</p>
    <ol>
      <li>Ghosts run at you in time with <b>every note</b> of the song.</li>
      <li>When a ghost touches the <b>glowing line</b> on the road, <b>pinch your thumb and index finger</b> to jump over it — jump right as the note sounds for a Perfect.</li>
      <li>The game follows the music playing in Strudel: press play, then wait for the song to loop back to the start (or press the <b>Restart</b> button / key <b>R</b> while playing to start right away).</li>
      <li>Miss a beat and <b>a dinosaur lunges out and bites you</b>. You have 5 lives.</li>
    </ol>
    <div class="btns">
      <button id="btnHand" class="solid" disabled>✋ Play with your hand (camera)</button>
      <button id="btnKey" disabled>⎵ Space bar / mouse</button>
      <button id="btnClose">✕ Close (Esc)</button>
    </div>
       <label style="display:block;margin-top:1em;font-size:18px;font-style:italic;color:var(--dim);cursor:pointer"><input type="checkbox" id="chkRestart" checked style="accent-color:#f1efe8;margin-right:8px">Restart the song from the beginning when I press play</label>
       <div id="status">Loading libraries…</div>
    <details>
      <summary>Latency calibration</summary>
      <label>Audio <input id="offAudio" type="range" min="-200" max="200" step="5" value="0"><output id="offAudioV">0 ms</output></label>
      <label>Camera <input id="offCam" type="range" min="0" max="250" step="5" value="90"><output id="offCamV">90 ms</output></label>
      <p style="margin-top:.7em;font-size:15px">If the ghost hits you <i>after</i> you hear the note → raise "Audio". If your jumps always feel "late" → raise "Camera".</p>
    </details>
  </div>
</div>

<div id="end" class="overlay hidden">
  <div class="card">
    <h1 id="endtitle">You got bitten!</h1>
    <div id="rank">C</div>
    <div class="stats" id="endstats"></div>
    <div class="btns"><button id="btnAgain" class="solid">↻ Play again</button> <button id="btnClose2">✕ Close</button></div>
  </div>
</div>

`; document.body.appendChild(root);
  if (typeof THREE === 'undefined') await loadScript(URLS.three);
  if (typeof Hands === 'undefined') { try { await loadScript(URLS.hands); } catch (e) { console.warn(e); } }
  api = {};
  (() => {

(() => {
'use strict';
const $ = id => root.querySelector('#' + id);
const clamp = (x,a,b) => Math.min(b, Math.max(a, x));
const lerp = (a,b,t) => a + (b-a)*t;
const MP_BASE = 'https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/';

/* ============================================================
   1. BEAT CHART — matches the song structure (40 cycles × 2.4 s = 96 s)
   each string = 1 cycle, 8 slots = the 8 notes of the hook, 'x' = one ghost reaching the player exactly when that note sounds
   ============================================================ */
const CPM = 25, CYC = 60 / CPM, SLOT = CYC / 8, NCYC = 40, TOTAL = NCYC * CYC;
const rep = (s, n) => Array(n).fill(s);
const CHART = [
  ...rep('........', 3), 'x.......', 'x.......',            // 0-4   breath (pad only: jump on the chord changes)
  ...rep('x...x...', 5),                                    // 5-9   hook enters
  'x...x.x.','x.x.x...','x...x.x.','x.x.x...','x.x.x.x.',   // 10-14 kick enters
  'x.x.x...','x...x.x.','x.x.x...','x...x.x.','x.x.x.x.',   // 15-19 snare + hat
  'x.x.x...','x.x.x.x.','x...x.x.','x.x.x.x.','x.x.x.x.',   // 20-24 riser builds up
  'x.x..x..','x.x.x.x.','x..x..x.','x.x.x.x.','x.x.x.x.',   // 25-29 climax
  ...rep('x...x...', 5),                                    // 30-34 settling down
  'x.......','x.......','........','........','........'     // 35-39 fade out
];
const SECTIONS = [[0,'Breath'],[5,'Melody'],[10,'Heartbeat'],[15,'Speed up'],[20,'Build-up'],[25,'Climax'],[30,'Settling'],[35,'Fade out']];
const sectionOf = c => { let n = SECTIONS[0][1]; for (const [s,name] of SECTIONS) if (c >= s) n = name; return n; };

/* ============================================================
   2. GAME PARAMETERS
   ============================================================ */
const V = 15;            // ghost speed (units / second)
const AHEAD = 4.6;       // how long before the note a ghost appears (s)
const JD = 0.54;         // duration of one jump
const JH = 2.3;          // jump height
const CLEAR = 0.30;      // minimum height (ratio) needed to clear a ghost
const IDEAL = JD / 2;    // ideal jump: the apex of the jump coincides with the note
const GUIDE_Z = -V * IDEAL;   // glowing line: ghost touches the line = time to pinch
const LIVES = 5;

/* ============================================================
   3. STATE
   ============================================================ */
let state = 'boot';   // boot | menu | starting | armed | play | dying | over
let mode = 'key';     // key | hand
let ac = null, t0 = null, cps = CPM / 60;
let audioOff = 0, camLat = 0.09;
try { audioOff = +localStorage.getItem('hnm_audio') || 0; const c = localStorage.getItem('hnm_cam'); if (c !== null) camLat = (+c) / 1000; } catch (e) {}

const S = { score:0, combo:0, maxCombo:0, lives:LIVES, hit:0, miss:0, perfect:0, great:0, good:0, stray:0 };
let notes = [], jumps = [], lastJump0 = -9, pendingJump = -9, invulUntil = -9, idleT = 0;
let camOn = false, gameBase = 0, armPrev = null, lastSync = 0, rearm = false;
const LOOP = NCYC * CYC;

/* ============================================================
   4. STRUDEL — music + beat clock
   ============================================================ */
globalThis.__sync = (cycle, time, c) => { try { cps = c; const nt = time - cycle / c; if (t0 !== null && Math.abs(nt - t0) > .5 && (state === 'play' || state === 'dying')) rearm = true; t0 = nt; lastSync = performance.now(); const L = (window.__syncLog = window.__syncLog || []); if (L.length < 60) L.push([cycle, time]); } catch (e) {} };
const outLat = () => (ac && (ac.outputLatency || ac.baseLatency)) || 0.03;
const relT = () => ac.currentTime - t0 - outLat() - audioOff / 1000;      // REPL time (cycle 0 = 0)
const songT = () => relT() - gameBase;                                    // game time (0 = start of the song)
const musicAlive = () => t0 !== null && performance.now() - lastSync < 1800;

/* ============================================================
   5. SOUND EFFECTS (chime, roar, bite) — plain WebAudio
   ============================================================ */
let noiseBuf = null;
function noise() {
  if (!noiseBuf) { noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random()*2-1; }
  const s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true; return s;
}
function env(g, t, a, d, peak) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
const PENT = [784, 932, 1175, 1397, 1568, 1865];
function sfxChime(i, vol) {
  if (!ac) return; const t = ac.currentTime, f = PENT[i % PENT.length];
  [[f,1],[f*2.76,.25],[f*5.4,.08]].forEach(([fr,a]) => {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = fr;
    env(g, t, .004, .55, vol * a); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .7);
  });
}
function sfxRoar() {
  if (!ac) return; const t = ac.currentTime;
  const o = ac.createOscillator(), g = ac.createGain(), am = ac.createOscillator(), amg = ac.createGain(), lp = ac.createBiquadFilter(), ws = ac.createWaveShaper();
  const k = new Float32Array(256); for (let i = 0; i < 256; i++) { const x = i/128 - 1; k[i] = Math.tanh(x*4); } ws.curve = k;
  o.type = 'sawtooth'; o.frequency.setValueAtTime(190, t); o.frequency.exponentialRampToValueAtTime(48, t + .95);
  am.frequency.value = 31; am.type = 'square'; amg.gain.value = .45; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.5, t + .08); g.gain.exponentialRampToValueAtTime(.0001, t + 1.1);
  am.connect(amg).connect(g.gain); lp.type = 'lowpass'; lp.frequency.setValueAtTime(1400, t); lp.frequency.exponentialRampToValueAtTime(260, t + 1);
  o.connect(ws).connect(lp).connect(g).connect(ac.destination); o.start(t); am.start(t); o.stop(t + 1.2); am.stop(t + 1.2);
  const n = noise(), nb = ac.createBiquadFilter(), ng = ac.createGain(); nb.type = 'bandpass'; nb.frequency.value = 700; nb.Q.value = .7;
  env(ng, t, .05, .8, .25); n.connect(nb).connect(ng).connect(ac.destination); n.start(t); n.stop(t + 1);
}
function sfxChomp(big) {
  if (!ac) return; const t = ac.currentTime;
  const n = noise(), lp = ac.createBiquadFilter(), g = ac.createGain(); lp.type = 'lowpass'; lp.frequency.value = big ? 1500 : 900;
  env(g, t, .005, big ? .32 : .2, big ? .8 : .5); n.connect(lp).connect(g).connect(ac.destination); n.start(t); n.stop(t + .5);
  const o = ac.createOscillator(), og = ac.createGain(); o.frequency.setValueAtTime(big ? 150 : 110, t); o.frequency.exponentialRampToValueAtTime(34, t + .3);
  env(og, t, .004, .35, big ? .9 : .6); o.connect(og).connect(ac.destination); o.start(t); o.stop(t + .45);
}
function sfxStray() {
  if (!ac) return; const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(130, t + .12);
  env(g, t, .004, .14, .12); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .2);
}

/* ============================================================
   6. THREE.JS — scene + black-and-white stipple post-processing (music-box engraving look)
   ============================================================ */
const canvas = $('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.setClearColor(0x000000, 1);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x000000, 16, 74);
const camera = new THREE.PerspectiveCamera(60, 1, .1, 400);
const CAM_BASE = new THREE.Vector3(0, 3.1, 6.8);
const CAM_LOOK = new THREE.Vector3(0, 1.35, -7);

scene.add(new THREE.AmbientLight(0xffffff, .45));
const sun = new THREE.DirectionalLight(0xffffff, .95); sun.position.set(4, 9, 8); scene.add(sun);
const rim = new THREE.DirectionalLight(0xffffff, .35); rim.position.set(-5, 3, -6); scene.add(rim);

const lam = (c) => new THREE.MeshLambertMaterial({ color: c });
const WHITE = lam(0xf4f4f4), SOFT = lam(0xc9c9c9), DARK = lam(0x555555);
const BLACK = new THREE.MeshBasicMaterial({ color: 0x000000 });
const DBODY = new THREE.MeshLambertMaterial({ color: 0x8e8e8e, fog: false });
const DBELLY = new THREE.MeshLambertMaterial({ color: 0xc4c4c4, fog: false });
const DTOOTH = new THREE.MeshLambertMaterial({ color: 0xffffff, fog: false, emissive: 0x444444 });
const DEYE = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false });
const GEO = {
  sph: new THREE.SphereGeometry(1, 14, 10), sphLo: new THREE.SphereGeometry(1, 9, 7),
  cyl: new THREE.CylinderGeometry(1, 1, 1, 10), cone: new THREE.ConeGeometry(1, 1, 6)
};
const ell = (m, x, y, z, g = GEO.sph) => { const o = new THREE.Mesh(g, m); o.scale.set(x, y, z); return o; };
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };

/* ---- world ---- */
const world = new THREE.Group(); scene.add(world);
// ground + road
const ground = new THREE.Mesh(new THREE.PlaneGeometry(260, 220), lam(0x161616)); ground.rotation.x = -Math.PI/2; ground.position.set(0, 0, -70); world.add(ground);
const path = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 220), lam(0x242424)); path.rotation.x = -Math.PI/2; path.position.set(0, .01, -70); world.add(path);
// road markings & pins (like the pins of a music-box cylinder), drifting with the music
const scrollers = [];
const SPAN = 120, ZMIN = -96;
function scroller(obj, z0, speed = 1) { obj.userData.z0 = z0; obj.userData.sp = speed; world.add(obj); scrollers.push(obj); return obj; }
for (let i = 0; i < 40; i++) {
  const bar = new THREE.Mesh(new THREE.BoxGeometry(7.4, .05, .1), lam(0x8a8a8a)); bar.position.set(0, .04, 0); scroller(bar, i * 3);
}
for (let i = 0; i < 20; i++) for (const sx of [-1, 1]) {
  const p = new THREE.Group();
  p.add(at(ell(WHITE, .13, .55, .13, GEO.cyl), 0, .55, 0)); p.add(at(ell(WHITE, .2, .2, .2, GEO.sphLo), 0, 1.15, 0));
  p.position.x = sx * 4.5; scroller(p, i * 6 + (sx > 0 ? 3 : 0));
}
// sea of clouds on both sides
for (let i = 0; i < 22; i++) {
  const c = new THREE.Group(), side = i % 2 ? 1 : -1, n = 4 + (i * 7) % 3;
  for (let k = 0; k < n; k++) { const s = ell(WHITE, 1.2 + ((i*13+k*7)%10)/8, .9 + ((i*5+k*3)%7)/9, 1.2 + ((i*3+k*5)%8)/9, GEO.sphLo); s.position.set((k - n/2) * 1.35, ((k*37+i)%5)*.13, ((k*17+i)%4)*.4); c.add(s); }
  c.position.set(side * (8 + (i * 11) % 14), .2, 0); scroller(c, i * 5.6, 1);
}
// distant hills + moon + stars
for (let i = 0; i < 7; i++) { const h = ell(lam(0x242424), 26 + i*3, 7 + (i%3)*3, 18, GEO.sphLo); h.position.set((i - 3) * 26, -3.5, -88 - (i%2)*10); world.add(h); }
const moon = ell(new THREE.MeshBasicMaterial({ color: 0xe9e9e9, fog: false }), 8, 10, 8); moon.position.set(-22, 19, -105); moon.rotation.z = .5; world.add(moon);
const halo = ell(new THREE.MeshBasicMaterial({ color: 0x555555, fog: false }), 11.5, 14, 11); halo.position.copy(moon.position); halo.rotation.z = .5; halo.position.z -= 1; world.add(halo);
const starPos = []; for (let i = 0; i < 520; i++) { const a = Math.random()*Math.PI*2, e = .08 + Math.random()*.9, r = 150; starPos.push(Math.cos(a)*Math.cos(e)*r, Math.sin(e)*r*.7 + 6, -Math.abs(Math.sin(a)*Math.cos(e)*r) - 20); }
const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 2.4, sizeAttenuation: false, fog: false })); world.add(stars);

// guide line: ghost touches the line → pinch
const guide = new THREE.Group();
guide.add(at(new THREE.Mesh(new THREE.BoxGeometry(7.4, .06, .14), new THREE.MeshBasicMaterial({ color: 0xffffff })), 0, .07, 0));
for (const sx of [-1, 1]) guide.add(at(ell(new THREE.MeshBasicMaterial({ color: 0xffffff }), .22, .22, .22, GEO.sphLo), sx * 3.7, .2, 0));
guide.position.z = GUIDE_Z; scene.add(guide);

/* ---- character (seen from behind; the backpack is a music box with a winding key) ---- */
function makeBoy() {
  const g = new THREE.Group();
  const body = ell(SOFT, .4, .5, .33); body.position.y = 1.0; g.add(body);
  const head = ell(WHITE, .33, .34, .32); head.position.y = 1.62; g.add(head);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8, 0, Math.PI*2, 0, Math.PI*.55), DARK); hair.scale.set(.36, .36, .35); hair.position.set(0, 1.66, .02); g.add(hair);
  const box = new THREE.Mesh(new THREE.CylinderGeometry(.34, .34, .3, 8), WHITE); box.rotation.x = Math.PI/2; box.position.set(0, 1.0, .42); g.add(box);
  const key = new THREE.Group(); key.position.set(0, 1.0, .62);
  key.add(at(ell(WHITE, .03, .14, .03, GEO.cyl), 0, 0, 0).rotateX(Math.PI/2));
  key.add(at(new THREE.Mesh(new THREE.TorusGeometry(.12, .03, 6, 12), WHITE), .0, .0, .1)); key.children[1].scale.set(1.3, 1, 1);
  g.add(key);
  const mkLimb = (x, y, len, r) => { const p = new THREE.Group(); p.position.set(x, y, 0); p.add(at(ell(WHITE, r, len/2, r, GEO.cyl), 0, -len/2, 0)); g.add(p); return p; };
  const legL = mkLimb(-.17, .62, .62, .13), legR = mkLimb(.17, .62, .62, .13);
  const armL = mkLimb(-.46, 1.28, .55, .1), armR = mkLimb(.46, 1.28, .55, .1);
  const ring = new THREE.Mesh(new THREE.RingGeometry(.55, .62, 28), new THREE.MeshBasicMaterial({ color: 0xffffff })); ring.rotation.x = -Math.PI/2; ring.position.y = .03;
  const root = new THREE.Group(); root.add(g, ring);
  root.userData = { g, legL, legR, armL, armR, key, ring };
  return root;
}
const boy = makeBoy(); boy.scale.setScalar(1.3); scene.add(boy);

/* ---- ghosts ---- */
function makeGhost(big) {
  const g = new THREE.Group(), s = big ? 1.55 : 1.3;
  g.add(at(ell(WHITE, .5, .55, .5), 0, .78, 0));
  g.add(at(ell(WHITE, .5, .38, .5, GEO.cyl), 0, .42, 0));
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; g.add(at(ell(WHITE, .19, .22, .19, GEO.sphLo), Math.cos(a) * .33, .1, Math.sin(a) * .33)); }
  for (const sx of [-1, 1]) {
    g.add(at(ell(BLACK, .08, .12, .05, GEO.sphLo), sx * .19, .86, .46));
    g.add(at(ell(WHITE, .1, .06, .1, GEO.sphLo), sx * .53, .62, .08));
  }
  g.add(at(ell(BLACK, .08, .11, .05, GEO.sphLo), 0, .58, .47));
  g.scale.setScalar(s);
  return g;
}

/* ---- particles (star burst when you clear a ghost) ---- */
const PN = 240, pPos = new Float32Array(PN*3), pVel = new Float32Array(PN*3), pLife = new Float32Array(PN); let pHead = 0;
const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3)); for (let i = 0; i < PN; i++) pPos[i*3+1] = -999;
const pts = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 5, sizeAttenuation: false, fog: false })); pts.frustumCulled = false; scene.add(pts);
function burst(x, y, z, n, spd) {
  for (let i = 0; i < n; i++) {
    const k = pHead++ % PN, a = Math.random() * Math.PI * 2, e = Math.random() * Math.PI - Math.PI/2, s = spd * (.4 + Math.random() * .8);
    pPos[k*3] = x; pPos[k*3+1] = y; pPos[k*3+2] = z; pVel[k*3] = Math.cos(a)*Math.cos(e)*s; pVel[k*3+1] = Math.abs(Math.sin(e))*s + 1.5; pVel[k*3+2] = Math.sin(a)*Math.cos(e)*s; pLife[k] = .5 + Math.random() * .5;
  }
}
function updateParticles(dt) {
  for (let i = 0; i < PN; i++) {
    if (pLife[i] <= 0) { pPos[i*3+1] = -999; continue; }
    pLife[i] -= dt; pVel[i*3+1] -= 9 * dt;
    pPos[i*3] += pVel[i*3]*dt; pPos[i*3+1] += pVel[i*3+1]*dt; pPos[i*3+2] += pVel[i*3+2]*dt;
  }
  pGeo.attributes.position.needsUpdate = true;
}

/* ---- 3D DINOSAUR ---- */
function makeDino() {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  body.add(at(ell(DBODY, 1.25, 1.1, 2.1), 0, 0, -1.2));
  body.add(at(ell(DBELLY, 1.0, 1.0, 1.1), 0, .5, .35));
  body.add(at(ell(DBODY, .72, .85, 1.0), 0, 1.0, .95));
  // head
  const head = new THREE.Group(); head.position.set(0, 1.5, 1.35); body.add(head);
  head.add(at(ell(DBODY, .88, .66, 1.3), 0, .05, .6));
  head.add(at(ell(DBODY, .58, .42, .95), 0, -.04, 1.55));
  head.add(at(ell(BLACK, .5, .2, 1.15), 0, -.3, 1.15));              // inside the mouth
  for (const sx of [-1, 1]) {
    head.add(at(ell(DEYE, .17, .17, .17), sx * .55, .36, .88));                       // eye
    head.add(at(ell(BLACK, .085, .1, .08), sx * .55, .35, 1.02));                       // pupil
    const brow = ell(BLACK, .26, .045, .12); brow.position.set(sx * .5, .55, .96); brow.rotation.z = -sx * .45; head.add(brow);  // angry eyebrow
    head.add(at(ell(BLACK, .035, .035, .05), sx * .17, .08, 2.45));                     // nostril
  }
  const tooth = (r, h) => new THREE.Mesh(new THREE.ConeGeometry(r, h, 5), DTOOTH);
  for (let i = 0; i < 9; i++) for (const sx of [-1, 1]) {   // upper teeth
    const z = .45 + i * .22, w = .5 - Math.min(i, 8) * .028, t = tooth(.07, .3 - (i%2)*.07); t.rotation.x = Math.PI; t.position.set(sx * w, -.46, z); head.add(t);
  }
  for (let i = 0; i < 4; i++) { const t = tooth(.07, .26); t.rotation.x = Math.PI; t.position.set((i - 1.5) * .12, -.4, 2.42); head.add(t); }
  const jaw = new THREE.Group(); jaw.position.set(0, -.3, .2); head.add(jaw);              // lower jaw (rotates around the joint)
  jaw.add(at(ell(DBODY, .6, .2, 1.18), 0, -.12, 1.1));
  jaw.add(at(ell(new THREE.MeshLambertMaterial({ color: 0x5a5a5a, fog: false }), .38, .1, .8), 0, -.04, 1.0));  // tongue
  for (let i = 0; i < 8; i++) for (const sx of [-1, 1]) { const t = tooth(.065, .27 - (i%2)*.06), w = .42 - i * .022; t.position.set(sx * w, .1, .4 + i * .24); jaw.add(t); }
  // tiny arms
  for (const sx of [-1, 1]) { const a = ell(DBODY, .09, .4, .09, GEO.cyl); a.position.set(sx * .75, .15, 1.45); a.rotation.x = 1.15; body.add(a); for (let c = 0; c < 3; c++) { const cl = tooth(.035, .2); cl.position.set(sx * .75 + (c-1)*.06, -.12, 1.85); cl.rotation.x = 1.5; body.add(cl); } }
  // legs tucked in
  const legs = [];
  for (const sx of [-1, 1]) { const l = new THREE.Group(); l.position.set(sx * .85, -.55, -1.0); l.add(at(ell(DBODY, .42, .8, .6), 0, -.2, 0)); const sh = ell(DBODY, .17, .6, .17, GEO.cyl); sh.position.set(0, -.8, -.5); sh.rotation.x = -.95; l.add(sh); for (let c = 0; c < 3; c++) { const cl = tooth(.07, .38); cl.position.set((c-1)*.15, -1.1, -.9); cl.rotation.x = -1.7; l.add(cl); } body.add(l); legs.push(l); }
  // back spikes + tail
  for (let i = 0; i < 6; i++) { const sp = tooth(.17, .55 - i*.05); sp.position.set(0, 1.1 - i*.07, .4 - i*.62); body.add(sp); }
  const tail = []; let parent = body, zOff = -3.1;
  for (let i = 0; i < 6; i++) { const seg = new THREE.Group(); seg.position.set(0, i ? 0 : .15, zOff); parent.add(seg); const r = .85 - i * .12; seg.add(at(ell(DBODY, r, r * .9, .8), 0, 0, -.35)); if (i < 5) { const sp = tooth(.1, .3); sp.position.set(0, r * .9, -.35); seg.add(sp); } tail.push(seg); parent = seg; zOff = -.75; }
  g.userData = { head, jaw, tail, legs, body };
  g.scale.setScalar(1.25);
  return g;
}
const dino = makeDino(); dino.visible = false; scene.add(dino);

/* ---- post-processing: stipple + engraved lines + jaws ---- */
const rtSize = new THREE.Vector2(2, 2);
let rt = new THREE.WebGLRenderTarget(2, 2, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
const postMat = new THREE.ShaderMaterial({
  uniforms: { tDiffuse: { value: null }, res: { value: rtSize }, time: { value: 0 }, uDot: { value: 2 }, flash: { value: 0 }, bite: { value: 0 }, dim: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
  fragmentShader: `
  precision highp float;
  uniform sampler2D tDiffuse; uniform vec2 res; uniform float time,uDot,flash,bite,dim; varying vec2 vUv;
  float h(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
  float lum(vec2 uv){ return dot(texture2D(tDiffuse,uv).rgb,vec3(.299,.587,.114)); }
  void main(){
    vec2 fc=gl_FragCoord.xy; vec2 cell=floor(fc/uDot); float tt=floor(time*9.);
    float L=lum(vUv); vec2 px=uDot/res;
    float e=abs(lum(vUv+vec2(px.x,0.))-L)+abs(lum(vUv+vec2(0.,px.y))-L);
    float g=pow(clamp(L,0.,1.),.78);
    float v=step(h(cell+tt*7.13),g*1.1);
    v=max(v,step(.2,e)*.85);
    v*=.84+.16*h(vec2(floor(fc.x/max(uDot*.5,1.)),3.));
    vec2 q=vUv-.5; v*=1.-dot(q,q)*.75;
    v*=1.-dim;
    // dinosaur jaws biting into the screen
    float tooth=abs(fract(vUv.x*8.)-.5)*2.; float tooth2=abs(fract(vUv.x*8.+.5)-.5)*2.;
    float cover=bite*.53, tH=.15*bite;
    float uB=1.-cover, lB=cover;
    float gum=max(step(uB+tH,vUv.y),step(vUv.y,lB-tH));
    float teeth=max(step(uB+tH*tooth,vUv.y)*step(vUv.y,uB+tH), step(vUv.y,lB-tH*tooth2)*step(lB-tH,vUv.y));
    v*=1.-gum; v=max(v,teeth*step(.001,bite));
    v=max(v,step(h(cell*1.31+tt*3.7+11.),flash));
    gl_FragColor=vec4(vec3(v),1.);
  }`,
  depthTest: false, depthWrite: false
});
const postScene = new THREE.Scene(), postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat));
function resize() {
  const w = innerWidth, h = innerHeight, pr = Math.min(devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(pr); renderer.setSize(w, h, false);
  rtSize.set(Math.floor(w * pr), Math.floor(h * pr)); rt.setSize(rtSize.x, rtSize.y);
  postMat.uniforms.uDot.value = Math.max(1.5, 1.6 * pr);
  camera.aspect = w / h; CAM_BASE.z = 6.8 + Math.max(0, 1.25 - camera.aspect) * 7; camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

/* ============================================================
   7. DINOSAUR BITE EFFECT
   ============================================================ */
const D = { on: false, t: 0, shake: 0, bite: 0, flash: 0, chomped1: false, chomped2: false, final: false };
function startBite(final) {
  if (D.on) return;
  D.on = true; D.t = 0; D.chomped1 = D.chomped2 = false; D.final = final; dino.visible = true;
  sfxRoar();
}
const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
function updateDino(dt) {
  if (window.__dtOverride !== undefined) dt = window.__dtOverride;     // only used for testing
  postMat.uniforms.bite.value = D.bite; postMat.uniforms.flash.value = D.flash;
  D.shake = Math.max(0, D.shake - dt * 2.2); D.flash = Math.max(0, D.flash - dt * 2.6);
  if (D.bite > 0 && D.t > 1.6) D.bite = Math.max(0, D.bite - dt * 1.6);
  if (!D.on) return;
  D.t += dt; const t = D.t, u = dino.userData;
  // trajectory: lunges out of the fog → bites the character → dives straight at the camera → bites the screen → shoots overhead
  let x, y, z, open;
  if (t < .95) { const k = Math.pow(t / .95, 1.55); x = lerp(-9, 0, k); y = lerp(14, -.3, k) + Math.sin(k * Math.PI) * 2; z = lerp(-62, -2.0, k); open = .95 + Math.sin(t * 22) * .08; }
  else if (t < 1.3) { const k = (t - .95) / .35; x = 0; y = lerp(-.3, .9, ease(k)); z = lerp(-2.0, -.1, ease(k)); open = lerp(.02, 1.1, ease(k * 1.5)); }
  else if (t < 1.56) { const k = (t - 1.3) / .26; x = 0; y = lerp(.9, 1.0, k); z = lerp(-.1, .5, k); open = 1.15; }
  else { const k = t - 1.56; x = 0; y = 1.0 + k * k * 34; z = .5 - k * 3; open = lerp(.05, .5, clamp(k * 3, 0, 1)); }
  dino.position.set(x, y, z);
  dino.rotation.set(t < .95 ? .38 * (1 - t / .95) : (t > 1.56 ? -(t - 1.56) * 1.4 : 0), Math.sin(t * 9) * .06, Math.sin(t * 7) * .1);
  // jaws: bite #1 (character) at .95, bite #2 (screen) at 1.56
  if (t >= .95 && t < 1.02) open = lerp(open, .02, 1);
  if (t >= 1.56 && t < 1.64) open = .02;
  u.jaw.rotation.x = open; u.head.rotation.x = -open * .12;
  u.tail.forEach((s, i) => { s.rotation.y = Math.sin(t * 11 - i * .8) * .3; s.rotation.x = Math.sin(t * 8 - i) * .12; });
  u.legs.forEach((l, i) => { l.rotation.x = .6 + Math.sin(t * 12 + i * 2) * .2; });
  if (!D.chomped1 && t >= .95) { D.chomped1 = true; boy.visible = false; sfxChomp(false); D.shake = .55; D.flash = .35; burst(0, 1.2, 0, 26, 9); }
  if (!D.chomped2 && t >= 1.56) { D.chomped2 = true; sfxChomp(true); D.shake = 1.2; D.flash = .85; D.bite = 1; }
  if (t >= 1.45 && !D.chomped2) D.bite = Math.min(.18, (t - 1.45) * 1.6);     // lower/upper jaw start closing
  if (t > 2.35) {
    D.on = false; dino.visible = false;
    if (S.lives > 0) { boy.visible = true; blinkUntil = performance.now() + 1400; }
    else if (state === 'dying') endGame(false);
  }
}
let blinkUntil = 0;

/* ============================================================
   8. LOGIC GAME
   ============================================================ */
function buildNotes() {
  notes = [];
  CHART.forEach((row, c) => { for (let s = 0; s < 8; s++) if (row[s] === 'x') notes.push({ T: (c + s / 8) * CYC, c, s, big: c >= 25 && c < 30, mesh: null, state: 'wait', fade: -1 }); });
}
const hearts = $('hearts');
function drawHearts() { let h = ''; for (let i = 0; i < LIVES; i++) h += `<span class="${i < S.lives ? '' : 'off'}">♥</span>`; hearts.innerHTML = h; }
const scoreEl = $('score'), comboEl = $('combo'), judgeEl = $('judge'), hintEl = $('hint'), sectEl = $('sect'), fillEl = $('progfill');
function setHUD() { scoreEl.textContent = Math.round(S.score).toLocaleString('en-US'); comboEl.textContent = S.combo >= 3 ? `×${S.combo} streak` : ''; }
let judgeTimer = 0;
function judge(txt, dim) {
  judgeEl.textContent = txt; judgeEl.style.color = dim ? '#8f8c84' : '#fff'; judgeEl.classList.remove('show'); void judgeEl.offsetWidth; judgeEl.classList.add('show');
}
function hint(txt, ms) { hintEl.textContent = txt; hintEl.classList.add('on'); clearTimeout(hint.t); if (ms) hint.t = setTimeout(() => hintEl.classList.remove('on'), ms); }

function resetGame() {
  Object.assign(S, { score:0, combo:0, maxCombo:0, lives:LIVES, hit:0, miss:0, perfect:0, great:0, good:0, stray:0 });
  jumps = []; lastJump0 = -9; pendingJump = -9; invulUntil = -9; D.on = false; D.bite = 0; D.flash = 0; D.shake = 0; dino.visible = false; boy.visible = true; blinkUntil = 0;
  for (const n of notes) if (n.mesh) scene.remove(n.mesh);
  buildNotes(); drawHearts(); setHUD(); fillEl.style.width = '0';
}

function nowSong() { return songT(); }
// receive a "jump" command (pinch / space bar / click) — tAct = time of the action in song time
function onAction(compensate) {
  if (state !== 'play' || t0 === null) return;
  const st = nowSong(), tAct = st - (compensate ? camLat : 0);
  const ready = lastJump0 + JD + .03;
  if (tAct < ready) { if (ready - tAct < .16) pendingJump = tAct; return; }   // buffer the key press if it comes slightly early
  doJump(Math.max(tAct, lastJump0 + JD + .03));
}
function doJump(t0j) {
  lastJump0 = t0j; jumps.push({ t0: t0j }); if (jumps.length > 4) jumps.shift(); pendingJump = -9;
  // is a ghost about to arrive? if not → extra jump
  const near = notes.some(n => n.state === 'wait' && n.T > t0j + .06 && n.T < t0j + JD + .08);
  if (!near) { S.stray++; if (S.combo > 0) { S.combo = 0; setHUD(); } judge('extra tap', true); sfxStray(); }
}
const hAt = (t0j, T) => { const k = (T - t0j) / JD; return k < 0 || k > 1 ? 0 : 4 * k * (1 - k); };

function resolve(n, st) {
  n.state = 'done';
  if (st < invulUntil) { n.res = 'skip'; return; }
  let best = null, bh = 0;
  for (const j of jumps) { const hh = hAt(j.t0, n.T); if (hh >= CLEAR && hh > bh) { bh = hh; best = j; } }
  if (best) {
    const err = Math.abs(n.T - (best.t0 + IDEAL));
    let r, pts, txt;
    if (err <= .075) { r = 'perfect'; pts = 300; txt = 'Perfect'; S.perfect++; } else if (err <= .15) { r = 'great'; pts = 200; txt = 'Great'; S.great++; } else { r = 'good'; pts = 100; txt = 'Good'; S.good++; }
    S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo); S.hit++; S.score += pts * (1 + Math.min(S.combo, 40) / 20);
    judge(txt); sfxChime(S.combo - 1, r === 'perfect' ? .22 : .15); burst(0, JH * bh + .8, 0, r === 'perfect' ? 22 : 12, 6);
    n.res = r; n.fade = 0; setHUD();
  } else {
    n.res = 'miss'; S.miss++; S.combo = 0; S.lives--; invulUntil = st + 2.5; drawHearts(); setHUD();
    judge('Missed!', true); startBite(S.lives <= 0);
    if (S.lives <= 0) state = 'dying';
  }
}

function updateGame(st, dt) {
  // ghosts
  for (const n of notes) {
    if (n.state === 'gone') continue;
    if (!n.mesh && n.T - st < AHEAD && n.T - st > -2) { n.mesh = makeGhost(n.big); scene.add(n.mesh); }
    if (n.mesh) {
      const z = -(n.T - st) * V; n.mesh.position.set(0, .08 + Math.sin(st * 5 + n.c) * .09, z);
      n.mesh.rotation.z = Math.sin(st * 3 + n.s) * .12; n.mesh.rotation.y = Math.sin(st * 2 + n.c) * .25;
      if (n.res === 'skip') n.mesh.rotation.y += st * 6;
      if (n.fade >= 0) { n.fade += dt; const k = clamp(1 - n.fade / .28, 0, 1); n.mesh.scale.setScalar((n.big ? 1.55 : 1.3) * k); if (k <= 0) { scene.remove(n.mesh); n.mesh = null; n.state = 'gone'; } }
      else if (z > 11) { scene.remove(n.mesh); n.mesh = null; n.state = 'gone'; }
    }
    if (n.state === 'wait' && st >= n.T + .015 && state === 'play') resolve(n, st);
    else if (n.state === 'wait' && st >= n.T + .015) n.state = 'done';
  }
  if (pendingJump > -1 && st >= lastJump0 + JD + .03) { const p = pendingJump; pendingJump = -9; doJump(Math.max(p, lastJump0 + JD + .03)); }
  // character
  const u = boy.userData; let jh = 0;
  for (const j of jumps) jh = Math.max(jh, hAt(j.t0, st));
  boy.position.set(0, jh * JH, 0);
  const air = jh > .001;
  const ph = st / SLOT * Math.PI;           // one footstep per note
  u.legL.rotation.x = air ? -.7 : Math.sin(ph) * .9; u.legR.rotation.x = air ? .5 : -Math.sin(ph) * .9;
  u.armL.rotation.x = air ? -2.2 : -Math.sin(ph) * .8; u.armR.rotation.x = air ? -2.2 : Math.sin(ph) * .8;
  u.g.position.y = air ? 0 : Math.abs(Math.sin(ph)) * .07; u.g.rotation.x = air ? -.18 : -.08; u.key.rotation.z = st * 4;
  u.ring.scale.setScalar(1 - jh * .35); u.ring.position.y = .03 - jh * JH;
  if (blinkUntil > performance.now()) boy.visible = Math.floor(performance.now() / 80) % 2 === 0; else if (!D.on || D.t < .95) boy.visible = true;
  // progress HUD
  const c = Math.floor(clamp(st / CYC, 0, NCYC - 1));
  fillEl.style.width = (clamp(st / TOTAL, 0, 1) * 100).toFixed(2) + '%'; sectEl.textContent = sectionOf(c);
  if (state === 'play') {
    if (st < 4) hint(mode === 'hand' ? 'Pinch thumb + index finger when a ghost touches the glowing line' : 'Press Space when a ghost touches the glowing line', 0);
    else if (st < 4.3) hintEl.classList.remove('on');
    if (st >= TOTAL) endGame(true);
  }
}

function updateWorld(vt, dt) {
  const off = vt * V;
  for (const o of scrollers) o.position.z = ZMIN + (((o.userData.z0 + off) % SPAN) + SPAN) % SPAN;
  // horizon
  stars.rotation.y = Math.sin(vt * .05) * .02;
  const pulse = .55 + .45 * Math.abs(Math.sin(vt * Math.PI / (CYC / 4)));      // pulses on the 4 beats
  guide.children[0].scale.y = 1; guide.visible = true; guide.scale.set(1, 1, 1);
  guide.children.forEach(c => c.material.color.setScalar(.45 + pulse * .55));
  if (state !== 'play' && state !== 'dying') {      // idle scene
    const u = boy.userData, ph = vt * 9;
    u.legL.rotation.x = Math.sin(ph) * .9; u.legR.rotation.x = -Math.sin(ph) * .9; u.armL.rotation.x = -Math.sin(ph) * .8; u.armR.rotation.x = Math.sin(ph) * .8; u.g.position.y = Math.abs(Math.sin(ph)) * .07; u.key.rotation.z = vt * 3;
    boy.position.y = 0;
  }
}

/* ---- game over ---- */
function endGame(won) {
  if (state === 'over') return; state = 'over';
  const tot = notes.length, acc = tot ? S.hit / tot : 0, sc = Math.round(S.score);
  const rank = won ? (acc >= .97 ? 'S' : acc >= .88 ? 'A' : acc >= .72 ? 'B' : 'C') : (acc >= .6 ? 'C' : 'D');
  setTimeout(() => {
    if (state !== 'over') return;     // the player pressed Restart in the meantime
    $('endtitle').textContent = won ? 'Song cleared!' : 'You got bitten!';
    $('rank').textContent = rank;
    $('endstats').innerHTML = `<span>Score</span><span>${sc.toLocaleString('en-US')}</span><span>Cleared</span><span>${S.hit} / ${tot}</span><span>Perfect</span><span>${S.perfect}</span><span>Longest streak</span><span>${S.maxCombo}</span><span>Lives left</span><span>${S.lives}</span>`;
    $('end').classList.remove('hidden'); $('hud').classList.add('hidden');
  }, won ? 1200 : 500);
}

/* ============================================================
   9. HAND — MediaPipe Hands, pinch thumb + index finger = jump
   ============================================================ */
const video = $('cam'), cv = $('camview'), cx = cv.getContext('2d');
let hands = null, pinched = false, lastSeen = 0, pinchR = 1, camLoop = 0;
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function onHands(res) {
  if (!camOn) return;
  const now = performance.now(), W = cv.width, H = cv.height;
  cx.save(); cx.translate(W, 0); cx.scale(-1, 1); cx.drawImage(video, 0, 0, W, H); cx.restore();
  const lm = res.multiHandLandmarks && res.multiHandLandmarks[0];
  if (!lm) { if (now - lastSeen > 350) { $('handstat').textContent = 'no hand detected'; $('pinchstat').textContent = '—'; $('pinchfill').style.width = '0'; if (pinched) pinched = false; } return; }
  lastSeen = now;
  const size = dist(lm[0], lm[9]) || 1e-3, r = dist(lm[4], lm[8]) / size; pinchR = r;
  // draw the skeleton
  cx.strokeStyle = 'rgba(255,255,255,.75)'; cx.lineWidth = 1.5;
  const X = p => (1 - p.x) * W, Y = p => p.y * H;
  for (const [a, b] of [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]]) { cx.beginPath(); cx.moveTo(X(lm[a]), Y(lm[a])); cx.lineTo(X(lm[b]), Y(lm[b])); cx.stroke(); }
  cx.fillStyle = '#fff'; for (const p of lm) { cx.beginPath(); cx.arc(X(p), Y(p), 2, 0, 7); cx.fill(); }
  const mx = (X(lm[4]) + X(lm[8])) / 2, my = (Y(lm[4]) + Y(lm[8])) / 2;
  cx.beginPath(); cx.arc(mx, my, pinched ? 12 : 7, 0, 7); cx.strokeStyle = '#fff'; cx.lineWidth = 2; cx.stroke(); if (pinched) { cx.fillStyle = 'rgba(255,255,255,.55)'; cx.fill(); }
  // pinch / release (with hysteresis to avoid jitter)
  if (!pinched && r < .34) { pinched = true; onAction(true); }
  else if (pinched && r > .52) pinched = false;
  $('handstat').textContent = 'hand found'; $('pinchstat').textContent = pinched ? 'PINCH' : 'open';
  $('pinchfill').style.width = (clamp(1 - (r - .25) / .8, 0, 1) * 100).toFixed(0) + '%';
}
function setCamBtn() { $('btnCam').textContent = '📷 Camera: ' + (camOn ? 'on' : 'off'); }
async function startCam() {
  const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, facingMode: 'user' }, audio: false });
  video.srcObject = stream; await video.play();
  if (!hands) {
    hands = new Hands({ locateFile: f => MP_BASE + f });
    hands.setOptions({ maxNumHands: 1, modelComplexity: 1, minDetectionConfidence: .6, minTrackingConfidence: .5 });
    hands.onResults(onHands);
    await hands.initialize();
  }
  camOn = true; $('camwrap').classList.remove('hidden'); setCamBtn();
  const id = ++camLoop;
  (async function loop() {
    if (!camOn || id !== camLoop) return;
    if (video.readyState >= 2) { try { await hands.send({ image: video }); } catch (e) {} }
    requestAnimationFrame(loop);
  })();
}
function stopCam() {
  camOn = false; camLoop++; pinched = false;
  const s = video.srcObject; if (s) s.getTracks().forEach(t => t.stop());
  video.srcObject = null; $('camwrap').classList.add('hidden'); setCamBtn();
}
async function toggleCam() {
  const b = $('btnCam'); b.disabled = true;
  if (camOn) { stopCam(); mode = 'key'; hint('Camera off — press Space or click to jump', 2500); }
  else {
    try { hint('Starting camera…', 20000); await startCam(); mode = 'hand'; hint('Camera on — pinch to jump', 2500); }
    catch (e) { console.warn(e); stopCam(); mode = 'key'; hint('Could not start the camera.', 3000); }
  }
  b.disabled = false; b.blur();
}

/* ---- keyboard / mouse / touch ---- */
addEventListener('keydown', e => {
  if (root.style.display === 'none') return;
  if (e.code === 'Space') { e.preventDefault(); e.stopPropagation(); if (!e.repeat) onAction(false); }
  else if (e.code === 'Escape') { e.preventDefault(); e.stopPropagation(); closeGame(); }
  else if (e.code === 'KeyR' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); e.stopPropagation(); restartNow(); }
}, true);
addEventListener('keyup', e => { if (root.style.display !== 'none' && e.code === 'Space') { e.preventDefault(); e.stopPropagation(); } }, true);
canvas.addEventListener('pointerdown', () => { if (mode === 'key') onAction(false); });

/* ============================================================
   10. FLOW: MENU → PLAY → GAME OVER
   ============================================================ */
const statusEl = $('status');
const setStatus = (t, err) => { statusEl.textContent = t; statusEl.classList.toggle('err', !!err); };
function restartSong() {
  t0 = null; lastSync = 0;
  const m = globalThis.strudelMirror || window.strudelMirror;
  if (m && typeof m.evaluate === 'function') {
    try { m.stop && m.stop(); } catch (e) {}
    setTimeout(() => { try { m.evaluate(); } catch (e) { console.warn(e); } }, 150);
    return true;
  }
  const ed = document.querySelector('.cm-content');
  if (ed) {
    const key = (k, code) => ed.dispatchEvent(new KeyboardEvent('keydown', { key: k, code, ctrlKey: true, bubbles: true, cancelable: true }));
    key('.', 'Period');
    setTimeout(() => key('Enter', 'Enter'), 150);
    return true;
  }
  return false;
}
// RESTART: reset the run and restart the song right away (no waiting for the loop)
function restartNow() {
  if (state === 'menu' || state === 'starting' || state === 'boot') return;
  resetGame(); armPrev = null; gameBase = 0;
  $('end').classList.add('hidden'); $('hud').classList.remove('hidden');
  state = 'armed';
  if (!restartSong()) hint('Press Ctrl+. then Ctrl+Enter in the REPL to restart the song', 0);
  try { $('btnRestart').blur(); } catch (e) {}
}
$('btnRestart').onclick = restartNow;
$('btnCam').onclick = toggleCam;

async function begin(useHand) {
  if (state !== 'menu') return; state = 'starting';
  $('btnHand').disabled = $('btnKey').disabled = true; mode = useHand ? 'hand' : 'key';
  try {
    ac = globalThis.getAudioContext(); await ac.resume();
    if (useHand && !camOn) {
      setStatus('Starting camera & loading the hand model… (allow camera access when the browser asks)');
      try { await startCam(); } catch (e) { console.warn(e); mode = 'key'; setStatus('Could not start the camera — switching to Space bar / mouse.', true); await new Promise(r => setTimeout(r, 1400)); }
    } else if (useHand && camOn) { $('camwrap').classList.remove('hidden'); }
    resetGame(); armPrev = null; gameBase = 0;
    if ($('chkRestart').checked) restartSong();
    $('menu').classList.add('hidden'); $('end').classList.add('hidden'); $('hud').classList.remove('hidden');
    setCamBtn();
    state = 'armed';
  } catch (e) {
    console.error(e); state = 'menu'; setStatus(String(e.message || e), true);
    $('btnHand').disabled = $('btnKey').disabled = false;
  }
}
$('btnHand').onclick = () => begin(true);
$('btnKey').onclick = () => begin(false);
$('btnAgain').onclick = () => { $('end').classList.add('hidden'); $('menu').classList.remove('hidden'); state = 'menu'; $('btnHand').disabled = !hasHands; $('btnKey').disabled = false; begin(mode === 'hand' && camOn); };
$('btnClose').onclick = $('btnClose2').onclick = () => closeGame();
function closeGame() {
  state = 'menu'; root.style.display = 'none'; stopCam();
  $('hud').classList.add('hidden'); $('end').classList.add('hidden'); $('menu').classList.remove('hidden');
  $('menu').scrollTop = 0; $('end').scrollTop = 0;
  $('btnHand').disabled = !hasHands; $('btnKey').disabled = false; setStatus('Ready.');
}
function openGame() {
  root.style.display = 'block'; resize(); try { document.activeElement && document.activeElement.blur(); } catch (e) {}
  $('menu').scrollTop = 0; $('end').scrollTop = 0;
  state = 'menu'; setStatus(musicAlive() ? 'Hearing music from Strudel. Ready!' : 'No music detected — run your Strudel code (Ctrl+Enter) before playing.');
}
// shrink the menu / end card so it always fits inside the window (no more cut-off title)
function fitCards() {
  for (const id of ['menu', 'end']) {
    const ov = $(id); if (ov.classList.contains('hidden')) continue;
    const card = ov.firstElementChild; card.style.zoom = 1;
    const avail = innerHeight - 56, h = card.offsetHeight;
    card.style.zoom = h > avail ? Math.max(.35, avail / h) : 1;
  }
}
addEventListener('resize', fitCards);
// calibration
const offA = $('offAudio'), offC = $('offCam');
offA.value = audioOff; offC.value = Math.round(camLat * 1000); $('offAudioV').textContent = audioOff + ' ms'; $('offCamV').textContent = Math.round(camLat * 1000) + ' ms';
offA.oninput = () => { audioOff = +offA.value; $('offAudioV').textContent = audioOff + ' ms'; try { localStorage.setItem('hnm_audio', audioOff); } catch (e) {} };
offC.oninput = () => { camLat = +offC.value / 1000; $('offCamV').textContent = offC.value + ' ms'; try { localStorage.setItem('hnm_cam', offC.value); } catch (e) {} };

/* ============================================================
   11. RENDER LOOP
   ============================================================ */
let last = performance.now();
const shakeV = new THREE.Vector3();
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (root.style.display === 'none') return;
  if (now - (frame.fc || 0) > 400) { frame.fc = now; fitCards(); }
  if (rearm) { rearm = false; resetGame(); armPrev = null; state = 'armed'; $('end').classList.add('hidden'); $('hud').classList.remove('hidden'); }
  if (state === 'armed') armLogic();
  if (state === 'menu' && now - (frame.ls || 0) > 600 && !statusEl.classList.contains('err')) { frame.ls = now; statusEl.textContent = musicAlive() ? 'Hearing music from Strudel. Ready!' : 'No music detected — run your Strudel code (Ctrl+Enter) before playing.'; }
  const live = (state === 'play' || state === 'dying') && t0 !== null && ac;
  const st = live ? songT() : null;
  if (!live) idleT += dt * .9;
  const vt = live ? st : idleT;
  updateWorld(vt, dt);
  if (live) updateGame(st, dt); else if (state === 'over' || state === 'menu' || state === 'starting') { /* background scene */ }
  updateDino(dt); updateParticles(dt);
  // camera + rung
  const sh = D.shake * D.shake;
  shakeV.set((Math.random() - .5) * sh * .9, (Math.random() - .5) * sh * .9, (Math.random() - .5) * sh * .4);
  camera.position.copy(CAM_BASE).add(shakeV); camera.lookAt(CAM_LOOK.x, CAM_LOOK.y, CAM_LOOK.z); camera.rotation.z += (Math.random() - .5) * sh * .05;
  // draw
  postMat.uniforms.time.value = now / 1000;
  postMat.uniforms.dim.value = (state === 'menu' || state === 'starting' || state === 'over') ? .35 : 0;
  renderer.setRenderTarget(rt); renderer.render(scene, camera);
  renderer.setRenderTarget(null); postMat.uniforms.tDiffuse.value = rt.texture; renderer.render(postScene, postCam);
}
requestAnimationFrame(frame);

// hooks for testing
function armLogic() {
  if (!musicAlive()) { hint('No music detected — run your Strudel code (Ctrl+Enter)', 0); armPrev = null; return; }
  const rel = relT(), ph = ((rel % LOOP) + LOOP) % LOOP;
  if ((armPrev === null && ph < 2.2) || (armPrev !== null && ph < armPrev - 1)) { gameBase = rel - ph; armPrev = null; state = 'play'; hint('', 0); return; }
  hint(`Waiting for the song to loop back to the start… ${Math.ceil(LOOP - ph)} s left (or press R / Restart to start right away)`, 0); armPrev = ph;
}
window.__dbg = { get state() { return state; }, get S() { return S; }, get t0() { return t0; }, get cps() { return cps; }, songT: () => songT(), jump: () => onAction(false), bite: f => startBite(!!f), notes: () => notes, D };

/* ============================================================
   12. STARTUP
   ============================================================ */
drawHearts(); setCamBtn();
const hasHands = typeof Hands === 'function';
state = 'menu'; $('btnHand').disabled = !hasHands; $('btnKey').disabled = false;
openGame();

api.open = () => { if (root.style.display === 'none') openGame(); }; api.close = closeGame;
})();

  })();
  globalThis.__hnmApi = api;
}
export const open = () => api.open();
export const close = () => api.close();
export default open;
