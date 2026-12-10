/* 🌸 مهارة «قياس الزوايا بالدرجات» (s6k5):
   الأمثلة العشرين + النشاطين + التدريب على ٤ مستويات + الاختبار + الملخص. */
(function () {
  const { dig, fmt } = FR;
  const K = window.S650K, D = K.D, TBL = K.TBL;
  const PG = S650P.pg, ID = S650P.SKILL_ID;
  const B = window.S650;
  const W = window.LQ.wd650;
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };
  const setOf = lv => B.practice.filter(q => q.lv === lv);

  /* ---------- الأمثلة المحلولة (العشرين) ---------- */
  const EX = [
    { n: 1, t: 'صنّفي زاوية قياسها ' + D('٤٥') + '.', s: ['٤٥ درجة أكبر من ٠ درجة وأقل من ٩٠ درجة.', 'يبقى الزاوية <b>حادة</b>.'] },
    { n: 2, t: 'صنّفي زاوية قياسها ' + D('٩٠') + '.', s: ['القياس يساوي ٩٠ درجة بالظبط.', 'يبقى الزاوية <b>قائمة</b>.'] },
    { n: 3, t: 'صنّفي زاوية قياسها ' + D('١٢٠') + '.', s: ['١٢٠ درجة أكبر من ٩٠ درجة وأقل من ١٨٠ درجة.', 'يبقى الزاوية <b>منفرجة</b>.'] },
    { n: 4, t: 'صنّفي زاوية قياسها ' + D('١٨٠') + '.', s: ['الضلعان على خط واحد.', 'يبقى الزاوية <b>مستقيمة</b>.'] },
    { n: 5, t: 'صنّفي زاوية قياسها ' + D('٢٤٠') + '.', s: ['٢٤٠ درجة أكبر من ١٨٠ درجة وأقل من ٣٦٠ درجة.', 'يبقى الزاوية <b>منعكسة</b>.'] },
    { n: 6, t: 'ما قياس الدورة الكاملة؟', s: ['الدورة الكاملة لفّة كاملة حوالين النقطة.', 'القياس = ' + D('٣٦٠') + '.'] },
    { n: 7, t: 'ما قياس نصف الدورة؟', s: ['نص الدورة = ٣٦٠ درجة ÷ ٢.', 'القياس = ' + D('١٨٠') + '.'] },
    { n: 8, t: 'ما قياس ربع الدورة؟', s: ['ربع الدورة = ٣٦٠ درجة ÷ ٤.', 'القياس = ' + D('٩٠') + '.'] },
    { n: 9, t: 'زاوية قياسها ' + D('٦٥') + '، هل هي حادة أم منفرجة؟', s: ['٦٥ درجة أقل من ٩٠ درجة.', 'يبقى <b>حادة</b>؛ لأنها أصغر من الزاوية القائمة.'] },
    { n: 10, t: 'زاوية قياسها ' + D('١٥٠') + '، هل هي حادة أم منفرجة؟', s: ['١٥٠ درجة أكبر من ٩٠ درجة وأقل من ١٨٠ درجة.', 'يبقى <b>منفرجة</b>.'] },
    { n: 11, t: 'زاويتان متجاورتان على خط مستقيم، قياس الأولى ' + D('٧٠') + '. أوجدي التانية.', fig: K.lineFig(70), s: ['المجموع على الخط المستقيم = ١٨٠ درجة.', '١٨٠ درجة − ٧٠ درجة = ١١٠ درجة.', 'التحقق: ٧٠ درجة + ١١٠ درجة = ١٨٠ درجة ✓'] },
    { n: 12, t: 'زاويتان متجاورتان على خط مستقيم، قياس الأولى ' + D('١٢٥') + '. أوجدي التانية.', fig: K.lineFig(125), s: ['المجموع = ١٨٠ درجة.', '١٨٠ درجة − ١٢٥ درجة = ٥٥ درجة.', 'التحقق: ١٢٥ درجة + ٥٥ درجة = ١٨٠ درجة ✓'] },
    { n: 13, t: 'حول نقطة توجد تلات زوايا قياسها ' + D('٨٠') + ' و' + D('١٠٠') + ' و' + D('٩٠') + '. أوجدي الزاوية الرابعة.', fig: K.aroundFig([80, 100, 90, 90]), s: ['المجموع حول النقطة = ٣٦٠ درجة.', '٨٠ درجة + ١٠٠ درجة + ٩٠ درجة = ٢٧٠ درجة.', '٣٦٠ درجة − ٢٧٠ درجة = ٩٠ درجة.'] },
    { n: 14, t: 'حول نقطة توجد زاويتان قياسهما ' + D('١٢٠') + ' و' + D('١٥٠') + '. أوجدي مجموع الزوايا المتبقية.', fig: K.aroundFig([120, 150, 90]), s: ['مجموع المعروف = ١٢٠ درجة + ١٥٠ درجة = ٢٧٠ درجة.', 'الباقي = ٣٦٠ درجة − ٢٧٠ درجة = ٩٠ درجة.'] },
    { n: 15, t: 'زاويتان متتامتان، قياس واحدة ' + D('٣٠') + '. أوجدي التانية.', s: ['المتتامتان مجموعهما ٩٠ درجة.', '٩٠ درجة − ٣٠ درجة = ٦٠ درجة.'] },
    { n: 16, t: 'زاويتان متتامتان، قياس واحدة ' + D('٥٥') + '. أوجدي التانية.', s: ['المتتامتان مجموعهما ٩٠ درجة.', '٩٠ درجة − ٥٥ درجة = ٣٥ درجة.'] },
    { n: 17, t: 'زاويتان متكاملتان، قياس واحدة ' + D('٤٠') + '. أوجدي التانية.', s: ['المتكاملتان مجموعهما ١٨٠ درجة.', '١٨٠ درجة − ٤٠ درجة = ١٤٠ درجة.'] },
    { n: 18, t: 'زاويتان متكاملتان، قياس واحدة ' + D('١٠٥') + '. أوجدي التانية.', s: ['المتكاملتان مجموعهما ١٨٠ درجة.', '١٨٠ درجة − ١٠٥ درجة = ٧٥ درجة.'] },
    { n: 19, t: 'في رسم بالمنقلة، الضلع الأول على صفر التدريج اليمين، والضلع التاني عند علامة ' + D('٦٠') + ' في نفس التدريج. ما قياس الزاوية؟', fig: K.protFig(60), s: ['البداية من صفر نفس الضلع = التدريج اليمين.', 'القراءة من نفس التدريج = ٦٠ درجة.', 'يبقى قياس الزاوية ' + D('٦٠') + ' (مش ١٢٠ درجة).'] },
    { n: 20, t: 'في رسم تاني، الضلع الأول على صفر التدريج الشمال، والضلع التاني عند علامة ' + D('١٢٠') + ' في التدريج اللي بيبدأ من الشمال. ما قياس الزاوية؟', fig: K.protFig(120, 'l'), s: ['البداية من صفر التدريج الشمال.', 'القراءة من نفس التدريج = ١٢٠ درجة.', 'يبقى قياس الزاوية ' + D('١٢٠') + '.'] }
  ];

  PG.ex = function (c, x) {
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>أمثلة محلولة ✏️</h3><p>' + dig(EX.length) + ' مثال من درس المهارة، كل واحد بخطواته. اضغطي «وريني الحل» بعد ما تحاولي بنفسك.</p>';
    c.appendChild(head);
    EX.forEach(e => {
      const s = document.createElement('section'); s.className = 'card'; c.appendChild(s);
      s.innerHTML = '<h3>مثال ' + dig(e.n) + '</h3><p>' + fmt(e.t) + '</p>' + (e.fig ? '<div class="s650box">' + e.fig + '</div>' : '');
      const ol = document.createElement('ol'); ol.className = 'stps'; s.appendChild(ol);
      const b = document.createElement('button'); b.className = 'btn sm2'; b.textContent = 'وريني الحل 👀'; s.appendChild(b);
      b.onclick = () => { ol.innerHTML = e.s.map(t => '<li>' + fmt(t) + '</li>').join(''); b.hidden = true; };
    });
  };

  /* ---------- النشاطين ---------- */
  PG.a1 = (c) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.cls1(s, {}); };
  PG.a2 = (c) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.cls2(s, {}); };

  /* ---------- التدريب ---------- */
  const LVN = { 1: 'الأول: أنواع الزوايا 🌱', 2: 'الثاني: فهم القياس ✏️', 3: 'الثالث: متجاورة ومتتامة ومتكاملة 🧠', 4: 'الرابع: تطبيقات متنوعة 🎯' };
  function practicePage(c, x, lv) {
    const qs = setOf(lv), key = 'pr' + lv;
    const i = Math.min(x.P.pi[key] || 0, qs.length - 1);
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>المستوى ' + LVN[lv] + '</h3><p>سؤال في كل مرة، والتلميح والشرح مع كل إجابة.</p>';
    c.appendChild(head);
    const q = qs[i];
    x.ask(c, Object.assign({}, q, { id: key + '_' + q.id }), { head: 'سؤال ' + dig(i + 1) + ' من ' + dig(qs.length) });
    const nav = document.createElement('div'); nav.className = 's1nav';
    const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'السؤال اللي بعده ⬅️';
    b.onclick = () => { x.P.pi[key] = i + 1 >= qs.length ? 0 : i + 1; x.save(); PG[key](c, x); window.scrollTo(0, 0); };
    nav.appendChild(b); c.appendChild(nav);
  }
  PG.pr1 = (c, x) => practicePage(c, x, 1);
  PG.pr2 = (c, x) => practicePage(c, x, 2);
  PG.pr3 = (c, x) => practicePage(c, x, 3);
  PG.pr4 = (c, x) => practicePage(c, x, 4);

  /* ---------- الاختبار ---------- */
  PG.quiz = function (c, x) {
    const Q = B.quiz.map(id => B.byId[id]), TOT = Q.length, PASS = 7;
    const att = x.P.qzAtt || 0;
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>اختبار المهارة 🧠</h3><p>' + dig(TOT) + ' أسئلة، كل سؤال درجة، والنجاح ' + dig(PASS) + ' من ' + dig(TOT) + '.</p>' +
      '<small>الأسئلة والاختيارات بتيجي بترتيب مختلف في كل محاولة.</small>';
    c.appendChild(head);
    const items = shuf(Q.length, 's650q' + att).map(idx => {
      const q = Q[idx], oOrder = shuf(q.o.length, 's650o' + q.id + '_' + att);
      return { id: q.id, q: q, o: oOrder.map(j => q.o[j]), c: oOrder.indexOf(q.c) };
    });
    items.forEach((it, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<small>السؤال ' + dig(i + 1) + ' · درجة واحدة</small>';
      c.appendChild(s);
      x.ask(s, { id: 'qz' + att + '_' + i, ty: 'mcq', type: 'mcq', t: it.q.t, o: it.o, c: it.c, w: it.q.w }, { nohint: true });
    });
    const res = document.createElement('section'); res.className = 'card pink'; c.appendChild(res);
    const btn = document.createElement('button'); btn.className = 'btn'; btn.textContent = 'شوفي نتيجتك 🎀'; res.appendChild(btn);
    btn.onclick = () => {
      let marks = 0; const wrong = [];
      items.forEach((it, i) => { const a = x.P.ans['qz' + att + '_' + i]; if (a && a.r) marks += 1; else wrong.push(it); });
      const pass = marks >= PASS;
      x.api.done(ID, marks, pass);
      let html = '<h3>نتيجتك: ' + dig(marks) + ' من ' + dig(TOT) + '</h3>' +
        '<p>' + (pass ? 'مبروك يا بطلة 🌸 عدّيتي الاختبار.' : 'محاولة كويسة 💗 راجعي النقاط اللي تحت وجرّبي تاني.') + '</p>';
      if (wrong.length) {
        html += '<p>الأسئلة اللي محتاجة مراجعة:</p><ol>' +
          wrong.map(it => '<li>' + fmt(it.q.t) + '<br><b>الإجابة الصحيحة: ' + fmt(it.q.o[it.q.c]) + '</b><br>' + fmt(it.q.w) + '</li>').join('') + '</ol>';
      } else html += '<p>كل الأسئلة صح! 🏆</p>';
      res.innerHTML = html;
      const again = document.createElement('button'); again.className = 'btn'; again.textContent = 'جرّبي تاني 🔄';
      again.onclick = () => {
        Object.keys(x.P.ans).forEach(k => { if (k.indexOf('qz') === 0) delete x.P.ans[k]; });
        x.P.qzAtt = att + 1; x.save(); PG.quiz(c, x); window.scrollTo(0, 0);
      };
      res.appendChild(again);
    };
  };

  /* ---------- الملخص ---------- */
  PG.sum = function (c) {
    const w = document.createElement('section'); c.appendChild(w);
    w.innerHTML = '<h3 class="s650h">🎀 ملخص قياس الزوايا</h3>' +
      '<div class="s650box">' + TBL(['نوع الزاوية', 'قياسها'], [
        ['حادة', 'أكبر من ٠ درجة وأقل من ٩٠ درجة'],
        ['قائمة', D('٩٠')],
        ['منفرجة', 'أكبر من ٩٠ درجة وأقل من ١٨٠ درجة'],
        ['مستقيمة', D('١٨٠')],
        ['منعكسة', 'أكبر من ١٨٠ درجة وأقل من ٣٦٠ درجة'],
        ['كاملة', D('٣٦٠')]
      ]) + '</div>' +
      '<div class="s650box">' + TBL(['العلاقة', 'المجموع'], [
        ['زوايا على خط مستقيم', D('١٨٠')],
        ['زوايا حول نقطة', D('٣٦٠')],
        ['زاويتان متتامتان', D('٩٠')],
        ['زاويتان متكاملتان', D('١٨٠')]
      ]) + '</div>';

    const box = document.createElement('div'); box.className = 's650cards'; w.appendChild(box);
    box.innerHTML = K.card('تذكيرات سريعة',
      K.txt('الدورة الكاملة ' + D('٣٦٠') + ' · نصها ' + D('١٨٠') + ' · ربعها ' + D('٩٠')) +
      K.txt('الحادة أقل من ٩٠ درجة، والمنفرجة بين ٩٠ درجة و١٨٠ درجة') +
      K.txt('المستقيمة ' + D('١٨٠') + ' · المنعكسة بين ١٨٠ درجة و٣٦٠ درجة · الكاملة ' + D('٣٦٠')) +
      K.txt('على خط مستقيم: ١٨٠ درجة · حول نقطة: ٣٦٠ درجة') +
      K.txt('متتامتان ' + D('٩٠') + ' · متكاملتان ' + D('١٨٠')) +
      K.txt('المتممة = ٩٠ درجة − الزاوية · المكملة = ١٨٠ درجة − الزاوية')) +
      K.card('خطوات القياس بالمنقلة',
        K.step('١', 'المركز على رأس الزاوية') +
        K.step('٢', 'خط الصفر على أحد الضلعين') +
        K.step('٣', 'حددي التدريج اللي بيعدّي عليه الضلع التاني') +
        K.step('٤', 'اقرئي من صفر نفس الضلع') +
        K.step('٥', 'اتأكدي إن القياس منطقي مع شكل الزاوية'));

    const w2 = document.createElement('section'); c.appendChild(w2);
    w2.innerHTML = '<h3 class="s650h">⚠️ خلي بالك من الأخطاء دي</h3>' +
      '<ul class="pts">' +
      '<li>الخلط بين الزاوية الحادة والمنفرجة.</li>' +
      '<li>اعتبار الزاوية المستقيمة زاوية كاملة (' + D('١٨٠') + ' مش ' + D('٣٦٠') + ').</li>' +
      '<li>الخلط بين الزاويتين المتتامتين (' + D('٩٠') + ') والمتكاملتين (' + D('١٨٠') + ').</li>' +
      '<li>نسيان أن مجموع الزوايا حول نقطة يساوي ' + D('٣٦٠') + '.</li>' +
      '<li>وضع مركز المنقلة في مكان غير رأس الزاوية.</li>' +
      '<li>قراءة التدريج المعاكس في المنقلة.</li>' +
      '<li>نسيان أن الزاوية المنعكسة أكبر من ' + D('١٨٠') + ' وأقل من ' + D('٣٦٠') + '.</li>' +
      '</ul>';
  };
})();
                                                                                                                                                                                                
