// ترجمة VoltPlay عربي/إنجليزي. النصوص مكتوبة في الكود بالعربي، وفي الإنجليزي بيتم استبدالها من القاموس ده تلقائيًا
// لأي نص بيظهر (MutationObserver)، ومعاها اتجاه الصفحة (RTL/LTR).
// shortcut: النص اللي مش في القاموس بيفضل عربي، لما تضيف نص جديد ضيفه هنا (والفحص في آخر الملف بيقولك لو نسيت).
const LANG = localStorage.getItem('king-lang') || 'ar';
const EN = {
  // التنقل والعناوين
  'الأجهزة': 'Devices', 'اضغط ابدأ على الجهاز وسيب العدّاد يحسب': 'Tap Start on a device and let the timer run',
  'التقرير': 'Report', 'الدخل والمصاريف والصافي، يومي وشهري': 'Income, expenses and net, daily and monthly',
  'الإعدادات': 'Settings', 'الأسعار والأجهزة والمنيو والنسخة الاحتياطية': 'Prices, devices, menu and backup',
  // الأجهزة
  'جهاز': 'Device', 'شاي': 'Tea', 'بيبسي': 'Pepsi', 'إندومي': 'Indomie',
  'مفتوح': 'Open', 'نصف ساعة': '30 min', 'ساعة واحدة': '1 hour', '1.5 ساعة': '1.5 h', '2 ساعة': '2 h', 'ساعة ونصف': '1.5 hours', 'ساعتين': '2 hours', 'ساعات': 'hours',
  'ونصف': 'and a half', 'مدة أخرى': 'Custom', 'ساعة': 'hour', 'دقيقة': 'min', 'المدة': 'Duration', 'اكتب المدة': 'Enter the duration',
  'المتبقي': 'Remaining', 'انتهى الوقت ⏰ (زوّد وقت أو أنهِ)': 'Time is up ⏰ (add time or end)', 'زوّد وقت': 'Add time',
  'إضافة': 'Add', 'رجوع': 'Back', 'وقت اللعب': 'Play time', 'حساب الوقت': 'Time charge', 'الكافيه': 'Cafe', 'الإجمالي': 'Total',
  'جنيه': 'EGP', 'تأكيد الدفع': 'Confirm payment', 'متاح': 'Available', 'فردي': 'Single', 'زوجي': 'Double', 'ج / ساعة': 'EGP / hour',
  'ج': 'EGP', 'س': 'h', 'ابدأ': 'Start', 'الوقت': 'Time', 'طلبات': 'orders', 'طلب كافيه': 'Cafe order', 'أضف': 'Add', 'كمّل': 'Resume',
  'إيقاف مؤقت': 'Pause', 'إنهاء وحساب': 'End & bill',
  'د': 'm', 'متوقف مؤقتاً': 'Paused', 'تحويل إلى': 'Switch to', 'ملخص الوردية': 'Shift summary', 'المتوقع في الدرج': 'Expected in drawer',
  'الشهر السابق': 'Last month', 'انتهى': 'Done', 'متوقف': 'Off', 'آخر نسخة': 'Last backup', 'العربية': 'Arabic',
  'باقي 5 دقايق على': '5 min left on', '⚠ باقي 5 دقايق على': '⚠ 5 min left on',
  'في تحديث جديد للتطبيق': 'A new app update is available', 'حدّث للحصول على آخر التحسينات والمميزات. التحديث اختياري.': 'Update for the latest improvements and features. Optional.', 'تحديث': 'Update', 'لاحقًا': 'Later',
  'السجل': 'Log', 'اتحذف': 'deleted', 'مفيش حاجة محذوفة': 'Nothing deleted', 'مفيش محذوفات في اليوم ده': 'Nothing deleted on this day', 'حساب': 'Bill', 'مصروف': 'Expense', 'مصروف شهري (إيجار، رواتب...)': 'Monthly expense (rent, salaries...)',
  'اضغط رجوع مرة تانية للخروج': 'Press back again to exit',
  'تنبيه قبل النهاية بـ 5 دقايق': 'Warn 5 min before end', 'حذف الجهاز؟': 'Delete device?', 'الجهاز ده هيتشال من القايمة (الحسابات القديمة تفضل في التقرير).': 'The device will be removed (past bills stay in the report).', 'حذف الصنف؟': 'Delete item?', 'إصدار': 'version',
  'خصم (اختياري)': 'Discount (optional)', 'إرسال الإيصال': 'Send receipt', 'خصومات': 'Discounts', 'خصم': 'Discount', 'وقت اللعب:': 'Play time:', 'حساب الوقت:': 'Time charge:', 'الكافيه:': 'Cafe:', 'خصم:': 'Discount:', 'الإجمالي:': 'Total:',
  'النوتة': 'Tab', 'ديون العملاء وسدادها': 'Customer debts and payments', 'على النوتة': 'On tab', 'تسجيل على النوتة': 'Put on tab', 'المستحق': 'Due', 'اسم العميل': 'Customer name', 'المدفوع الآن (اختياري)': 'Paid now (optional)', 'تأكيد': 'Confirm',
  'إجمالي النوتة': 'Total owed', 'عملاء عليهم': 'Customers owing', '＋ دين جديد': '+ New debt', 'ملاحظة': 'Note', 'خالص': 'Settled', 'سداد': 'Payment', 'دين': 'Debt', 'مبلغ السداد': 'Payment amount', 'سداد كامل': 'Pay in full', 'دين إضافي': 'Extra debt', '＋ دين': '+ Debt', 'حذف العميل': 'Delete customer', 'حذف العميل؟': 'Delete customer?', 'مفيش ديون مسجّلة': 'No debts recorded', 'اكتب اسم العميل': 'Enter the customer name', 'اكتب مبلغ صحيح (لحد': 'Enter a valid amount (up to', 'تم السداد': 'Paid', 'سداد نوتة:': 'Tab payment:', 'نوتة': 'Tab',
  // المصاريف والتقرير
  'بضاعة': 'Stock', 'كهرباء': 'Electricity', 'إيجار': 'Rent', 'رواتب': 'Salaries', 'صيانة': 'Maintenance', 'أخرى': 'Other',
  'يناير': 'January', 'فبراير': 'February', 'مارس': 'March', 'أبريل': 'April', 'مايو': 'May', 'يونيو': 'June', 'يوليو': 'July',
  'أغسطس': 'August', 'سبتمبر': 'September', 'أكتوبر': 'October', 'نوفمبر': 'November', 'ديسمبر': 'December',
  'حذف الحساب؟': 'Delete this bill?', 'الحساب ده هيتشال من التقرير والدخل هيتعدّل.': 'This bill will be removed from the report and the income adjusted.',
  'حذف': 'Delete', 'حذف المصروف؟': 'Delete this expense?', 'المصروف ده هيتشال من التقرير.': 'This expense will be removed from the report.',
  'يوم بيوم': 'Day by day', 'اليوم': 'Day', 'جلسات': 'Sessions', 'دخل': 'Income', 'مصاريف': 'Expenses', 'صافي': 'Net',
  'الحسابات': 'Bills', 'لا يوجد': 'None', 'يومي': 'Daily', 'شهري': 'Monthly', 'الدخل': 'Income', 'المصاريف': 'Expenses',
  'الصافي': 'Net', 'جلسة': 'session', 'وقت': 'Time', 'كافيه': 'Cafe', 'مصاريف شهرية': 'Monthly expenses', 'مصاريف يومية': 'Daily expenses',
  'مصروف شهري (إيجار، رواتب...)': 'Monthly expense (rent, salaries...)', 'تسجيل مصروف': 'Add expense',
  'تفاصيل (اختياري)': 'Details (optional)', 'المبلغ': 'Amount', 'سجّل': 'Save', 'اكتب المبلغ': 'Enter the amount',
  // الإعدادات
  'اللغة / Language': 'Language', 'الحساب والمزامنة': 'Account & sync', 'التنبيهات': 'Alerts', 'تنبيه عند انتهاء الوقت': 'Alert when time is up',
  'شغّال': 'On', 'مقفول': 'Off', 'تجربة': 'Test', 'الإشعارات مقفولة من إعدادات التليفون': 'Notifications are off in the phone settings',
  'الأسعار (جنيه/ساعة)': 'Prices (EGP/hour)', 'اسم الجهاز': 'Device name', 'المنيو': 'Menu', 'الصنف': 'Item', 'السعر': 'Price',
  'نسخة احتياطية': 'Backup', 'تنزيل نسخة': 'Download backup', 'استرجاع': 'Restore', 'الجهاز شغال، اقفله الأول': 'The device is running, end it first',
  'اتحفظت في مجلد': 'Saved to the folder', 'فشل الحفظ': 'Save failed', 'استرجاع نسخة احتياطية؟': 'Restore a backup?',
  'البيانات الحالية على التليفون هتتمسح وتتبدل بالنسخة دي.': 'The data on this phone will be replaced by this backup.',
  'تم الاسترجاع': 'Restored', 'الملف ده مش نسخة صحيحة': 'This file is not a valid backup',
  'دخل إضافي': 'Extra income', 'تعليق (مثال: بيع بيبسي زيادة)': 'Comment (e.g. extra Pepsi sale)',
  'حذف الدخل الإضافي؟': 'Delete this extra income?', 'الدخل الإضافي ده هيتشال من التقرير والدخل هيتعدّل.': 'This extra income will be removed from the report and the income adjusted.',
  'تواصل': 'Contact', 'علي عطية': 'Ali Atia', 'تواصل واتساب': 'Chat on WhatsApp',
  // الترخيص
  'سجّل دخولك لتشغيل التطبيق': 'Sign in to use the app', 'مفيش اشتراك': 'No subscription', 'تواصل مع صاحب التطبيق لتفعيل اشتراكك.': 'Contact the app owner to activate your subscription.',
  'الحساب موقوف': 'Account suspended', 'انتهى الاشتراك': 'Subscription expired',
  'تم إيقاف حسابك. تواصل مع صاحب التطبيق.': 'Your account has been suspended. Contact the app owner.',
  'تواصل مع صاحب التطبيق لتجديد الاشتراك.': 'Contact the app owner to renew your subscription.',
  'مفعّل': 'Enabled', 'غير مفعّل': 'Disabled', 'النغمة': 'Sound', 'اختيار': 'Choose', 'الافتراضية': 'Default', 'إضافة:': 'Add:', 'أسبوع': 'Week', 'شهر': 'Month', '3 شهور': '3 months', 'سنة': 'Year',
  'خصم': 'Deduct', 'إضافة': 'Add', 'إلغاء الاشتراك': 'Cancel subscription',
  'جرس': 'Bell', 'نغمتين': 'Two tones', 'منبّه': 'Alarm', 'ديجيتال': 'Digital', 'ملف من جهازك': 'File from your device', 'انتهى الوقت': 'Time is up', 'الملف كبير، اختار ملف أصغر من 3 ميجا': 'File too large, choose one under 3 MB',
  'الصوت': 'Sound', 'الاهتزاز': 'Vibration',
  'انتهى وقت': 'Time is up for',
  'الأجهزة المسموحة': 'Allowed devices', 'وصلت للحد الأقصى للأجهزة، زوّد العدد أو احذف جهاز': 'Device limit reached, raise the limit or remove a device',
  'محاولات كتير، جرّب بعد': 'Too many attempts, try again in', 'ثانية': 'seconds',
  'حذف الحساب؟': 'Delete the account?', 'حذف الحساب': 'Delete account', 'هيتمسح من قايمة المستخدمين.': 'will be removed from the users list.',
  'مربعات': 'Tiles', 'قائمة': 'List', 'كروت': 'Cards',
  'جاري التحقق...': 'Verifying...', 'الجهاز مش مفعّل': 'Device not activated', 'ابعت اسم الجهاز لصاحب التطبيق علشان يفعّله.': 'Send this device name to the app owner to activate it.',
  'الترخيص غير صالح': 'Invalid license', 'تواصل مع صاحب التطبيق.': 'Contact the app owner.', 'مستني تصريح': 'Awaiting approval', 'معتمد حتى': 'Approved until', 'تصريح': 'Approve',
  'فعّل الاشتراك الأول (+30 يوم) وبعدين اعمل تصريح للجهاز': 'Activate the subscription first (+30 days), then approve the device',
  'المستخدمين': 'Users', 'بحث بالإيميل': 'Search by email', 'نشط': 'Active', 'منتهي': 'Expired', 'موقوف': 'Suspended',
  'باقي': 'Left', 'يوم': 'days', '+30 يوم': '+30 days', '+سنة': '+1 year', 'إيقاف': 'Suspend', 'تشغيل': 'Enable',
  // الحساب والمزامنة
  'الإيميل أو الباسورد غلط': 'Wrong email or password', 'الإيميل ده مسجل قبل كده، اضغط دخول': 'This email is already registered, tap Sign in',
  'الباسورد لازم 6 حروف على الأقل': 'The password must be at least 6 characters', 'الإيميل غير صحيح': 'Invalid email',
  'مفيش اتصال بالنت، اتأكد من النت وجرّب تاني': 'No internet connection, check it and try again', 'محاولات كتير، جرّب بعد شوية': 'Too many attempts, try again later',
  'تسجيل الدخول بالإيميل مش مفعّل في المشروع، كلّم صاحب التطبيق': 'Email sign-in is not enabled for this project',
  'اكتب الباسورد': 'Enter the password', 'اكتب الإيميل': 'Enter the email', 'الحساب ده موقوف': 'This account is disabled',
  'حصلت مشكلة غير متوقعة، جرّب تاني.': 'Something went wrong, please try again.',
  'جاري المزامنة...': 'Syncing...', 'أوفلاين - هيتزامن لما النت يرجع': 'Offline, will sync when back online', '✓ متزامن': '✓ Synced',
  'جاري الرفع...': 'Uploading...', 'أوفلاين': 'Offline', 'خطأ: ': 'Error: ', 'خطأ في الرفع: ': 'Upload error: ',
  'تسجيل الخروج؟': 'Sign out?', 'بياناتك هتفضل على التليفون ده، بس مش هتتزامن مع التليفونات التانية لحد ما تسجّل دخول تاني.': 'Your data stays on this phone but will not sync with other phones until you sign in again.',
  'تسجيل الخروج': 'Sign out', 'بعتنا لينك تغيير الباسورد على الإيميل': 'We sent a password reset link to your email',
  'المزامنة لسه مش متفعلة': 'Sync is not enabled yet', 'الحساب:': 'Account:', 'الحالة:': 'Status:', 'الإيميل (أي إيميل)': 'Email (any email)',
  'باسورد جديد للتطبيق (مش باسورد الإيميل)': 'New password for this app (not your email password)', 'دخول': 'Sign in',
  'حساب جديد': 'New account', 'نسيت الباسورد': 'Forgot password',
};
// أنماط بتتعالج بعد القاموس
const FIX = [[/(\d)EGP/g, '$1 EGP'], [/(\d)(hour|hours|min)\b/g, '$1 $2'], [/و(\d)/g, ' and $1']];
const AR = 'ء-يً-ْٰ-ۓ';
const RE = new RegExp('(?<![' + AR + '])(' + Object.keys(EN).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&')).join('|') + ')(?![' + AR + '])', 'g');
const hasAr = s => new RegExp('[' + AR + ']').test(s);
const tr = s => LANG == 'ar' || !hasAr(s) ? s : FIX.reduce((x, [r, b]) => x.replace(r, b), s.replace(RE, m => EN[m]));

if (typeof document !== 'undefined') {
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG == 'ar' ? 'rtl' : 'ltr';
  if (LANG != 'ar') {
    // بنغيّر النص بس لو اتغير فعلًا، غير كده المراقب بيعمل حلقة لا نهائية والصفحة بتتهنج
    const set = t => { const v = tr(t.nodeValue); if (v !== t.nodeValue) t.nodeValue = v; };
    const fix = n => {
      const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT);
      for (let t = w.nextNode(); t; t = w.nextNode()) if (hasAr(t.nodeValue)) set(t);
      if (n.querySelectorAll) n.querySelectorAll('[placeholder]').forEach(e => { const v = tr(e.placeholder); if (v !== e.placeholder) e.placeholder = v; });
    };
    const ob = new MutationObserver(ms => ms.forEach(m => {
      if (m.type == 'characterData') { if (hasAr(m.target.nodeValue)) set(m.target); }
      else if (m.type == 'attributes') { const v = tr(m.target.placeholder); if (v !== m.target.placeholder) m.target.placeholder = v; }
      else m.addedNodes.forEach(n => n.nodeType == 3 ? set(n) : fix(n));
    }));
    addEventListener('DOMContentLoaded', () => {
      document.title = tr(document.title); fix(document.body);
      ob.observe(document.body, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder']});
    });
    const _alert = window.alert.bind(window);
    window.alert = m => _alert(tr(String(m)));
  }
}
if (typeof window !== 'undefined' && window.Android) Android.setLang(LANG); // الإشعار بيتكتب بنفس اللغة
function setLang(l) {
  localStorage.setItem('king-lang', l);
  if (window.Android) Android.setLang(l);
  location.reload();
}
if (typeof module !== 'undefined') module.exports = {tr, EN, hasAr};
