/* 🌸 مهارة «قيم النسب المثلثية للزوايا الخاصة» (s6k4):
   الأمثلة العشرين + النشاطين + التدريب على ٤ مستويات + الاختبار + الملخص. */
(function () {
  const { dig, fmt } = FR;
  const K = window.S640K, V = K.V, A = K.A;
  const PG = S640P.pg, ID = S640P.SKILL_ID;
  const B = window.S640;
  const W = window.LQ.wd640;
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };
  const setOf = lv => B.practice.filter(q => q.lv === lv);

  /* ---------- الأمثلة المحلولة (العشرين) ---------- */
  const EX = [
    { n: 1, t: 'أوجدي ' + 'جا ' + A('٣٠') + '.', s: ['من جدول القيم: صف ' + A('٣٠') + ' وعمود جا.', 'جا ' + A('٣٠') + ' = ' + V.half() + '.'] },
    { n: 2, t: 'أوجدي جتا ' + A('٣٠') + '.', s: ['من الجدول: صف ' + A('٣٠') + ' وعمود جتا.', 'جتا ' + A('٣٠') + ' = ' + V.r3_2() + '.'] },
    { n: 3, t: 'أوجدي ظا ' + A('٣٠') + '.', s: ['من الجدول: صف ' + A('٣٠') + ' وعمود ظا.', 'ظا ' + A('٣٠') + ' = ' + V.r3_3() + '.'] },
    { n: 4, t: 'أوجدي جا ' + A('٤٥') + '.', s: ['صف ' + A('٤٥') + ' وعمود جا.', 'جا ' + A('٤٥') + ' = ' + V.r2_2() + '.'] },
    { n: 5, t: 'أوجدي جتا ' + A('٤٥') + '.', s: ['صف ' + A('٤٥') + ' وعمود جتا.', 'جتا ' + A('٤٥') + ' = ' + V.r2_2() + '، وهي نفس جا ' + A('٤٥') + '.'] },
    { n: 6, t: 'أوجدي ظا ' + A('٤٥') + '.', s: ['صف ' + A('٤٥') + ' وعمود ظا.', 'ظا ' + A('٤٥') + ' = ' + V.o() + '.'] },
    { n: 7, t: 'أوجدي جا ' + A('٦٠') + '.', s: ['صف ' + A('٦٠') + ' وعمود جا.', 'جا ' + A('٦٠') + ' = ' + V.r3_2() + '.'] },
    { n: 8, t: 'أوجدي جتا ' + A('٦٠') + '.', s: ['صف ' + A('٦٠') + ' وعمود جتا.', 'جتا ' + A('٦٠') + ' = ' + V.half() + '، وهي نفس جا ' + A('٣٠') + '.'] },
    { n: 9, t: 'أوجدي ظا ' + A('٦٠') + '.', s: ['صف ' + A('٦٠') + ' وعمود ظا.', 'ظا ' + A('٦٠') + ' = ' + V.r3() + '.'] },
    { n: 10, t: 'أيهما أكبر: جا ' + A('٣٠') + ' أم جا ' + A('٦٠') + '؟', s: ['جا ' + A('٣٠') + ' = ' + V.half() + '، وجا ' + A('٦٠') + ' = ' + V.r3_2() + '.', 'وبما إن ' + V.r3_2() + ' أكبر من ' + V.half() + '، يبقى جا ' + A('٦٠') + ' أكبر.'] },
    { n: 11, t: 'قارني بين جتا ' + A('٣٠') + ' وجتا ' + A('٦٠') + '.', s: ['جتا ' + A('٣٠') + ' = ' + V.r3_2() + '، وجتا ' + A('٦٠') + ' = ' + V.half() + '.', 'يبقى جتا ' + A('٣٠') + ' أكبر — جتا بتنقص لما الزاوية تكبر.'] },
    { n: 12, t: 'أوجدي قيمة جا ' + A('٣٠') + ' + جتا ' + A('٦٠') + '.', s: ['من الجدول: ' + V.half() + ' + ' + V.half() + '.', 'الناتج: ' + V.o() + '.'] },
    { n: 13, t: 'أوجدي قيمة جا ' + A('٦٠') + ' + جتا ' + A('٣٠') + '.', s: ['من الجدول: ' + V.r3_2() + ' + ' + V.r3_2() + '.', 'نجمع البسط: ٢ جذر ٣ على ٢ = ' + V.r3() + '.'] },
    { n: 14, t: 'أوجدي قيمة جا ' + A('٤٥') + ' × جتا ' + A('٤٥') + '.', s: ['من الجدول: ' + V.r2_2() + ' × ' + V.r2_2() + '.', 'جذر ٢ × جذر ٢ = ٢، و٢ × ٢ = ٤، يبقى ٢/٤ = ' + V.half() + '.'] },
    { n: 15, t: 'أوجدي قيمة ظا ' + A('٤٥') + ' + جا ' + A('٣٠') + '.', s: ['من الجدول: ' + V.o() + ' + ' + V.half() + '.', 'الناتج: ' + V.threeHalves() + '.'] },
    { n: 16, t: 'أوجدي قيمة ظا ' + A('٦٠') + ' × ظا ' + A('٣٠') + '.', s: ['من الجدول: ' + V.r3() + ' × ' + V.r3_3() + '.', 'جذر ٣ × جذر ٣ = ٣، يبقى ٣/٣ = ' + V.o() + '.'] },
    { n: 17, t: 'أوجدي قيمة جا ' + A('٦٠') + ' ÷ جا ' + A('٣٠') + '.', s: ['من الجدول: ' + V.r3_2() + ' ÷ ' + V.half() + '.', 'القسمة على ١/٢ = الضرب في ٢، يبقى ' + V.r3() + '.'] },
    { n: 18, t: 'أوجدي قيمة جتا ' + A('٣٠') + ' ÷ جتا ' + A('٦٠') + '.', s: ['من الجدول: ' + V.r3_2() + ' ÷ ' + V.half() + '.', 'الضرب في ٢: ' + V.r3() + '.'] },
    { n: 19, t: 'إذا كان جا θ = ' + V.half() + '، وكانت θ زاوية خاصة من ' + A('٣٠') + ' و' + A('٤٥') + ' و' + A('٦٠') + '، فأوجدي θ.', s: ['بنشوف مين في التلات زوايا جاها = ١/٢.', 'جا ' + A('٣٠') + ' = ' + V.half() + '، يبقى θ = ' + A('٣٠') + '.'] },
    { n: 20, t: 'إذا كان ظا θ = ' + V.o() + '، وكانت θ زاوية خاصة من ' + A('٣٠') + ' و' + A('٤٥') + ' و' + A('٦٠') + '، فأوجدي θ.', s: ['بنشوف مين ظاها = ١.', 'ظا ' + A('٤٥') + ' = ' + V.o() + '، يبقى θ = ' + A('٤٥') + '.'] }
  ];

  PG.ex = function (c, x) {
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>أمثلة محلولة ✏️</h3><p>' + dig(EX.length) + ' مثال من درس المهارة، كل واحد بخطواته. اضغطي «وريني الحل» بعد ما تحاولي بنفسك.</p>';
    c.appendChild(head);
    EX.forEach(e => {
      const s = document.createElement('section'); s.className = 'card'; c.appendChild(s);
      s.innerHTML = '<h3>مثال ' + dig(e.n) + '</h3><p>' + fmt(e.t) + '</p>';
      const ol = document.createElement('ol'); ol.className = 'stps'; s.appendChild(ol);
      const b = document.createElement('button'); b.className = 'btn sm2'; b.textContent = 'وريني الحل 👀'; s.appendChild(b);
      b.onclick = () => { ol.innerHTML = e.s.map(t => '<li>' + fmt(t) + '</li>').join(''); b.hidden = true; };
    });
  };

  /* ---------- النشاطين ---------- */
  PG.a1 = (c) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.cls1(s, {}); };
  PG.a2 = (c) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.cls2(s, {}); };

  /* ---------- التدريب ---------- */
  const LVN = { 1: 'الأول: قيم جا 🌱', 2: 'الثاني: قيم جتا ✏️', 3: 'الثالث: قيم ظا 🧠', 4: 'الرابع: استخدام الجدول 🎯' };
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
    const items = shuf(Q.length, 's640q' + att).map(idx => {
      const q = Q[idx], oOrder = shuf(q.o.length, 's640o' + q.id + '_' + att);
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
    w.innerHTML = '<h3 class="s640h">🎀 جدول الزوايا الخاصة</h3>' +
      '<div class="s640box">' + K.TBL(['الزاوية', 'جا', 'جتا', 'ظا'], [
        [A('٣٠'), V.half(), V.r3_2(), V.r3_3()],
        [A('٤٥'), V.r2_2(), V.r2_2(), V.o()],
        [A('٦٠'), V.r3_2(), V.half(), V.r3()]
      ]) + '</div>';

    const box = document.createElement('div'); box.className = 's640cards'; w.appendChild(box);
    box.innerHTML = K.card('تذكيرات سريعة',
      K.txt('جا ' + A('٣٠') + ' = جتا ' + A('٦٠') + ' = ' + V.half()) +
      K.txt('جا ' + A('٦٠') + ' = جتا ' + A('٣٠') + ' = ' + V.r3_2()) +
      K.txt('جا ' + A('٤٥') + ' = جتا ' + A('٤٥') + ' = ' + V.r2_2()) +
      K.txt('ظا ' + A('٣٠') + ' = ' + V.r3_3()) +
      K.txt('ظا ' + A('٤٥') + ' = ' + V.o()) +
      K.txt('ظا ' + A('٦٠') + ' = ' + V.r3())) +
      K.card('خطوات الحل',
        K.step('١', 'حددي الزاوية') +
        K.step('٢', 'حددي النسبة المطلوبة') +
        K.step('٣', 'خدي القيمة من الجدول') +
        K.step('٤', 'لو فيه جمع أو ضرب، اشتغلي على القيم') +
        K.step('٥', 'بسّطي الناتج'));

    const w2 = document.createElement('section'); c.appendChild(w2);
    w2.innerHTML = '<h3 class="s640h">⚠️ خلي بالك من الأخطاء دي</h3>' +
      '<ul class="pts">' +
      '<li>الخلط بين جا ' + A('٣٠') + ' وجتا ' + A('٣٠') + '.</li>' +
      '<li>الخلط بين جا ' + A('٦٠') + ' وجتا ' + A('٦٠') + '.</li>' +
      '<li>نسيان أن جا ' + A('٤٥') + ' وجتا ' + A('٤٥') + ' متساويان.</li>' +
      '<li>الاعتقاد أن ظا ' + A('٤٥') + ' تساوي ' + V.r2_2() + '؛ والصحيح أنها ' + V.o() + '.</li>' +
      '<li>كتابة ظا ' + A('٣٠') + ' على أنها ' + V.r3() + ' بدل ' + V.r3_3() + '.</li>' +
      '<li>نسيان تبسيط العمليات عند الجمع أو الضرب أو القسمة.</li>' +
      '<li>الخلط بين قيمة النسبة المثلثية وقياس الزاوية.</li>' +
      '</ul>';
  };
})();
                                                                                                                                                                                                
