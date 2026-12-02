/* Loading intro: "HAMMAD KHAN" slides in, an original coupe assembles from its parts
   (Three.js, drawn like the site's sketches: paper panels, ink edges, red trim), launches off
   to the right, "LOADING COMPLETE", then the page is revealed.

   One GSAP timeline drives everything. The 3D car only *reads* timeline values (PARTS[n].t,
   S.*), so three.js can arrive late (or never) without stalling the intro.
   The head script in index.html decides whether the intro plays and owns HK.reveal/HK.endIntro. */
const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js';
const HK = (window.HK = window.HK || {});
const G = window.gsap;
const loader = document.getElementById('loader');

if (loader && document.documentElement.classList.contains('intro') && !HK.ended) {
  if (G) run(); else HK.endIntro();
} else if (loader) loader.remove();

function run() {
  HK.introStarted = true;
  scrollTo(0, 0);
  const q = s => loader.querySelector(s), qa = s => [...loader.querySelectorAll(s)];

  /* ---------- values the timeline animates and the renderer reads ---------- */
  const S = { orbit: 0, shadow: 0, settle: 0, rock: 0, drive: 0, blur: 0 };
  const PARTS = {};
  const part = n => (PARTS[n] = PARTS[n] || { t: 0 });

  // real readiness: the page's own load + web fonts (the progress bar waits for it, at most 2.5 s)
  let isReady = false;
  const ready = Promise.all([
    new Promise(r => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true }))),
    document.fonts ? document.fonts.ready : null,
  ]).then(() => { isReady = true; });

  const tl = HK.introTl = G.timeline({ onComplete: finish });
  const pct = q('#ldPct'), bar = q('.ld-bar b'), prog = { v: 0 };
  const setPct = () => { pct.textContent = Math.round(prog.v) + '%'; bar.style.transform = `scaleX(${prog.v / 100})`; };

  /* 0.0 — drafting lines, dots, the // mark */
  qa('.ld-lines path').forEach((p, i) => {
    const vertical = /V/.test(p.getAttribute('d'));
    tl.fromTo(p, vertical ? { scaleY: 0 } : { scaleX: 0 }, { scaleX: 1, scaleY: 1, transformOrigin: vertical ? '50% 0%' : '0% 50%', duration: .9, ease: 'power3.inOut' }, i * .06);
  });
  tl.to('#loader .ld-dot', { opacity: 1, duration: .3, stagger: .15 }, .3)
    .fromTo('#loader .ld-mark', { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: .6, ease: 'power3.out' }, .05);

  /* 0.35 — the name streaks in from the left */
  const streak = { x: '-62vw', skewX: -16, filter: 'blur(18px)', opacity: 0 };
  const land = { x: 0, skewX: 0, filter: 'blur(0px)', opacity: 1, duration: .85, ease: 'expo.out' };
  tl.fromTo('#loader .ld-l1', streak, land, .35)
    .fromTo('#loader .ld-l2', streak, land, .72)
    .fromTo('#loader .ld-progress', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .5 }, .5)
    .to(prog, { v: 90, duration: 2.4, ease: 'power1.inOut', onUpdate: setPct }, 1.05);

  /* 1.1–3.4 — parts fly in (schedule mirrors the build order in build3D) */
  const SCHEDULE = [
    ['chassis', 1.10, .55], ['wheelRL', 1.22, .7], ['wheelFL', 1.30, .7], ['wheelRR', 1.38, .7], ['wheelFR', 1.46, .7],
    ['engine', 1.62, .55], ['seats', 1.80, .5], ['bodyMid', 2.00, .6], ['bodyFront', 2.12, .6], ['bodyRear', 2.22, .6],
    ['cabin', 2.45, .55], ['glass', 2.62, .5], ['wing', 2.78, .5], ['splitter', 2.86, .45], ['details', 3.00, .45],
  ];
  SCHEDULE.forEach(([n, at, d]) => tl.to(part(n), { t: 1, duration: d, ease: n.startsWith('wheel') ? 'power2.out' : 'back.out(1.25)' }, at));
  tl.to(S, { shadow: 1, duration: 2.3, ease: 'power1.inOut' }, 1.1)
    .to(S, { orbit: 1, duration: 4.4, ease: 'sine.inOut' }, 0);

  /* 3.5 — wait for the real page load (max 2.5 s), finish the bar */
  tl.call(() => {
    if (isReady) return;
    tl.pause();
    Promise.race([ready, new Promise(r => setTimeout(r, 2500))]).then(() => tl.resume());
  }, null, 3.48)
    .to(prog, { v: 100, duration: .3, ease: 'power2.out', onUpdate: setPct }, 3.5);

  /* 3.55 — settle on the springs, 3.8 — rock back, 3.95 — launch */
  tl.to(S, { settle: 1, duration: .1, ease: 'power2.in' }, 3.55)
    .to(S, { settle: 0, duration: .5, ease: 'elastic.out(1, .45)' }, 3.65)
    .to(S, { rock: 1, duration: .16, ease: 'power2.out' }, 3.8)
    .to(S, { rock: 0, duration: .3, ease: 'power2.in' }, 3.96)
    .to(S, { drive: 1, duration: .6, ease: 'power3.in' }, 3.95)
    .to(S, { blur: 1, duration: .3, ease: 'power2.in' }, 4.15)
    .fromTo('#loader .ld-slash:not(.ink)', { x: '-160vw' }, { x: '260vw', duration: .8, ease: 'power2.inOut', immediateRender: false }, 4.0)
    .fromTo('#loader .ld-slash.ink', { x: '-160vw' }, { x: '260vw', duration: .8, ease: 'power2.inOut', immediateRender: false }, 4.07)
    .to(['#loader .ld-name', '#loader .ld-mark:not(.small)', '#loader .ld-progress', '#loader .ld-dot'],
      { x: '8vw', filter: 'blur(10px)', opacity: 0, duration: .38, ease: 'power2.in', stagger: .03 }, 4.08)
    .to('#loader .ld-lines', { opacity: .35, duration: .4 }, 4.1);

  /* 4.35 — LOADING COMPLETE */
  tl.to('#loader .ld-complete', { opacity: 1, duration: .01 }, 4.35)
    .fromTo('#loader .ld-done', { letterSpacing: '1.1em', opacity: 0 }, { letterSpacing: '.38em', opacity: 1, duration: .6, ease: 'expo.out' }, 4.35)
    .fromTo('#loader .ld-rule > i', { scaleX: 0 }, { scaleX: 1, duration: .45, ease: 'power3.out' }, 4.45)
    .fromTo('#loader .ld-rule .ld-mark i', { opacity: 0, x: -6 }, { opacity: 1, x: 0, duration: .25, stagger: .06 }, 4.5)
    .fromTo('#loader .ld-ring', { scale: .7, opacity: 0, rotation: -40 }, { scale: 1, opacity: 1, rotation: 0, duration: .8, ease: 'power3.out' }, 4.38);

  /* 4.95 — reveal the page: diagonal wipe led by the red slash */
  tl.addLabel('exit', 4.95)
    .call(() => HK.reveal(), null, 'exit')
    .fromTo(loader, { clipPath: 'polygon(0% 0%, 140% 0%, 140% 100%, -20% 100%)' },
      { clipPath: 'polygon(120% 0%, 140% 0%, 140% 100%, 100% 100%)', duration: .75, ease: 'power3.inOut' }, 'exit')
    .fromTo('#loader .ld-slash:not(.ink)', { x: '-25vw' }, { x: '125vw', duration: .75, ease: 'power3.inOut', immediateRender: false }, 'exit');   // rides the wipe's edge

  /* skip: button, Esc / Enter / Space, or a click anywhere */
  const skip = () => {
    if (tl.time() >= tl.labels.exit - .02) return;
    tl.seek('exit', true).resume();
  };
  q('#ldSkip').addEventListener('click', e => { e.stopPropagation(); skip(); });
  loader.addEventListener('click', skip);
  const onKey = e => { if (['Escape', 'Enter', ' '].includes(e.key)) { e.preventDefault(); skip(); } };
  addEventListener('keydown', onKey);
  q('#ldSkip').focus({ preventScroll: true });

  let teardown3D = () => {};
  function finish() {
    removeEventListener('keydown', onKey);
    teardown3D();
    HK.endIntro();
  }

  /* ---------- the 3D car (optional: the intro works without it) ---------- */
  import(THREE_URL).then(THREE => {
    if (HK.ended) return;
    teardown3D = build3D(THREE, q('#loaderCanvas'), S, part) || teardown3D;
  }).catch(() => {});
}

function build3D(THREE, canvas, S, part) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); }
  catch (e) { canvas.remove(); return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(24, 1, .1, 200);
  const disposables = [];
  const keep = x => (disposables.push(x), x);

  /* materials: the site's sketch palette */
  const fill = c => keep(new THREE.MeshBasicMaterial({ color: c, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, side: THREE.DoubleSide }));
  const M = {
    paper: fill('#f4f3f0'), shade: fill('#dcdad5'), glass: keep(new THREE.MeshBasicMaterial({ color: '#2b2d31', side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })), tyre: fill('#161616'), red: fill('#c62828'), dark: fill('#1e1f22'),
    ink: keep(new THREE.LineBasicMaterial({ color: '#111111' })), soft: keep(new THREE.LineBasicMaterial({ color: '#6f6f6f' })),
    tyreLine: keep(new THREE.LineBasicMaterial({ color: '#8a8a8a' })),
  };
  function solid(geo, mat, line = M.ink, angle = 24) {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(keep(geo), mat));
    if (line) g.add(new THREE.LineSegments(keep(new THREE.EdgesGeometry(geo, angle)), line));
    return g;
  }
  const box = (w, h, d, mat, line) => solid(new THREE.BoxGeometry(w, h, d), mat, line);
  const at = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };

  /* ---------- an original coupe: side profile (x = length, y = height), extruded across z ---------- */
  const TOP = [[-2.25, .56], [-2.22, .86], [-2.12, .95], [-1.8, .94], [-1.25, 1.05], [-.6, 1.19], [-.15, 1.21], [.28, 1.15],
    [.85, .87], [1.3, .85], [1.9, .76], [2.2, .62], [2.31, .44]];
  const lerpTab = (tab, x) => {
    if (x <= tab[0][0]) return tab[0][1];
    for (let i = 1; i < tab.length; i++) if (x <= tab[i][0]) { const [x0, y0] = tab[i - 1], [x1, y1] = tab[i]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0); }
    return tab[tab.length - 1][1];
  };
  const WR = .34, AXLE = .34, ARCH = .41, WX = 1.32, BELT = .87, CAB0 = -1.45, CAB1 = .85;
  const top = x => lerpTab(TOP, x);
  const lowerTop = x => (x > CAB0 && x < CAB1 ? Math.min(top(x), BELT) : top(x));
  const bottom = x => {
    let y = x > 2.05 ? .26 + (x - 2.05) * .3 : .24;
    for (const cx of [-WX, WX]) { const dx = x - cx; if (Math.abs(dx) < ARCH) y = Math.max(y, AXLE + Math.sqrt(ARCH * ARCH - dx * dx)); }
    return y;
  };
  function profile(x0, x1, upper, lower, n = 40) {
    const s = new THREE.Shape();
    for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; i ? s.lineTo(x, upper(x)) : s.moveTo(x, upper(x)); }
    for (let i = n; i >= 0; i--) { const x = x0 + (x1 - x0) * i / n; s.lineTo(x, lower(x)); }
    return s;
  }
  function slab(shape, depth, mat, line = M.ink, angle = 28) {
    const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: .025, bevelSize: .02, bevelSegments: 1, curveSegments: 6 });
    geo.translate(0, 0, -depth / 2);
    return solid(geo, mat, line, angle);
  }

  const car = new THREE.Group(), body = new THREE.Group();
  car.add(body);
  scene.add(car);
  const groups = {};
  const add = (name, parent, ...objs) => { const g = new THREE.Group(); objs.forEach(o => g.add(o)); parent.add(g); groups[name] = g; return g; };

  // chassis: rails, cross-members, axles
  add('chassis', car,
    at(box(3.5, .07, .07, M.dark, M.soft), 0, .3, .46), at(box(3.5, .07, .07, M.dark, M.soft), 0, .3, -.46),
    ...[-WX, -.45, .5, WX].map(x => at(box(.07, .07, .92, M.dark, M.soft), x, .3, 0)),
    ...[-WX, WX].map(x => at(solid(new THREE.CylinderGeometry(.035, .035, 1.62, 10), M.dark, M.soft), x, AXLE, 0, Math.PI / 2)));

  // wheels: tyre, 5-spoke rim face, red caliper
  function wheel(side) {
    const g = new THREE.Group();
    const tyre = new THREE.LatheGeometry([[.235, -.125], [.31, -.13], [.34, -.09], [.34, .09], [.31, .13], [.235, .125]].map(([r, y]) => new THREE.Vector2(r, y)), 36);
    tyre.rotateX(Math.PI / 2);
    g.add(solid(tyre, M.tyre, M.tyreLine, 30));
    const rim = new THREE.Group();
    rim.add(solid(new THREE.CylinderGeometry(.236, .236, .03, 36).rotateX(Math.PI / 2), M.shade, M.ink, 40));
    const spokes = [];
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * Math.PI * 2, b = a + .22;
      const z = side * .018;
      spokes.push(new THREE.Vector3(Math.cos(a) * .05, Math.sin(a) * .05, z), new THREE.Vector3(Math.cos(a) * .22, Math.sin(a) * .22, z),
        new THREE.Vector3(Math.cos(b) * .05, Math.sin(b) * .05, z), new THREE.Vector3(Math.cos(b) * .22, Math.sin(b) * .22, z));
    }
    rim.add(new THREE.LineSegments(keep(new THREE.BufferGeometry().setFromPoints(spokes)), M.ink));
    rim.add(solid(new THREE.CylinderGeometry(.05, .05, .04, 16).rotateX(Math.PI / 2), M.dark, M.ink));
    rim.position.z = side * .125;
    g.add(rim);
    const spin = new THREE.Group();          // spinning part (tyre + rim); caliper stays put
    while (g.children.length) spin.add(g.children[0]);
    g.add(spin);
    g.add(at(box(.16, .1, .07, M.red, M.ink), .1, .12, side * .06, 0, 0, -.5));
    g.userData.spin = spin;
    return g;
  }
  const W = {
    wheelFL: at(wheel(1), WX, AXLE, .8), wheelFR: at(wheel(-1), WX, AXLE, -.8),
    wheelRL: at(wheel(1), -WX, AXLE, .8), wheelRR: at(wheel(-1), -WX, AXLE, -.8),
  };
  Object.entries(W).forEach(([n, w]) => add(n, car, w));

  // engine + seats (visible while the body is still open)
  add('engine', body,
    at(box(.66, .34, .6, M.shade), 1.45, .52, 0),
    at(box(.56, .07, .16, M.paper), 1.45, .72, .17), at(box(.56, .07, .16, M.paper), 1.45, .72, -.17),
    at(solid(new THREE.CylinderGeometry(.05, .05, .5, 14), M.red, M.ink), 1.45, .74, 0, Math.PI / 2));
  const seat = z => [at(box(.42, .09, .42, M.dark, M.soft), -.25, .46, z), at(box(.09, .5, .42, M.dark, M.soft), -.48, .72, z, 0, 0, .18)];
  add('seats', body, ...seat(.34), ...seat(-.34));

  // body panels (the three lower sections fly in separately), cabin, glass
  const lower = (x0, x1) => slab(profile(x0, x1, lowerTop, bottom), 1.84, M.paper);
  add('bodyRear', body, lower(-2.25, -.86));
  add('bodyMid', body, lower(-.86, .86), at(box(1.62, .04, .012, M.red, null), 0, .32, .952), at(box(1.62, .04, .012, M.red, null), 0, .32, -.952),
    at(box(.36, .14, .012, M.dark, M.ink), -.62, .6, .952, 0, 0, .12), at(box(.36, .14, .012, M.dark, M.ink), -.62, .6, -.952, 0, 0, .12));
  add('bodyFront', body, lower(.86, 2.31));
  add('cabin', body, slab(profile(CAB0, CAB1, top, () => BELT), 1.46, M.paper));
  // windscreen, rear glass and side windows as thin dark panels on the cabin
  const pane = (x0, y0, x1, y1, w) => {
    const len = Math.hypot(x1 - x0, y1 - y0), g = solid(new THREE.PlaneGeometry(len, w), M.glass, M.ink);
    g.position.set((x0 + x1) / 2, (y0 + y1) / 2 + .045, 0);
    g.rotation.set(-Math.PI / 2, 0, 0); g.rotateOnWorldAxis(new THREE.Vector3(0, 0, 1), Math.atan2(y1 - y0, x1 - x0));
    return g;
  };
  const sideWin = z => {
    const s = profile(-1.3, .72, x => top(x) - .06, () => BELT + .05, 24);
    const g = solid(new THREE.ShapeGeometry(s), M.glass, M.ink);
    g.position.z = z;
    return g;
  };
  add('glass', body, pane(.8, .9, .32, 1.13, 1.34), pane(-.7, 1.18, -1.38, 1.02, 1.2), sideWin(.762), sideWin(-.762));

  // rear wing, front splitter, lights, mirrors, grille
  add('wing', body,
    at(box(.07, .2, .05, M.dark), -1.98, 1.04, .55), at(box(.07, .2, .05, M.dark), -1.98, 1.04, -.55),
    at(box(.36, .035, 1.78, M.paper), -2.02, 1.16, 0, 0, 0, .06),
    at(box(.34, .14, .02, M.dark), -2.02, 1.15, .9), at(box(.34, .14, .02, M.dark), -2.02, 1.15, -.9));
  add('splitter', body, at(box(.42, .03, 1.86, M.dark), 2.14, .23, 0), at(box(.02, .03, 1.86, M.red, null), 2.36, .23, 0));
  add('details', body,
    at(box(.26, .05, .42, M.dark), 2.16, .6, .56, 0, 0, -.42), at(box(.26, .05, .42, M.dark), 2.16, .6, -.56, 0, 0, -.42),
    at(box(.03, .06, .56, M.red, M.ink), -2.24, .82, .55), at(box(.03, .06, .56, M.red, M.ink), -2.24, .82, -.55),
    at(box(.14, .08, .12, M.dark), .66, .96, .84), at(box(.14, .08, .12, M.dark), .66, .96, -.84),
    at(box(.03, .14, .9, M.dark), 2.29, .38, 0));

  // soft ground shadow
  const sc = document.createElement('canvas'); sc.width = sc.height = 128;
  const cx = sc.getContext('2d'), grd = cx.createRadialGradient(64, 64, 4, 64, 64, 64);
  grd.addColorStop(0, 'rgba(0,0,0,.34)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
  cx.fillStyle = grd; cx.fillRect(0, 0, 128, 128);
  const shadowTex = keep(new THREE.CanvasTexture(sc));
  const shadowMat = keep(new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0 }));
  const shadow = new THREE.Mesh(keep(new THREE.PlaneGeometry(5.6, 2.8)), shadowMat);
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = .002;
  car.add(shadow);

  /* where each part starts (offset from its rest pose) */
  const FROM = {
    chassis: { x: -2.6, y: -.2, ry: .5 },
    wheelRL: { x: -6, rz: 6 / WR }, wheelFL: { x: -6, rz: 6 / WR }, wheelRR: { x: 6, rz: -6 / WR }, wheelFR: { x: 6, rz: -6 / WR },
    engine: { y: 2.6, rx: .6, rz: -.4 }, seats: { y: 2.2, ry: .6 },
    bodyMid: { y: 2.4, z: .4, rx: .25, rz: .08 }, bodyFront: { x: 3.2, y: 1.2, rz: -.45 }, bodyRear: { x: -3.2, y: 1.3, rz: .45 },
    cabin: { y: 2.8, rz: .2 }, glass: { y: 2.2, z: -.3 }, wing: { x: -1.6, y: 2.2, rz: .7 }, splitter: { x: 2.2, y: -.25, ry: .4 },
    details: { s: 0 },
  };
  const REST = {};
  Object.entries(groups).forEach(([n, g]) => { REST[n] = { p: g.position.clone(), r: g.rotation.clone() }; });

  function fit() {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    // fit the car's length to the width (phones: more of it), and its height to the screen height,
    // whichever needs the camera further away; short landscape screens are height-limited
    const byWidth = 2.55 / ((camera.aspect < 1 ? .8 : .6) * tan * camera.aspect);
    const byHeight = 1.1 / (.42 * tan);
    camera.userData.dist = Math.max(byWidth, byHeight);
    camera.setViewOffset(w, h, 0, -h * (camera.aspect < 1 ? .17 : .13), w, h);   // sit the car low, under the name
    camera.updateProjectionMatrix();
  }
  fit();
  addEventListener('resize', fit);

  const target = new THREE.Vector3(0, .6, 0);
  function render() {
    // parts
    Object.entries(groups).forEach(([n, g]) => {
      const f = FROM[n], r = REST[n], t = part(n).t, k = 1 - t;
      g.visible = t > .001;
      if (!f || !r) return;
      g.position.set(r.p.x + (f.x || 0) * k, r.p.y + (f.y || 0) * k, r.p.z + (f.z || 0) * k);
      g.rotation.set(r.r.x + (f.rx || 0) * k, r.r.y + (f.ry || 0) * k, r.r.z + (f.rz || 0) * k);
      if (f.s !== undefined) g.scale.setScalar(Math.max(.001, f.s + (1 - f.s) * t));
    });
    // settle, rock, launch
    body.position.y = -.045 * S.settle;
    body.rotation.z = .035 * S.rock;
    car.position.x = S.drive * 15;
    const roll = -car.position.x / WR;
    Object.entries(W).forEach(([n, w]) => {
      const f = FROM[n], t = part(n).t;
      w.userData.spin.rotation.z = (f.rz || 0) * (1 - t) + roll;
      w.rotation.z = 0;
    });
    shadowMat.opacity = S.shadow;
    canvas.style.filter = S.blur ? `blur(${(S.blur * 5).toFixed(2)}px)` : '';
    // camera: slow orbit around the front three-quarter view
    const az = .78 - .2 * S.orbit, el = .2, d = camera.userData.dist;
    camera.position.set(target.x + Math.sin(az) * Math.cos(el) * d, target.y + Math.sin(el) * d, target.z + Math.cos(az) * Math.cos(el) * d);
    camera.lookAt(target);
    renderer.render(scene, camera);
  }
  G.ticker.add(render);          // same clock as the timeline
  HK.introCar = true;

  return () => {
    G.ticker.remove(render);
    removeEventListener('resize', fit);
    disposables.forEach(d => d.dispose && d.dispose());
    renderer.dispose();
    try { renderer.forceContextLoss(); } catch (e) {}
    canvas.remove();
  };
}
