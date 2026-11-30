// بديل Sync/Lic لنسخة التجربة (مفيش حساب ولا سحابة)، وبيانات جاهزة تتولّد لو التجربة فاضية
(function () {
  // تخزين في الذاكرة بس: التجربة ما بتكتبش حاجة في متصفح الزائر، وتحديث الصفحة بيرجّعها من الأول، ومفيش أي ارتباط ببيانات التطبيق الحقيقي
  var mem = {}, ls = {getItem: function (k) { return k in mem ? mem[k] : null; }, setItem: function (k, v) { mem[k] = String(v); }, removeItem: function (k) { delete mem[k]; }, clear: function () { mem = {}; }, key: function (i) { return Object.keys(mem)[i] || null; }, get length() { return Object.keys(mem).length; }};
  Object.defineProperty(window, 'localStorage', {value: ls, configurable: true});
  var p = new URLSearchParams(location.search).get('lang'); if (p) localStorage.setItem('king-lang', p);
  window.Sync = {on: false, init: function () {}, begin: function () {}, stop: function () {}, push: function () {}, html: function () { return ''; }, form: function () { return ''; }};
  window.Lic = {admin: false, init: function () {}, list: function () {}, html: function () { return ''; }};
  var K = 'ps-shop-v1';
  if (localStorage.getItem(K)) return;
  var now = Date.now(), M = 6e4, ymd = function (t) { return new Date(t - new Date(t).getTimezoneOffset() * M).toISOString().slice(0, 10); };
  var rates = {PS4: {s: 20, d: 30}, PS5: {s: 40, d: 60}};
  var devs = [{id: 1, name: 'جهاز 1', type: 'PS5'}, {id: 2, name: 'جهاز 2', type: 'PS5'}, {id: 3, name: 'جهاز 3', type: 'PS4'}, {id: 4, name: 'جهاز 4', type: 'PS4'}];
  var sales = [];
  for (var k = 0; k < 10; k++) for (var i = 0; i < 3 + (k * 7) % 4; i++) {
    var d = devs[(k + i) % 4], mins = 30 + ((k * 13 + i * 17) % 90), oc = [0, 10, 30, 25][(k + i) % 4], tc = Math.ceil(mins * rates[d.type].s / 60);
    sales.push({t: now - k * 864e5 - (i + 1) * 36e5, day: ymd(now - k * 864e5), dev: d.name, ms: mins * M, tc: tc, oc: oc, disc: 0, total: tc + oc, owed: 0, who: ''});
  }
  sales.push({t: now - 9e5, day: ymd(now), dev: 'جهاز 2', ms: 60 * M, tc: 40, oc: 5, disc: 0, total: 0, owed: 45, who: 'أحمد'});
  sales.sort(function (a, b) { return a.t - b.t; });
  var S = {devices: devs, rates: rates, menu: [{n: 'شاي', p: 10}, {n: 'بيبسي', p: 20}, {n: 'إندومي', p: 25}, {n: 'قهوة', p: 30}],
    sessions: {
      1: {start: now - 40 * M, paused: 0, pauseAt: 0, mode: 's', fixed: 60, orders: [{n: 'شاي', p: 10}, {n: 'بيبسي', p: 20}], rung: false},
      3: {start: now - 25 * M, paused: 0, pauseAt: 0, mode: 'd', fixed: 0, orders: [], rung: false}},
    sales: sales, exp: [{t: now - 5e6, day: ymd(now), m: false, c: 'بضاعة', n: 'علب بيبسي', a: 150}, {t: now - 5e8, day: ymd(now).slice(0, 8) + '01', m: true, c: 'كهرباء', n: '', a: 300}],
    inc: [{t: now - 4e6, day: ymd(now), a: 50, n: 'بيع إكسسوار'}],
    debts: [{n: 'أحمد', log: [{t: now - 9e5, k: 'd', a: 45, note: 'جهاز 2 · 1:00 ساعة'}]}], cnt: {'شاي': 12, 'بيبسي': 9, 'إندومي': 5}};
  localStorage.setItem(K, JSON.stringify(S));
})();
