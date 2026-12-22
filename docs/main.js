(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const small = () => innerWidth <= 760;
const root = document.documentElement;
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
    this.el = el; this.items = []; this.on = false; this.engine = M.Engine.create({ enableSleeping: false }); this.engine.gravity.y = gravity;
    this.walls(); let w = innerWidth;
    addEventListener('resize', () => { if (Math.abs(innerWidth - w) > 1) { w = innerWidth; this.walls(); this.items.forEach(i => { if (i.b.position.x > this.w - 30) M.Body.setPosition(i.b, { x: this.w - 80, y: i.b.position.y }); }); } });
    new IntersectionObserver(e => { this.on = e[0].isIntersecting; if (this.on) this.run(); }).observe(el);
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
    if (el.parentNode !== this.el) this.el.append(el); const it = { el, b, w, h, x, y, a: angle }; this.items.push(it); M.Composite.add(this.engine.world, b); this.grab(it); this.draw(it); if (this.on) this.run(); return it;
  }
  grab(it) {
    let c = null, moved = 0, sx, sy; const at = e => { const r = this.el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    it.el.addEventListener('pointerdown', e => { if (e.button) return; const p = at(e); sx = e.clientX; sy = e.clientY; moved = 0; try { it.el.setPointerCapture(e.pointerId); } catch {}
      c = M.Constraint.create({ pointA: p, bodyB: it.b, pointB: { x: p.x - it.b.position.x, y: p.y - it.b.position.y }, stiffness: .16, damping: .12, length: 0 }); M.Composite.add(this.engine.world, c); });
    it.el.addEventListener('pointermove', e => { if (c) { c.pointA = at(e); moved = Math.max(moved, Math.hypot(e.clientX - sx, e.clientY - sy)); } });
    const up = () => { if (c) { M.Composite.remove(this.engine.world, c); c = null; it.dragged = moved > 8; } };
    it.el.addEventListener('pointerup', up); it.el.addEventListener('pointercancel', up); it.el.addEventListener('lostpointercapture', up);
  }
  draw(i) { const p = i.b.position; i.el.style.transform = `translate3d(${(p.x - i.w / 2).toFixed(1)}px,${(p.y - i.h / 2).toFixed(1)}px,0) rotate(${i.b.angle.toFixed(4)}rad)`; }
  run() { if (this.going) return; this.going = true; let last = performance.now(), acc = 0; const f = now => { if (!this.on || document.hidden) { this.going = false; return; } acc = Math.min(acc + now - last, 50); last = now; while (acc >= 1000 / 60) { M.Engine.update(this.engine, 1000 / 60); acc -= 1000 / 60; } this.items.forEach(i => this.draw(i)); requestAnimationFrame(f); }; requestAnimationFrame(f); }
  clear() { this.items.forEach(i => { i.el.remove(); M.Composite.remove(this.engine.world, i.b); }); this.items = []; }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) boxes.forEach(b => b.on && b.run()); });
const boxes = [];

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
if (!calm && M) { box = new Box(pit); boxes.push(box); fresh(); }

let auto = 0;
const ride = (to, ms) => { cancelAnimationFrame(auto); const from = scrollY, t0 = performance.now(); const f = n => { const k = clamp((n - t0) / ms); scrollTo({ top: from + (to - from) * k, behavior: 'instant' }); if (k < 1) auto = requestAnimationFrame(f); }; auto = requestAnimationFrame(f); };
['wheel', 'touchstart', 'keydown'].forEach(e => addEventListener(e, () => cancelAnimationFrame(auto), { passive: true }));
byhand.onclick = () => {
  if (calm || !box) { $('#reveal').scrollIntoView(); return; }
  if (clicks >= SAY.length) { const r = opening.offsetHeight - innerHeight; ride(opening.offsetTop + r * .80, 5600); return; }
  const [next, bg, items, say] = SAY[clicks++]; byhand.textContent = next; stage.style.setProperty('--bg', bg); count.hidden = false; count.textContent = say; items.forEach((k, i) => drop(k, i * 130));
};

/* ----------------------------------------------------- scroll storytelling */
const phone = $('#phone'), clips = $$('#phone video'), steps = $$('.step'), app = $('.app'), logo3d = $('#logo3d');
let clip = -1;
const setClip = i => { if (i === clip) return; clip = i; clips.forEach((v, j) => { v.classList.toggle('on', j === i); if (j === i && !calm && inApp) { if (!v.src) v.src = `app/${v.dataset.clip}.mp4`; v.currentTime = 0; v.play().catch(() => {}); } else v.pause(); }); };
let inApp = false;
new IntersectionObserver(e => { inApp = e[0].isIntersecting; if (inApp) { const c = clip; clip = -1; setClip(Math.max(0, c)); } else clips.forEach(v => v.pause()); }, { rootMargin: '30% 0px' }).observe(app);
setClip(0);
const logovid = $('#logovid');
const on = (e, b) => e.classList.toggle('on', b);
let queued = false;
const scrolled = () => {
  queued = false; const vh = innerHeight;
  if (!calm) {
    const r = opening.getBoundingClientRect(), p = clamp(-r.top / (r.height - vh));
    if (r.bottom > -vh) {
      const f = p > .10 && p < .72; stage.classList.toggle('frozen', p > .10);
      hero.style.opacity = 1 - clamp((p - .06) / .06); hero.style.visibility = p > .13 ? 'hidden' : '';
      veil.style.opacity = p < .30 ? clamp((p - .10) / .05) * .55 : clamp(.72 + Math.max(0, p - .42) / .10);
      on(yeah, f && p > .15 && p < .30); on(nope, p >= .30 && p < .52);
      if (p >= .335 && !dropped && box) { dropped = true; box.walls(false); box.engine.gravity.y = 2.6; box.items.forEach(i => M.Body.setAngularVelocity(i.b, (Math.random() - .5) * .3)); stage.style.setProperty('--bg', '#000'); }
      if (p < .09 && dropped && box) fresh();
      const now = p >= .58; if (now !== hit) { hit = now; on(reveal, hit); stage.classList.toggle('shake', hit); if (hit && navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) navigator.vibrate(40); if (hit && logovid.dataset.src) { if (!logovid.src) logovid.src = logovid.dataset.src; logovid.play().then(() => logo3d.classList.add('film')).catch(() => {}); } else logovid.pause(); }
    }
  }
  const a = app.getBoundingClientRect();
  if (a.top < vh && a.bottom > 0) { let best = 0, d = 1e9; steps.forEach((s, i) => { const b = s.getBoundingClientRect(), k = Math.abs(b.top + b.height / 2 - vh * .55); if (k < d) { d = k; best = i; } }); setClip(best);
    if (!calm) { const q = clamp((vh - a.top) / (a.height)); phone.style.setProperty('--ry', (small() ? 7 : 15) * Math.cos(q * Math.PI * 3.2) * -1 + 'deg'); phone.style.setProperty('--rx', 4 * Math.sin(q * Math.PI * 2.5) + 'deg'); phone.style.setProperty('--rz', 2.4 * Math.cos(q * Math.PI * 2.2) + 'deg'); } }
};
const ask = () => { if (!queued) { queued = true; requestAnimationFrame(scrolled); } };
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); scrolled();
if (!calm) stage.addEventListener('pointermove', e => { logo3d.style.setProperty('--ry', (e.clientX / innerWidth - .5) * 34 + 'deg'); logo3d.style.setProperty('--rx', (.5 - e.clientY / innerHeight) * 24 + 'deg'); }, { passive: true });

/* ------------------------------------------------------ grass you can touch */
(() => {
  const sec = $('#grass'), cv = $('#blades'), g = cv.getContext('2d'), fly = $('#fly'), rnd = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  const daisy = new Image(), shroom = new Image(), bug = new Image(); daisy.src = 'art/daisy.webp'; shroom.src = 'art/mushroom.webp'; bug.src = 'art/ladybird.webp';
  let W, H, B, F, live = false, px = -9999, py = 0, vx = 0, fx = 0, fy = 0, tx = null, ty = null;
  const make = () => { const dpr = Math.min(devicePixelRatio || 1, 1.5); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(clamp(W / 3.1, 190, 460)), tall = clamp(H * .52, 170, 330);
    B = Array.from({ length: n }, (_, i) => { const z = rnd(i + 5e3), h = (.5 + rnd(i + 1e3) * .75) * tall * (.72 + .28 * z); return { x: rnd(i) * (W + 60) - 30, y: H + 26 - (1 - z) * tall * .34, h, w: 5 + rnd(i + 2e3) * 7 * (.6 + z * .6), l: (rnd(i + 3e3) - .5) * .5, z, a: 0, v: 0, c: `hsl(${146 - rnd(i + 4e3) * 44} ${44 + z * 14}% ${13 + z * 24 + rnd(i + 6e3) * 9}%)`, c2: `hsl(${120 - rnd(i + 4e3) * 34} ${52 + z * 14}% ${25 + z * 28 + rnd(i + 6e3) * 9}%)` }; }).sort((a, b) => a.z - b.z);
    F = Array.from({ length: Math.round(clamp(W / 170, 3, 9)) }, (_, i) => ({ x: (i + .25 + rnd(i + 70) * .5) * W / Math.round(clamp(W / 170, 3, 9)), k: i % 4 === 1 ? 1 : i % 4 === 3 ? 2 : 0, s: (.75 + rnd(i + 80) * .5) * clamp(W * .1, 58, 104), y: H - tall * (.42 + rnd(i + 90) * .34), a: 0, v: 0 }));
    fx = W * .7; fy = sec.clientHeight * .5; };
  const frame = t => { if (!live) return; g.clearRect(0, 0, W, H); const R = 120; let fi = 0;
    for (let i = 0; i < B.length; i++) { const b = B[i]; const wind = Math.sin(t * .0011 + b.x * .006) * .09 + Math.sin(t * .0027 + b.x * .017) * .035; let f = (wind + b.l * .5 - b.a) * .045; const dx = b.x + Math.sin(b.a) * b.h * .7 - px, near = Math.abs(dx) < R && py > b.y - b.h * 1.25; if (near) f += (Math.sign(dx || 1) * (1 - Math.abs(dx) / R) * .05) + clamp(vx * .0011, -.09, .09); b.v = (b.v + f) * .9; b.a = clamp(b.a + b.v, -1.25, 1.25);
      const s = Math.sin(b.a), c = Math.cos(b.a), X = b.x + s * b.h, Y = b.y - c * b.h, mx = b.x + s * b.h * .28, my = b.y - b.h * .55; g.fillStyle = i % 3 ? b.c : b.c2; g.beginPath(); g.moveTo(b.x - b.w, b.y + 30); g.quadraticCurveTo(mx - b.w * .7, my, X, Y); g.quadraticCurveTo(mx + b.w * .7, my, b.x + b.w, b.y + 30); g.fill();
      if (i === Math.floor(B.length * (.55 + .4 * fi / F.length)) && fi < F.length) { const o = F[fi++], im = [daisy, shroom, bug][o.k]; const d2 = o.x - px; let q = (Math.sin(t * .001 + o.x) * .1 - o.a) * .05; if (Math.abs(d2) < R && py > o.y - o.s) q += Math.sign(d2) * .03 + clamp(vx * .0009, -.07, .07); o.v = (o.v + q) * .9; o.a += o.v; if (im.complete && im.naturalWidth) { const hh = o.s * im.naturalHeight / im.naturalWidth; g.save(); g.translate(o.x, o.y + hh); g.rotate(o.a); g.drawImage(im, -o.s / 2, -hh, o.s, hh); g.restore(); } } }
    vx *= .86;
    const gx = tx ?? W * (.5 + .36 * Math.sin(t * .00037)), gy = ty ?? sec.clientHeight * (.5 + .06 * Math.sin(t * .0009)); const ox = fx; fx += (gx - fx) * .025; fy += (gy - 50 - fy) * .025; fly.style.transform = `translate(${fx - 45 + Math.sin(t * .005) * 14}px,${fy + Math.sin(t * .0075) * 18}px) rotate(${clamp((fx - ox) * 9, -40, 40)}deg)`;
    requestAnimationFrame(frame); };
  const move = e => { const r = cv.getBoundingClientRect(), s = sec.getBoundingClientRect(), x = e.clientX - r.left; if (px > -999) vx = clamp(vx + (x - px) * 1.2, -140, 140); px = x; py = e.clientY - r.top; tx = e.clientX - s.left; ty = e.clientY - s.top; }, out = () => { px = -9999; tx = ty = null; };
  sec.addEventListener('pointermove', move, { passive: true }); sec.addEventListener('pointerdown', move, { passive: true }); sec.addEventListener('pointerleave', out); sec.addEventListener('pointercancel', out);
  make(); let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; make(); if (calm) { live = true; frame(0); live = false; } } });
  if (calm) { live = true; daisy.onload = bug.onload = shroom.onload = () => { live = true; const q = requestAnimationFrame; frame(0); live = false; }; frame(0); live = false; }
  else new IntersectionObserver(e => { const v = e[0].isIntersecting; if (v && !live) { live = true; requestAnimationFrame(frame); } else if (!v) live = false; }).observe(sec);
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
  let pen = null; const start = () => { if (pen) return; pen = new Box(ball, 1.1); boxes.push(pen); chips.forEach((c, k) => { const w = c.offsetWidth, h = c.offsetHeight; const it = pen.add(c, w, h, w / 2 + 10 + rndx(k) * Math.max(1, pen.w - w - 20), -60 - k * 85, { round: 'pill', angle: (rndx(k + 40) - .5) * 1.4 }); c.onclick = () => { if (!it.dragged) { pick(k); M.Body.setVelocity(it.b, { x: (Math.random() - .5) * 8, y: -9 }); } it.dragged = false; }; }); };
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
  v.addEventListener('timeupdate', () => { if (s === 2 && v.currentTime > 6.05) { on(w, false); say.textContent = 'Built. Yeah, really.'; s = 3; } });
  v.addEventListener('ended', () => { on(w, false); say.textContent = 'Built. Yeah, really.'; b.disabled = false; b.textContent = 'Build it again'; s = 1; });
})();

/* -------------------------------------------------------------- themes */
const TH = [['Blossom', '#FECCF5', '#63345D', '#492D2C'], ['Ocean', '#C2E2FF', '#034B79', '#283744'], ['Forest', '#B6EFC1', '#1B552C', '#2E392B'], ['Sunset', '#FED4BD', '#703409', '#462F26'], ['Lavender', '#E0D8FE', '#4C3B77', '#363244'], ['Ruby', '#FFD1D1', '#7A262F', '#482D2E'], ['Mint', '#A6EFDE', '#0D5448', '#263A37'], ['Lemon', '#EBE09E', '#524801', '#3A3524'], ['Graphite', '#D9DEE7', '#43484F', '#343539']];
(() => {
  const wrap = $('#swatches'), shot = $('#themeshot'); const nm = document.createElement('p'); nm.className = 'themename'; nm.setAttribute('aria-live', 'polite'); wrap.after(nm);
  const set = (k, focus) => { const [n, a, d, c] = TH[k]; root.style.setProperty('--accent', a); root.style.setProperty('--deep', d); root.style.setProperty('--card', c); nm.textContent = n; shot.src = `app/theme-${k}.webp`; shot.alt = `The Updates page in the ${n} theme`; bs.forEach((b, j) => { b.setAttribute('aria-checked', j === k); b.tabIndex = j === k ? 0 : -1; }); if (focus) bs[k].focus(); };
  const bs = TH.map(([n, a], k) => { const b = document.createElement('button'); b.className = 'sw'; b.style.setProperty('--c', a); b.setAttribute('role', 'radio'); b.setAttribute('aria-label', n); b.onclick = () => set(k); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); set((k + d + TH.length) % TH.length, true); } }; wrap.append(b); return b; });
  set(0); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { TH.forEach((_, k) => { new Image().src = `app/theme-${k}.webp`; }); o.disconnect(); } }, { rootMargin: '300px' }).observe(wrap);
})();

/* --------------------------------------------------------------- video */
(() => { const v = $('#promo'), s = $('#screen'); $('#play').onclick = () => { v.controls = true; on(s, true); v.play().catch(() => {}); v.focus(); }; v.addEventListener('ended', () => { v.controls = false; on(s, false); v.load(); }); new IntersectionObserver(e => { if (!e[0].isIntersecting) v.pause(); }).observe(v); })();
})();
