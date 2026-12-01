/* =====================================================================
   WAREHOUSE MASTER — Language engine (English / العربية)
   - Arabic content comes from js/lang-ar.js (merged into the data at load)
   - Interface text is translated by the dictionary below
   - Language: ?lang=ar / ?lang=en in the link, or the header button
   © Sayed Abdelghany | Supply Chain Excellence — All Rights Reserved
   ===================================================================== */
(function () {
  'use strict';
  const WM = window.WM, U = WM.U;
  const url = new URLSearchParams(location.search).get('lang');
  if (url === 'ar' || url === 'en') try { localStorage.setItem('wm_lang', url); } catch (e) { /* ignore */ }
  let lang = 'ar';
  try { lang = localStorage.getItem('wm_lang') || 'ar'; } catch (e) { /* ignore */ }
  WM.lang = lang === 'en' ? 'en' : 'ar';

  function addToggle() {
    const box = document.querySelector('.top-actions'); if (!box || document.getElementById('langBtn')) return;
    const b = document.createElement('button');
    b.className = 'btn lang-btn'; b.id = 'langBtn'; b.setAttribute('data-notr', '');
    b.textContent = WM.lang === 'ar' ? 'English' : 'عربي';
    b.title = WM.lang === 'ar' ? 'Switch to English' : 'التحويل إلى العربية';
    b.onclick = () => {
      try { localStorage.setItem('wm_lang', WM.lang === 'ar' ? 'en' : 'ar'); } catch (e) { /* ignore */ }
      if (WM.activeShell && !WM.activeShell.done && !confirm(WM.lang === 'ar' ? 'سيتم إنهاء اللعبة الحالية. هل تريد المتابعة؟' : 'The current game will end. Continue?')) return;
      location.href = location.pathname + '#/';
    };
    box.insertBefore(b, box.firstChild);
  }
  document.addEventListener('DOMContentLoaded', addToggle);
  if (WM.lang !== 'ar') return;

  /* ------------------------------------------------------------------
     1. Merge Arabic content into the data
     ------------------------------------------------------------------ */
  document.documentElement.lang = 'ar'; document.documentElement.dir = 'rtl';
  const A = WM.AR || {}, D = WM.DATA;
  const swapExpl = (r, ei, ai) => { if (r[ai]) { r[ei] = r[ai]; r[ai] = ''; } };
  (D.mcq || []).forEach((r, i) => { const a = (A.mcq || [])[i]; if (a) { r[2] = a[0]; r[3] = a[1]; } swapExpl(r, 4, 5); });
  (D.tf || []).forEach((r, i) => { const a = (A.tf || [])[i]; if (a) r[2] = a; swapExpl(r, 4, 5); });
  const caseMerge = (arr, ar) => (arr || []).forEach((c, i) => {
    const a = (ar || [])[i];
    if (a) { c.title = a.title; c.story = a.story; if (a.head) c.table = { head: a.head, rows: a.rows }; if (a.log) c.log = a.log; }
    c.qs.forEach((q, k) => { if (a && a.qs[k]) { q[0] = a.qs[k][0]; q[1] = a.qs[k][1]; } swapExpl(q, 2, 3); });
  });
  caseMerge(D.detective, A.detective); caseMerge(D.kpi, A.kpi); caseMerge(D.kpiBattle, A.kpiBattle);
  (D.fifo || []).forEach((c, i) => { const a = (A.fifo || [])[i]; if (a) { c.product = a[0]; c.e = a[1]; } });
  const decMerge = (arr, ar) => (arr || []).forEach((it, i) => {
    const a = (ar || [])[i];
    if (a) { it.title = a.title; it.s = a.s; it.o.forEach((o, k) => { if (a.o[k]) { o[0] = a.o[k][0]; o[3] = a.o[k][1]; } }); }
    if (it.ar) { it.e = it.ar; it.ar = ''; }
  });
  decMerge(D.manager, A.manager); decMerge(D.crisis, A.crisis); decMerge(D.wwyd, A.wwyd);
  (D.fastest || []).forEach((r, i) => { const a = (A.fastest || [])[i]; if (a) { r[1] = a[0]; r[2] = a[1]; } });
  (D.millionaire || []).forEach((r, i) => { const a = (A.millionaire || [])[i]; if (a) { r[2] = a[0]; r[3] = a[1]; r[4] = a[2]; } });
  if (A.escape && D.escape) {
    D.escape.title = A.escape.title; D.escape.story = A.escape.story;
    D.escape.rooms.forEach((r, i) => { const a = A.escape.rooms[i]; if (!a) return; ['title', 'q', 'hint', 'e', 'o'].forEach((k) => { if (a[k]) r[k] = a[k]; }); });
  }
  (D.wheel || []).forEach((w, i) => { const a = (A.wheel || [])[i]; if (a) { w.label = a[0]; w.prompts = a[1]; } });
  (D.scenes || []).forEach((s, i) => {
    const a = (A.scenes || [])[i]; if (!a) return; s.title = a.title; s.intro = a.intro; let k = 0;
    s.objects.forEach((o) => { if (o.m === undefined) return; const t = a.objs[k++]; if (t) { o.name = t[0]; o.e = t[1]; } });
  });
  if (D.space) {
    D.space.zones.forEach((z) => { const a = (A.spaceZones || {})[z.id]; if (a) { z.name = a[0]; z.desc = a[1]; } });
    D.space.products.forEach((p, i) => { const a = (A.spaceProducts || [])[i]; if (a) { p.n = a[0]; p.d = a[1]; p.e = a[2]; } });
  }
  (D.receiving || []).forEach((d, i) => {
    const a = (A.receiving || [])[i]; if (!a) return; d.supplier = a.supplier; d.info = a.info;
    d.lines.forEach((L, k) => { const t = a.lines[k]; if (t) { L.desc = t[0]; L.note = t[1]; L.e = t[2]; } });
  });
  (D.storage || []).forEach((p, i) => { if ((A.storage || [])[i]) p.n = A.storage[i]; });
  (D.dispatch || []).forEach((s, i) => { const a = (A.dispatch || [])[i]; if (!a) return; s.title = a.title; s.orders.forEach((o, k) => { if (a.customers[k]) o.cust = a.customers[k]; }); });
  if (A.pickItems) D.pickItems = A.pickItems;
  if (A.customers) D.customers = A.customers;

  /* ------------------------------------------------------------------
     2. Arabic names for levels, categories, games and badges
     ------------------------------------------------------------------ */
  const LV = [['متدرب مستودع', 'مفاهيم أساسية في الاستلام والتخزين والمخزون.'], ['مشغّل مستودع', 'التجهيز والتعبئة و FIFO و FEFO والفروقات البسيطة.'], ['مشرف مستودع', 'إنتاجية الفريق، مؤشرات الأداء، التخطيط وحل المشكلات.'], ['مدير مستودع', 'التكلفة والمساحة والدقة والقرارات تحت الضغط.'], ['خبير المستودعات', 'المحاكاة، الأزمات، استمرارية الأعمال والاستراتيجية.']];
  WM.LEVELS.forEach((L, i) => { L.en = L.name; L.name = LV[i][0]; L.desc = LV[i][1]; L.ar = L.en; });
  Object.assign(WM.CATS.individual, { title: 'ألعاب فردية', code: 'أ', desc: 'كل متدرب يلعب بمفرده ويجمع نقاط خبرة ومستويات وشارات خاصة به.' });
  Object.assign(WM.CATS.team, { title: 'منافسة الفرق', code: 'ب', desc: 'من 2 إلى 4 فرق يتناوبون على شاشة المدرب مع لوحة ترتيب مباشرة.' });
  Object.assign(WM.CATS.classroom, { title: 'ألعاب الفصل', code: 'ج', desc: 'ألعاب جاهزة للعرض على البروجكتور يديرها المدرب بمشاركة الفصل كله.' });
  Object.assign(WM.CATS.sim, { title: 'معمل المحاكاة', code: 'د', desc: 'محاكاة عملية: الاستلام، الجرد الدوري، التجهيز، التخزين والشحن.' });
  const G = {
    quiz: ['اختبار معلومات المستودعات', 'أسئلة اختيار من متعدد وصح وخطأ وتحديد الإجراء الصحيح في كل المواضيع الـ 18. الصعوبة تزيد كلما جمعت نقاطاً.', ['أجب قبل انتهاء الوقت — الإجابة الصحيحة الأسرع تحصل على نقاط إضافية.', 'كل 3 إجابات صحيحة ترفعك مستوى صعوبة (حتى المستوى المفتوح لك).', 'اقرأ الشرح بعد كل سؤال.'], 'عدد الأسئلة'],
    detective: ['محقق المخزون', 'حقق في فروقات المخزون: اكتشف الفرق، وحدد السبب الجذري، واختر الإجراء التصحيحي.', ['كل قضية تعطيك رصيد النظام مقابل الرصيد الفعلي وسجل المعاملات.', 'الخطوة 1: اكتشف الفرق. الخطوة 2: السبب الجذري. الخطوة 3: الإجراء التصحيحي.', 'احصل على 80% أو أكثر لتنال شارة المحقق الخبير.'], 'عدد القضايا'],
    kpi: ['تحدي مؤشرات الأداء', 'حلل تقارير مؤشرات أداء واقعية، واحسب المؤشرات، واكتشف نقاط الضعف، واقترح الإجراءات التصحيحية.', ['اقرأ التقرير بعناية — بعض القيم تحتاج حساباً.', 'حدد أضعف نقطة مقارنة بالمستهدف.', 'اختر الإجراء الذي يعالج السبب وليس العَرَض.'], 'عدد التقارير'],
    manager: ['تحدي مدير المستودع', 'كل فريق يدير مستودعه الافتراضي. كل قرار يغيّر الخدمة والدقة والتكلفة والمعنويات والسلامة.', ['الفرق تتناوب على مواجهة مواقف إدارية.', 'كل اختيار له نتائج على خمسة مؤشرات للمستودع.', 'نقاط لجودة القرار + مكافأة نهائية لصحة المستودع.'], 'مواقف لكل فريق'],
    crisis: ['إدارة أزمات المستودع', 'أعطال الأنظمة، انقطاع الكهرباء، تأخر التوريد، فروقات المخزون، نقص العمالة والطلبات العاجلة — قرّر تحت الضغط.', ['أزمة تضرب مستودع الفريق — تصرّف قبل انتهاء الوقت.', 'فكّر: الناس ← المنتج ← العملية ← العميل.', 'عدم اتخاذ قرار في الوقت له نتائج أيضاً.'], 'أزمات لكل فريق'],
    kpibattle: ['معركة مؤشرات الأداء', 'الفرق تستلم تقارير تشغيلية، وتحسب المؤشرات، وتشخّص المشكلات وتقترح الحلول — بالتناوب.', ['كل سؤال يذهب للفريق التالي بالدور.', 'أسئلة الحساب والتشخيص من نفس التقرير.', 'الإجابة الصحيحة والشرح يظهران بعد كل دور.'], 'عدد التقارير'],
    wwyd: ['ماذا ستفعل؟', 'موقف واقعي في المستودع على الشاشة. كل فريق يصوّت، ثم يكشف المدرب أفضل قرار وسببه.', ['اقرأ الموقف بصوت عالٍ واترك الفرق تتناقش.', 'سجّل تصويت كل فريق (أ – د) على الشاشة.', 'اضغط «اكشف أفضل قرار» — كل فريق يحصل على نقاط حسب جودة اختياره.'], 'عدد المواقف'],
    fastest: ['أسرع إجابة تفوز', 'سؤال واحد على الشاشة وكل الفرق تتسابق. المدرب يسجّل من أجاب أولاً — الإجابة الخاطئة تعطي الفرصة للآخرين.', ['الفرق تنادي أو ترفع يدها للإجابة.', 'المدرب: اضغط على الفريق الذي أجاب أولاً، ثم على الاختيار الذي قاله.', 'الإجابة الخاطئة = الفريق يُستبعد من هذا السؤال؛ الأسرع = نقاط أكثر.'], 'عدد الأسئلة'],
    millionaire: ['من سيربح لقب خبير المستودعات؟', '15 سؤالاً من مستوى المتدرب حتى الخبير على سلم نقاط، مع نقاط أمان وثلاث وسائل مساعدة.', ['اختر الفريق المتسابق (أو الفصل كله).', 'نقاط الأمان عند السؤال 5 و 10. الإجابة الخاطئة تعيدك لآخر نقطة أمان.', 'وسائل المساعدة: حذف إجابتين، رأي الجمهور، اسأل المدرب (+30 ثانية). يمكنك الانسحاب في أي وقت.']],
    escape: ['تحدي الهروب من المستودع', 'حل سبعة ألغاز مستودعية بالتسلسل. كل إجابة صحيحة تفتح الغرفة التالية. اشحن الطلب الحرج قبل انتهاء الوقت!', ['ساعة مهمة واحدة لكل الغرف (الافتراضي 8 دقائق).', 'الإجابات الخاطئة تخصم نقاطاً، والتلميح يكلف 5 نقاط.', 'افتح كل الغرف لإنجاز المهمة والحصول على مكافأة الوقت.']],
    fifo: ['تحدي FIFO مقابل FEFO', 'اختر اللوتات الصحيحة للصرف باستخدام تواريخ الاستلام والانتهاء وشروط الصلاحية وحجز الجودة.', ['اقرأ القاعدة (FIFO أو FEFO) وتاريخ اليوم وأي شرط صلاحية للعميل.', 'اضغط على اللوتات التي ستصرفها حتى تغطي كمية الطلب.', 'اللوتات المنتهية والمحجوزة للجودة لا تُصرف أبداً.'], 'عدد الطلبات'],
    mistake: ['صائد أخطاء المستودع', 'افحص مشاهد مرسومة للمستودع واضغط على كل خطأ تشغيلي أو خطأ سلامة قبل انتهاء الوقت.', ['كل مشهد يخفي عدة أخطاء — وبعض الممارسات الصحيحة.', 'كل خطأ تكتشفه = نقاط. الضغط على ممارسة صحيحة = خصم.', 'اكتشف كل أخطاء المشهد لتحصل على شارة عين الصقر.']],
    spot: ['اكتشف الخطأ', 'اعرض مشهد مستودع على البروجكتور. الفرق تذكر الأخطاء، والمدرب يضغط على كل خطأ ويمنح النقاط للفريق الذي اكتشفه.', ['اختر الفريق الذي يجيب، ثم اضغط على الخطأ الذي ذكره.', 'الضغط على ممارسة صحيحة يعطي الفريق خصماً.', 'الكشف يُظهر الأخطاء التي لم يكتشفها الفصل.']],
    pickpack: ['تحدي التجهيز والتعبئة', 'الفرق تستلم طلبات عملاء ويجب أن تجهّز المنتج واللون والمقاس والكمية بالضبط. الأخطاء عليها خصم.', ['اقرأ طلب العميل بعناية — اللون والمقاس مهمان.', 'اضغط على المنتجات في الرف لإضافتها للسلة، واستخدم − / + للتعديل.', 'السطر الصحيح = نقاط كاملة، الكمية الخاطئة = نصف، الصنف الخاطئ = خصم.'], 'طلبات لكل فريق'],
    space: ['تحسين مساحة المستودع', 'وزّع المنتجات على مناطق المستودع الصحيحة مع مراعاة الحركة والوزن والقيمة والخطورة والحرارة والسعة.', ['اختر منتجاً ثم اضغط على منطقة في المخطط (أو استخدم القائمة).', 'كل منطقة تسع منتجين فقط في كل جولة.', 'المنطقة الأفضل = نقاط كاملة، المنطقة المقبولة = نصف النقاط.'], 'جولات لكل فريق'],
    wheel: ['دوّر العجلة', 'دوّر العجلة لاختيار موضوع وتحدٍّ للنقاش عشوائياً. المدرب يقيّم إجابة كل فريق.', ['دوّر العجلة — تتوقف على موضوع وتُظهر تحدياً.', 'الفريق صاحب الدور يجيب خلال وقت النقاش.', 'المدرب يمنح نقاطاً كاملة أو نصفاً أو صفراً.'], 'عدد اللفات'],
    simReceiving: ['محاكاة الاستلام', 'شاحنة مورد على الرصيف. قارن أمر الشراء بما وصل، وافحص كل سطر وقرّر: قبول، تسجيل فرق، حجز أو رفض.', ['اضغط «افحص» على كل سطر لترى نتيجة الفحص.', 'اختر قراراً لكل سطر ثم سجّل إذن الاستلام.', 'فكّر: الكمية مقابل أمر الشراء، الحالة، الملصقات، الحرارة، الصلاحية، التتبع.'], 'عدد الشحنات'],
    simCount: ['محاكاة الجرد الدوري', 'اعدد المخزون في كل خانة (الصنف الصحيح فقط!)، وقارن بالنظام وقرّر: لا إجراء، تسوية، أو إعادة عد وتحقيق.', ['الخطوة 1 — عد أعمى: اعدد الصنف المستهدف فقط في كل خانة (توجد أصناف أخرى مختلطة).', 'الخطوة 2 — قارن بالنظام وقرّر. حد التسامح: ±2 وحدة.', 'داخل حد التسامح ← تسوية. خارج الحد ← إعادة عد وتحقيق. لا فرق ← لا إجراء.']],
    simPicking: ['محاكاة التجهيز', 'جهّز طلب عميل داخل مخطط المستودع. يتم قياس الدقة ووقت الإنجاز وكفاءة المسار.', ['ابحث عن موقع كل سطر في الخريطة واضغط عليه.', 'المواقع الخاطئة أخطاء تجهيز (خصم).', 'خطط لمسار قصير من نقطة البداية والعودة إليها — الكفاءة تُقارن بالمسار الأمثل.']],
    simStorage: ['محاكاة التخزين', 'وزّع المنتجات الواردة على رف من 4 خلايا و 4 مستويات. الوزن وسرعة الحركة والمسافة للشحن تحدد أفضل موقع.', ['اختر منتجاً ثم اضغط على موقع فارغ في الرف (أو استخدم القائمة).', 'الثقيل (25 كجم أو أكثر) ← المستوى الأرضي. السريع (A) ← المنطقة الذهبية قرب الشحن. البطيء (C) ← أعلى وأبعد.', 'كل موقع يُقيَّم حسب المستوى والخلية.']],
    simDispatch: ['محاكاة الشحن', 'وزّع الطلبات المعلقة على الشاحنات: طابق المسارات، والتزم بالسعة، وحقق مواعيد التسليم، وقدّم العملاء العاجلين.', ['خصص كل طلب لشاحنة على نفس المسار — أو احجزه للغد.', 'الوصول = المغادرة + زمن النقل، ويجب أن يكون قبل موعد التسليم.', 'لا يمكن تحميل الشاحنة فوق سعتها. طلبات اليوم لا يجب تركها.']],
  };
  Object.entries(G).forEach(([id, g]) => { const x = WM.GAMES[id]; if (!x) return; x.title = g[0]; x.desc = g[1]; x.how = g[2]; if (g[3]) x.roundsLabel = g[3]; });
  const B = { first: ['الخطوة الأولى', 'أجب عن أول سؤال بشكل صحيح'], streak5: ['سلسلة نارية', '5 إجابات صحيحة متتالية'], speed: ['سريع كالبرق', '10 إجابات صحيحة في أقل من 5 ثوانٍ'], perfect: ['جولة مثالية', 'أنهِ لعبة (5 إجابات أو أكثر) دون أخطاء'], detective: ['المحقق الخبير', 'احصل على 80% أو أكثر في محقق المخزون'], hunter: ['عين الصقر', 'اكتشف كل الأخطاء في مشهد صائد الأخطاء'], simall: ['خبير المحاكاة', 'أكمل محاكاة المستودع الخمس'], century: ['المئوية', '100 إجابة صحيحة إجمالاً'], lvl2: ['رتبة المشغّل', 'الوصول للمستوى 2 — مشغّل مستودع'], lvl3: ['رتبة المشرف', 'الوصول للمستوى 3 — مشرف مستودع'], lvl4: ['رتبة المدير', 'الوصول للمستوى 4 — مدير مستودع'], lvl5: ['خبير المستودعات', 'الوصول للمستوى 5 — خبير المستودعات'] };
  WM.BADGES.forEach((b) => { if (B[b.id]) { b.name = B[b.id][0]; b.desc = B[b.id][1]; } });

  WM.topicName = (t) => (WM.TOPICS[t] ? WM.TOPICS[t].ar : t || '');
  U.letter = (i) => 'أبجدهوزح'[i];
  const teamsGet = WM.Teams.get.bind(WM.Teams);
  WM.Teams.get = () => { const t = teamsGet(); return t.join() === 'Team Alpha,Team Bravo' ? ['فريق ألفا', 'فريق برافو'] : t; };
  const fbOrig = WM.feedback;
  WM.feedback = (ok, title, pts, e, ar, extra) => fbOrig(ok, title, pts, ar || e, '', extra);
  WM.arabic = () => '';

  /* ------------------------------------------------------------------
     3. Interface dictionary (exact text) and patterns
     ------------------------------------------------------------------ */
  const DICT = {
    // header / navigation
    'Home': 'الرئيسية', 'Individual': 'فردي', 'Team': 'الفرق', 'Classroom': 'الفصل', 'Simulations': 'المحاكاة', 'Leaderboard': 'لوحة الترتيب', 'Trainer': 'المدرب',
    'Can You Run a Warehouse?': 'هل تستطيع إدارة مستودع؟', 'Guest': 'ضيف', 'Choose player': 'اختر لاعباً', 'Projector mode (larger text)': 'وضع البروجكتور (خط أكبر)', 'Open menu': 'القائمة',
    'Warehouse Master — Can You Run a Warehouse? | Sayed Abdelghany': 'Warehouse Master — هل تستطيع إدارة مستودع؟ | Sayed Abdelghany',
    // home
    'Professional Training Edition': 'نسخة التدريب الاحترافية',
    'Practical games, team competitions, classroom challenges and real warehouse simulations — from Warehouse Trainee to Warehouse Master.': 'ألعاب عملية ومنافسات فرق وتحديات للفصل ومحاكاة حقيقية للمستودعات — من متدرب مستودع حتى خبير المستودعات.',
    'Start playing': 'ابدأ اللعب', 'Trainer dashboard': 'لوحة المدرب', 'Choose a game category': 'اختر فئة الألعاب', 'Five levels of mastery': 'خمسة مستويات للاحتراف', '18 warehouse subjects': '18 موضوعاً في إدارة المستودعات',
    'Who is playing?': 'من يلعب الآن؟', 'Create your player profile to save XP, levels and badges on this device.': 'أنشئ ملفك كلاعب لحفظ نقاط الخبرة والمستويات والشارات على هذا الجهاز.', 'Your name': 'اسمك', 'Start': 'ابدأ', 'Or choose an existing player →': 'أو اختر لاعباً موجوداً ←',
    'Correct': 'صحيح', 'Accuracy': 'الدقة', 'Badges': 'الشارات', 'Profile & badges': 'الملف والشارات', 'Switch player': 'تغيير اللاعب', 'Max level': 'أعلى مستوى', 'Welcome,': 'أهلاً،',
    // category
    'Create or choose a player to save your progress and unlock advanced games.': 'أنشئ لاعباً أو اختر لاعباً لحفظ تقدمك وفتح الألعاب المتقدمة.', 'Choose player →': 'اختر لاعباً ←', 'Teams:': 'الفرق:', '— change them when you launch a game or in the': '— يمكنك تغييرها عند بدء لعبة أو من', '.': '.',
    'Class / Teams': 'الفصل / الفرق', 'Teams': 'الفرق', 'Play': 'العب',
    // launcher
    'How to play': 'طريقة اللعب', 'Scoring': 'احتساب النقاط', 'Game setup': 'إعداد اللعبة', 'Mode': 'نوع اللعب', 'Player': 'اللاعب', '+ New player…': '+ لاعب جديد…', 'New player name': 'اسم اللاعب الجديد', 'Enter name': 'اكتب الاسم',
    'Contestant': 'المتسابق', 'Whole Class': 'الفصل كله', 'Number of teams': 'عدد الفرق', 'Difficulty level': 'مستوى الصعوبة', 'Timer (seconds)': 'المؤقت (بالثواني)', '— leave empty for default': '— اتركه فارغاً للقيمة الافتراضية', 'Start game': 'ابدأ اللعبة',
    'Trainer override is ON — all levels unlocked.': 'تجاوز المدرب مفعّل — كل المستويات مفتوحة.', 'Team & classroom levels are chosen by the trainer.': 'مستوى ألعاب الفرق والفصل يحدده المدرب.',
    'This game unlocks at': 'هذه اللعبة تُفتح عند', '. Keep playing other games to earn XP — or ask the trainer to enable the override.': '. استمر في لعب ألعاب أخرى لتجمع نقاط خبرة — أو اطلب من المدرب تفعيل التجاوز.',
    'Please enter a player name.': 'من فضلك اكتب اسم اللاعب.', 'This game is still locked for this player.': 'هذه اللعبة ما زالت مغلقة لهذا اللاعب.', 'Please choose or create a player first.': 'من فضلك اختر لاعباً أو أنشئ لاعباً أولاً.',
    'Team Alpha': 'فريق ألفا', 'Team Bravo': 'فريق برافو', 'Team Charlie': 'فريق تشارلي', 'Team Delta': 'فريق دلتا',
    // profile
    'Player profile': 'ملف اللاعب', 'Choose a player': 'اختر لاعباً', 'Progress is saved in this browser on this device.': 'التقدم محفوظ في هذا المتصفح على هذا الجهاز.', 'Players on this device': 'اللاعبون على هذا الجهاز', 'Play as': 'العب باسم', 'No players yet.': 'لا يوجد لاعبون بعد.', 'Add another player': 'أضف لاعباً آخر', 'Add': 'إضافة',
    'Achievement badges': 'شارات الإنجاز', 'Unlockable challenges': 'التحديات التي تُفتح بالتقدم', 'Performance by subject': 'الأداء حسب الموضوع', 'Subject': 'الموضوع', 'Wrong': 'خطأ', 'Play some games to see your strengths and weaknesses.': 'العب بعض الألعاب لترى نقاط قوتك وضعفك.', 'Player selected.': 'تم اختيار اللاعب.',
    // leaderboard / summary
    'Live rankings': 'الترتيب المباشر', 'Individual XP across all games · team points in the current training session.': 'نقاط الخبرة الفردية في كل الألعاب · نقاط الفرق في الجلسة التدريبية الحالية.', 'Individuals': 'الأفراد',
    'Points (XP)': 'النقاط (الخبرة)', 'Level': 'المستوى', 'Incorrect': 'خطأ', 'Avg. time': 'متوسط الوقت', 'Performance': 'الأداء', 'Points': 'النقاط', 'Highest level': 'أعلى مستوى', 'Rating': 'التقييم', '#': '#',
    'No team scores in this session yet. Launch a Team or Classroom game.': 'لا توجد نقاط فرق في هذه الجلسة بعد. ابدأ لعبة فرق أو لعبة فصل.', 'Download results (CSV)': 'تحميل النتائج (CSV)', 'Session report': 'تقرير الجلسة',
    'Training session report': 'تقرير الجلسة التدريبية', 'Session Summary': 'ملخص الجلسة', 'Winning team': 'الفريق الفائز', 'Top individual': 'أفضل متدرب', 'Best category': 'أفضل فئة', 'Best game': 'أفضل لعبة',
    'No team games yet': 'لا توجد ألعاب فرق بعد', 'No individual games yet': 'لا توجد ألعاب فردية بعد', 'Not enough data': 'لا توجد بيانات كافية', 'Not enough data yet.': 'لا توجد بيانات كافية بعد.',
    'Areas needing improvement': 'مجالات تحتاج تحسيناً', 'No weak subjects detected yet (below 75% with at least 2 answers).': 'لا توجد مواضيع ضعيفة حتى الآن (أقل من 75% مع إجابتين على الأقل).', 'Strongest subjects': 'أقوى المواضيع',
    'Team standings': 'ترتيب الفرق', 'No team results yet.': 'لا توجد نتائج فرق بعد.', 'Game results this session': 'نتائج الألعاب في هذه الجلسة', 'Time': 'الوقت', 'Game': 'اللعبة', 'Name': 'الاسم', 'Score': 'النتيجة', 'Perf.': 'الأداء', 'No games played in this session yet.': 'لم تُلعب أي ألعاب في هذه الجلسة بعد.',
    'Download CSV': 'تحميل CSV', 'Print / save as PDF': 'طباعة / حفظ PDF', 'CSV downloaded.': 'تم تحميل الملف.',
    // trainer
    'Trainer access': 'دخول المدرب', 'Enter the trainer PIN.': 'أدخل الرقم السري للمدرب.', 'Open': 'فتح', 'Wrong PIN.': 'رقم سري خاطئ.',
    'Trainer control panel': 'لوحة تحكم المدرب', 'Trainer Dashboard': 'لوحة المدرب', 'Launch games, manage teams, configure timers & scoring, and review results.': 'شغّل الألعاب، وأدر الفرق، واضبط المؤقتات والنقاط، وراجع النتائج.',
    'Enter projector mode': 'تشغيل وضع البروجكتور', 'Exit projector mode': 'إيقاف وضع البروجكتور', 'Full screen': 'ملء الشاشة', 'Quick launch': 'تشغيل سريع', 'Category': 'الفئة',
    'Live team scores': 'نقاط الفرق المباشرة', 'No team points yet in this session.': 'لا توجد نقاط فرق في هذه الجلسة بعد.', 'Final results': 'النتائج النهائية', 'CSV': 'CSV', 'Save teams': 'حفظ الفرق', 'Teams saved.': 'تم حفظ الفرق.',
    'Timers & scoring': 'المؤقتات والنقاط', 'Basic quiz': 'اختبار أساسي', 'Intermediate quiz': 'اختبار متوسط', 'Advanced challenge': 'تحدٍّ متقدم', 'Simulation decision': 'قرار محاكاة', 'Simulation / scene': 'محاكاة / مشهد', 'Team challenge': 'تحدي فرق', 'Classroom game': 'لعبة فصل', 'Escape mission': 'مهمة الهروب',
    'Wrong-answer penalty': 'خصم الإجابة الخاطئة', 'Max speed bonus (%)': 'أقصى مكافأة سرعة (%)', 'Progression': 'التقدم والمستويات', 'Trainer override': 'تجاوز المدرب', '— unlock all levels and games for every player': '— فتح كل المستويات والألعاب لكل اللاعبين',
    'Show Arabic explanations': 'إظهار الشرح العربي', '(right-to-left)': '(في النسخة الإنجليزية)', 'Trainer PIN (optional — protects this dashboard on this device)': 'الرقم السري للمدرب (اختياري — يحمي هذه اللوحة على هذا الجهاز)', 'No PIN': 'بدون رقم سري',
    'Save settings': 'حفظ الإعدادات', 'Restore defaults': 'استعادة الافتراضي', 'Data management': 'إدارة البيانات', 'All data is stored in this browser only (localStorage).': 'كل البيانات محفوظة في هذا المتصفح فقط.',
    'New training session': 'جلسة تدريبية جديدة', 'Reset leaderboard': 'تصفير لوحة الترتيب', 'Delete all players & data': 'حذف كل اللاعبين والبيانات',
    'New session = clears team scores and session statistics. Reset leaderboard = sets every player’s XP, badges and stats to zero and clears the results log.': 'جلسة جديدة = مسح نقاط الفرق وإحصاءات الجلسة. تصفير لوحة الترتيب = تصفير نقاط وشارات وإحصاءات كل اللاعبين ومسح سجل النتائج.',
    'Settings saved.': 'تم حفظ الإعدادات.', 'Defaults restored.': 'تمت استعادة الإعدادات الافتراضية.', 'New session started.': 'بدأت جلسة جديدة.', 'Leaderboard reset.': 'تم تصفير لوحة الترتيب.', 'All data deleted.': 'تم حذف كل البيانات.', 'Each level must need more XP than the previous one.': 'كل مستوى يجب أن يحتاج نقاط خبرة أكثر من المستوى السابق.',
    'Projector mode ON — larger text for classroom screens.': 'وضع البروجكتور مفعّل — خط أكبر لشاشات الفصل.', 'Projector mode OFF': 'تم إيقاف وضع البروجكتور',
    'Restore default timers, scoring and progression?': 'استعادة المؤقتات والنقاط والمستويات الافتراضية؟', 'Start a new training session? Team scores and session statistics will be cleared.': 'بدء جلسة تدريبية جديدة؟ سيتم مسح نقاط الفرق وإحصاءات الجلسة.',
    'Reset the leaderboard? All player XP, levels, badges and the results log will be cleared.': 'تصفير لوحة الترتيب؟ سيتم مسح نقاط ومستويات وشارات كل اللاعبين وسجل النتائج.', 'Delete ALL players, results and session data on this device? This cannot be undone.': 'حذف كل اللاعبين والنتائج وبيانات الجلسة على هذا الجهاز؟ لا يمكن التراجع عن ذلك.',
    // game shell
    'Remaining time': 'الوقت المتبقي', 'Pause / resume (P)': 'إيقاف مؤقت / استئناف (P)', 'Reveal answer (trainer)': 'كشف الإجابة (للمدرب)', 'Restart game': 'إعادة اللعبة', 'Full screen (F)': 'ملء الشاشة (F)', 'Exit game': 'الخروج من اللعبة',
    'Game paused': 'اللعبة متوقفة مؤقتاً', 'The timer is stopped.': 'المؤقت متوقف.', 'Resume': 'استئناف', 'Progressive difficulty': 'صعوبة متدرجة', 'Class': 'الفصل',
    'Restart this game? Current progress in this game will be lost.': 'إعادة هذه اللعبة؟ سيضيع التقدم الحالي في هذه اللعبة.', 'Exit this game? Points already earned are kept.': 'الخروج من اللعبة؟ النقاط التي حصلت عليها محفوظة.',
    'Results summary': 'ملخص النتائج', 'Performance = accuracy, reduced by 5% for each repeated mistake in the same subject (max −20%).': 'الأداء = نسبة الدقة، مع خصم 5% لكل خطأ متكرر في نفس الموضوع (بحد أقصى −20%).',
    'Subjects to review': 'مواضيع تحتاج مراجعة', 'Play again': 'العب مرة أخرى', 'More games': 'ألعاب أخرى', 'Maximum level reached': 'وصلت لأعلى مستوى', 'Badge earned:': 'حصلت على شارة:', 'Level up! You are now': 'ترقية! أنت الآن',
    'Excellent': 'ممتاز', 'Good': 'جيد', 'Needs practice': 'يحتاج تدريباً', 'Needs retraining': 'يحتاج إعادة تدريب', 'Something went wrong': 'حدث خطأ', 'Full screen is not supported on this browser.': 'ملء الشاشة غير مدعوم في هذا المتصفح.',
    // questions
    ', it’s your turn': '، حان دورك', 'True / False': 'صح / خطأ', 'True': 'صح', 'False': 'خطأ', 'Select all that apply, then submit.': 'اختر كل ما ينطبق ثم أرسل.', 'Submit answer': 'أرسل الإجابة', 'Select at least one option.': 'اختر اختياراً واحداً على الأقل.',
    'Correct!': 'إجابة صحيحة!', 'Not quite.': 'إجابة غير صحيحة.', 'Time is up!': 'انتهى الوقت!', 'Answer revealed by the trainer': 'كشف المدرب الإجابة', 'Answer revealed': 'تم كشف الإجابة',
    'See results': 'عرض النتائج', 'Next': 'التالي', 'Next situation': 'الموقف التالي', 'Next question': 'السؤال التالي', 'Next order': 'الطلب التالي', 'Next scene': 'المشهد التالي', 'Next round': 'الجولة التالية', 'Next spin': 'اللفة التالية', 'Next delivery': 'الشحنة التالية', 'Enter next room': 'ادخل الغرفة التالية', 'Complete mission': 'أنهِ المهمة',
    'Transaction log & notes': 'سجل المعاملات والملاحظات',
    // decisions
    'Customer Service': 'خدمة العملاء', 'Inventory Accuracy': 'دقة المخزون', 'Cost Control': 'التحكم في التكلفة', 'Team Morale': 'معنويات الفريق', 'Safety': 'السلامة',
    'Best decision': 'أفضل قرار', 'Acceptable': 'مقبول', 'Poor decision': 'قرار ضعيف', 'What is your decision?': 'ما قرارك؟', 'No decision in time — customers waited.': 'لم يُتخذ قرار في الوقت — العملاء انتظروا.', 'Best decision revealed': 'تم كشف أفضل قرار',
    'Final warehouse health': 'صحة المستودع النهائية', 'Health': 'الصحة', 'Bonus': 'المكافأة', 'Every decision changed the team’s warehouse. Health bonus = (average − 50) ÷ 2.': 'كل قرار غيّر مستودع الفريق. مكافأة الصحة = (المتوسط − 50) ÷ 2.',
    // classroom
    'Record each team’s vote:': 'سجّل تصويت كل فريق:', 'Reveal best decision': 'اكشف أفضل قرار', 'Time is up — record votes and reveal.': 'انتهى الوقت — سجّل التصويت واكشف الإجابة.',
    '1 — Who answered first?  2 — Click the option they gave.': '1 — من أجاب أولاً؟  2 — اضغط على الاختيار الذي قاله.', 'First select the team that answered.': 'اختر أولاً الفريق الذي أجاب.', 'Time is up — nobody scores.': 'انتهى الوقت — لا أحد يحصل على نقاط.', 'No team found the answer.': 'لم يعرف أي فريق الإجابة.',
    '50 : 50': 'حذف إجابتين', 'Ask the Audience': 'رأي الجمهور', 'Ask the Trainer': 'اسأل المدرب', 'Ask the Trainer: +30 seconds for a hint from your trainer.': 'اسأل المدرب: +30 ثانية لتلميح من المدرب.', 'WAREHOUSE MASTER!': 'خبير المستودعات!', 'Wrong answer': 'إجابة خاطئة', 'Answered all 15 questions — Warehouse Master!': 'أجاب عن الأسئلة الـ 15 كلها — خبير المستودعات!', 'ladder winnings': 'أرباح السلم',
    'Enter the unlock code': 'اكتب كود الفتح', 'Unlock': 'افتح', 'Hint (−5 pts)': 'تلميح (−5 نقاط)', 'Hint': 'تلميح', 'Room unlocked!': 'تم فتح الغرفة!', 'Wrong code — the door stays locked.': 'كود خاطئ — الباب ما زال مغلقاً.', 'hint used': 'استخدام تلميح', 'Reveal and skip this room? No points are awarded.': 'كشف الإجابة وتخطي هذه الغرفة؟ لن تُحتسب نقاط.',
    'Mission accomplished!': 'تم إنجاز المهمة!', 'Mission failed — time ran out': 'فشلت المهمة — انتهى الوقت', 'time bonus': 'مكافأة الوقت',
    'Spin the wheel': 'دوّر العجلة', 'Challenge': 'التحدي', 'Spin to reveal the topic and challenge.': 'دوّر العجلة لتظهر الموضوع والتحدي.', 'Full points': 'نقاط كاملة', 'Half points': 'نصف النقاط', 'No points': 'بدون نقاط', 'Discussion time is up — please score the answer.': 'انتهى وقت النقاش — من فضلك قيّم الإجابة.',
    // FIFO
    'First In, First Out — oldest receipt first': 'الوارد أولاً يُصرف أولاً — أقدم استلام أولاً', 'First Expired, First Out — earliest expiry first': 'الأقرب انتهاءً يُصرف أولاً — أقرب تاريخ انتهاء أولاً', 'Today': 'اليوم', 'Order': 'الطلب', 'Customer rule': 'شرط العميل',
    'Click the lots you will pick (in any order) until the order is covered, then confirm.': 'اضغط على اللوتات التي ستصرفها (بأي ترتيب) حتى تغطي الطلب، ثم أكّد.', 'Lot': 'اللوت', 'Location': 'الموقع', 'Received': 'تاريخ الاستلام', 'Expiry': 'تاريخ الانتهاء', 'Days left': 'الأيام المتبقية', 'Qty': 'الكمية', 'Status': 'الحالة',
    'Expired': 'منتهي', 'QC hold': 'محجوز للجودة', 'Available': 'متاح', 'Selected:': 'المختار:', 'Confirm pick': 'تأكيد الصرف', 'Select at least one lot.': 'اختر لوتاً واحداً على الأقل.', 'Correct pick sequence': 'ترتيب الصرف الصحيح', 'Not picked': 'لا يُصرف',
    'Quality hold — cannot be picked': 'محجوز للجودة — لا يجوز صرفه', 'Expired — must be blocked': 'منتهي الصلاحية — يجب حجزه', 'Not needed — order already covered': 'غير مطلوب — الطلب مغطى بالفعل', 'Correct allocation!': 'تخصيص صحيح!', 'Not the right lots.': 'ليست اللوتات الصحيحة.',
    // scenes
    'Award points to:': 'امنح النقاط لـ:', 'Click (or tap) every place where you see an operational or safety mistake. Clicking correct practice costs points.': 'اضغط على كل مكان ترى فيه خطأ تشغيلياً أو خطأ سلامة. الضغط على ممارسة صحيحة يخصم نقاطاً.', 'Findings': 'الملاحظات', 'All mistakes found!': 'تم اكتشاف كل الأخطاء!', 'Inspect area': 'افحص المنطقة',
    // pick & pack
    'Your tote': 'سلة التجهيز', 'Empty — click products on the shelf.': 'فارغة — اضغط على المنتجات في الرف.', 'Pack & ship': 'عبّئ واشحن', 'Pick shelf': 'رف التجهيز', 'Wrong quantity': 'كمية خاطئة', 'Missing': 'ناقص', 'Wrong item': 'صنف خاطئ', 'Line': 'السطر', 'Ordered': 'المطلوب', 'Packed': 'المعبأ', 'Result': 'النتيجة',
    'Time is up — the order shipped as packed.': 'انتهى الوقت — الطلب شُحن كما هو.', 'Order revealed': 'تم كشف الطلب', 'Perfect order!': 'طلب مثالي!', 'Order has errors': 'الطلب به أخطاء',
    // space
    'Products to slot': 'المنتجات المطلوب توزيعها', 'Choose zone…': 'اختر المنطقة…', 'Submit layout': 'إرسال التوزيع', 'Warehouse floor plan': 'مخطط أرضية المستودع', 'Receiving docks': 'أرصفة الاستلام', 'Dispatch docks': 'أرصفة الشحن',
    'That zone is full (2 per round).': 'هذه المنطقة ممتلئة (منتجان لكل جولة).', 'Some products are not slotted. Submit anyway?': 'بعض المنتجات لم توزّع. هل ترسل على أي حال؟', 'Product': 'المنتج', 'Your zone': 'منطقتك', 'Best zone': 'أفضل منطقة', 'Why': 'السبب', 'Best': 'الأفضل', 'Time is up': 'انتهى الوقت', 'Best layout revealed': 'تم كشف أفضل توزيع',
    // simulations
    'Partly right': 'صحيح جزئياً', 'Accept': 'قبول', 'Accept + report discrepancy': 'قبول + تسجيل الفرق', 'Hold (quarantine)': 'حجز (حجر)', 'Reject': 'رفض', 'SKU': 'الصنف', 'Description': 'الوصف', 'PO qty': 'كمية أمر الشراء', 'Counted': 'المعدود', 'Diff.': 'الفرق', 'Inspection': 'الفحص', 'Decision': 'القرار',
    'Not on PO': 'غير موجود في أمر الشراء', 'Inspect': 'افحص', 'Inspect first…': 'افحص أولاً…', 'Choose…': 'اختر…', 'Post GRN': 'تسجيل إذن الاستلام', 'Decide every line before posting the GRN.': 'قرّر لكل سطر قبل تسجيل إذن الاستلام.', 'GRN review': 'مراجعة إذن الاستلام', 'Your decision': 'قرارك',
    'Step 1 — Blind count': 'الخطوة 1 — العد الأعمى', 'Count ONLY the target SKU in each bin. The system quantity is hidden (blind count).': 'اعدد الصنف المستهدف فقط في كل خانة. كمية النظام مخفية (عد أعمى).', 'Also in this bin:': 'يوجد أيضاً في هذه الخانة:', '(do not count)': '(لا تعدّه)', 'Counted qty': 'الكمية المعدودة', 'Submit counts': 'إرسال العد',
    'Enter a count for every bin.': 'اكتب العد لكل خانة.', 'Step 1 of 2 — Blind count': 'الخطوة 1 من 2 — العد الأعمى', 'Step 2 of 2 — Variance decision': 'الخطوة 2 من 2 — قرار الفروقات', 'Step 2 — Compare & decide': 'الخطوة 2 — قارن وقرّر', 'Your count': 'عدّك', 'Verified physical': 'الفعلي المؤكد', 'System': 'النظام', 'Variance': 'الفرق',
    'No action (matches)': 'لا إجراء (مطابق)', 'Post adjustment (within tolerance)': 'تسجيل تسوية (داخل حد التسامح)', 'Recount & investigate': 'إعادة العد والتحقيق', 'No action': 'لا إجراء', 'Post adjustment': 'تسجيل تسوية', 'Confirm decisions': 'تأكيد القرارات', 'Choose a decision for every line.': 'اختر قراراً لكل سطر.', 'Cycle count review': 'مراجعة الجرد الدوري',
    'Tip: walk each aisle once, in sequence, and return to START.': 'نصيحة: امشِ في كل ممر مرة واحدة بالترتيب وارجع لنقطة البداية.', 'Errors:': 'الأخطاء:', 'Distance:': 'المسافة:', 'm': 'م', 'Warehouse map': 'خريطة المستودع', 'START / PACK STATION': 'البداية / محطة التعبئة', 'Order complete!': 'اكتمل الطلب!', 'Order incomplete': 'الطلب غير مكتمل', 'Simulation stopped': 'تم إيقاف المحاكاة',
    'Inbound products': 'المنتجات الواردة', 'Confirm putaway': 'تأكيد الترفيف', 'Rack elevation': 'واجهة الرف', 'Dispatch ←': 'الشحن ←', '★ Level 2 = golden zone (waist-to-shoulder height). Bay 1 is closest to dispatch.': '★ المستوى 2 = المنطقة الذهبية (من الخصر للكتف). الخلية 1 هي الأقرب للشحن.', 'That position is already occupied.': 'هذا الموقع مشغول بالفعل.', 'Slot every product first.': 'وزّع كل المنتجات أولاً.', 'Putaway review': 'مراجعة الترفيف', 'Your slot': 'موقعك', 'Ideal': 'الأمثل',
    'Customer': 'العميل', 'Route': 'المسار', 'Pallets': 'البالتات', 'Deliver by': 'التسليم قبل', 'Priority': 'الأولوية', 'Assign to': 'خصص إلى', 'Hold for tomorrow': 'احجزه للغد', 'Release loads': 'إطلاق الحمولات', 'Dispatch review': 'مراجعة الشحن', 'Assigned': 'المخصص', 'Held': 'محجوز للغد',
    'Correct — not due today, can wait.': 'صحيح — ليس مطلوباً اليوم ويمكنه الانتظار.', 'Missed: due today but left behind.': 'فات الموعد: مطلوب اليوم لكنه تُرك.',
    'North': 'الشمال', 'South': 'الجنوب', 'East': 'الشرق', 'West': 'الغرب', 'VIP': 'VIP', 'Express': 'عاجل', 'Standard': 'عادي',
    'Polo Shirt': 'قميص بولو', 'Sneakers': 'حذاء رياضي', 'Denim Jeans': 'بنطلون جينز', 'Baseball Cap': 'كاب', 'Hoodie': 'هودي', 'Summer Dress': 'فستان صيفي',
  };
  const PHRASES = {
    'Customer Service': 'خدمة العملاء', 'Inventory Accuracy': 'دقة المخزون', 'Cost Control': 'التحكم في التكلفة', 'Team Morale': 'معنويات الفريق', 'Safety': 'السلامة',
    'Polo Shirt': 'قميص بولو', 'Sneakers': 'حذاء رياضي', 'Denim Jeans': 'بنطلون جينز', 'Baseball Cap': 'كاب', 'Hoodie': 'هودي', 'Summer Dress': 'فستان صيفي',
    'Navy': 'كحلي', 'White': 'أبيض', 'Grey': 'رمادي', 'Black': 'أسود', 'Blue': 'أزرق', 'Beige': 'بيج', 'Olive': 'زيتي', 'Sand': 'رملي', 'Sage': 'أخضر فاتح', 'Size': 'مقاس',
    'Jan': 'يناير', 'Feb': 'فبراير', 'Mar': 'مارس', 'Apr': 'أبريل', 'May': 'مايو', 'Jun': 'يونيو', 'Jul': 'يوليو', 'Aug': 'أغسطس', 'Sep': 'سبتمبر', 'Sept': 'سبتمبر', 'Oct': 'أكتوبر', 'Nov': 'نوفمبر', 'Dec': 'ديسمبر',
    'level 1 (floor) — heavy': 'المستوى 1 (الأرضي) — ثقيل', 'level 2 (golden zone)': 'المستوى 2 (المنطقة الذهبية)', 'level 2–3': 'المستوى 2–3', 'level 3–4 (top)': 'المستوى 3–4 (أعلى)', 'bay 1–2 near dispatch': 'الخلية 1–2 قرب الشحن', 'bay 3–4, away from dispatch': 'الخلية 3–4 بعيداً عن الشحن', 'any bay': 'أي خلية',
    'Team Alpha': 'فريق ألفا', 'Team Bravo': 'فريق برافو', 'Team Charlie': 'فريق تشارلي', 'Team Delta': 'فريق دلتا', 'Whole Class': 'الفصل كله',
    'pts': 'نقطة', 'points': 'نقطة', 'XP': 'نقطة خبرة',
  };
  const tr = (s) => translate(s);
  const RULES = [
    [/^Question (\d+) of 15 · for (\d+) points$/, 'السؤال $1 من 15 · مقابل $2 نقطة'],
    [/^Question (\d+) of (\d+)$/, 'السؤال $1 من $2'], [/^Round (\d+) of (\d+)$/, 'الجولة $1 من $2'], [/^Situation (\d+) of (\d+)$/, 'الموقف $1 من $2'], [/^Crisis (\d+) of (\d+)$/, 'الأزمة $1 من $2'],
    [/^Order (\d+) of (\d+)$/, 'الطلب $1 من $2'], [/^Delivery (\d+) of (\d+)$/, 'الشحنة $1 من $2'], [/^Spin (\d+) of (\d+)$/, 'اللفة $1 من $2'], [/^Room (\d+) of (\d+)$/, 'الغرفة $1 من $2'],
    [/^Scene (\d+) of (\d+) — (.+)$/, 'المشهد $1 من $2 — $3'], [/^(Report|Case) (\d+) of (\d+) · Step (\d+) of (\d+)$/, (m, a, b, c, d, e) => `${a === 'Case' ? 'القضية' : 'التقرير'} ${b} من ${c} · الخطوة ${d} من ${e}`],
    [/^(\d+) of (\d+) lines picked$/, 'تم تجهيز $1 من $2 سطر'], [/^Room (\d+) — (.+)$/, 'الغرفة $1 — $2'], [/^(\d) Teams$/, '$1 فرق'],
    [/^(.+) wins!$/, '$1 فاز!'], [/^It’s a tie: (.+)$/, 'تعادل: $1'], [/^Winning score: (-?\d+) points$/, 'النتيجة الفائزة: $1 نقطة'], [/^(.+) wins (\d+) points$/, '$1 يربح $2 نقطة'],
    [/^Performance (\d+)% · (.+)$/, (m, a, b) => `الأداء ${a}% · ${tr(b)}`], [/^(\d+) mistakes?$/, '$1 خطأ'], [/^([+−-]?\d+) pts$/, '$1 نقطة'], [/^(\d+(?:\.\d+)?)s$/, '$1 ث'], [/^(\d+) games$/, '$1 ألعاب'],
    [/^(\d+) XP to Level (\d)$/, '$1 نقطة خبرة للمستوى $2'], [/^(\d+) XP to (.+)$/, '$1 نقطة خبرة للوصول إلى $2'], [/^Category (.+)$/, 'الفئة $1'],
    [/^Customer order (.+)$/, 'طلب العميل $1'], [/^Pick list — Order (.+)$/, 'قائمة التجهيز — الطلب $1'], [/^(\d+) \/ (\d+) decided$/, 'تم البت في $1 من $2'],
    [/^(.+) got it first!$/, '$1 أجاب أولاً!'], [/^(.+) is wrong — another team can answer!$/, 'إجابة $1 خاطئة — يمكن لفريق آخر الإجابة!'], [/^Correct answer: (.+)$/, 'الإجابة الصحيحة: $1'], [/^(.+): no vote$/, '$1: لم يصوّت'],
    [/^Walk away with (\d+) points\?$/, 'هل تنسحب بـ $1 نقطة؟'], [/^Walk away with (\d+)$/, 'انسحب بـ $1'], [/^Correct! You now have (\d+) points\.$/, 'صحيح! معك الآن $1 نقطة.'], [/^Next: (\d+) points$/, 'التالي: $1 نقطة'],
    [/^You leave with (\d+) points \(safe haven\)\.$/, 'تخرج بـ $1 نقطة (نقطة الأمان).'], [/^Reached question (\d+) · leaves with (\d+) points$/, 'وصل للسؤال $1 · يخرج بـ $2 نقطة'], [/^Walked away with (\d+) points$/, 'انسحب بـ $1 نقطة'],
    [/^All (\d+) rooms unlocked with (.+) left · time bonus \+(\d+)$/, 'تم فتح الغرف الـ $1 والوقت المتبقي $2 · مكافأة الوقت +$3'], [/^(\d+) of (\d+) rooms unlocked\. Try again!$/, 'تم فتح $1 من $2 غرف. حاول مرة أخرى!'], [/^Answer: (.+)$/, 'الإجابة: $1'],
    [/^Time is up — (\d+) missed$/, 'انتهى الوقت — فاتك $1'], [/^Revealed — (\d+) not found$/, 'تم الكشف — $1 لم تُكتشف'], [/^Not a mistake: (.+)$/, 'ليس خطأ: $1'], [/^Missed: (.+)$/, 'فاتك: $1'], [/^\/ (\d+) found$/, '/ $1 تم اكتشافها'],
    [/^Layout score (\d+)%$/, 'نتيجة التوزيع $1%'], [/^(.+) answers\. Trainer, score the answer:$/, 'يجيب $1. أيها المدرب، قيّم الإجابة:'], [/^(.+): ([+−-]?\d+) points$/, '$1: $2 نقطة'],
    [/^(.+): ([+−-]?\d+) pts — (.+)$/, (m, a, b, c) => `${a}: ${b} نقطة — ${tr(c)}`], [/^warehouse health (\d+)%$/, 'صحة المستودع $1%'], [/^route (\d+)% efficient$/, 'كفاءة المسار $1%'], [/^(.+)’s warehouse$/, 'مستودع $1'],
    [/^Since (.+) · (\d+) result records$/, 'منذ $1 · $2 سجل نتائج'], [/^(\d+) points this session$/, '$1 نقطة في هذه الجلسة'], [/^(\d+) points$/, '$1 نقطة'], [/^(\d+)% accuracy$/, 'دقة $1%'],
    [/^Unlocks at Level (\d) · (\d+) XP$/, 'يُفتح عند المستوى $1 · $2 نقطة خبرة'], [/^From Level (\d)$/, 'من المستوى $1'], [/^Auto by difficulty \((.+)s\)$/, 'تلقائي حسب الصعوبة ($1 ثانية)'],
    [/^(\d+)s$/, '$1 ثانية'],
    [/^Base points per level: (.+) · speed bonus up to (\d+)% · wrong answer (.+) pts\. Timer: (.+)\.$/, (m, a, b, c, d) => `النقاط الأساسية لكل مستوى: ${a} · مكافأة سرعة حتى ${b}% · الإجابة الخاطئة ${c} نقطة. المؤقت: ${tr(d)}.`],
    [/^Levels unlock with XP: (.+)$/, (m, a) => 'المستويات تُفتح بنقاط الخبرة: ' + a.replace(/L(\d)/g, 'م$1')],
    [/^(.+) does not have space for (\d+) pallets\.$/, 'الشاحنة $1 لا تتسع لـ $2 بالتات.'], [/^Wrong route \((\w+) truck for a (\w+) customer\)\.$/, (m, a, b) => `مسار خاطئ (شاحنة ${tr(a)} لعميل في ${tr(b)}).`],
    [/^Arrives (.+) — too late for (.+)\.$/, (m, a, b) => `تصل ${tr(a)} — متأخرة عن موعد ${tr(b)}.`], [/^On time — arrives (.+)\.$/, (m, a) => `في الموعد — تصل ${tr(a)}.`],
    [/^Current time: (.+)\. Plan today’s loads\.$/, (m, a) => `الوقت الحالي: ${tr(a)}. خطط لحمولات اليوم.`], [/^Departs (.+) · transit (\d+) h · arrives (.+)$/, (m, a, b, c) => `تغادر ${tr(a)} · مدة النقل ${b} ساعة · تصل ${tr(c)}`],
    [/^(Today|Tomorrow) (\d\d:\d\d)$/, (m, a, b) => (a === 'Today' ? 'اليوم ' : 'غداً ') + b], [/^(.+) \((North|South|East|West), dep (\d\d:\d\d)\)$/, (m, a, b, c) => `${a} (${tr(b)}، مغادرة ${c})`],
    [/^\/ (\d+) pallets$/, '/ $1 بالتات'], [/^Only (\d+) days left \(customer needs (\d+)\)$/, 'متبقٍ $1 يوماً فقط (العميل يحتاج $2)'], [/^\/ (\d+) units$/, '/ $1 وحدة'], [/^(\d+) units$/, '$1 وحدة'], [/^≥ (\d+) days shelf life$/, '≥ $1 يوماً صلاحية'],
    [/^(\d+(?:\.\d+)?) kg · Class ([ABC]) \((fast|medium|slow)\)$/, (m, a, b, c) => `${a} كجم · فئة ${b} (${{ fast: 'سريع', medium: 'متوسط', slow: 'بطيء' }[c]})`], [/^(\d+) kg · ([ABC])$/, '$1 كجم · $2'],
    [/^Bay (\d) · Level (\d)$/, 'الخلية $1 · المستوى $2'], [/^Bay (\d) · L(\d)$/, 'الخلية $1 · م$2'], [/^Bay (\d)$/, 'الخلية $1'], [/^B(\d)-L(\d)$/, 'خ$1-م$2'], [/^L(\d)( ★)?$/, 'م$1$2'],
    [/^Verified physical counts vs system\. Tolerance ±(\d) units\.$/, 'العد الفعلي المؤكد مقابل النظام. حد التسامح ±$1 وحدة.'],
    [/^🔒 Level (\d) — (.+)$/, '🔒 المستوى $1 — $2'], [/^Level (\d) — (.+) \(XP\)$/, 'المستوى $1 — $2 (نقاط الخبرة)'], [/^Level (\d) — (.+)$/, 'المستوى $1 — $2'], [/^Level (\d) · (.+)$/, 'المستوى $1 · $2'], [/^Level (\d+)$/, 'المستوى $1'],
    [/^Points — Level (\d)$/, 'النقاط — المستوى $1'], [/^(.+) · Level (\d) — (.+) · (\d+) XP$/, '$1 · المستوى $2 — $3 · $4 نقطة خبرة'], [/^(.+) — L(\d) · (\d+) XP$/, '$1 — م$2 · $3 نقطة خبرة'],
    [/^L(\d) · (\d+) XP$/, 'م$1 · $2 نقطة خبرة'], [/^L(\d) (.+) · (\d+) XP$/, 'م$1 $2 · $3 نقطة خبرة'], [/^(\d+) XP$/, '$1 نقطة خبرة'], [/^\((\d+) XP\)$/, '($1 نقطة خبرة)'], [/^L(\d) (.+)$/, 'م$1 $2'],
    [/^(.+) \(s\)$/, (m, a) => `${tr(a)} (ثانية)`], [/^Team (\d) name$/, 'اسم الفريق $1'], [/^Team (\d+)$/, 'فريق $1'], [/^← (.+)$/, '→ $1'], [/^(\d+) \/ (\d+) units$/, '$1 / $2 وحدة'],
    [/^(.+) · Level (\d) · (.+)$/, '$1 · المستوى $2 · $3'], [/^(.+) · Progressive difficulty$/, '$1 · صعوبة متدرجة'],
    [/^— (.+)$/, (m, a) => '— ' + tr(a)], [/^(\S+) \(do not count\)$/, '$1 (لا تعدّه)'], [/^Slot all products$/, 'وزّع كل المنتجات'],
  ];
  Object.values(WM.TOPICS).forEach((t) => (DICT[t.en] = t.ar));
  Object.assign(DICT, {
    '🎡 Daily lucky spin': '🎡 عجلة الحظ اليومية', 'One free spin every day — win bonus XP!': 'لفّة مجانية كل يوم — اكسب نقاط خبرة إضافية!',
    'Sounds & effects': 'الأصوات والمؤثرات', 'Sounds': 'الأصوات', '— clicks, correct / wrong answers, timer, celebrations': '— الضغطات، الإجابات الصحيحة والخاطئة، المؤقت، الاحتفالات',
    'Visual effects': 'المؤثرات البصرية', '— confetti, animations, flying points': '— الكونفيتي، الحركة، النقاط الطائرة', 'Lucky spin after this many correct answers in a row (0 = off)': 'عجلة الحظ تظهر بعد هذا العدد من الإجابات الصحيحة المتتالية (0 = إيقاف)',
  });
  Object.assign(DICT, { Mixed: 'متنوع', 'Warehouse Trainee': 'Warehouse Trainee', 'Warehouse Operator': 'Warehouse Operator', 'Warehouse Supervisor': 'Warehouse Supervisor', 'Warehouse Manager': 'Warehouse Manager' });
  const keys = Object.keys(PHRASES).sort((a, b) => b.length - a.length).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const PHRASE_RE = new RegExp('(?<![A-Za-z])(' + keys.join('|') + ')(?![A-Za-z])', 'g');

  function translate(s) {
    if (!s || !/[A-Za-z]/.test(s)) return s;
    const core = s.trim(); if (!core) return s;
    const lead = s.slice(0, s.indexOf(core)), trail = s.slice(s.indexOf(core) + core.length);
    if (DICT[core] != null) return lead + DICT[core] + trail;
    for (const [re, rep] of RULES) if (re.test(core)) return lead + core.replace(re, rep) + trail;
    const out = core.replace(PHRASE_RE, (m) => PHRASES[m]);
    return lead + out + trail;
  }
  WM.tr = translate;

  const SKIP = new Set(['SCRIPT', 'STYLE', 'CODE', 'TEXTAREA', 'NOSCRIPT']);
  function walk(node) {
    if (node.nodeType === 3) {
      const p = node.parentNode; if (!p || SKIP.has(p.nodeName) || (p.closest && p.closest('[data-notr], svg.scene'))) return;
      const v = node.nodeValue; const t = translate(v); if (t !== v) node.nodeValue = t; return;
    }
    if (node.nodeType !== 1 || SKIP.has(node.nodeName) || node.hasAttribute('data-notr')) return;
    if (node.closest && node.closest('svg.scene')) return;
    ['placeholder', 'title', 'aria-label'].forEach((a) => { const v = node.getAttribute(a); if (v) { const t = translate(v); if (t !== v) node.setAttribute(a, t); } });
    if (node.nodeName === 'INPUT' && node.closest('.team-names') && DICT[node.value]) node.value = DICT[node.value];
    for (let c = node.firstChild; c; c = c.nextSibling) walk(c);
  }
  const nativeConfirm = window.confirm.bind(window);
  window.confirm = (m) => nativeConfirm(translate(String(m)));
  document.addEventListener('DOMContentLoaded', () => {
    document.title = translate(document.title);
    walk(document.body);
    new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach(walk))).observe(document.body, { childList: true, subtree: true });
  });
})();
