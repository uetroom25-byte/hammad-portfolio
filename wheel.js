/* Exploded wheel assembly — Three.js, drawn to match the pencil/blueprint sketches.
   Parts are paper-coloured fills with ink edge lines. Scroll progress comes from the
   pinned #assembly section (script.js writes window.HK.assembly.progress). */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js';

const canvas = document.getElementById('wheelCanvas');
const fallback = document.getElementById('wheelFallback');
const HK = (window.HK = window.HK || {});
HK.assembly = HK.assembly || { progress: .85 };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function useFallback() {
  if (canvas) canvas.hidden = true;
  if (fallback) fallback.classList.remove('hidden');
}

let renderer = null;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
} catch (e) {
  renderer = null;
}

if (!canvas || !renderer) {
  useFallback();
} else {
  HK.wheelReady = true;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  /* ---------- palette: always the light-theme drawing colours (in dark mode the canvas sits on a paper .sheet) ---------- */
  const M = {
    paper: new THREE.MeshBasicMaterial({ color: '#f2f1ee', polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, side: THREE.DoubleSide }),
    tyre: new THREE.MeshBasicMaterial({ color: '#161616', polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, side: THREE.DoubleSide }),
    red: new THREE.MeshBasicMaterial({ color: '#c62828', polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }),
    ink: new THREE.LineBasicMaterial({ color: '#111111' }),
    soft: new THREE.LineBasicMaterial({ color: '#6b6b6b' }),
    tyreLine: new THREE.LineBasicMaterial({ color: '#8a8a8a' }),
  };
  function applyTheme() { requestRender(); }

  /* ---------- geometry helpers (axle = X axis) ---------- */
  const alongX = g => { g.rotateZ(-Math.PI / 2); return g; };
  function solid(geo, fill, line = M.ink, angle = 18) {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(geo, fill));
    g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, angle), line));
    return g;
  }
  function ring(r, x, mat, seg = 96) {
    const pts = [];
    for (let i = 0; i <= seg; i++) { const a = (i / seg) * Math.PI * 2; pts.push(new THREE.Vector3(x, Math.cos(a) * r, Math.sin(a) * r)); }
    return new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat);
  }
  function smallRing(r, x, cy, cz, mat, seg = 18) {
    const pts = [];
    for (let i = 0; i <= seg; i++) { const a = (i / seg) * Math.PI * 2; pts.push(new THREE.Vector3(x, cy + Math.cos(a) * r, cz + Math.sin(a) * r)); }
    return new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat);
  }

  /* ---------- parts ---------- */
  // Tyre: lathe profile + tread lines
  const tyre = new THREE.Group();
  {
    const prof = [[.98, -.3], [1.16, -.33], [1.3, -.3], [1.37, -.2], [1.39, -.08], [1.39, .08], [1.37, .2], [1.3, .3], [1.16, .33], [.98, .3]]
      .map(([r, y]) => new THREE.Vector2(r, y));
    tyre.add(solid(alongX(new THREE.LatheGeometry(prof, 96)), M.tyre, M.tyreLine, 12));
    for (const x of [-.17, -.05, .05, .17]) tyre.add(ring(1.395, x, M.tyreLine));
    const tread = [];
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2, c = Math.cos(a) * 1.396, s = Math.sin(a) * 1.396;
      tread.push(new THREE.Vector3(-.17, c, s), new THREE.Vector3(-.05, c, s), new THREE.Vector3(.05, c, s), new THREE.Vector3(.17, c, s));
    }
    tyre.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(tread), M.tyreLine));
    tyre.add(ring(1.12, -.335, M.tyreLine), ring(1.12, .335, M.tyreLine));   // sidewall bead lines
  }

  // Rim: barrel, lip, 5 twin spokes, hub, centre cap
  const rim = new THREE.Group();
  {
    rim.add(solid(alongX(new THREE.CylinderGeometry(.97, .97, .56, 96, 1, true)), M.paper));
    const lip = new THREE.TorusGeometry(.985, .035, 8, 96); lip.rotateY(Math.PI / 2); lip.translate(-.28, 0, 0);
    rim.add(solid(lip, M.paper, M.ink, 40));
    rim.add(ring(.9, -.27, M.soft));
    for (let k = 0; k < 5; k++) {
      for (const d of [-.11, .11]) {
        const a = (k / 5) * Math.PI * 2 + d;
        const sp = new THREE.BoxGeometry(.07, .66, .075);
        const m = solid(sp, M.paper);
        m.position.set(-.2, Math.cos(a) * .6, Math.sin(a) * .6);
        m.rotation.x = a;
        m.rotation.z = .1;
        rim.add(m);
      }
    }
    const hub = solid(alongX(new THREE.CylinderGeometry(.27, .31, .24, 40)), M.paper); hub.position.x = -.14; rim.add(hub);
    const cap = solid(alongX(new THREE.CylinderGeometry(.11, .11, .06, 32)), M.paper); cap.position.x = -.28; rim.add(cap);
  }

  // Lug nuts (hex)
  const nuts = new THREE.Group();
  const nutList = [];
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2 + Math.PI / 5;
    const n = solid(alongX(new THREE.CylinderGeometry(.055, .055, .13, 6)), M.paper, M.ink, 30);
    n.userData.a = a;
    nutList.push(n); nuts.add(n);
  }

  // Brake disc: rotor, hat, drilled holes, slots
  const disc = new THREE.Group();
  {
    disc.add(solid(alongX(new THREE.CylinderGeometry(.82, .82, .07, 96)), M.paper));
    const hat = solid(alongX(new THREE.CylinderGeometry(.36, .36, .2, 48)), M.paper); hat.position.x = -.09; disc.add(hat);
    disc.add(ring(.46, -.036, M.soft), ring(.79, -.036, M.soft));
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2, r = [.53, .62, .71][i % 3];
      disc.add(smallRing(.022, -.037, Math.cos(a) * r, Math.sin(a) * r, M.ink, 12));
    }
    const slots = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + .13;
      for (let j = 0; j < 6; j++) {
        const t0 = j / 6, t1 = (j + 1) / 6;
        const r0 = .5 + t0 * .28, r1 = .5 + t1 * .28, a0 = a + t0 * .35, a1 = a + t1 * .35;
        slots.push(new THREE.Vector3(-.037, Math.cos(a0) * r0, Math.sin(a0) * r0), new THREE.Vector3(-.037, Math.cos(a1) * r1, Math.sin(a1) * r1));
      }
    }
    disc.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(slots), M.soft));
  }

  // Caliper: annular sector extruded across the disc (does not spin)
  const caliper = new THREE.Group();
  {
    const s = new THREE.Shape();
    const a0 = Math.PI * .28, a1 = Math.PI * .72, ro = .97, ri = .58;
    s.absarc(0, 0, ro, a0, a1, false);
    s.absarc(0, 0, ri, a1, a0, true);
    const geo = new THREE.ExtrudeGeometry(s, { depth: .34, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 2, curveSegments: 24 });
    geo.translate(0, 0, -.17);
    geo.rotateY(Math.PI / 2);
    caliper.add(solid(geo, M.red, M.ink, 30));
    for (const y of [.74, .84]) { const b = solid(alongX(new THREE.CylinderGeometry(.03, .03, .42, 10)), M.paper, M.ink, 30); b.position.set(0, y, -.22); caliper.add(b); }
  }

  /* ---------- scene ---------- */
  const scene = new THREE.Scene();
  const spinning = new THREE.Group();          // parts that rotate with the wheel
  spinning.add(tyre, rim, nuts, disc);
  const rig = new THREE.Group();
  rig.add(spinning, caliper);
  scene.add(rig);

  const camera = new THREE.PerspectiveCamera(30, 1, .1, 100);
  const LOOK = new THREE.Vector3(.35, -.05, 0);
  function frameCamera(aspect) {
    camera.aspect = aspect;
    const dist = 7.1 * Math.max(1, 1.2 / aspect);
    const dir = new THREE.Vector3(-.78, .3, .55).normalize();
    camera.position.copy(LOOK).addScaledVector(dir, dist);
    camera.lookAt(LOOK);
    camera.updateProjectionMatrix();
  }

  /* ---------- explode ---------- */
  const clamp = v => Math.min(1, Math.max(0, v));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  let cur = HK.assembly.progress, spin = 0, last = performance.now();
  let yaw = 0, yawTarget = 0;
  function layout(p) {
    nuts.position.x = -.33 - 2.35 * p;
    nutList.forEach((n, i) => {
      const r = .18 + .26 * p, a = n.userData.a;
      n.position.set(-(i % 2) * .25 * p, Math.cos(a) * r, Math.sin(a) * r);
    });
    rim.position.x = -1.05 * p;
    tyre.position.x = .7 * p;
    disc.position.x = .36 + 1.6 * p;
    caliper.position.set(.36 + 2.45 * p, .35 * p, 0);
  }
  function draw(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    cur += (HK.assembly.progress - cur) * (reduce ? 1 : .1);
    const p = ease(clamp((cur - .06) / .74));
    layout(p);
    if (!reduce) spin += dt * .35;
    spinning.rotation.x = spin + p * Math.PI * .8;
    yaw += (yawTarget - yaw) * .06;
    rig.rotation.y = yaw;
    rig.rotation.z = -.04 + p * .06;
    renderer.render(scene, camera);
    HK.wheelState = { progress: +cur.toFixed(3), explode: +p.toFixed(3), frames: (HK.wheelState?.frames || 0) + 1 };
  }

  /* ---------- sizing, visibility, input ---------- */
  function resize() {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    renderer.setSize(r.width, r.height, false);
    frameCamera(r.width / r.height);
    requestRender();
  }
  function requestRender() { if (!running) requestAnimationFrame(draw); }
  let running = false;
  const setRunning = on => {
    if (on === running || reduce) return;
    running = on;
    renderer.setAnimationLoop(on ? draw : null);
  };
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([e]) => { setRunning(e.isIntersecting); if (e.isIntersecting) requestRender(); }, { rootMargin: '120px' }).observe(canvas);
  new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if (!reduce) addEventListener('pointermove', e => { yawTarget = ((e.clientX / innerWidth) - .5) * .35; }, { passive: true });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); useFallback(); });

  applyTheme();
  resize();
  layout(ease(clamp((cur - .06) / .74)));
  renderer.render(scene, camera);
}
