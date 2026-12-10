/* 🌸 مهارة «التحويل بين الدرجات والراديان» (s6k7):
   الأمثلة العشرين + النشاطين + التدريب على ٤ مستويات + الاختبار + الملخص. */
(function () {
  const { dig, fmt } = FR;
  const K = window.S670K, DG = K.DG, RD = K.RD, TBL = K.TBL, cloud = K.cloud, chips = K.chips;
  const PG = S6K7P.pg, ID = S6K7P.SKILL_ID;
  const B = window.S670;
  const W = window.LQ.wd670;
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };
  const setOf = lv => B.practice.filter(q => q.lv === lv);
  const LAWD = 'القانون: الدرجات × ' + RD('π', '١٨٠');
  const LAWR = 'القانون: الراديان × ' + RD('١٨٠', 'π');

  const EX = [
    { n: 1, t: 'حوّلي ' + DG(30) + ' للراديان.', s: [LAWD + '.', 'التعويض: ٣٠ × ' + RD('π', '١٨٠') + ' = ' + RD('٣٠π', '١٨٠') + '.', 'الاختصار: ٣٠ و١٨٠ بينهم ٣٠، يبقى ' + RD('π', '٦') + '.'] },
    { n: 2, t: 'حوّلي ' + DG(45) + ' للراديان.', s: [LAWD + '.', 'التعويض: ٤٥ × ' + RD('π', '١٨٠') + ' = ' + RD('٤٥π', '١٨٠') + '.', 'الاختصار على ٤٥: ' + RD('π', '٤') + '.'] },
    { n: 3, t: 'حوّلي ' + DG(60) + ' للراديان.', s: [LAWD + '.', 'التعويض: ٦٠ × ' + RD('π', '١٨٠') + '.', 'الاختصار على ٦٠: ' + RD('π', '٣') + '.'] },
    { n: 4, t: 'حوّلي ' + DG(90) + ' للراديان.', s: [LAWD + '.', 'التعويض: ٩٠ × ' + RD('π', '١٨٠') + '.', 'الاختصار على ٩٠: ' + RD('π', '٢') + '.'] },
    { n: 5, t: 'حوّلي ' + DG(120) + ' للراديان.', s: [LAWD + '.', 'التعويض: ١٢٠ × ' + RD('π', '١٨٠') + '.', 'الاختصار على ٦٠: ' + RD('٢π', '٣') + '.'] },
    { n: 6, t: 'حوّلي ' + DG(135) + ' للراديان.', s: [LAWD + '.', 'التعويض: ١٣٥ × ' + RD('π', '١٨٠') + '.', 'الاختصار على ٤٥: ' + RD('٣π', '٤') + '.'] },
    { n: 7, t: 'حوّلي ' + DG(150) + ' للراديان.', s: [LAWD + '.', 'التعويض: ١٥٠ × ' + RD('π', '١٨٠') + '.', 'الاختصار على ٣٠: ' + RD('٥π', '٦') + '.'] },
    { n: 8, t: 'حوّلي ' + DG(180) + ' للراديان.', s: [LAWD + '.', 'التعويض: ١٨٠ × ' + RD('π', '١٨٠') + '.', 'الكسر بيساوي ١، يبقى الناتج π (من غير كسر).'] },
    { n: 9, t: 'حوّلي ' + DG(270) + ' للراديان.', s: [LAWD + '.', 'التعويض: ٢٧٠ × ' + RD('π', '١٨٠') + '.', 'الاختصار على ٩٠: ' + RD('٣π', '٢') + '.'] },
    { n: 10, t: 'حوّلي ' + DG(360) + ' للراديان.', s: [LAWD + '.', 'التعويض: ٣٦٠ × ' + RD('π', '١٨٠') + '.', '٣٦٠ ÷ ١٨٠ = ٢، يبقى ٢π.'] },
    { n: 11, t: 'حوّلي ' + DG(200) + ' للراديان (زاوية أكبر من ١٨٠).', s: [LAWD + '.', 'التعويض: ٢٠٠ × ' + RD('π', '١٨٠') + '.', 'الاختصار على ٢٠: ' + RD('١٠π', '٩') + '.'] },
    { n: 12, t: 'حوّلي ' + DG(72) + ' للراديان.', s: [LAWD + '.', 'التعويض: ٧٢ × ' + RD('π', '١٨٠') + '.', 'الاختصار على ٣٦: ' + RD('٢π', '٥') + '.'] },
    { n: 13, t: 'حوّلي ' + RD('π', '٦') + ' للدرجات.', s: [LAWR + '.', 'التعويض: ' + RD('π', '٦') + ' × ' + RD('١٨٠', 'π') + '.', 'π بتختصر مع π، يبقى ١٨٠ ÷ ٦ = ٣٠ درجة.'] },
    { n: 14, t: 'حوّلي ' + RD('π', '٤') + ' للدرجات.', s: [LAWR + '.', 'π/π = ١، يبقى ١٨٠ ÷ ٤.', 'الناتج ٤٥ درجة.'] },
    { n: 15, t: 'حوّلي ' + RD('٢π', '٣') + ' للدرجات.', s: [LAWR + '.', 'البسط فيه ٢، يبقى ٢ × ١٨٠ ÷ ٣.', 'الناتج ١٢٠ درجة.'] },
    { n: 16, t: 'حوّلي ' + RD('٣π', '٢') + ' للدرجات.', s: [LAWR + '.', '٣ × ١٨٠ ÷ ٢ = ٥٤٠ ÷ ٢.', 'الناتج ٢٧٠ درجة.'] },
    { n: 17, t: 'حوّلي ' + RD('٥π', '١٢') + ' للدرجات.', s: [LAWR + '.', '٥ × ١٨٠ ÷ ١٢ = ٩٠٠ ÷ ١٢.', 'الناتج ٧٥ درجة.'] },
    { n: 18, t: 'حوّلي ' + RD('٧π', '٦') + ' للدرجات.', s: [LAWR + '.', '٧ × ١٨٠ ÷ ٦ = ١٢٦٠ ÷ ٦.', 'الناتج ٢١٠ درجة.'] },
    { n: 19, t: 'حوّلي ' + DG(225) + ' للراديان.', s: [LAWD + '.', 'التعويض: ٢٢٥ × ' + RD('π', '١٨٠') + '.', 'الاختصار على ٤٥: ' + RD('٥π', '٤') + '.'] },
    { n: 20, t: 'حوّلي ' + DG(90) + ' للراديان، وبعدين رجّعي الناتج للدرجات للتأكد.', s: [LAWD + ': ٩٠ × ' + RD('π', '١٨٠') + ' = ' + RD('π', '٢') + '.', 'الرجوع: ' + RD('π', '٢') + ' × ' + RD('١٨٠', 'π') + ' = ١٨٠ ÷ ٢.', 'النتيجة ٩٠ درجة، يعني رجعنا لنفس الزاوية.'] }
  ];

  PG.ex = function (c) {
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>أمثلة محلولة ✏️</h3><p>' + dig(EX.length) + ' مثال متدرج، كل واحد بخطواته. جرّبي بنفسك الأول وبعدين اضغطي «وريني الحل».</p>';
    c.appendChild(head);
    EX.forEach(e => {
      const s = document.createElement('section'); s.className = 'card'; c.appendChild(s);
      s.innerHTML = '<h3>مثال ' + dig(e.n) + '</h3><p>' + fmt(e.t) + '</p>';
      const ol = document.createElement('ol'); ol.className = 'stps'; s.appendChild(ol);
      const b = document.createElement('button'); b.className = 'btn sm2'; b.textContent = 'وريني الحل 👀'; s.appendChild(b);
      b.onclick = () => { ol.innerHTML = e.s.map(t => '<li>' + fmt(t) + '</li>').join(''); b.hidden = true; };
    });
  };

  PG.a1 = (c) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.cls1(s, {}); };
  PG.a2 = (c) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.cls2(s, {}); };

  const LVN = { 1: 'الأول: الأساسيات 🌱', 2: 'الثاني: درجات ← راديان ✏️', 3: 'الثالث: راديان ← درجات 🧠', 4: 'الرابع: اختصار وتفكير 🎯' };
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

  PG.quiz = function (c, x) {
    const Q = B.quiz.map(id => B.byId[id]), TOT = Q.length, PASS = 7;
    const att = x.P.qzAtt || 0;
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>اختبار المهارة 🧠</h3><p>' + dig(TOT) + ' أسئلة، كل سؤال درجة، والنجاح ' + dig(PASS) + ' من ' + dig(TOT) + '.</p>' +
      '<small>الأسئلة والاختيارات بتيجي بترتيب مختلف في كل محاولة.</small>';
    c.appendChild(head);
    const items = shuf(Q.length, 's670q' + att).map(idx => {
      const q = Q[idx], oOrder = shuf(q.o.length, 's670o' + q.id + '_' + att);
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

  PG.sum = function (c) {
    const w = document.createElement('section'); c.appendChild(w);
    w.innerHTML = '<h3 class="s670h">🎀 ملخص التحويل بين الدرجات والراديان</h3>' +
      '<div style="display:grid;gap:10px;margin:10px 0">' +
      cloud('الزاوية بالراديان = الزاوية بالدرجات ×', 'π', '١٨٠', 'من الدرجات للراديان: اضربي في ' + RD('π', '١٨٠') + '، وبعدين اختصري.') +
      cloud('الزاوية بالدرجات = الزاوية بالراديان ×', '١٨٠', 'π', 'من الراديان للدرجات: اضربي في ' + RD('١٨٠', 'π') + '، وπ بتختصر مع π.') +
      '</div>' +
      '<div class="s670box">' + TBL(['الدرجات', 'الراديان'], [
        [DG(30), RD('π', '٦')], [DG(45), RD('π', '٤')], [DG(60), RD('π', '٣')],
        [DG(90), RD('π', '٢')], [DG(180), 'π'], [DG(270), RD('٣π', '٢')], [DG(360), '٢π']
      ]) + '</div>' +
      chips(['١٨٠° = π', 'الدورة = ٢π', 'بدلالة π: سيب π رمز']);

    const w2 = document.createElement('section'); c.appendChild(w2);
    w2.innerHTML = '<h3 class="s670h">⚠️ خلي بالك من الأخطاء دي</h3>' +
      '<ul class="pts">' +
      '<li>استخدام القانون العكسي: من الدرجات للراديان اضربي في ' + RD('π', '١٨٠') + ' مش ' + RD('١٨٠', 'π') + '.</li>' +
      '<li>نسيان الضرب في ' + RD('π', '١٨٠') + ' أو في ' + RD('١٨٠', 'π') + ' والاكتفاء بالقسمة أو الضرب في الرقم.</li>' +
      '<li>عدم اختصار الكسر: ' + RD('٦٠π', '١٨٠') + ' لازم تبقى ' + RD('π', '٣') + '.</li>' +
      '<li>حذف π من الإجابة وهي مطلوبة بدلالة π، وده بيغيّر القيمة خالص.</li>' +
      '</ul>';
  };
})();
                                                                                                                                                                                                
