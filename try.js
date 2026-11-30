// جرّب التطبيق: تبديل تليفون/كمبيوتر، إعادة ضبط، ولغة التجربة تتبع لغة الموقع
(function () {
  const $ = s => document.querySelector(s), fr = $('#tryFrame'), app = $('#tryApp');
  if (!fr || !app) return;
  const lang = () => localStorage.getItem('vp-lang') == 'en' ? 'en' : 'ar';
  const load = () => { app.src = 'demo/index.html?lang=' + lang(); };
  document.querySelectorAll('.try-tabs button').forEach(b => b.onclick = () => {
    document.querySelectorAll('.try-tabs button').forEach(x => x.classList.toggle('on', x == b));
    const d = b.dataset.dev == 'desk'; fr.classList.toggle('desk-mode', d); fr.classList.toggle('phone-mode', !d);
  });
  $('#tryReset').onclick = load; // التجربة في ذاكرة الصفحة بس، فإعادة التحميل بترجّعها من الأول
  const lb = $('#lang'); if (lb) lb.addEventListener('click', () => setTimeout(load, 60));
  if (lang() == 'en') load();
})();
