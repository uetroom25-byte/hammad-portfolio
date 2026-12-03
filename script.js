{
/* =====================================================================
   CONTENT — edit these to fill in Hammad's real details.
   The entries below are sample data.
   ===================================================================== */
const PROJECTS = [   // SAMPLE DATA — swap in your real projects and links
  { tag: 'AI Assistant', title: 'StudyPilot',            stack: 'React · OpenAI API · Vercel',        url: '#' },
  { tag: 'Full-stack',   title: 'CampusCart',            stack: 'JavaScript · MySQL · Tailwind CSS',  url: '#' },
  { tag: 'Algorithms',   title: 'PathFinder Visualizer', stack: 'TypeScript · C++ · Canvas',          url: '#' },
  { tag: 'Desktop App',  title: 'LibraryDesk',           stack: 'C# · SQL · OOP',                     url: '#' },
];
const TIMELINE = [   // SAMPLE DATA — swap in your real studies and experience
  { badge: 'Undergraduate',        dates: '2022 – Present', title: 'BS Computer Science',         org: 'Capital Institute of Technology', place: 'Islamabad', text: 'Data structures, databases and software engineering; building full-stack and AI projects alongside coursework.' },
  { badge: 'Intermediate',         dates: '2020 – 2022',    title: 'FSc Pre-Engineering',         org: 'Cadet College',                   place: 'Pakistan',  text: 'Mathematics and physics; first programs written in Python and C++.' },
  { badge: 'Secondary School',     dates: '2018 – 2020',    title: 'Matriculation (Science)',     org: 'Model School',                    place: 'Islamabad', text: 'Computer science elective; led the school\'s first coding club.' },
  { badge: 'Experience',           dates: 'Summer 2024',    title: 'Full-Stack Developer Intern', org: 'Northstar Labs',                  place: 'Islamabad', text: 'Built React dashboards and REST endpoints on MySQL; cut page load time by about 30%.' },
  { badge: 'Engineering Practice', dates: 'Ongoing',        title: 'AI tools & web apps',         org: 'Independent projects',            place: '',          text: 'LLM-powered assistants, algorithm visualizers and open-source contributions.' },
];

/* ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const G = window.gsap, ST = window.ScrollTrigger;
const hasGsap = !!(G && ST);
const MP = window.MotionPathPlugin;
if (hasGsap) G.registerPlugin(ST, ...(MP ? [MP] : [])); else root.classList.add('no-gsap');
const EMAIL = document.body.dataset.email;

/* ---------- Photo (falls back to the placeholder until assets/hammad.jpg exists) ---------- */
{
  const src = document.body.dataset.photo, fb = document.body.dataset.photoFallback, probe = new Image();
  const set = s => $$('img.photo').forEach(i => { i.src = s; });
  probe.onload = () => set(src); probe.onerror = () => set(fb); probe.src = src;
}

/* ---------- Email links ---------- */
$$('.js-email').forEach(a => { a.textContent = EMAIL; a.href = 'mailto:' + EMAIL; });
$$('.js-email-plain').forEach(a => { a.href = 'mailto:' + EMAIL; a.title = EMAIL; });

/* ---------- Projects ---------- */
const arrow = '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12 12 4M5.5 4H12v6.5"/></svg>';
const VIEWS = ['view-front', 'view-rear', 'view-side', 'view-top'];
$('#folders').innerHTML = PROJECTS.map((p, i) => `
  <div class="rv">
    <a class="folder" href="${esc(p.url)}" aria-label="${esc(p.title)}">
      <span class="tab"></span><span class="bk"></span>
      <span class="paper"><img class="paper-art" src="assets/cars/${VIEWS[i % VIEWS.length]}.webp" alt=""><span class="relative inline-block rounded-[2px] bg-[#e9e9e7] px-[5px] py-px text-[10px] font-bold uppercase tracking-[.04em]">${esc(p.tag)}</span><b class="relative mt-[3px] block truncate text-[clamp(11.5px,.9vw,13.5px)] leading-[1.2] tracking-[-.02em]">${esc(p.title)}</b><small class="relative mt-px block truncate text-[11px] leading-[1.2] text-[#444] [transform:rotate(1.5deg)]">${esc(p.stack)}</small></span>
      <span class="pocket"><b class="text-[clamp(13px,1.15vw,16.5px)] leading-[1.15] tracking-[-.03em]">${esc(p.title)}</b><i class="arr grid size-[30px] flex-none place-items-center rounded-md bg-[#2f2f31] text-white not-italic">${arrow}</i></span>
    </a>
    <p class="mt-3 pl-[3px] text-[12px] uppercase tracking-[.01em] text-mute">${esc(p.tag)} <a class="whitespace-nowrap text-[12.5px] font-semibold normal-case text-ink" href="${esc(p.url)}">View details ↗</a></p>
  </div>`).join('');

/* ---------- Timeline ---------- */
const OFFSET = ['', 'md:mt-[78px]', 'md:mt-[15px]', 'md:mt-[78px]', 'md:mt-[15px]'];
const tl = $('#tl'), tlsvg = $('#tlsvg'), tlpaths = $('#tlpaths'), tlrect = $('#tlrect');
tl.insertAdjacentHTML('beforeend', TIMELINE.map((t, i) => `
  <article class="tl-item rv relative md:pt-14 ${OFFSET[i % OFFSET.length]}">
    <span class="node absolute left-[-46px] top-0 z-[1] grid size-8 place-items-center rounded-full border-[1.4px] border-ink bg-paper md:left-[44%]"></span>
    <p><span class="inline-block rounded-[2px] bg-btn px-[7px] py-1 text-[10.5px] font-semibold tracking-[-.01em] text-btn-ink">${esc(t.badge)}</span><span class="ml-2 inline-block whitespace-nowrap text-[12px] text-mute">${esc(t.dates)}</span></p>
    <h4 class="mt-4 text-[clamp(20px,1.6vw,23px)] font-semibold leading-[1.07] tracking-[-.03em]">${esc(t.title)}</h4>
    <p class="mt-4 text-[15px] leading-[1.35] tracking-[-.02em]">${esc(t.org)}</p>
    ${t.place ? `<p class="mt-1.5 text-[12.5px] text-mute">${esc(t.place)}</p>` : ''}
    <p class="mt-4 text-[13px] leading-[1.5] text-mute">${esc(t.text)}</p>
  </article>`).join(''));

const lerp = (a, b, t) => a + (b - a) * t;
function splitCubic(p0, p1, p2, p3, t) {           // de Casteljau: split at t
  const L = (a, b) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  const a = L(p0, p1), b = L(p1, p2), c = L(p2, p3), d = L(a, b), e = L(b, c), f = L(d, e);
  return [[p0, a, d, f], [f, e, c, p3]];
}
const C = s => `M${s[0]} C${s[1]} ${s[2]} ${s[3]}`;
function drawTimeline() {
  if (innerWidth < 900) { tlpaths.innerHTML = ''; return; }
  // offsets ignore transforms, so reveal animations can't knock the line off the nodes
  const pts = $$('.tl-item', tl).map(a => { const n = $('.node', a); return [a.offsetLeft + n.offsetLeft + n.offsetWidth / 2, a.offsetTop + n.offsetTop + n.offsetHeight / 2]; });
  const W = tl.offsetWidth, H = tl.offsetHeight;
  tlsvg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  tlrect.setAttribute('height', H + 40);
  if (!hasGsap || reduce) tlrect.setAttribute('width', W + 40);
  let out = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i], p3 = pts[i + 1], dx = (p3[0] - p0[0]) * .5;
    const seg = [p0, [p0[0] + dx, p0[1]], [p3[0] - dx, p3[1]], p3];
    if (i < pts.length - 2) out += `<path d="${C(seg)}"/>`;
    else { const [s1, s2] = splitCubic(...seg, .62); out += `<path d="${C(s1)}"/><path d="${C(s2)}" stroke-dasharray="3 5"/>`; }
  }
  tlpaths.innerHTML = out;
  // one continuous path for the race car to follow
  let race = `M${pts[0]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i], p3 = pts[i + 1], dx = (p3[0] - p0[0]) * .5;
    race += ` C${[p0[0] + dx, p0[1]]} ${[p3[0] - dx, p3[1]]} ${p3}`;
  }
  $('#raceline').setAttribute('d', race);
  if (buildRaceCar) buildRaceCar();
}
let buildRaceCar = null;
const tlObs = new ResizeObserver(drawTimeline); tlObs.observe(tl);

/* The loading intro (loader.js) resolves HK.introDone when it starts revealing the page;
   without an intro it is already resolved. The hero's own entrance waits for it. */
const introDone = (window.HK && window.HK.introDone) || Promise.resolve();

/* ---------- Smooth scrolling (Lenis driven by GSAP's ticker) ---------- */
let lenis = null;
if (hasGsap && window.Lenis && !reduce) {
  lenis = new window.Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 1 });
  lenis.on('scroll', ST.update);
  G.ticker.add(t => lenis.raf(t * 1000));
  G.ticker.lagSmoothing(0);
  if (root.classList.contains('intro')) { lenis.stop(); introDone.then(() => { lenis.start(); ST.refresh(); }); }
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  if (id.length < 2) return;
  const target = id === '#top' ? 0 : document.getElementById(id.slice(1));
  if (target === null) return;
  e.preventDefault();
  setMenu(false);
  if (lenis) lenis.scrollTo(target, { offset: target === 0 ? 0 : -70, duration: 1.5, easing: t => 1 - Math.pow(1 - t, 4) });
  else if (target === 0) scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
});

/* ---------- Theme ---------- */
$('#themeBtn').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  $('#themeColor').setAttribute('content', root.dataset.theme === 'dark' ? '#0c0d0e' : '#f2f1ee');   // mobile browser bar
  if (hasGsap && !reduce) G.fromTo('main, footer', { opacity: .6 }, { opacity: 1, duration: .5, ease: 'power2.out', clearProps: 'opacity' });
});

/* ---------- Popovers (menu + chat) ---------- */
function pop(el, open, origin) {
  if (hasGsap) G.to(el, { autoAlpha: open ? 1 : 0, y: open ? 0 : -6, scale: open ? 1 : .96, transformOrigin: origin, duration: open ? .32 : .2, ease: open ? 'power3.out' : 'power2.in', overwrite: true });
  else { el.style.visibility = open ? 'visible' : 'hidden'; el.style.opacity = open ? 1 : 0; }
}
const menu = $('#menu'), menuBtn = $('#menuBtn');
let menuOpen = false;
function setMenu(open) {
  if (open === menuOpen) return;
  menuOpen = open; menuBtn.setAttribute('aria-expanded', open); pop(menu, open, '50% 0%');
}
menuBtn.addEventListener('click', e => { e.stopPropagation(); setMenu(!menuOpen); });
document.addEventListener('click', e => { if (!e.target.closest('.pill')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { setMenu(false); setChat(false); } });

/* ---------- Typewriter + caret ---------- */
const typed = $('#typed'), phrases = typed.dataset.phrases.split('|');
if (hasGsap && !reduce) {
  G.to('#caret', { opacity: 0, duration: .5, repeat: -1, yoyo: true, ease: 'steps(1)' });
  introDone.then(() => {
    const tw = G.timeline({ repeat: -1, delay: 2.4 });
    phrases.forEach((p, i) => {
      const next = phrases[(i + 1) % phrases.length], del = { n: p.length }, add = { n: 0 };
      tw.to(del, { n: 0, duration: p.length * .028, ease: 'none', onUpdate: () => { typed.textContent = p.slice(0, Math.round(del.n)); } }, i ? '+=2.4' : 0)
        .to(add, { n: next.length, duration: next.length * .055, ease: 'none', onUpdate: () => { typed.textContent = next.slice(0, Math.round(add.n)); } }, '+=.15');
    });
  });
}

/* ---------- Scroll animations ---------- */
const fly = $('#fly'), flyIn = $('#flyIn'), sH = $('#slotHero'), sA = $('#slotAbout');
/* Assembly section: pinned while the 3D wheel (wheel.js) explodes. Created before other
   triggers so everything below accounts for the pin spacing. wheel.js reads HK.assembly. */
window.HK = window.HK || {};
HK.assembly = { progress: reduce ? .85 : 0, pinned: false };
const steps = $$('#steps .step');
const setStep = p => { const k = Math.min(steps.length - 1, Math.floor(p * steps.length * 1.05)); steps.forEach((s, i) => s.classList.toggle('on', i <= k)); };
if (hasGsap && !reduce) {
  const onUpdate = self => { HK.assembly.progress = self.progress; setStep(self.progress); };
  // Wide, tall screens: pin the section while the wheel comes apart.
  // Phones, tablets and short windows: no pin (it would hide the steps); explode as the section scrolls past.
  G.matchMedia().add({ big: '(min-width: 900px) and (min-height: 620px)', small: '(max-width: 899px), (max-height: 619px)' }, ctx => {
    const big = ctx.conditions.big;
    ST.create(big
      ? { trigger: '#assembly', pin: '#assemblyPin', start: 'top top', end: '+=150%', scrub: true, onUpdate }
      : { trigger: '#assembly', start: 'top 70%', end: 'bottom 60%', scrub: true, onUpdate });
    HK.assembly.pinned = big;
  });
} else steps.forEach(s => s.classList.add('on'));
// If the Three.js module never arrives (offline, blocked CDN), show the sketch instead.
setTimeout(() => { if (!HK.wheelReady) { $('#wheelCanvas').hidden = true; $('#wheelFallback').classList.remove('hidden'); } }, 7000);

if (hasGsap && !reduce) {
  root.classList.add('flight');

  // Hero entrance (held until the loading intro starts its reveal)
  const intro = G.timeline({ paused: true, defaults: { ease: 'power4.out' } });
  intro.from('.hero-line', { yPercent: 55, autoAlpha: 0, rotationX: -40, transformOrigin: '50% 100%', transformPerspective: 900, duration: 1.3, stagger: .14 })
       .from('.hero .chev', { x: i => (i ? 46 : -46), autoAlpha: 0, duration: 1.1 }, '-=1')
       .from('.hero-fade', { y: 24, autoAlpha: 0, duration: 1, stagger: .1 }, '-=.8')
       .from([fly, sH], { autoAlpha: 0, duration: 1.1, ease: 'power2.out' }, '-=.9');

  // Photo card: hero slot → About slot. Only transforms change per frame; slots are measured on refresh.
  let A, B;
  const docRect = el => { const r = el.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; };
  const measure = () => { A = docRect(sH); B = docRect(sA); G.set(fly, { width: B.w, height: B.h }); };
  measure();
  ST.addEventListener('refreshInit', measure);
  // web fonts change line heights after first paint; re-measure everything once they land
  if (document.fonts) document.fonts.ready.then(() => ST.refresh());
  G.set(flyIn, { transformPerspective: 1000 });
  G.timeline({ scrollTrigger: { start: 0, end: () => Math.max(1, B.y + B.h / 2 - innerHeight / 2), scrub: 1.1, invalidateOnRefresh: true } })
    .fromTo(fly, { x: () => A.x + A.w / 2 - B.w / 2, y: () => A.y + A.h / 2 - B.h / 2, scale: () => A.w / B.w },
                 { x: () => B.x, y: () => B.y, scale: 1, ease: 'power2.inOut', duration: 1 }, 0)
    .fromTo(flyIn, { rotationX: 14, rotationY: 0 }, { rotationX: 0, rotationY: 360, ease: 'power2.inOut', duration: 1 }, 0)
    .to(flyIn, { rotationZ: -6, z: 70, duration: .5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 0);

  // Hero blueprint plates drift; dimension lines draw outward from their labels
  $$('.hero-plates .plate').forEach((pl, i) => G.to(pl, { yPercent: i % 2 ? -22 : -12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } }));
  intro.from('.hero-plates .plate', { autoAlpha: 0, scale: .94, duration: 1.6, stagger: .12, ease: 'power2.out' }, .4)
       .from('.hero-dim > i', { scaleX: 0, scaleY: 0, duration: 1.2, ease: 'power3.inOut', stagger: .08 }, .9)
       .from('.hero-dim > span', { autoAlpha: 0, duration: .6, ease: 'none' }, 1.3);
  introDone.then(() => intro.play());

  // Spec sheet: the car drives in from the right, brakes, settles on its springs
  const carTl = G.timeline({ scrollTrigger: { trigger: '.car-stage', start: 'top 92%', end: 'center 55%', scrub: 1.2 } });
  carTl.fromTo('#specCar', { xPercent: 75, skewX: -9, autoAlpha: 0 }, { xPercent: 0, skewX: 0, autoAlpha: 1, ease: 'power3.out', duration: 1 })
       .fromTo('.speed path', { autoAlpha: 1, scaleX: 1.4, transformOrigin: '100% 50%' }, { autoAlpha: 0, scaleX: .2, ease: 'power2.out', duration: .9 }, 0)
       .to('#specCar', { y: 5, rotation: .5, transformOrigin: '30% 100%', duration: .18, ease: 'power1.out' }, '>-.08')
       .to('#specCar', { y: 0, rotation: 0, duration: .3, ease: 'back.out(3)' });
  G.from('.spec-dim > i', { scaleX: 0, scaleY: 0, ease: 'power3.inOut', duration: 1.1, stagger: .06, scrollTrigger: { trigger: '.car-stage', start: 'center 70%' } });
  G.from('.spec-dim > span', { autoAlpha: 0, duration: .5, delay: .6, scrollTrigger: { trigger: '.car-stage', start: 'center 70%' } });
  G.from('.spec tr', { autoAlpha: 0, x: 18, duration: .6, stagger: .06, ease: 'power2.out', scrollTrigger: { trigger: '.spec', start: 'top 85%' } });

  // Parts list: exploded aero drawing floats in, leader lines drop to each column
  G.from('.aero img', { autoAlpha: 0, y: 40, scale: .96, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.aero', start: 'top 85%' } });
  G.from('.callouts .leader', { scaleY: 0, transformOrigin: '50% 0', duration: .9, stagger: .15, ease: 'power2.inOut', scrollTrigger: { trigger: '.callouts', start: 'top 85%' } });

  // Experience: the side-view car drives the race line, lighting nodes as it passes
  const car = $('#racecar'), nodes = () => $$('.node', tl);
  let carTween = null;
  buildRaceCar = () => {
    if (!MP || innerWidth < 900) return;
    if (!/C/.test($('#raceline').getAttribute('d') || '')) return;   // timeline not drawn yet
    if (carTween) { if (carTween.scrollTrigger) carTween.scrollTrigger.kill(); carTween.kill(); carTween = null; }
    try { carTween = G.to(car, {
      motionPath: { path: '#raceline', align: '#raceline', alignOrigin: [.5, .86], autoRotate: true },
      ease: 'none',
      scrollTrigger: {
        trigger: tl, start: 'top 80%', end: 'bottom 70%', scrub: 1,
        onUpdate: self => { const n = nodes(); n.forEach((el, i) => el.classList.toggle('lit', self.progress >= i / (n.length - 1) - .02)); },
      },
    }); } catch (err) { carTween = null; car.style.display = 'none'; }
  };
  buildRaceCar();

  // Reveals
  G.set('.rv', { autoAlpha: 0, y: 26 });
  ST.batch('.rv', { start: 'top 90%', once: true, onEnter: els => G.to(els, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', stagger: .09, overwrite: true }) });

  // Section heads drift a touch slower than the page
  $$('.sec-head').forEach(h => G.fromTo(h, { y: 36 }, { y: -12, ease: 'none', scrollTrigger: { trigger: h, start: 'top bottom', end: 'bottom top', scrub: true } }));

  // Timeline draws itself; nodes pop in
  G.fromTo(tlrect, { attr: { width: 0 } }, { attr: { width: () => tl.offsetWidth + 40 }, ease: 'none', scrollTrigger: { trigger: tl, start: 'top 80%', end: 'bottom 70%', scrub: 1, invalidateOnRefresh: true } });
  ST.batch('.node', { start: 'top 85%', once: true, onEnter: els => G.from(els, { scale: 0, duration: .7, ease: 'back.out(2.4)', stagger: .12 }) });

  // Folder + button hovers
  $$('.folder').forEach(f => {
    const p = $('.paper', f), arr = $('.arr', f);
    const on = () => { G.to(p, { yPercent: -16, rotation: 1, duration: .55, ease: 'power3.out', overwrite: 'auto' }); G.to(f, { y: -5, duration: .55, ease: 'power3.out', overwrite: 'auto' }); G.to(arr, { backgroundColor: '#ffffff', color: '#111111', duration: .25 }); };
    const off = () => { G.to(p, { yPercent: 0, rotation: 3, duration: .6, ease: 'power3.out', overwrite: 'auto' }); G.to(f, { y: 0, duration: .6, ease: 'power3.out', overwrite: 'auto' }); G.to(arr, { backgroundColor: '#2f2f31', color: '#ffffff', duration: .25 }); };
    f.addEventListener('mouseenter', on); f.addEventListener('mouseleave', off);
    f.addEventListener('focus', on); f.addEventListener('blur', off);
  });
  $$('.btn').forEach(b => {
    b.addEventListener('mouseenter', () => G.to(b, { y: -2, duration: .3, ease: 'power2.out' }));
    b.addEventListener('mouseleave', () => G.to(b, { y: 0, duration: .3, ease: 'power2.out' }));
  });

  if (document.fonts) document.fonts.ready.then(() => ST.refresh());
  addEventListener('load', () => ST.refresh());
} else if (hasGsap) {
  // Reduced motion: plain fades, no movement
  ST.batch('.rv', { start: 'top 95%', once: true, onEnter: els => G.to(els, { autoAlpha: 1, duration: .4 }) });
}

/* ---------- Contact form (opens the visitor's mail app; never claims "sent") ---------- */
const form = $('#form'), status = $('#status');
form.addEventListener('submit', e => {
  e.preventDefault();
  const f = form.elements, name = f.name.value.trim(), mail = f.email.value.trim(), msg = f.message.value.trim();
  if (!name || !msg || !/^\S+@\S+\.\S+$/.test(mail)) {
    status.style.color = '#b3261e';
    status.textContent = 'Please add your name, a valid email and a message.';
    if (hasGsap && !reduce) G.fromTo(form, { x: -6 }, { x: 0, duration: .5, ease: 'elastic.out(1.2,.3)' });
    return;
  }
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent('Portfolio enquiry from ' + name)}&body=${encodeURIComponent(msg + '\n\n— ' + name + ' (' + mail + ')')}`;
  status.style.color = '';
  status.textContent = `Opening your mail app with this message. If nothing opens, email ${EMAIL} directly.`;
  location.href = href;
});

/* ---------- Ask Assistant (answers from this page's own content; no network) ---------- */
const chat = $('#chat'), askBtn = $('#askBtn'), msgs = $('#msgs');
let chatOpen = false;
const say = (text, me) => {
  const d = document.createElement('div');
  d.className = me ? 'msg max-w-[88%] justify-self-end rounded-xl bg-btn px-3 py-2 text-[14px] leading-[1.45] text-btn-ink' : 'msg max-w-[88%] rounded-xl bg-field px-3 py-2 text-[14px] leading-[1.45]';
  d.textContent = text; msgs.append(d); msgs.scrollTop = msgs.scrollHeight;
  if (hasGsap && !reduce) G.from(d, { y: 10, autoAlpha: 0, duration: .35, ease: 'power2.out' });
};
const txt = el => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
const KB = [
  { k: /skill|stack|tech|language|tool|know|use|framework|database|sql|react|python/i, a: () => 'Hammad\'s stack — ' + $$('.stack-col').map(c => txt($('h3', c)) + ': ' + $$('li', c).map(txt).join(', ')).join('. ') + '.' },
  { k: /project|built|build|work|portfolio|github|made/i, a: () => 'Featured projects: ' + PROJECTS.map(p => p.title).join(', ') + '. Open a folder in the Projects section for details.' },
  { k: /experience|job|intern|timeline|career|employ/i, a: () => 'Timeline: ' + TIMELINE.map(t => `${t.title} — ${t.org} (${t.dates})`).join('; ') + '.' },
  { k: /study|studies|education|university|degree|college|school/i, a: () => 'Currently at: ' + txt($('.now')) + '.' },
  { k: /contact|email|hire|reach|mail|talk|available/i, a: () => `You can reach Hammad at ${EMAIL}, or use the form in the "Let's talk" section.` },
  { k: /who|about|hammad|yourself|bio/i, a: () => 'Hammad Khan — Software Engineer & Web Developer. ' + txt($('#bio')) },
];
const answer = q => { const hit = KB.find(x => x.k.test(q)); return hit ? hit.a() : 'I can answer questions about Hammad\'s skills, projects, experience, studies, or how to get in touch.'; };
const ask = q => { say(q, true); setTimeout(() => say(answer(q)), 280); };
function setChat(open) {
  if (open === chatOpen) return;
  chatOpen = open; askBtn.setAttribute('aria-expanded', open); pop(chat, open, '100% 100%');
  if (open && !msgs.childElementCount) say('Hi! I\'m Hammad\'s portfolio assistant. Ask me about his skills, projects, or experience.');
  if (open) setTimeout(() => $('#chatIn').focus(), 50);
}
if (hasGsap) { G.set(menu, { y: -6, scale: .96 }); G.set(chat, { y: -6, scale: .96 }); }
askBtn.addEventListener('click', () => setChat(!chatOpen));
$('#chatClose').addEventListener('click', () => setChat(false));
$('#sugs').innerHTML = ['What\'s his tech stack?', 'Show projects', 'Experience', 'How to contact?'].map(s => `<button class="cursor-pointer rounded-[14px] border border-line px-2.5 py-1.5 text-[12.5px] text-ink" type="button">${esc(s)}</button>`).join('');
$('#sugs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) ask(b.textContent); });
$('#chatForm').addEventListener('submit', e => { e.preventDefault(); const i = $('#chatIn'); const q = i.value.trim(); if (q) { ask(q); i.value = ''; } });

/* ---------- Engine sound: synthesised with Web Audio (no audio file) ----------
   "Vroom vroom": two throttle blips while the car revs, then the launch with one gear change,
   fading and dropping in pitch as it disappears down the road. Times (s) match the footer timeline. */
function engineSound(ctx, dest, t) {
  const END = 2.7;
  const at = (param, pts, k = 1, exp = false) => {
    param.setValueAtTime(pts[0][1] * k, t);
    pts.slice(1).forEach(([s, v]) => exp ? param.exponentialRampToValueAtTime(v * k, t + s) : param.linearRampToValueAtTime(v * k, t + s));
  };
  // engine speed (Hz of the main tone): idle, blip, blip, launch, shift, pull away, doppler drop
  const RPM = [[0, 46], [.16, 150], [.36, 62], [.52, 172], [.72, 80], [1.25, 205], [1.33, 128], [1.95, 215], [2.6, 165]];
  const THROTTLE = [[0, .2], [.08, .95], [.3, .4], [.44, 1], [.66, .45], [.8, 1], [1.3, .8], [1.4, 1], [1.95, .45], [2.6, 0]];
  const TONE = [[0, 500], [.16, 2300], [.36, 700], [.52, 2700], [.72, 900], [1.25, 3200], [1.33, 1900], [1.95, 1300], [2.6, 350]];

  const out = ctx.createGain(); out.gain.value = 0;
  const comp = ctx.createDynamicsCompressor();
  const volume = ctx.createGain(); volume.gain.value = 2;      // overall loudness (1 = original, 2 ≈ +6 dB)
  out.connect(comp).connect(volume).connect(dest);
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 3;
  const grit = ctx.createWaveShaper();
  grit.curve = Float32Array.from({ length: 1024 }, (_, i) => Math.tanh(3 * (i / 511.5 - 1)));
  const pulse = ctx.createGain(); pulse.gain.value = .6;          // cylinder firing: amplitude pulses
  pulse.connect(grit).connect(lp).connect(out);

  const saw = ctx.createOscillator(); saw.type = 'sawtooth';
  const saw2 = ctx.createOscillator(); saw2.type = 'sawtooth'; saw2.detune.value = 14;
  const sub = ctx.createOscillator(); sub.type = 'square';
  const subGain = ctx.createGain(); subGain.gain.value = .5;
  saw.connect(pulse); saw2.connect(pulse); sub.connect(subGain).connect(pulse);
  const lfo = ctx.createOscillator(); lfo.type = 'triangle';
  const lfoDepth = ctx.createGain(); lfoDepth.gain.value = .4;
  lfo.connect(lfoDepth).connect(pulse.gain);

  // exhaust hiss: band-passed noise that follows the throttle
  const noise = ctx.createBufferSource();
  const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * END), ctx.sampleRate);
  const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  noise.buffer = buf;
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 700; bp.Q.value = .7;
  const hiss = ctx.createGain(); hiss.gain.value = 0;
  noise.connect(bp).connect(hiss).connect(out);

  at(saw.frequency, RPM, 1, true); at(saw2.frequency, RPM, 1, true); at(sub.frequency, RPM, .5, true); at(lfo.frequency, RPM, .5, true);
  at(lp.frequency, TONE, 1, true);
  at(out.gain, THROTTLE, .5);
  at(hiss.gain, THROTTLE, .12);
  [saw, saw2, sub, lfo, noise].forEach(n => { n.start(t); n.stop(t + END); });
  saw.onended = () => out.disconnect();
}
// One audio context for the whole page (the loading intro uses it too, via HK.audio / HK.engineSound).
let audioCtx = null;
window.HK = window.HK || {};
HK.audio = () => {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!audioCtx && HK.earlyAudio) audioCtx = HK.earlyAudio;   // started by the head script on intro loads
  if (!audioCtx && AC) { try { audioCtx = new AC(); } catch (e) { /* no sound is fine */ } }
  return audioCtx;
};
HK.engineSound = engineSound;
function vroom() {
  const ctx = HK.audio();
  if (!ctx) return;
  try {
    if (ctx.state === 'suspended') ctx.resume();   // the click itself lets browsers start audio
    engineSound(ctx, ctx.destination, ctx.currentTime + .02);
  } catch (e) { /* no sound is fine */ }
}

/* ---------- Footer illustration: reveal, parallax, and the car launches on click ---------- */
{
  const art = $('#footerArt'), scene = $('#footerScene'), wm = $('#wm'), car = $('#footerCar'),
        hint = $('#footerHint'), speed = $('#footerSpeed'), puffs = $('#footerPuffs');
  if (hasGsap && !reduce) {
    G.fromTo(scene, { clipPath: 'inset(100% 0 0 0)', yPercent: 8, scale: 1.08 },
      { clipPath: 'inset(0% 0 0 0)', yPercent: 0, scale: 1, ease: 'power2.out',
        scrollTrigger: { trigger: art, start: 'top 95%', end: 'top 35%', scrub: 1 } });
    G.fromTo(wm, { x: 80 }, { x: -80, ease: 'none',
      scrollTrigger: { trigger: art, start: 'top bottom', end: 'bottom top', scrub: true } });
  }

  // exhaust puffs sit on the four tailpipes (positions in % of the car layer)
  const PIPES = [[66, 71], [70.5, 71], [76, 71], [80.5, 71]];
  puffs.innerHTML = PIPES.map(([x, y]) => `<i class="absolute block size-[7%] rounded-full opacity-0" style="left:${x}%;top:${y}%;aspect-ratio:1;height:auto;background:radial-gradient(circle,rgb(60 60 60/.55),rgb(60 60 60/0) 70%);transform:translate(-50%,-50%)"></i>`).join('');

  let busy = false;
  function launch() {
    if (busy) return;
    busy = true;
    vroom();
    art.setAttribute('aria-label', 'The car is driving off');
    hint.textContent = 'Vroom…';
    if (!hasGsap) { car.style.visibility = 'hidden'; setTimeout(() => { car.style.visibility = ''; busy = false; hint.textContent = 'Click to launch ↝'; }, 1600); return; }
    const done = () => { busy = false; art.setAttribute('aria-label', 'Launch the car'); hint.textContent = 'Click to launch ↝'; };
    if (reduce) {
      G.timeline({ onComplete: done }).to(car, { autoAlpha: 0, duration: .4 }).to(car, { autoAlpha: 1, duration: .5, delay: .8 });
      return;
    }
    const tl = G.timeline({ onComplete: done });
    // rev: the car squats and shivers, exhaust puffs
    tl.to(car, { y: 3, duration: .14, ease: 'power1.out' })
      .to(car, { x: '+=1.5', duration: .045, repeat: 7, yoyo: true, ease: 'none' }, '<')
      .fromTo('#footerPuffs i', { autoAlpha: .9, scale: .4 }, { autoAlpha: 0, scale: 2.6, xPercent: -40, yPercent: 20, duration: .9, stagger: .06, ease: 'power2.out' }, '<.1')
      // launch: down the road toward the vanishing point on the right
      .to(car, { scale: .06, x: 0, y: 0, transformOrigin: '96% 84%', filter: 'blur(1.2px)', duration: 1.25, ease: 'power3.in' }, '>-.45')
      .fromTo(speed, { autoAlpha: 0, scaleX: .2, transformOrigin: '100% 50%' }, { autoAlpha: .7, scaleX: 1, duration: .5, ease: 'power2.out' }, '<.35')
      .to(speed, { autoAlpha: 0, duration: .6 }, '>')
      .set(car, { autoAlpha: 0 })
      // a beat later it rolls back into its spot
      .set(car, { scale: 1, filter: 'blur(0px)', x: 60, transformOrigin: '50% 50%' }, '+=.7')
      .to(car, { autoAlpha: 1, x: 0, duration: 1.1, ease: 'power3.out' })
      .to(car, { y: 2, duration: .12, ease: 'power1.out' }, '>-.15')
      .to(car, { y: 0, duration: .35, ease: 'back.out(3)' });
    G.fromTo(hint, { scale: .88 }, { scale: 1, duration: .45, ease: 'back.out(3)' });
  }
  art.addEventListener('click', launch);
  art.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); launch(); } });
}
}
