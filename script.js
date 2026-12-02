{
/* =====================================================================
   CONTENT — edit these to fill in Hammad's real details.
   Anything in [Square Brackets] is a placeholder.
   ===================================================================== */
const PROJECTS = [
  { tag: '[Category]', title: '[Project One]',   stack: '[Stack · Stack · Stack]', url: '#' },
  { tag: '[Category]', title: '[Project Two]',   stack: '[Stack · Stack · Stack]', url: '#' },
  { tag: '[Category]', title: '[Project Three]', stack: '[Stack · Stack · Stack]', url: '#' },
  { tag: '[Category]', title: '[Project Four]',  stack: '[Stack · Stack · Stack]', url: '#' },
];
const TIMELINE = [
  { badge: 'Undergraduate',        dates: '[20XX – Present]', title: '[Degree Title]',            org: '[University Name]',   place: '[City]', text: '[One or two lines on what you study and focus on.]' },
  { badge: 'Intermediate',         dates: '[20XX – 20XX]',    title: '[Intermediate Program]',    org: '[College Name]',      place: '[City]', text: '[One or two lines on this stage of your studies.]' },
  { badge: 'Secondary School',     dates: '[20XX – 20XX]',    title: '[Matriculation / O-Level]', org: '[School Name]',       place: '[City]', text: '[A highlight or achievement from school.]' },
  { badge: 'Experience',           dates: '[20XX]',           title: '[Job Title]',               org: '[Company Name]',      place: '[City]', text: '[What you did and what you were responsible for.]' },
  { badge: 'Engineering Practice', dates: '[Ongoing]',        title: '[Practice Area]',           org: '[Focus / Specialty]', place: '',       text: '[What you build in your own time.]' },
];

/* ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const G = window.gsap, ST = window.ScrollTrigger;
const hasGsap = !!(G && ST);
if (hasGsap) G.registerPlugin(ST); else root.classList.add('no-gsap');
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
$('#folders').innerHTML = PROJECTS.map(p => `
  <div class="rv">
    <a class="folder" href="${esc(p.url)}" aria-label="${esc(p.title)}">
      <span class="tab"></span><span class="bk"></span>
      <span class="paper"><span class="inline-block rounded-[2px] bg-[#e9e9e7] px-[5px] py-px text-[9px] font-bold uppercase tracking-[.04em]">${esc(p.tag)}</span><b class="mt-[3px] block truncate text-[clamp(11.5px,.9vw,13.5px)] leading-[1.2] tracking-[-.02em]">${esc(p.title)}</b><small class="mt-px block truncate text-[10px] leading-[1.2] text-[#444] [transform:rotate(1.5deg)]">${esc(p.stack)}</small></span>
      <span class="pocket"><b class="text-[clamp(13px,1.15vw,16.5px)] leading-[1.15] tracking-[-.03em]">${esc(p.title)}</b><i class="arr grid size-[30px] flex-none place-items-center rounded-md bg-[#2f2f31] text-white not-italic">${arrow}</i></span>
    </a>
    <p class="mt-3 pl-[3px] text-[12px] uppercase tracking-[.01em] text-mute">${esc(p.tag)} <a class="text-[12.5px] font-semibold normal-case text-ink" href="${esc(p.url)}">View details ↗</a></p>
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
}
const tlObs = new ResizeObserver(drawTimeline); tlObs.observe(tl);

/* ---------- Smooth scrolling (Lenis driven by GSAP's ticker) ---------- */
let lenis = null;
if (hasGsap && window.Lenis && !reduce) {
  lenis = new window.Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 1 });
  lenis.on('scroll', ST.update);
  G.ticker.add(t => lenis.raf(t * 1000));
  G.ticker.lagSmoothing(0);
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
  try { localStorage.setItem('hk-theme', root.dataset.theme); } catch (e) {}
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
  const tw = G.timeline({ repeat: -1, delay: 2.4 });
  phrases.forEach((p, i) => {
    const next = phrases[(i + 1) % phrases.length], del = { n: p.length }, add = { n: 0 };
    tw.to(del, { n: 0, duration: p.length * .028, ease: 'none', onUpdate: () => { typed.textContent = p.slice(0, Math.round(del.n)); } }, i ? '+=2.4' : 0)
      .to(add, { n: next.length, duration: next.length * .055, ease: 'none', onUpdate: () => { typed.textContent = next.slice(0, Math.round(add.n)); } }, '+=.15');
  });
}

/* ---------- Scroll animations ---------- */
const fly = $('#fly'), flyIn = $('#flyIn'), sH = $('#slotHero'), sA = $('#slotAbout');
if (hasGsap && !reduce) {
  root.classList.add('flight');

  // Hero entrance
  const intro = G.timeline({ defaults: { ease: 'power4.out' } });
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
  G.set(flyIn, { transformPerspective: 1000 });
  G.timeline({ scrollTrigger: { start: 0, end: () => Math.max(1, B.y + B.h / 2 - innerHeight / 2), scrub: 1.1, invalidateOnRefresh: true } })
    .fromTo(fly, { x: () => A.x + A.w / 2 - B.w / 2, y: () => A.y + A.h / 2 - B.h / 2, scale: () => A.w / B.w },
                 { x: () => B.x, y: () => B.y, scale: 1, ease: 'power2.inOut', duration: 1 }, 0)
    .fromTo(flyIn, { rotationX: 14, rotationY: 0 }, { rotationX: 0, rotationY: 360, ease: 'power2.inOut', duration: 1 }, 0)
    .to(flyIn, { rotationZ: -6, z: 70, duration: .5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 0);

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

/* ---------- Footer crowd: original line-art people that walk on click ---------- */
function rng(seed) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
const INK = '#111', PAPER = '#fff';
function person(r) {
  const pick = a => a[Math.floor(r() * a.length)];
  const shirtDark = r() < .22, shirt = shirtDark ? INK : PAPER, line = shirtDark ? PAPER : INK;
  const hair = pick(['short', 'short', 'side', 'curly', 'long', 'long', 'bun', 'bald', 'cap', 'grey']);
  let g = '';
  g += `<path d="M-58 260 L-58 -52 Q-58 -92 -20 -97 L20 -97 Q58 -92 58 -52 L58 260 Z" fill="${shirt}" stroke="${INK}"/>`;
  g += `<path d="M-40 -42 L-40 260 M40 -42 L40 260" stroke="${line}" fill="none"/>`;
  const col = pick(['crew', 'v', 'polo', 'hood', 'stripes']);
  if (col === 'crew') g += `<path d="M-17 -97 Q0 -82 17 -97" fill="none" stroke="${line}"/>`;
  if (col === 'v') g += `<path d="M-19 -97 L0 -70 L19 -97" fill="${shirtDark ? INK : PAPER}" stroke="${line}"/>`;
  if (col === 'polo') g += `<path d="M-20 -98 L-9 -78 L0 -92 L9 -78 L20 -98 M0 -92 L0 -60" fill="none" stroke="${line}"/><circle cx="0" cy="-72" r="1.8" fill="${line}"/><rect x="18" y="-62" width="16" height="18" rx="2" fill="none" stroke="${line}"/>`;
  if (col === 'hood') g += `<path d="M-30 -96 Q0 -66 30 -96 M-10 -80 L-12 -48 M10 -80 L12 -48" fill="none" stroke="${line}"/>`;
  if (col === 'stripes') for (let y = -70; y < 60; y += 14) g += `<path d="M-57 ${y} L57 ${y}" stroke="${line}"/>`;
  g += `<path d="M-10 -128 L-10 -97 L10 -97 L10 -128" fill="${PAPER}" stroke="${INK}"/>`;
  if (hair === 'long') g += `<path d="M-31 -146 Q-36 -192 0 -188 Q36 -192 31 -146 L36 -96 Q0 -88 -36 -96 Z" fill="${INK}"/>`;
  g += `<ellipse cx="-24" cy="-148" rx="5" ry="8" fill="${PAPER}" stroke="${INK}"/><ellipse cx="24" cy="-148" rx="5" ry="8" fill="${PAPER}" stroke="${INK}"/>`;
  g += `<ellipse cx="0" cy="-150" rx="24" ry="28" fill="${PAPER}" stroke="${INK}"/>`;
  const H = {
    short: `<path d="M-25 -150 Q-28 -186 0 -183 Q28 -186 25 -150 Q22 -168 2 -167 Q-20 -170 -25 -150Z" fill="${INK}"/>`,
    side: `<path d="M-25 -148 Q-30 -190 4 -184 Q30 -182 25 -152 Q14 -172 -6 -164 Q-18 -160 -25 -148Z" fill="${INK}"/>`,
    curly: [[-20, -168], [-10, -176], [2, -179], [14, -175], [22, -165], [-25, -157], [25, -156]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${INK}"/>`).join(''),
    long: `<path d="M-25 -150 Q-22 -182 0 -180 Q22 -182 25 -150 Q10 -172 -6 -168 Q-18 -164 -25 -150Z" fill="${INK}"/>`,
    bun: `<circle cx="0" cy="-186" r="12" fill="${INK}"/><path d="M-25 -150 Q-26 -182 0 -180 Q26 -182 25 -150 Q14 -170 0 -169 Q-14 -170 -25 -150Z" fill="${INK}"/>`,
    bald: `<path d="M-23 -160 Q-27 -150 -24 -140 M23 -160 Q27 -150 24 -140" fill="none" stroke="${INK}"/>`,
    cap: `<path d="M-27 -158 Q-27 -188 0 -188 Q27 -188 27 -158 Z" fill="${INK}"/><path d="M0 -158 L44 -156" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
    grey: `<path d="M-26 -150 Q-30 -188 0 -185 Q30 -188 26 -150 Q20 -170 0 -170 Q-20 -170 -26 -150Z" fill="${PAPER}" stroke="${INK}"/><path d="M-14 -178 q4 6 8 0 q4 6 8 0 q4 6 8 0" fill="none" stroke="${INK}"/>`,
  };
  g += H[hair];
  g += `<path d="M-14 -160 L-5 -161 M5 -161 L14 -160" stroke="${INK}"/><circle cx="-9" cy="-150" r="2.6" fill="${INK}"/><circle cx="9" cy="-150" r="2.6" fill="${INK}"/><path d="M0 -148 Q-3 -141 2 -140" fill="none" stroke="${INK}"/>`;
  const glasses = r() < .3, beard = hair !== 'long' && hair !== 'bun' && r() < .25;
  if (glasses) g += `<circle cx="-9" cy="-150" r="7.5" fill="none" stroke="${INK}"/><circle cx="9" cy="-150" r="7.5" fill="none" stroke="${INK}"/><path d="M-2 -151 L2 -151" stroke="${INK}"/>`;
  if (beard) g += `<path d="M-24 -150 Q-22 -118 0 -116 Q22 -118 24 -150 Q14 -130 0 -131 Q-14 -130 -24 -150Z" fill="${INK}"/><path d="M-6 -134 Q0 -131 6 -134" stroke="${PAPER}" fill="none"/>`;
  else g += pick([`<path d="M-8 -136 Q0 -128 8 -136" fill="none" stroke="${INK}"/>`, `<path d="M-9 -137 Q0 -124 9 -137Z" fill="${INK}"/>`, `<path d="M-6 -134 L6 -134" stroke="${INK}"/>`]);
  if (!beard && r() < .2) g += `<path d="M-10 -139 Q0 -145 10 -139 Q0 -137 -10 -139Z" fill="${INK}"/>`;
  if (hair !== 'cap' && r() < .15) g += `<path d="M-28 -150 Q-28 -194 0 -194 Q28 -194 28 -150" fill="none" stroke="${INK}" stroke-width="5"/><rect x="-33" y="-160" width="10" height="20" rx="4" fill="${INK}"/><rect x="23" y="-160" width="10" height="20" rx="4" fill="${INK}"/>`;
  if ((hair === 'long' || hair === 'bun') && r() < .6) g += `<circle cx="-24" cy="-137" r="3" fill="none" stroke="${INK}"/><circle cx="24" cy="-137" r="3" fill="none" stroke="${INK}"/>`;
  return g;
}

const crowd = $('#crowd'), rowsEl = $('#crowdRows'), hint = $('#crowdHint'), wm = $('#wm');
let walk = null, idle = null, walking = false, crowdW = 0;
const ROWS = [
  { y: .58, s: .78, gap: 150, speed: 34 },   // back: small, slow
  { y: .86, s: .95, gap: 165, speed: 48 },
  { y: 1.16, s: 1.12, gap: 185, speed: 64 }, // front: big, fast
];
function buildCrowd() {
  const W = crowd.clientWidth, H = crowd.clientHeight;
  if (!W || !H) return;
  if (walk) walk.kill();
  if (idle) idle.kill();
  const r = rng(20261202), k = H / 320, margin = 100 * k;
  let html = '';
  const spans = [];
  ROWS.forEach((row, ri) => {
    const start = -margin - r() * 30;
    let x = start;
    while (x < W + margin) {
      if (r() > .14) {
        const s = row.s * k * (.92 + r() * .16);
        html += `<div class="fig" data-row="${ri}" data-c="${x.toFixed(1)}" style="left:${(x - 64 * s).toFixed(1)}px;top:${(row.y * H - 204 * s).toFixed(1)}px;width:${(128 * s).toFixed(1)}px;height:${(464 * s).toFixed(1)}px"><div class="bob size-full"><svg viewBox="-64 -204 128 464" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${person(r)}</svg></div></div>`;
      }
      x += row.gap * k * (.8 + r() * .5);
    }
    spans.push([start, x]);                     // seamless loop: period = generated extent
  });
  rowsEl.innerHTML = html;
  if (!hasGsap) return;
  G.set(wm, { x: 0 });                          // a rebuild starts the watermark from rest too

  walk = G.timeline({ paused: true });
  walk.timeScale(0);
  ROWS.forEach((row, ri) => {
    const figs = $$(`.fig[data-row="${ri}"]`, rowsEl);
    if (!figs.length) return;
    const [a, b] = spans[ri], P = b - a, wrap = G.utils.wrap(a, b);
    walk.to(figs, {
      x: `+=${P}`, duration: P / (row.speed * k), ease: 'none', repeat: -1,
      modifiers: { x: (v, t) => { const c = +t.dataset.c; return (wrap(c + parseFloat(v)) - c) + 'px'; } },
    }, 0);
  });
  if (!reduce) {
    const bobs = $$('.bob', rowsEl), svgs = $$('.fig svg', rowsEl);
    walk.to(bobs, { y: -5 * k, duration: .27, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: .045, from: 'random' } }, 0);
    walk.fromTo(svgs, { rotation: -2.2 }, { rotation: 2.2, transformOrigin: '50% 60%', duration: .54, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: .045, from: 'random' } }, 0);
    walk.to(wm, { x: -90 * k, duration: 9, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0);
    idle = G.timeline();
    idle.to(svgs, { scaleY: 1.014, transformOrigin: '50% 100%', duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: .06, from: 'random' } });
  }
  if (walking) { walk.play(); walk.timeScale(reduce ? .5 : 1); }
}
function toggleWalk() {
  if (!walk) return;
  walking = !walking;
  crowd.setAttribute('aria-pressed', walking);
  crowd.setAttribute('aria-label', walking ? 'Stop the crowd' : 'Make the crowd walk');
  hint.textContent = walking ? 'Click to stop' : 'Click the crowd ↝';
  if (walking) { walk.play(); G.to(walk, { timeScale: reduce ? .5 : 1, duration: 1, ease: 'power2.out', overwrite: true }); }
  else G.to(walk, { timeScale: 0, duration: .9, ease: 'power2.out', overwrite: true, onComplete: () => walk.pause() });
  G.fromTo(hint, { scale: .88 }, { scale: 1, duration: .45, ease: 'back.out(3)' });
}
crowd.addEventListener('click', toggleWalk);
crowd.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleWalk(); } });
if (!hasGsap) hint.hidden = true;
const crowdObs = new ResizeObserver(() => { if (crowd.clientWidth !== crowdW) { crowdW = crowd.clientWidth; buildCrowd(); } });
crowdObs.observe(crowd);
}
