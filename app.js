// VoltPlay website: GSAP + ScrollTrigger + Lenis (كلها محلية في assets/vendor).
const CFG = {wa: '201274050921', apk: 'https://github.com/mozaki20324-blip/voltplay/releases/latest/download/VoltPlay.apk', exe: 'https://github.com/mozaki20324-blip/voltplay/releases/latest/download/VoltPlay-Setup.exe',
  sha: {apk: '06b99ca991fe1f0651215dc4dc7f5c79db51891fae45a9d2dea2bb029bccc528', exe: '197ecd81f007cf2dfb9cac220722a73e6db422d210e794faa73718bfbfea2e25'}}; // روابط Releases وبصمة SHA-256 للملفات
if (top !== self) top.location = self.location; // حماية من التضمين في صفحات تانية (clickjacking)
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
let LANG = localStorage.getItem('vp-lang') || 'ar';

/* ---------------- i18n ---------------- */
const T = {
  n_features: 'Features', n_how: 'How it works', n_demo: 'Try it', n_get: 'Download', n_faq: 'FAQ', n_cta: 'Get a subscription',
  h_pill: 'Phone & PC · Arabic & English', h_1: 'Run your PlayStation shop', h_p: 'A timer for every console, cafe orders, daily and monthly accounts, and expenses. All in one app that works even offline.',
  h_c1: 'Download the app', h_c2: 'Try it now', s_1: 'Works offline', s_2: 'Two platforms: Android & Windows', s_3: 'Unlimited consoles',
  d_dev1: 'Console 1', d_dev2: 'Console 2', d_dev3: 'Console 3', d_single: 'Single', d_double: 'Double', d_time: 'Time', d_orders: 'orders', d_free: 'Available', d_start: 'Start', d_up: "Time's up",
  fl_1: 'Income today', fl_2: 'Console 3 finished', fl_3: 'Synced',
  f_eye: 'FEATURES', f_h: 'Everything your shop needs in one place',
  f1t: 'A timer for every console', f1p: 'Start a console open-ended or for a set time, single or double, and let the timer count. Billing is exact to the minute.',
  f2t: 'Cafe & orders', f2p: 'Add orders to a console and see them right there. They are billed with the time automatically.',
  f3t: 'Daily & monthly reports', f3p: 'Income, expenses and net profit, day by day, and what each console earned.',
  f4t: 'Expenses & extra income', f4p: 'Log rent, electricity and salaries, plus any income outside the consoles.',
  f5t: 'Time-up alerts', f5p: 'A good-looking notification with sound and vibration. Pick the tone, mute the sound or vibration if you like. A card is green while running and red when time is up.',
  f6t: 'Phone & PC sync', f6p: 'The same account on all your devices, updated automatically.',
  f7t: 'Fully offline', f7p: 'Internet down? You keep working and it syncs when it is back.',
  f8t: 'Arabic & English', f8p: 'Switch the language with a tap and the direction adjusts itself.',
  f9t: 'Security & privacy', f9p: 'Your data lives on your account only, and the app is tied to your subscription and device.',
  f10t: 'Different views', f10p: 'Cards, tiles or a list, depending on how many consoles you have.',
  s1t: 'Start a console in a second', s1p: 'Pick the time: open, half an hour, an hour, or type your own. Tap start and the timer runs.',
  s2t: 'Add orders and see them', s2p: "Every order shows on the console's card with its price, and you can remove it if you made a mistake.",
  s3t: 'Close and bill', s3p: 'Play time + cafe = the total, ready. Then it is saved in the report.',
  s4t: 'See the whole shop in a report', s4p: 'Your income, expenses and daily and monthly net profit, and what each console earned.',
  c_open: 'Open', c_half: 'Half hour', c_h1: 'Hour', c_h2: '2 hours', t_play: 'Play time', t_cost: 'Time cost', t_cafe: 'Cafe', t_total: 'Total', t_pay: 'Confirm payment', r_in: 'Income', r_out: 'Expenses', r_net: 'Net',
  dm_eye: 'TRY IT YOURSELF', dm_h: 'This is the app, running right here', dm_p: 'Pick a duration, tap start, add orders and see the bill. Turn on "speed" to watch a card finish.', dm_fast: 'Speed x60', dm_snd: 'Alert sound', dm_reset: 'Reset all',
  g_eye: 'DOWNLOAD', g_h: 'On your phone and on your PC', g_p: 'Download the app and sign up with your email, then request your subscription on WhatsApp. The app stays locked until it is activated for you.',
  g_a: 'Android', g_ap: 'An APK file that installs on any Android phone.', g_dl: 'Download for Android', g_act: 'Request activation', g_w: 'Windows', g_wp: 'A program that installs on your PC, with a layout made for big screens, and it works offline.', g_dlw: 'Download for Windows',
  hw_eye: 'GET STARTED', hw_h: '3 steps and you are working',
  hw1t: 'Download and sign up', hw1p: 'Get the version for your device and create an account with your email.',
  hw2t: 'Message me on WhatsApp', hw2p: 'Send me your email and how many consoles you have, and I will reply with the details.',
  hw3t: 'I activate your subscription', hw3p: 'I activate your account and device, and you start working right away, from phone or PC.',
  ig_eye: 'INSTALL GUIDE', ig_h: 'Installing is simple',
  ga1: 'Open the file you received (APK) from WhatsApp or your Downloads folder.', ga2: 'If you see "install from unknown sources", tap Settings and allow the app you opened the file from.', ga3: 'If Play Protect appears, tap "Install anyway".', ga4: 'Open VoltPlay, sign up with your email, and send me the email so I can activate it.',
  gw1: 'Run VoltPlay-Setup.exe. It installs itself and adds a desktop icon.', gw2: 'If "Windows protected your PC" appears, click "More info" then "Run anyway".', gw3: 'Open the program, sign up with the same email, and send me the email so I can activate it.', gw4: 'Your device name will show up in my panel and I will approve it.',
  f11t: 'The tab (customer debts)', f11p: 'A customer cannot pay right now? Put it on their tab and settle later, the drawer stays correct.',
  f12t: 'Discount and WhatsApp receipt', f12p: 'Give a discount at checkout and send the receipt to the customer on WhatsApp in one tap.',
  f13t: 'Deleted items log', f13p: 'Every deleted bill or expense is recorded and you can restore it.',
  f14t: 'Early warning', f14p: 'The card turns yellow 5 minutes before time is up, then red.',
  f15t: 'Quick renew', f15p: 'Add 15, 30 or 60 minutes from the same card without starting over.',
  f16t: 'Single and double mid-session', f16p: 'Switch the console mid-session and each period is billed at its own rate.',
  f17t: 'Clear pause state', f17p: 'The card turns grey with a "Paused" badge so nothing gets mixed up.',
  f18t: 'Several devices per subscription', f18p: 'One subscription on more than one device, and you control the approval.',
  tr_eye: 'TRY THE REAL APP', tr_h: 'The same app, running right here', tr_p: 'Not screenshots or video: the actual app with its real look and calculations. Start a session, add orders, speed up time, put it on the tab, and open the report.',
  tr_ph: 'Phone', tr_pc: 'Desktop', tr_ch: 'Try these steps',
  tr_1: 'Tap "Start" on Device 2 and pick a duration.', tr_2: 'Add a cafe order from the quick buttons.', tr_3: 'Tap +10 at the top to speed up time and watch the card go yellow, then red.', tr_4: 'Tap "End & bill", try a discount, or put it "On tab".', tr_5: 'Open "Tab" and "Report" and see the numbers update.',
  tr_rs: 'Reset the demo', tr_dl: 'Download the app', tr_n: 'The demo is stored in your browser only, nothing is sent anywhere.',
  q_eye: 'FAQ', q_h: 'Frequently asked questions',
  q1: 'Does it work without internet?', a1: 'Yes. All your work is saved on your device and syncs when the internet is back.',
  q2: 'Can I use it on more than one device?', a2: 'Yes, phone and PC with the same account, and the data is shared. Each device gets activated for you.',
  q3: 'How many consoles can I add?', a3: 'No limit. If you have many, pick the tiles or list view.',
  q4: 'Is my data safe?', a4: 'Your data is tied to your account only, and nobody else can read it.',
  q5: 'What if my subscription ends?', a5: 'The app locks until you renew. Your data stays saved.',
  q6: 'Do alerts and sound work when the app is closed?', a6: 'On Android, yes. On PC they work while the program is minimized.',
  o_s: 'Made by', o_n: 'Ali Atia', o_h: 'Ready to run your shop right?', o_c: 'Message me on WhatsApp', ft: 'All rights reserved'
};
const AR = {};
$$('[data-t]').forEach(e => AR[e.dataset.t] ||= e.textContent);
const MQ = {ar: ['عدّاد لكل جهاز', 'كافيه', 'تقارير', 'مصاريف', 'أوفلاين', 'تليفون وكمبيوتر', 'تنبيهات', 'عربي وإنجليزي', 'مزامنة'], en: ['Timer per console', 'Cafe', 'Reports', 'Expenses', 'Offline', 'Phone & PC', 'Alerts', 'Arabic & English', 'Sync']};
const ROT = {ar: ['بذكاء', 'بسهولة', 'بدقة', 'من أي مكان'], en: ['smartly', 'easily', 'accurately', 'from anywhere']};
const ALT = {owner: {ar: 'صورة علي عطية صاحب التطبيق', en: 'Photo of Ali Atia, the app owner'}};
const wa = m => `https://wa.me/${CFG.wa}?text=${encodeURIComponent(m)}`;
const WAM = {ar: 'السلام عليكم، عايز أشترك في VoltPlay', en: 'Hello, I would like to subscribe to VoltPlay'};

function applyLang() {
  document.documentElement.lang = LANG; document.documentElement.dir = LANG == 'ar' ? 'rtl' : 'ltr';
  $$('[data-t]').forEach(e => { const v = LANG == 'ar' ? AR[e.dataset.t] : T[e.dataset.t]; if (v != null && e.textContent != v) e.textContent = v; });
  $('#lang').textContent = LANG == 'ar' ? 'EN' : 'AR';
  $('#marq').innerHTML = [0, 1].map(() => '<span>' + MQ[LANG].join('</span><span>') + '</span>').join('');
  $('#waNav').href = $('#waBig').href = wa(WAM[LANG]);
  $$('[data-dl]').forEach(a => { a.href = CFG[a.dataset.dl]; a.rel = 'noopener noreferrer'; });
  $$('[data-wa]').forEach(a => { a.href = wa(WAM[LANG] + (a.dataset.wa == 'apk' ? ' (Android)' : ' (Windows)')); a.target = '_blank'; a.rel = 'noopener noreferrer'; });
  $$('[data-sum]').forEach(e => e.textContent = 'SHA-256: ' + CFG.sha[e.dataset.sum]);
  $$('a[href^="https://wa.me"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener noreferrer'; });
  $('#lang').setAttribute('aria-label', LANG == 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  $$('img[data-alt]').forEach(i => i.alt = ALT[i.dataset.alt][LANG]);
  $$('.dots i').forEach((d, k) => d.setAttribute('aria-label', (LANG == 'ar' ? 'الخطوة ' : 'Step ') + (k + 1)));
  document.title = LANG == 'ar' ? 'VoltPlay | برنامج إدارة محلات البلايستيشن' : 'VoltPlay | PlayStation shop manager';
  renderDemo(); rot(true);
}
$('#lang').onclick = () => { LANG = LANG == 'ar' ? 'en' : 'ar'; localStorage.setItem('vp-lang', LANG); applyLang(); ScrollTrigger.refresh(); };

/* ---------------- smooth scroll + progress + nav ---------------- */
gsap.registerPlugin(ScrollTrigger);
let lenis;
if (!reduce && window.Lenis) {
  lenis = new Lenis({lerp: .1});
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, {offset: -70}); } }));
}
let lastY = 0;
addEventListener('scroll', () => {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  $('#nav').classList.toggle('up', y > lastY && y > 300); lastY = y;
}, {passive: true});

/* ---------------- background canvas ---------------- */
(() => {
  const c = $('#bg'), x = c.getContext('2d'); let w, h, P = [], m = {x: -999, y: -999}, run = false, link = 120;
  const rs = () => {
    w = c.width = innerWidth; h = c.height = innerHeight; const small = w < 700; link = small ? 85 : 120;
    P = Array.from({length: small ? 24 : Math.min(70, w / 22 | 0)}, () => ({x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3, r: Math.random() * 1.6 + .4}));
  };
  rs(); addEventListener('resize', rs);
  addEventListener('pointermove', e => { m.x = e.clientX; m.y = e.clientY; $('#glow').style.left = e.clientX + 'px'; $('#glow').style.top = e.clientY + 'px'; });
  function f() {
    if (document.hidden) { run = false; return; } // التبويب مخفي: وقّف الرسم
    x.clearRect(0, 0, w, h);
    for (const p of P) {
      p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1;
      const d = Math.hypot(p.x - m.x, p.y - m.y); if (d < 160) { p.x += (p.x - m.x) / d * .8; p.y += (p.y - m.y) / d * .8; }
      x.fillStyle = '#93c5fd88'; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill();
    }
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const d = Math.hypot(P[i].x - P[j].x, P[i].y - P[j].y);
      if (d < link) { x.strokeStyle = `rgba(124,58,237,${(1 - d / link) * .35})`; x.beginPath(); x.moveTo(P[i].x, P[i].y); x.lineTo(P[j].x, P[j].y); x.stroke(); }
    }
    requestAnimationFrame(f);
  }
  const go = () => { if (!run && !reduce && !document.hidden) { run = true; requestAnimationFrame(f); } };
  document.addEventListener('visibilitychange', go); go();
})();

/* ---------------- reveal, counters, tilt, magnetic, spotlight ---------------- */
$$('.reveal').forEach((e, i) => {
  const hero = e.closest('.hero');
  gsap.to(e, {opacity: 1, y: 0, duration: .9, ease: 'power3.out', delay: hero ? i * .08 : 0, scrollTrigger: hero ? null : {trigger: e, start: 'top 90%'}});
});
$$('[data-count]').forEach(e => {
  if (e.dataset.pre) { e.textContent = e.dataset.pre; return; }
  const run = () => { const o = {v: 0}; gsap.to(o, {v: +e.dataset.count, duration: 1.6, ease: 'power2.out', onUpdate: () => e.textContent = Math.round(o.v) + (e.dataset.suffix || '')}); };
  reduce ? e.textContent = e.dataset.count + (e.dataset.suffix || '') : ScrollTrigger.create({trigger: e, start: 'top 92%', once: true, onEnter: run});
});
if (!reduce && matchMedia('(pointer:fine)').matches) {
  $$('.tilt').forEach(el => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; gsap.to(el, {rotateY: px * 8, rotateX: -py * 8, duration: .4, ease: 'power2.out', transformPerspective: 900}); });
    el.addEventListener('pointerleave', () => gsap.to(el, {rotateX: 0, rotateY: 0, duration: .7, ease: 'elastic.out(1,.5)'}));
  });
  $$('.magnetic').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); gsap.to(b, {x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .3}); });
    b.addEventListener('pointerleave', () => gsap.to(b, {x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)'}));
  });
  const hv = $('.hero'); hv.addEventListener('pointermove', e => {
    const px = e.clientX / innerWidth - .5, py = e.clientY / innerHeight - .5;
    gsap.to('#heroPhone', {rotateY: px * -10, rotateX: py * 6, duration: .6, transformPerspective: 1000});
    $$('.float').forEach((f, i) => gsap.to(f, {x: px * (18 + i * 8), duration: .8}));
  });
}
$$('.spot').forEach(t => t.addEventListener('pointermove', e => { const r = t.getBoundingClientRect(); t.style.setProperty('--x', e.clientX - r.left + 'px'); t.style.setProperty('--y', e.clientY - r.top + 'px'); }));

/* ---------------- hero word rotation ---------------- */
let ri = 0, rotBusy = false;
function rot(now) {
  const e = $('#rot'); if (!e) return;
  if (now) { e.textContent = ROT[LANG][ri % 4]; return; }
  if (rotBusy || document.hidden) return; rotBusy = true;
  gsap.to(e, {y: -10, opacity: 0, filter: 'blur(4px)', duration: .28, ease: 'power2.in', onComplete() {
    ri++; e.textContent = ROT[LANG][ri % 4];
    gsap.fromTo(e, {y: 10, opacity: 0, filter: 'blur(4px)'}, {y: 0, opacity: 1, filter: 'blur(0px)', duration: .4, ease: 'power3.out', onComplete: () => { rotBusy = false; }});
  }});
}
if (!reduce) setInterval(() => rot(), 3200);

/* ---------------- live numbers (hero phone + feature tile) ---------------- */
const pad = n => String(n).padStart(2, '0'), hms = s => `${Math.floor(s / 3600)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
const t0 = Date.now() - (41 * 60 + 7) * 1000;
setInterval(() => {
  const s = Math.floor((Date.now() - t0) / 1000);
  $('#heroT').textContent = hms(s); $('#heroC').textContent = Math.ceil(Math.floor(s / 60) / 60 * 40);
  const m = Math.floor((Date.now() - T0m) / 1000); $('#miniT').textContent = `${pad(Math.floor(m / 3600))}:${pad(Math.floor(m / 60) % 60)}:${pad(m % 60)}`;
}, 1000);
const T0m = Date.now();

/* ---------------- pinned story ---------------- */
const steps = $$('.step'), scrs = $$('.scr'), dots = $$('.dots i');
let cur = -1;
const setStep = i => { if (i == cur) return; cur = i; steps.forEach((s, k) => s.classList.toggle('on', k == i)); scrs.forEach((s, k) => s.classList.toggle('on', k == i)); dots.forEach((d, k) => d.classList.toggle('on', k == i)); };
setStep(0);
let storyST = null;
ScrollTrigger.matchMedia({
  '(min-width:901px)': () => {
    storyST = ScrollTrigger.create({trigger: '.story', start: 'top top', end: '+=280%', pin: '.story-in', scrub: true, onUpdate: s => setStep(Math.min(3, Math.floor(s.progress * 4)))});
    return () => { storyST = null; };
  },
  '(max-width:900px)': () => { steps.forEach((s, i) => ScrollTrigger.create({trigger: s, start: 'top 60%', end: 'bottom 40%', onToggle: self => self.isActive && setStep(i)})); }
});
// الانتقال لخطوة: على الشاشة الكبيرة بنتحرك جوه مدى التثبيت (فالحالة والـ ScrollTrigger يفضلوا متناسقين)، وعلى الموبايل بنروح للعنصر
function goStep(i) {
  const to = storyST ? storyST.start + (i + .5) / 4 * (storyST.end - storyST.start) : steps[i];
  if (lenis) lenis.scrollTo(to, storyST ? {duration: 1.1} : {offset: -90}); else if (storyST) scrollTo({top: to, behavior: 'smooth'}); else steps[i].scrollIntoView({behavior: 'smooth', block: 'center'});
  setStep(i);
}
const press = (el, fn) => { el.addEventListener('click', fn); el.addEventListener('keydown', e => { if (e.key == 'Enter' || e.key == ' ') { e.preventDefault(); fn(); } }); };
steps.forEach((s, i) => press(s, () => goStep(i)));
dots.forEach((d, i) => press(d, () => goStep(i)));

/* ---------------- timeline line ---------------- */
gsap.to('#tl', {height: '100%', ease: 'none', scrollTrigger: {trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: true}});

/* ---------------- tabs ---------------- */
const tabBtns = $$('.tabs button');
function pickTab(b) {
  tabBtns.forEach(x => { const on = x == b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; });
  $('#guide-a').classList.toggle('hide', b.dataset.tab != 'a'); $('#guide-w').classList.toggle('hide', b.dataset.tab != 'w');
}
tabBtns.forEach((b, i) => { b.onclick = () => pickTab(b); b.onkeydown = e => { if (/^Arrow(Left|Right)$/.test(e.key)) { const n = tabBtns[(i + 1) % tabBtns.length]; pickTab(n); n.focus(); } }; });

/* ---------------- live demo (نسخة مصغّرة من التطبيق) ---------------- */
const DD = {
  ar: {dev: ['جهاز 1', 'جهاز 2', 'جهاز 3'], single: 'فردي', open: 'مفتوح', half: 'نصف ساعة', h1: 'ساعة', h15: '1.5 ساعة', free: 'متاح', start: 'ابدأ', time: 'الوقت', orders: 'طلبات', rem: 'باقي', end: 'إنهاء وحساب', up: 'انتهى الوقت', total: 'الإجمالي', again: 'جلسة جديدة', cur: 'ج', menu: [['شاي', 10], ['بيبسي', 20], ['إندومي', 25]]},
  en: {dev: ['Console 1', 'Console 2', 'Console 3'], single: 'Single', open: 'Open', half: '30 min', h1: '1 hour', h15: '1.5 hours', free: 'Available', start: 'Start', time: 'Time', orders: 'orders', rem: 'left', end: 'End & bill', up: "Time's up", total: 'Total', again: 'New session', cur: 'EGP', menu: [['Tea', 10], ['Pepsi', 20], ['Indomie', 25]]}
};
const DEV = [{t: 'PS5', r: 40}, {t: 'PS4', r: 20}, {t: 'PS5', r: 40}];
const DS = DEV.map(() => ({m: 0, s: null, bill: null}));
const cost = (ms, r) => Math.ceil(Math.floor(ms / 60000) / 60 * r);
const speed = () => $('#fast').checked ? 60 : 1;
function renderDemo() {
  const L = DD[LANG], g = $('#demo-grid');
  g.innerHTML = DEV.map((d, i) => {
    const st = DS[i], s = st.s;
    const head = `<div class="top"><div class="tl">🎮</div><div><b>${L.dev[i]}</b><small>${d.t} · ${L.single}${s && s.fixed ? ' · ' + s.fixed + ' min' : ''}</small></div></div>`;
    if (st.bill != null) return `<div class="dc" data-i="${i}">${head}<div class="bill"><small>${L.total}</small><b data-bill>0</b></div><div class="row"><button class="b g" data-a="again">${L.again}</button></div></div>`;
    if (!s) return `<div class="dc" data-i="${i}">${head}<div class="free">${L.free}</div><div class="chips">${[[0, L.open], [30, L.half], [60, L.h1], [90, L.h15]].map(([m, l]) => `<button class="chip ${st.m == m ? 'on' : ''}" aria-pressed="${st.m == m}" data-a="dur" data-m="${m}">${l}</button>`).join('')}</div><div class="row"><button class="b g" data-a="start">${L.start}</button></div></div>`;
    const oc = s.orders.reduce((a, o) => a + o[1], 0), grp = {};
    s.orders.forEach(o => { const x = grp[o[0]] ||= {n: 0, p: 0}; x.n++; x.p += o[1]; });
    return `<div class="dc busy" data-i="${i}">${head}<div class="big" data-big>0:00:00</div>${s.fixed ? `<div class="rem" data-rem></div>` : ''}<div class="cost" data-cost></div>
      ${Object.keys(grp).length ? `<div class="ords">${Object.keys(grp).map(n => `<span class="ord">${n}${grp[n].n > 1 ? ' ×' + grp[n].n : ''} <small>${grp[n].p}${L.cur}</small><button data-a="del" data-n="${n}">✕</button></span>`).join('')}</div>` : ''}
      <div class="menu">${L.menu.map(([n, p], k) => `<button data-a="add" data-k="${k}">+ ${n}</button>`).join('')}</div><div class="row"><button class="b r" data-a="end">${L.end}</button></div></div>`;
  }).join('');
  tick(true);
}
function tick(force) {
  const L = DD[LANG];
  $$('.dc').forEach(el => {
    const i = +el.dataset.i, st = DS[i], s = st.s; if (!s) return;
    const ms = s.el, big = $('[data-big]', el); if (!big) return;
    big.textContent = hms(Math.floor(ms / 1000));
    const tc = cost(ms, DEV[i].r), oc = s.orders.reduce((a, o) => a + o[1], 0);
    $('[data-cost]', el).innerHTML = `${L.time} ${tc}${L.cur} + ${L.orders} ${oc}${L.cur} = <b>${tc + oc} ${L.cur}</b>`;
    const rm = $('[data-rem]', el);
    if (s.fixed) { const left = s.fixed * 60000 - ms; if (rm) rm.textContent = left > 0 ? `${L.rem} ${Math.ceil(left / 60000)} min` : L.up; el.classList.toggle('alarm', left <= 0); if (left <= 0 && !s.rung) { s.rung = true; alertUp(i); } }
  });
}
// تنبيه انتهاء الوقت في الديمو: إشعار مرئي + صفارة خفيفة اختيارية (Web Audio) بتتكتم من مفتاح «صوت التنبيه»
let actx, toastT;
function alertUp(i) {
  const L = DD[LANG], tt = $('#toast'); tt.textContent = L.dev[i] + ' · ' + L.up; tt.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => tt.classList.remove('show'), 3200);
  if (!$('#snd').checked) return;
  try {
    actx ||= new AudioContext(); if (actx.state == 'suspended') actx.resume();
    [0, .22, .44].forEach(d => { const o = actx.createOscillator(), g = actx.createGain(), t0 = actx.currentTime + d; o.frequency.value = 880; o.connect(g); g.connect(actx.destination); g.gain.setValueAtTime(.12, t0); g.gain.exponentialRampToValueAtTime(.001, t0 + .18); o.start(t0); o.stop(t0 + .2); });
  } catch (e) {}
}
$('#reset').onclick = () => { DS.forEach(st => { st.m = 0; st.s = null; st.bill = null; }); $('#toast').classList.remove('show'); renderDemo(); };
let lastT = performance.now();
setInterval(() => {
  const now = performance.now(), dt = now - lastT; lastT = now;
  DS.forEach(st => { if (st.s) st.s.el += dt * speed(); });
  tick();
}, 200);
$('#demo-grid').addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const i = +b.closest('.dc').dataset.i, st = DS[i], a = b.dataset.a;
  if (a == 'dur') st.m = +b.dataset.m;
  else if (a == 'start') st.s = {el: 0, fixed: st.m, orders: []};
  else if (a == 'add') st.s.orders.push(DD[LANG].menu[+b.dataset.k].slice());
  else if (a == 'del') { const o = st.s.orders, k = o.map(x => x[0]).lastIndexOf(b.dataset.n); if (k >= 0) o.splice(k, 1); }
  else if (a == 'end') { st.bill = cost(st.s.el, DEV[i].r) + st.s.orders.reduce((x, o) => x + o[1], 0); st.s = null; }
  else if (a == 'again') { st.bill = null; st.m = 0; }
  renderDemo();
  if (a == 'end') { const el = $(`.dc[data-i="${i}"] [data-bill]`), o = {v: 0}; gsap.to(o, {v: st.bill, duration: 1, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.v) + ' ' + DD[LANG].cur}); }
});

applyLang();
