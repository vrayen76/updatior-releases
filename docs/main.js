(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const small = () => innerWidth <= 760;
const root = document.documentElement;
// One frame loop drives every animation, and stops when nothing moves. Each
// task gets the real time since the last frame, so 60, 90 and 120 Hz match.
const tasks = new Set(); let raf = 0, prev = 0;
// If this device keeps missing frames, the page drops its costliest touches.
let lite = false, missed = 0;
const tick = now => { const dt = Math.min(50, Math.max(1, now - prev)); prev = now; missed += ((dt > 22) - missed) * .035; if (!lite && missed > .16 && now > 3500) { lite = true; root.classList.add('lite'); } for (const f of tasks) if (!f(dt, now)) tasks.delete(f); raf = tasks.size && !document.hidden ? requestAnimationFrame(tick) : 0; };
const wake = f => { tasks.add(f); if (!raf && !document.hidden) { prev = performance.now(); raf = requestAnimationFrame(tick); } };
document.addEventListener('visibilitychange', () => { if (!document.hidden && !raf && tasks.size) { prev = performance.now(); raf = requestAnimationFrame(tick); } });
const ease = (k, dt) => 1 - Math.exp(-dt * k); // same feel at any frame rate
// Material's wavy cookie, the shape the app uses for its badges
const cookie = (() => { let d = ''; for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 2, r = 45 + 4.5 * Math.cos(a * 10); d += (i ? 'L' : 'M') + (50 + r * Math.cos(a)).toFixed(1) + ' ' + (50 + r * Math.sin(a)).toFixed(1); } return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><path d='${d}Z'/></svg>`)}")`; })();
root.style.setProperty('--cookie', cookie);
// share a version without the swear word: add ?clean to the address
if (new URLSearchParams(location.search).has('clean')) { $('#nope').innerHTML = '<span>nope.</span>'; }

/* ---------------------------------------------------------- newest APK */
const REPO = 'https://api.github.com/repos/vrayen76/updatior-releases/releases/latest';
fetch(REPO).then(r => r.ok ? r.json() : Promise.reject()).then(r => {
  const a = (r.assets || []).find(x => /\.apk$/.test(x.name)); if (!a) return;
  $$('[data-apk]').forEach(b => { b.href = a.browser_download_url; });
  $('#ver').textContent = `Version ${r.tag_name.replace(/^v/, '')}, ${Math.round(a.size / 1e6)} MB. Free, for Android 8 and newer on 64-bit phones.`;
}).catch(() => {});

/* ---------------------------------------------------------------- menu */
const nav = $('#nav'), menu = $('.menu');
const toggle = o => { nav.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; };
menu.onclick = () => toggle(!nav.classList.contains('open'));
nav.onclick = () => toggle(false);
addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
const links = $$('a', nav);
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(l => l.hash === '#' + e.target.id ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')); }), { rootMargin: '-45% 0px -50% 0px' });
$$('main>section').forEach(s => spy.observe(s));

/* ---------------------------------------------- toy boxes with physics */
const M = window.Matter;
class Box {
  constructor(el, gravity = 1) {
    this.el = el; this.items = []; this.on = false; this.acc = 0; this.quiet = 0; this.held = 0; this.engine = M.Engine.create(); this.engine.gravity.y = gravity; this.step = dt => this.frame(dt);
    this.walls(); let w = innerWidth;
    addEventListener('resize', () => { if (Math.abs(innerWidth - w) > 1) { w = innerWidth; this.walls(); this.items.forEach(i => { if (i.b.position.x > this.w - 30) M.Body.setPosition(i.b, { x: this.w - 80, y: i.b.position.y }); }); this.run(); } });
    new IntersectionObserver(e => { this.on = e[0].isIntersecting; el.classList.toggle('live', this.on); if (this.on) this.run(); }, { rootMargin: '10% 0px' }).observe(el);
  }
  walls(floor = true) {
    const W = this.engine.world; if (this.fixed) M.Composite.remove(W, this.fixed);
    const w = this.w = this.el.clientWidth, h = this.h = this.el.clientHeight, o = { isStatic: true, friction: .7 }, r = M.Bodies.rectangle;
    this.fixed = [r(-60, h / 2 - 1000, 120, h + 4000, o), r(w + 60, h / 2 - 1000, 120, h + 4000, o)];
    if (floor) this.fixed.push(r(w / 2, h + 60, w * 3, 120, o));
    M.Composite.add(W, this.fixed);
  }
  add(el, w, h, x, y, { round = false, angle = 0, spin = 0, density = .001 } = {}) {
    const b = round === 'pill' ? M.Bodies.rectangle(x, y, w, h, { chamfer: { radius: h / 2 - 1 } }) : round ? M.Bodies.circle(x, y, w / 2) : M.Bodies.rectangle(x, y, w, h, { chamfer: { radius: 14 } });
    b.friction = .5; b.restitution = .28; b.frictionAir = .012; M.Body.setDensity(b, density); M.Body.setAngle(b, angle); M.Body.setAngularVelocity(b, spin);
    if (el.parentNode !== this.el) this.el.append(el); const it = { el, b, w, h, x, y, a: angle }; it.px = x; it.py = y; it.pa = angle; this.items.push(it); M.Composite.add(this.engine.world, b); this.grab(it); this.draw(it, 1); this.run(); return it;
  }
  grab(it) {
    let c = null, moved = 0, sx, sy; const at = e => { const r = this.el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    it.el.addEventListener('pointerdown', e => { if (e.button) return; const p = at(e); sx = e.clientX; sy = e.clientY; moved = 0; try { it.el.setPointerCapture(e.pointerId); } catch {}
      c = M.Constraint.create({ pointA: p, bodyB: it.b, pointB: { x: p.x - it.b.position.x, y: p.y - it.b.position.y }, stiffness: .16, damping: .12, length: 0 }); M.Composite.add(this.engine.world, c); this.held++; this.run(); });
    it.el.addEventListener('pointermove', e => { if (c) { c.pointA = at(e); moved = Math.max(moved, Math.hypot(e.clientX - sx, e.clientY - sy)); } });
    const up = () => { if (c) { M.Composite.remove(this.engine.world, c); c = null; this.held--; it.dragged = moved > 8; } };
    it.el.addEventListener('pointerup', up); it.el.addEventListener('pointercancel', up); it.el.addEventListener('lostpointercapture', up);
  }
  // the physics steps at a fixed 60 Hz; what you see is blended between two steps
  draw(i, k) { const p = i.b.position, x = i.px + (p.x - i.px) * k - i.w / 2, y = i.py + (p.y - i.py) * k - i.h / 2, a = i.pa + (i.b.angle - i.pa) * k; if (Math.abs(x - i.dx) < .02 && Math.abs(y - i.dy) < .02 && Math.abs(a - i.da) < .0002) return; i.dx = x; i.dy = y; i.da = a; i.el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${a.toFixed(4)}rad)`; }
  run() { this.quiet = 0; if (this.on) wake(this.step); }
  frame(dt) {
    if (!this.on) return false;
    const S = 1000 / 60; this.acc += dt;
    while (this.acc >= S) { this.acc -= S; let busy = this.held > 0; for (const i of this.items) { i.px = i.b.position.x; i.py = i.b.position.y; i.pa = i.b.angle; } M.Engine.update(this.engine, S); for (const i of this.items) if (i.b.position.y < this.h + 900 && (Math.hypot(i.b.position.x - i.px, i.b.position.y - i.py) > .05 || Math.abs(i.b.angle - i.pa) > .0008)) { busy = true; break; } this.quiet = busy ? 0 : this.quiet + 1; }
    const k = this.acc / S; for (const i of this.items) this.draw(i, k);
    return this.quiet < 45; // asleep: costs nothing until something touches it
  }
  clear() { this.items.forEach(i => { i.el.remove(); M.Composite.remove(this.engine.world, i.b); }); this.items = []; }
}

/* -------------------------------------------------- opening: the chaos */
const stage = $('.stage'), pit = $('#pit'), hero = $('#hero'), veil = $('#veil'), yeah = $('#yeah'), nope = $('#nope'), reveal = $('#reveal'), byhand = $('#byhand'), count = $('#count'), opening = $('.opening');
const el = (c, h) => { const d = document.createElement('div'); d.className = 'body ' + c; d.innerHTML = h; return d; };
const tabs = (...t) => `<div class="tabs">${t.map((x, i) => `<i class="${i ? '' : 'on'}">${x}</i>`).join('')}</div>`;
const WIN = {
  note: (n, c, i) => [el('win note', `<em style="background:${c}"></em><div><b>${n}</b>Update available, app ${i} of 47</div>`), 292, 78],
  repo: () => [el('win', `${tabs('cool-app', 'Releases', 'which apk??')}<div class="url">github.com/some-dev/cool-app/releases</div><div class="c"><b>Where’s the download?</b>Closed as “not planned”. 41 comments</div>`), 320, 140],
  files: () => [el('win', `<div class="c" style="padding-top:14px"><b>Assets (14)</b><div class="file">app-arm64-v8a.apk<u>18 MB</u></div><div class="file">app-armeabi-v7a.apk<u>17 MB</u></div><div class="file">app-universal.apk<u>61 MB</u></div><div class="file">app-FINAL-final.apk<u>18 MB</u></div></div>`), 300, 190],
  dl: n => [el('win', `<div class="c" style="padding-top:13px"><b style="font-size:16px">app-release${n}.apk</b><div class="bar"><i></i></div>Wrong one</div>`), 262, 88],
  warn: () => [el('win', `<div class="c" style="padding-top:15px"><b>This file might be harmful</b>Keep app-release (14).apk anyway?<div class="yes"><i>Umm</i><i>Keep</i></div></div>`), 304, 132],
  same: () => [el('win', `<div class="c" style="padding-top:15px;text-align:center">Installed<b class="big">3.7.1</b>Downloaded<b class="big">3.7.1</b><span class="red">You already have this version.</span></div>`), 262, 182],
  forum: () => [el('win', `${tabs('forum', 'help', 'is this safe')}<div class="c" style="padding-top:12px"><b>App not installed</b>Same. Same here. Any fix? Bump.</div>`), 292, 102],
  toy: (n, s) => [el('toy3', `<img src="art/${n}.webp" alt="" draggable="false">`), s, s]
};
let box = null, clicks = 0, dropped = false, hit = false;
const SAY = [
  ['Which file is mine?', '#FB923C', ['repo', 'files'], 'Step 1: find the release'],
  ['Try another one', '#4ADE80', ['dl', 'dl', 'toy:files'], 'Step 2: guess which file'],
  ['Keep it anyway', '#F87171', ['warn', 'toy:warning'], 'Step 3: argue with your browser'],
  ['Install it again', '#FACC15', ['forum', 'dl', 'toy:knot'], 'Step 4: ask a forum from 2019'],
  ['Next app', '#60A5FA', ['same', 'toy:hourglass'], '1 of 47 apps updated. Only 46 to go!'],
  ['OK, enough', '#FB923C', ['note', 'note', 'note', 'files', 'warn'], '2 of 47 apps updated. How’s your evening?']
];
let dln = 1;
const drop = (kind, delay = 0) => setTimeout(() => {
  if (dropped || !box) return; const [k, n] = kind.split(':'), s = small(); let it;
  if (k === 'toy') it = WIN.toy(n, s ? 92 : 150); else if (k === 'dl') it = WIN.dl(` (${dln++})`); else if (k === 'note') { const o = [['Podcasts', '#a855f7'], ['Notes', '#3b82f6'], ['Browser', '#22c55e'], ['Music', '#f97316'], ['Gallery', '#eab308'], ['Weather', '#ec4899']], j = dln++ % 6; it = WIN.note(o[j][0], o[j][1], j + 3); } else it = WIN[k]();
  let [e, w, h] = it; if (k !== 'toy') { const z = s ? .78 : 1.12; e.style.zoom = z; w *= z; h *= z; e.style.width = w / z + 'px'; e.style.height = h / z + 'px'; } else { e.style.width = w + 'px'; e.style.height = h + 'px'; }
  const wrap = document.createElement('div'); wrap.className = 'body'; wrap.style.cssText = `width:${w}px;height:${h}px`; e.classList.remove('body'); wrap.append(e);
  box.add(wrap, w, h, w / 2 + Math.random() * Math.max(10, box.w - w), -h - Math.random() * 120, { round: k === 'toy' && n !== 'files' && n !== 'box', angle: (Math.random() - .5) * (k === 'toy' ? .9 : .5), spin: (Math.random() - .5) * (k === 'toy' ? .08 : .02) });
  const cap = s ? 15 : 30; if (box.items.length > cap) { const o = box.items.shift(); o.el.remove(); M.Composite.remove(box.engine.world, o.b); }
}, delay);
const fresh = () => { dropped = false; clicks = 0; box.clear(); box.walls(true); box.engine.gravity.y = 1; stage.style.setProperty('--bg', '#60A5FA'); count.hidden = true; byhand.textContent = 'Update 47 apps by hand'; (small() ? ['toy:box', 'note', 'toy:cursor', 'toy:hourglass', 'note', 'toy:warning'] : ['toy:box', 'repo', 'toy:cursor', 'note', 'toy:hourglass', 'files', 'toy:warning', 'note', 'toy:knot']).forEach((k, i) => drop(k, 500 + i * 190)); };
if (!calm && M) { box = new Box(pit); fresh(); }

// travel that eases in and out, and gives way the moment you scroll yourself
let trip = null;
const travel = dt => { if (!trip) return false; trip.t = Math.min(trip.ms, trip.t + dt); const k = trip.t / trip.ms; scrollTo({ top: trip.a + (trip.b() - trip.a) * trip.e(k), behavior: 'instant' }); if (k < 1) return true; const d = trip.done; trip = null; if (d) d(); return false; };
const ride = (b, ms, e, done) => { trip = { a: scrollY, b, ms, e, t: 0, done }; wake(travel); };
const inOut = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, soft = k => k + Math.sin(k * Math.PI * 2) * -.045;
['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(e => addEventListener(e, () => { trip = null; }, { passive: true }));
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const to = $(a.hash); if (!to || calm || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); const y = () => to === opening ? 0 : Math.min(root.scrollHeight - innerHeight, to.getBoundingClientRect().top + scrollY), far = Math.abs(y() - scrollY); history.pushState(null, '', a.hash); ride(y, Math.min(1500, 650 + far * .09), inOut, () => { to.tabIndex = -1; to.focus({ preventScroll: true }); }); }));
byhand.onclick = () => {
  if (calm || !box) { $('#reveal').scrollIntoView(); return; }
  if (clicks >= SAY.length) { ride(() => opening.offsetTop + (opening.offsetHeight - stage.clientHeight) * .80, 5600, soft); return; }
  const [next, bg, items, say] = SAY[clicks++]; byhand.textContent = next; stage.style.setProperty('--bg', bg); count.hidden = false; count.textContent = say; items.forEach((k, i) => drop(k, i * 130));
};

/* ----------------------------------------------------- scroll storytelling */
const phone = $('#phone'), clips = $$('#phone video'), steps = $$('.step'), app = $('.app'), logo3d = $('#logo3d'), logovid = $('#logovid');
const on = (e, b) => e.classList.toggle('on', b);
// the next clip starts playing first, then fades in over the one before it
let clip = -1, inApp = false, layer = 1;
const load = v => { if (!v.src) { v.preload = 'auto'; v.src = `app/${v.dataset.clip}.mp4?v=2`; } };
const setClip = i => { if (i === clip) return; clip = i; const v = clips[i]; v.style.zIndex = ++layer;
  const show = () => { if (clip !== i) return; on(v, true); setTimeout(() => { if (clip === i) clips.forEach(o => { if (o !== v) { on(o, false); o.pause(); } }); }, 420); };
  if (calm || !inApp) { clips.forEach(o => on(o, o === v)); return; }
  load(v); v.classList.remove('on'); try { v.currentTime = 0; } catch {} v.play().then(show, show); };
new IntersectionObserver(e => { inApp = e[0].isIntersecting; if (inApp && !calm) { load(clips[0]); setTimeout(() => clips.forEach(load), 900); const v = clips[Math.max(0, clip)]; load(v); v.play().catch(() => {}); } else clips.forEach(v => v.pause()); }, { rootMargin: '60% 0px' }).observe(app);
setClip(0);
// positions are measured once and again only when the layout changes, never while scrolling
let geo = {}; const measure = () => { const y = scrollY, top = e => e.getBoundingClientRect().top + y; geo = { vh: stage.clientHeight, o: top(opening), oh: opening.offsetHeight, a: top(app), ah: app.offsetHeight, s: steps.map(e => top(e) + e.offsetHeight / 2) }; };
const st = (e, k, v) => { if (e['_' + k] !== v) { e['_' + k] = v; e.style[k] = v; } };
let P = 0, Q = 0, amp = 1, tx = 0, ty = 0, cx = 0, cy = 0, coarse = matchMedia('(pointer: coarse)').matches;
const tell = p => {
  const h = clamp((p - .05) / .07); st(hero, 'opacity', (1 - h).toFixed(3)); st(hero, 'transform', `translate3d(0,${(-h * 46).toFixed(1)}px,0)`); st(hero, 'visibility', h >= 1 ? 'hidden' : 'visible');
  st(veil, 'opacity', (p < .30 ? clamp((p - .09) / .08) * .62 : Math.max(.62, clamp(.62 + (p - .42) / .20))).toFixed(3));
  on(yeah, p > .15 && p < .29); on(nope, p >= .30 && p < .52);
  if (box) { if (p >= .335 && !dropped) { dropped = true; box.walls(false); box.engine.gravity.y = 2.6; box.items.forEach(i => M.Body.setAngularVelocity(i.b, (Math.random() - .5) * .3)); stage.style.setProperty('--bg', '#000'); box.run(); } if (p < .09 && dropped) fresh(); }
  const now = p >= .58; if (now !== hit) { hit = now; on(reveal, hit); stage.classList.toggle('shake', hit); if (hit && navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) navigator.vibrate(40); film(); }
};
let seen = true; const film = () => { if (hit && seen) { if (!logovid.src) logovid.src = logovid.dataset.src; logovid.play().then(() => logo3d.classList.add('film')).catch(() => {}); } else logovid.pause(); };
new IntersectionObserver(e => { seen = e[0].isIntersecting; film(); }).observe(stage);
const story = dt => {
  const y = scrollY, { vh, o, oh, a, ah, s } = geo; let more = false;
  if (y < o + oh + vh) { const goal = clamp((y - o) / (oh - vh)); P += (goal - P) * ease(coarse ? .022 : .013, dt); if (Math.abs(goal - P) < .0004) P = goal; else more = true; tell(P); }
  if (y > a - vh * 1.2 && y < a + ah) { let best = 0, d = 1e9; s.forEach((c, i) => { const k = Math.abs(c - y - vh * .55); if (k < d) { d = k; best = i; } }); setClip(best);
    const goal = clamp((y + vh - a) / ah); Q += (goal - Q) * ease(coarse ? .014 : .009, dt); if (Math.abs(goal - Q) < .0003) Q = goal; else more = true;
    if (lite && amp) { amp -= amp * ease(.004, dt); if (amp < .02) amp = 0; more = true; }
    st(phone, 'transform', !amp ? 'none' : `perspective(1600px) rotateY(${(-amp * (small() ? 7 : 15) * Math.cos(Q * Math.PI * 3.2)).toFixed(3)}deg) rotateX(${(amp * 4 * Math.sin(Q * Math.PI * 2.5)).toFixed(3)}deg) rotateZ(${(amp * 2.4 * Math.cos(Q * Math.PI * 2.2)).toFixed(3)}deg)`); }
  return more;
};
const stepOnly = () => { const y = scrollY, { vh, s } = geo; let best = 0, d = 1e9; s.forEach((c, i) => { const k = Math.abs(c - y - vh * .55); if (k < d) { d = k; best = i; } }); setClip(best); return false; };
const go = () => wake(calm ? stepOnly : story);
measure(); P = clamp((scrollY - geo.o) / (geo.oh - geo.vh)); go();
addEventListener('scroll', go, { passive: true }); new ResizeObserver(() => { measure(); go(); }).observe(document.body); addEventListener('resize', () => { measure(); go(); });
const tilt = dt => { const k = ease(.009, dt); cx += (tx - cx) * k; cy += (ty - cy) * k; st(logo3d, 'transform', `perspective(900px) rotateX(${cy.toFixed(2)}deg) rotateY(${cx.toFixed(2)}deg)`); return hit && Math.abs(tx - cx) + Math.abs(ty - cy) > .05; };
if (!calm && !coarse) stage.addEventListener('pointermove', e => { tx = (e.clientX / innerWidth - .5) * 34; ty = (.5 - e.clientY / innerHeight) * 24; if (hit) wake(tilt); }, { passive: true });
// loops only run while you can see them
new Set([$('#grass'), $('#builder')]).forEach(s => new IntersectionObserver(e => s.classList.toggle('live', e[0].isIntersecting)).observe(s));

/* ------------------------------------------------------ grass you can touch */
(() => {
  const sec = $('#grass'), cv = $('#blades'), g = cv.getContext('2d'), fly = $('#fly'), rnd = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  const pics = ['daisy', 'mushroom', 'ladybird'].map(n => { const i = new Image(); i.src = `art/${n}.webp`; return i; });
  const LAYERS = 5, SHADES = 3; let W, H, SH, B, F, live = false, px = -9999, py = 0, vx = 0, fx = 0, fy = 0, tx = null, ty = null, thin = 1, slow = 0, count = 0;
  const make = () => { W = cv.clientWidth; H = cv.clientHeight; SH = sec.clientHeight; const dpr = Math.min(devicePixelRatio || 1, thin < 1 ? 1 : 1.5, Math.sqrt(1.1e6 / (W * H))); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); g.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0);
    const n = Math.round(clamp(W / 3.4, 150, 420) * thin), tall = clamp(H * .52, 170, 330);
    // blades of one depth and shade are drawn together, as a single shape
    B = Array.from({ length: LAYERS * SHADES }, (_, k) => { const z = (k / SHADES | 0) / (LAYERS - 1), s = k % SHADES; return { z, c: `hsl(${[140, 122, 104][s] - z * 6} ${46 + z * 14}% ${[15, 21, 27][s] + z * 25}%)`, b: [] }; });
    for (let i = 0; i < n; i++) { const l = i % LAYERS, z = l / (LAYERS - 1); B[l * SHADES + Math.floor(rnd(i + 4e3) * SHADES)].b.push({ x: rnd(i) * (W + 60) - 30, y: H + 26 - (1 - z) * tall * .34, h: (.5 + rnd(i + 1e3) * .75) * tall * (.72 + .28 * z), w: 5 + rnd(i + 2e3) * 7 * (.6 + z * .6) + (thin < 1 ? 3 : 0), l: (rnd(i + 3e3) - .5) * .5, a: 0, v: 0 }); }
    const m = Math.round(clamp(W / 170, 3, 9)); F = Array.from({ length: m }, (_, i) => ({ x: (i + .25 + rnd(i + 70) * .5) * W / m, k: i % 4 === 1 ? 1 : i % 4 === 3 ? 2 : 0, s: (.75 + rnd(i + 80) * .5) * clamp(W * .1, 58, 104), y: H - tall * (.42 + rnd(i + 90) * .34), l: 2 + i % 3, a: 0, v: 0 }));
    if (!fx) { fx = W * .7; fy = SH * .5; } };
  const frame = (dt, t) => { if (!live) return false;
    // a phone that can't keep up gets fewer, wider blades instead of a slideshow
    count++; slow += (dt - slow) * .05; if (count > 50 && slow > 21 && thin > .4) { thin *= .62; count = 0; make(); }
    const n = Math.min(3, dt / 16.667), damp = Math.pow(.9, n), R = 120; g.clearRect(0, 0, W, H); const w1 = t * .0011, w2 = t * .0027, push = clamp(vx * .0011, -.09, .09);
    for (let k = 0; k < B.length; k++) { const L = B[k]; g.fillStyle = L.c; g.beginPath();
      for (const b of L.b) { let f = (Math.sin(w1 + b.x * .006) * .09 + Math.sin(w2 + b.x * .017) * .035 + b.l * .5 - b.a) * .045; const dx = b.x + b.a * b.h * .6 - px; if (dx < R && dx > -R && py > b.y - b.h * 1.25) f += (dx < 0 ? -1 : 1) * (1 - Math.abs(dx) / R) * .05 + push; b.v = (b.v + f * n) * damp; b.a = clamp(b.a + b.v * n, -1.25, 1.25);
        const s = Math.sin(b.a), X = b.x + s * b.h, Y = b.y - Math.cos(b.a) * b.h, mx = b.x + s * b.h * .28, my = b.y - b.h * .55, w = b.w; g.moveTo(b.x - w, b.y + 30); g.quadraticCurveTo(mx - w * .7, my, X, Y); g.quadraticCurveTo(mx + w * .7, my, b.x + w, b.y + 30); }
      g.fill();
      if (k % SHADES === SHADES - 1) for (const o of F) if (o.l === (k / SHADES | 0)) { const im = pics[o.k], d = o.x - px; let q = (Math.sin(t * .001 + o.x) * .1 - o.a) * .05; if (d < R && d > -R && py > o.y - o.s) q += (d < 0 ? -1 : 1) * .03 + clamp(vx * .0009, -.07, .07); o.v = (o.v + q * n) * damp; o.a += o.v * n; if (im.complete && im.naturalWidth) { const hh = o.s * im.naturalHeight / im.naturalWidth; g.save(); g.translate(o.x, o.y + hh); g.rotate(o.a); g.drawImage(im, -o.s / 2, -hh, o.s, hh); g.restore(); } } }
    vx *= Math.pow(.86, n);
    const gx = tx ?? W * (.5 + .36 * Math.sin(t * .00037)), gy = ty ?? SH * (.5 + .06 * Math.sin(t * .0009)), e = ease(.0015, dt), ox = fx; fx += (gx - fx) * e; fy += (gy - 50 - fy) * e; fly.style.transform = `translate3d(${(fx - 45 + Math.sin(t * .005) * 14).toFixed(1)}px,${(fy + Math.sin(t * .0075) * 18).toFixed(1)}px,0) rotate(${clamp((fx - ox) / n * 9, -40, 40).toFixed(1)}deg)`;
    return true; };
  const move = e => { const s = sec.getBoundingClientRect(), x = e.clientX - s.left, y = e.clientY - s.top; if (px > -999) vx = clamp(vx + (x - px) * 1.2, -140, 140); px = x; py = y - (SH - H); tx = x; ty = y; }, out = () => { px = -9999; tx = ty = null; };
  sec.addEventListener('pointermove', move, { passive: true }); sec.addEventListener('pointerdown', move, { passive: true }); sec.addEventListener('pointerleave', out); sec.addEventListener('pointercancel', out);
  const still = () => { live = true; frame(16, 0); live = false; };
  make(); let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; make(); if (calm) still(); } });
  if (calm) { pics.forEach(i => { i.onload = still; }); still(); }
  else new IntersectionObserver(e => { live = e[0].isIntersecting; count = 0; slow = 16; if (live) wake(frame); }, { rootMargin: '5% 0px' }).observe(sec);
})();

/* ------------------------------------------------------------- sources */
const SRC = [
  ['GitHub', 'github', 'Paste a repository, release or file link. New versions come from its releases, or its tags when it has none.'],
  ['Google Play', 'play', 'The version comes from the Play listing, the file from the matching APKPure or Aptoide copy. This one’s marked Alpha.'],
  ['F-Droid', 'fdroid', 'For apps installed from F-Droid, which signs its own builds.'],
  ['APKMirror', 'apkmirror', 'Checked through its API, with nothing to set up. Updates open the release page in your browser.'],
  ['GitLab', 'gitlab', 'gitlab.com and self-hosted servers, straight from the project’s releases.'],
  ['APKPure', 'apkpure', 'Covers most Play Store apps, with APK and XAPK downloads.'],
  ['IzzyOnDroid', 'fdroid', 'The developers’ own builds of open-source apps.'],
  ['Aptoide', 'aptoide', 'The newest trusted copy, and only when it’s signed like the app on your phone.'],
  ['Codeberg', 'gitea', 'Codeberg and other Forgejo or Gitea servers, from their releases.'],
  ['Uptodown', 'uptodown', 'The version comes from the Uptodown page. The file comes from APKPure or Aptoide.'],
  ['Galaxy Store', 'galaxy', 'Samsung’s own update check, with Samsung’s own download.']
];
(() => {
  const ball = $('#ball'), ans = $('#answer'); const chips = SRC.map(([n, i, t]) => { const b = document.createElement('button'); b.className = 'chip'; b.type = 'button'; b.innerHTML = `<i style="--m:url(${new URL(`art/${i}.svg`, document.baseURI).href})"></i>${n}`; b.setAttribute('aria-pressed', 'false'); ball.append(b); return b; });
  const pick = k => { chips.forEach((c, j) => c.setAttribute('aria-pressed', j === k)); ans.innerHTML = `<b>${SRC[k][0]}</b>${SRC[k][2]}`; };
  pick(0);
  if (calm || !M) { ball.style.cssText = 'height:auto;display:flex;flex-wrap:wrap;gap:12px;padding:0 var(--pad)'; chips.forEach((c, k) => { c.style.position = 'static'; c.onclick = () => pick(k); }); return; }
  let pen = null; const start = () => { if (pen) return; pen = new Box(ball, 1.1); chips.forEach((c, k) => { const w = c.offsetWidth, h = c.offsetHeight; const it = pen.add(c, w, h, w / 2 + 10 + rndx(k) * Math.max(1, pen.w - w - 20), -60 - k * 85, { round: 'pill', angle: (rndx(k + 40) - .5) * 1.4 }); c.onclick = () => { if (!it.dragged) { pick(k); M.Body.setVelocity(it.b, { x: (Math.random() - .5) * 8, y: -9 }); pen.run(); } it.dragged = false; }; }); };
  const rndx = i => { const x = Math.sin(i * 91.7 + 4.1) * 9173.31; return x - Math.floor(x); };
  chips.forEach(c => { c.style.transform = 'translateY(-300px)'; });
  document.fonts.ready.then(() => new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { start(); o.disconnect(); } }, { threshold: .15 }).observe(ball));
})();

/* ------------------------------------------------------------- builder */
(() => {
  const f = $('#paste'), i = $('#repo'), b = $('#pastebtn'), v = $('#bvid'), say = $('#really'), w = $('#works'); let s = 0;
  f.onsubmit = e => { e.preventDefault();
    if (s === 0) { i.value = 'https://gitlab.com/AuroraOSS/AuroraStore'; b.textContent = 'Build it'; s = 1; }
    else { s = 2; v.currentTime = 0; v.play().catch(() => {}); on(w, true); say.textContent = 'Building…'; b.disabled = true; b.textContent = 'Building…'; if (small()) w.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); } };
  v.addEventListener('timeupdate', () => { if (s === 2 && v.currentTime > 4.7) { on(w, false); say.textContent = 'Built. Yeah, really.'; s = 3; } });
  v.addEventListener('ended', () => { on(w, false); say.textContent = 'Built. Yeah, really.'; b.disabled = false; b.textContent = 'Build it again'; s = 1; });
})();

/* -------------------------------------------------------------- themes */
const TH = [['Blossom', '#FECCF5', '#63345D', '#492D2C'], ['Ocean', '#C2E2FF', '#034B79', '#283744'], ['Forest', '#B6EFC1', '#1B552C', '#2E392B'], ['Sunset', '#FED4BD', '#703409', '#462F26'], ['Lavender', '#E0D8FE', '#4C3B77', '#363244'], ['Ruby', '#FFD1D1', '#7A262F', '#482D2E'], ['Mint', '#A6EFDE', '#0D5448', '#263A37'], ['Lemon', '#EBE09E', '#524801', '#3A3524'], ['Graphite', '#D9DEE7', '#43484F', '#343539']];
(() => {
  const wrap = $('#swatches'), shot = $('#themeshot'); const nm = document.createElement('p'); nm.className = 'themename'; nm.setAttribute('aria-live', 'polite'); wrap.after(nm);
  let turn = 0; const swap = (k, n) => { const me = ++turn, src = `app/theme-${k}.webp`; shot.alt = `The Updates page in the ${n} theme`; if (shot.getAttribute('src') === src) return; if (calm || !shot.animate) { shot.src = src; return; }
    const top = new Image(); top.alt = ''; top.src = src; top.decode().catch(() => {}).then(() => { if (me !== turn) return; shot.after(top); top.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' }).finished.then(() => { if (me === turn) shot.src = src; return shot.decode().catch(() => {}); }).then(() => top.remove()); }); };
  const set = (k, focus) => { const [n, a, d, c] = TH[k]; root.style.setProperty('--accent', a); root.style.setProperty('--deep', d); root.style.setProperty('--card', c); nm.textContent = n; swap(k, n); bs.forEach((b, j) => { b.setAttribute('aria-checked', j === k); b.tabIndex = j === k ? 0 : -1; }); if (focus) bs[k].focus(); };
  const bs = TH.map(([n, a], k) => { const b = document.createElement('button'); b.className = 'sw'; b.style.setProperty('--c', a); b.setAttribute('role', 'radio'); b.setAttribute('aria-label', n); b.onclick = () => set(k); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); set((k + d + TH.length) % TH.length, true); } }; wrap.append(b); return b; });
  set(0); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { TH.forEach((_, k) => { new Image().src = `app/theme-${k}.webp`; }); o.disconnect(); } }, { rootMargin: '300px' }).observe(wrap);
})();

/* --------------------------------------------------------------- video */
(() => { const v = $('#promo'), s = $('#screen'); $('#play').onclick = () => { v.controls = true; on(s, true); v.play().catch(() => {}); v.focus(); }; v.addEventListener('ended', () => { v.controls = false; on(s, false); v.load(); }); new IntersectionObserver(e => { if (!e[0].isIntersecting) v.pause(); }).observe(v); })();
})();
