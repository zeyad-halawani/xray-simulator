/* UI strings only. Clinical vignettes, questions and pearls stay English. */
(function () {
  const XR = window.XR = window.XR || {};
  const AR = {
    brand: 'محاكي قراءة الأشعة',
    brandSub: 'الصدر والعظام · الرعاية الأولية · الإصدار 1',
    tabHome: 'البداية',
    tabLearn: 'تعلّم',
    tabQuiz: 'اختبار',
    tabExam: 'امتحان موقوت',
    tabReview: 'مراجعة',
    tabClinic: 'مسار العيادة',
    tabCredits: 'المصادر',
    langBtn: 'EN',
    eduOnly: 'تعليمي · ليس للاستخدام السريري',
    splashH: 'اقرأ الفيلم كما في العيادة',
    splashLead: 'حالات صدر وعظام لطبيب الأسرة. صورة حقيقية مرخّصة، ثم خطوات منهجية، ثم علامة على مكان الإصابة.',
    splash1: 'تعلّم: مشي موجّه (جودة الفيلم، ثم ABCDE للصدر أو ABCS للعظام).',
    splash2: 'اختبار بلا عناوين، وامتحان موقوت، ومراجعة لما أخطأت فيه.',
    splash3: 'قرّب بإصبعين، واضبط السطوع والتباين، واعكس الألوان. يعمل دون اتصال.',
    splashNote: 'الحالات خيالية. الصور لمرضى آخرين. لا تغادر أي بيانات هذا الجهاز.',
    start: 'ابدأ',
    keys: 'دليل المصطلحات',
    close: 'إغلاق',
    discB: 'محاكاة تعليمية — ليست للاستخدام السريري.',
    disc: 'لا يُشخَّص مريض حقيقي من هذا التطبيق. الصور مرخّصة ترخيصاً يسمح بإعادة النشر (انظر المصادر). التقدّم يبقى في هذا المتصفح.',
    homeLead: 'تدريب قراءة الأشعة لطبيب الأسرة. ابدأ بحالة، أو اختبر نفسك.',
    chest: 'الصدر',
    msk: 'العظام والمفاصل',
    learnCta: 'مكتبة الحالات',
    quizCta: 'اختبار',
    examCta: 'امتحان ٨٠ ثانية',
    reviewCta: 'مراجعة المستحق',
    progress: 'التقدّم',
    done: 'أُنجز',
    due: 'مستحق',
    best: 'الأفضل',
    noneYet: 'لا شيء بعد',
    allCases: 'كل الحالات',
    open: 'افتح',
    back: 'رجوع',
    next: 'التالي',
    finish: 'النتيجة',
    again: 'مرة أخرى',
    correct: 'صحيح',
    missed: 'لم يُصب',
    notQuite: 'ليس بعد',
    yourMark: 'علامتك',
    target: 'المنطقة الصحيحة',
    findings: 'النتائج الأساسية',
    management: 'التدبير في الرعاية الأولية',
    refer: 'متى تُحيل',
    pearl: 'لؤلؤة',
    diagnosis: 'التشخيص',
    score: 'النتيجة',
    of: 'من',
    fictional: 'حالة خيالية · صورة حقيقية لشخص آخر',
    level: 'المستوى',
    width: 'العرض',
    invert: 'عكس',
    zoomIn: 'تكبير',
    zoomOut: 'تصغير',
    resetView: 'إعادة العرض',
    compare: 'مقارنة',
    hold: 'اضغط مطولاً للمقارنة',
    thisFilm: 'هذا الفيلم',
    reference: 'فيلم مرجعي',
    guide: 'الطريقة',
    glossary: 'مصطلحات',
    markHint: 'المس مكان الإصابة على الصورة',
    tapDone: 'تم التسجيل',
    outside: 'خارج المنطقة',
    inside: 'داخل المنطقة',
    quizTitle: 'اختبار',
    quizLead: 'خمس حالات بلا عنوان. علّم مكان الإصابة، ثم التشخيص، ثم التصرف.',
    examTitle: 'امتحان موقوت',
    examLead: 'خمس حالات. ثمانون ثانية لكل حالة. ما لا تجيب عنه يُحتسب فائتاً.',
    startRound: 'ابدأ الجولة',
    roundEnd: 'نهاية الجولة',
    nextCase: 'الحالة التالية',
    seconds: 'ثانية',
    timeUp: 'انتهى الوقت',
    reviewTitle: 'مراجعة',
    reviewLead: 'الحالات التي أخطأت فيها تعود بعد يوم، ثم ثلاثة، ثم أسبوع. تُحفظ في هذا المتصفح فقط.',
    noDue: 'لا توجد حالات مستحقة اليوم.',
    reviewAll: 'لا أخطاء محفوظة بعد. أخطئ في حالة وستظهر هنا.',
    seenNote: 'مررت على كل الحالات. هذه الجولة تعيد بعضها.',
    caseN: 'حالة',
    step: 'خطوة',
    rightList: 'ما أصبت فيه',
    missList: 'ما فاتك',
    clinic: 'عيادة',
    urgent: 'اليوم',
    emergency: 'إسعاف',
    filterAll: 'الكل',
    how: 'كيف تُضاف حالة',
    omitted: 'ما لم يُدرَج',
    images: 'الصور',
    fonts: 'الخطوط',
    viewer: 'عارض الصورة',
    commercial: 'الاستخدام التجاري',
    licence: 'الترخيص',
    author: 'المؤلف',
    source: 'المصدر',
    changes: 'ما تغيّر',
    yes: 'مسموح',
    library: 'المكتبة',
    empty: 'لا حالات في هذا القسم.',
    continue: 'أكمل',
    showRegions: 'أظهر المناطق',
    hideRegions: 'أخفِ المناطق',
    windowHint: 'المستوى يغيّر السطوع والعرض يغيّر التباين، كما في نافذة العرض.',
    refBanner: 'فيلم مرجعي — ليس صورة هذه الحالة',
    langNote: 'واجهة عربية. النص السريري بالإنجليزية.',
    clinicCta: 'مسار العيادة',
    vitals: 'العلامات الحيوية',
    history: 'القصة',
    exam: 'الفحص',
    requestView: 'اطلب الفيلم',
    openFilm: 'اعرض الفيلم',
    safetyNet: 'شبكة الأمان',
    report: 'التقرير',
    model: 'تقرير نموذجي',
    yourReport: 'تقريرك',
    guideLine: 'التوجيه',
    caliper: 'النسبة',
    ctrHint: 'انقر حافتي القلب ثم حافتي الصدر. صالحة على فيلم PA الواقف فقط.',
    presentation: 'العرض'
  };
  const EN = {};
  XR.LANG = 'en';
  XR.t = function (k, fallback) {
    if (XR.LANG === 'ar' && AR[k]) return AR[k];
    if (fallback != null) return fallback;
    return EN[k] || k;
  };
  XR.applyLang = function (lang) {
    XR.LANG = lang === 'ar' ? 'ar' : 'en';
    const h = document.documentElement;
    h.lang = XR.LANG === 'ar' ? 'ar' : 'en';
    h.dir = XR.LANG === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i]').forEach(function (e) {
      const k = e.getAttribute('data-i');
      if (!(k in EN)) EN[k] = e.textContent;
      e.textContent = XR.t(k, EN[k]);
    });
    const b = document.getElementById('btnLang');
    if (b) {
      b.textContent = XR.LANG === 'ar' ? 'EN' : 'ع';
      b.title = XR.LANG === 'ar' ? 'English' : 'العربية';
    }
    try { localStorage.setItem('xraySim.lang', XR.LANG); } catch (e) {}
  };
  XR.AR = AR;
  XR.phaseLabel = function (id) {
    const map = {
      ripe: ['RIPE · quality', 'الجودة · RIPE'],
      airway: ['A · Airway', 'أ · المجرى'],
      breath: ['B · Breathing', 'ب · الرئتان'],
      heart: ['C · Heart', 'ق · القلب'],
      diaphragm: ['D · Diaphragm', 'ح · الحجاب'],
      else: ['E · Everything else', 'هـ · الباقي'],
      align: ['A · Alignment', 'أ · المحاذاة'],
      bone: ['B · Bone', 'ب · العظم'],
      joint: ['C · Cartilage / joint', 'ج · المفصل'],
      soft: ['S · Soft tissue', 'ن · النسج الرخوة'],
      dx: ['Diagnosis', 'التشخيص'],
      plan: ['Disposition', 'التصرف']
    };
    const row = map[id] || [id, id];
    return XR.LANG === 'ar' ? row[1] : row[0];
  };
})();
