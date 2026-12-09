/* 🌸 مهارة «المثلث القائم وأضلاعه» (s6k1):
   الأمثلة المحلولة + النشاطين + التدريب على ٤ مستويات + الاختبار + الملخص بالكروت البينك. */
(function () {
  const { dig, fmt } = FR;
  const G = window.S610G;
  const K = window.S610K;
  const PG = S610P.pg, ID = S610P.SKILL_ID;
  const B = window.S610;
  const W = window.LQ.wd610;
  const D = d => '{{' + d + '°}}';
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };
  const setOf = lv => B.practice.filter(q => q.lv === lv);

  /* ---------- الأمثلة المحلولة (العشرين) ---------- */
  const EX = [
    { n: 1, t: 'مثلث إحدى زواياه ' + D('٩٠') + '. ما نوعه؟', s: ['فيه زاوية قياسها ' + D('٩٠') + '.', 'يبقى مثلث <b>قائم الزاوية</b>.'] },
    { n: 2, t: 'مثلث زواياه ' + D('٩٠') + ' و' + D('٤٠') + ' و' + D('٥٠') + '. هل هو قائم؟', s: ['نشوف الزوايا: فيه ' + D('٩٠') + '.', 'يبقى <b>نعم</b>، مثلث قائم الزاوية.', 'نتأكد: ' + '{{٩٠ + ٤٠ + ٥٠ = ١٨٠}}' + '° ✅.'] },
    { n: 3, t: 'مثلث زواياه ' + D('٦٠') + ' و' + D('٦٠') + ' و' + D('٦٠') + '. هل هو قائم؟', s: ['مفيش زاوية قياسها ' + D('٩٠') + '.', 'يبقى <b>لا</b>، مش قائم.'] },
    { n: 4, t: 'مثلث يحتوي على زاوية قائمة. كم عدد أضلاعه؟', s: ['أي مثلث له ثلاثة أضلاع.', 'الإجابة: <b>ثلاثة أضلاع</b>.'] },
    { n: 5, t: 'كم عدد رؤوس المثلث القائم؟', s: ['أي مثلث له ثلاثة رؤوس.', 'الإجابة: <b>ثلاثة رؤوس</b>.'] },
    { n: 6, t: 'كم عدد زوايا المثلث القائم؟', s: ['أي مثلث له ثلاث زوايا.', 'الإجابة: <b>ثلاث زوايا</b>.'] },
    { n: 7, t: 'إحدى زوايا المثلث ' + D('٩٠') + '، فما مجموع الزاويتين الأخريين؟', s: ['مجموع الزوايا ' + D('١٨٠') + '.', '{{١٨٠ - ٩٠ = ٩٠}}' + '°.', 'مجموعهما <b>' + D('٩٠') + '</b>.'] },
    { n: 8, t: 'مثلث قائم إحدى زاويتيه الحادتين ' + D('٣٠') + '. أوجد الزاوية الأخرى.', s: ['الزاويتان الحادتان مجموعهما ' + D('٩٠') + '.', '{{٩٠ - ٣٠ = ٦٠}}' + '°.', 'الزاوية الأخرى <b>' + D('٦٠') + '</b>.'], fig: G.tri({ right: 'B', rot: 90, alt: 'مثلث قائم إحدى زاويتيه ٣٠ درجة' }) },
    { n: 9, t: 'مثلث قائم إحدى زاويتيه الحادتين ' + D('٤٥') + '. أوجد الزاوية الأخرى.', s: ['{{٩٠ - ٤٥ = ٤٥}}' + '°.', 'الزاوية الأخرى <b>' + D('٤٥') + '</b>.'] },
    { n: 10, t: 'في مثلث قائم، ما اسم الضلع المقابل للزاوية القائمة؟', s: ['الضلع المقابل للزاوية القائمة اسمه <b>الوتر</b>.'], fig: G.hyp({ right: 'A', rot: 0, alt: 'الوتر مقابل الزاوية القائمة' }) },
    { n: 11, t: 'في مثلث قائم، أي الأضلاع الثلاثة هو الأطول؟', s: ['الوتر هو أطول ضلع دايمًا.', 'الإجابة: <b>الوتر</b>.'] },
    { n: 12, t: 'هل الضلعان اللذان يلتقيان عند الزاوية القائمة متعامدان؟', s: ['الزاوية بينهم ' + D('٩٠') + '.', 'يبقى <b>نعم</b>، متعامدان.'] },
    { n: 13, t: 'مثلث أطوال أضلاعه ' + '{{٣}}' + ' سم و' + '{{٤}}' + ' سم و' + '{{٥}}' + ' سم، وهو قائم. ما أطول أضلاعه؟', s: ['أطول ضلع هو الوتر.', 'الإجابة: الضلع اللي طوله <b>' + '{{٥}}' + ' سم</b>.'], fig: G.tri({ right: 'C', rot: 180, hl: 'hyp', sides: { ab: '٣ سم', ac: '٤ سم', bc: '٥ سم' }, alt: 'مثلث أضلاعه ٣ و٤ و٥ سم' }) },
    { n: 14, t: 'مثلث قائم أطوال أضلاعه ' + '{{٦}}' + ' سم و' + '{{٨}}' + ' سم و' + '{{١٠}}' + ' سم. ما الوتر؟', s: ['الوتر أطول ضلع.', 'الإجابة: الضلع اللي طوله <b>' + '{{١٠}}' + ' سم</b>.'] },
    { n: 15, t: 'هل يمكن أن يحتوي المثلث القائم على زاويتين قائمتين؟', s: ['الزاويتان القائمتان لوحدهما مجموعهما ' + D('١٨٠') + '.', 'مش هيفضل أي قياس للزاوية التالتة.', 'الإجابة: <b>لا</b>.'] },
    { n: 16, t: 'مثلث فيه زاوية قائمة وزاويتان حادتان. كم عدد زواياه الحادة؟', s: ['الباقي بعد الزاوية القائمة زاويتان.', 'الإجابة: <b>زاويتان حادتان</b>.'] },
    { n: 17, t: 'مثلث قائم إحدى زاويتيه الحادتين ' + D('٦٥') + '. أوجد الزاوية الأخرى.', s: ['{{٩٠ - ٦٥ = ٢٥}}' + '°.', 'الزاوية الأخرى <b>' + D('٢٥') + '</b>.'] },
    { n: 18, t: 'إذا كان أحد أضلاع مثلث قائم هو الوتر، فأين يقع بالنسبة للزاوية القائمة؟', s: ['الوتر بيقع <b>مقابل</b> الزاوية القائمة.'], fig: G.hyp({ right: 'C', rot: 90, alt: 'الوتر مقابل الزاوية القائمة' }) },
    { n: 19, t: 'مثلث له ثلاثة أضلاع، وإحدى زواياه ' + D('٩٠') + '. كم ضلعًا يلتقي عند الزاوية القائمة؟', s: ['عند أي رأس بيتقابل ضلعان.', 'الإجابة: <b>ضلعان</b>.'] },
    { n: 20, t: 'هل كل مثلث له زاوية قياسها ' + D('٩٠') + ' يكون مثلثًا قائمًا؟', s: ['نعم، وده تعريف المثلث القائم نفسه.', 'الإجابة: <b>نعم</b>.'] }
  ];

  PG.ex = function (c, x) {
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>أمثلة محلولة ✏️</h3><p>' + dig(EX.length) + ' مثال من درس المهارة، كل واحد بخطواته. اضغطي «وريني الحل» بعد ما تحاولي بنفسك.</p>';
    c.appendChild(head);
    EX.forEach(e => {
      const s = document.createElement('section'); s.className = 'card'; c.appendChild(s);
      s.innerHTML = '<h3>مثال ' + dig(e.n) + '</h3><p>' + fmt(e.t) + '</p>';
      if (e.fig) { const d = document.createElement('div'); d.className = 's610box'; d.innerHTML = e.fig; s.appendChild(d); }
      const ol = document.createElement('ol'); ol.className = 'stps'; s.appendChild(ol);
      const b = document.createElement('button'); b.className = 'btn sm2'; b.textContent = 'وريني الحل 👀'; s.appendChild(b);
      b.onclick = () => { ol.innerHTML = e.s.map(t => '<li>' + fmt(t) + '</li>').join(''); b.hidden = true; };
    });
  };

  /* ---------- النشاطين ---------- */
  PG.a1 = (c) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.cls1(s, {}); };
  PG.a2 = (c) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.cls2(s, {}); };

  /* ---------- التدريب ---------- */
  const LVN = { 1: 'الأول: مفهوم المثلث القائم 🌱', 2: 'الثاني: أضلاع المثلث القائم ✏️', 3: 'الثالث: زوايا المثلث القائم 🧠', 4: 'الرابع: فهم الرسومات والتطبيق 🎯' };
  function practicePage(c, x, lv) {
    const qs = setOf(lv), key = 'pr' + lv;
    const i = Math.min(x.P.pi[key] || 0, qs.length - 1);
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>المستوى ' + LVN[lv] + '</h3><p>سؤال في كل مرة، والتلميح والشرح مع كل إجابة.</p>';
    c.appendChild(head);
    const q = qs[i];
    if (q.fig) { const d = document.createElement('div'); d.className = 's610box'; d.innerHTML = q.fig; head.appendChild(d); }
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
    const items = shuf(Q.length, 's610q' + att).map(idx => {
      const q = Q[idx], oOrder = shuf(q.o.length, 's610o' + q.id + '_' + att);
      return { id: q.id, q: q, o: oOrder.map(j => q.o[j]), c: oOrder.indexOf(q.c) };
    });
    items.forEach((it, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<small>السؤال ' + dig(i + 1) + ' · درجة واحدة</small>';
      c.appendChild(s);
      if (it.q.fig) { const d = document.createElement('div'); d.className = 's610box'; d.innerHTML = it.q.fig; s.appendChild(d); }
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
    w.innerHTML = '<h3 class="s610h">🎀 المثلث القائم في كروت</h3>';
    const box = document.createElement('div'); box.className = 's610cards'; w.appendChild(box);
    box.innerHTML = [
      K.card(G.mini({ right: 'A', rot: 0 }), 'المثلث القائم', K.txt('مثلث فيه زاوية واحدة قياسها ' + D('٩٠') + '.')),
      K.card(G.mini({ right: 'B', rot: 90 }), 'أضلاعه ورؤوسه', K.txt('٣ أضلاع و٣ رؤوس و٣ زوايا.')),
      K.card(G.mini({ right: 'C', rot: 180 }), 'زواياه', K.txt('زاوية قائمة واحدة + زاويتان حادتان.')),
      K.card('', 'مجموع الزوايا', K.line('المجموع', '١٨٠°')),
      K.card('', 'الزاويتان الحادتان', K.line('مجموعهما', '٩٠°')),
      K.card(G.mini({ right: 'A', rot: 270 }), 'الوتر', K.txt('الضلع المقابل للزاوية القائمة.')),
      K.card(G.mini({ right: 'B', rot: 0 }), 'الوتر أطول ضلع', K.txt('مستحيل يكون أقصر من الضلعين التانيين.')),
      K.card('', 'الضلعان القائمان', K.txt('اللي بيلتقوا عند الزاوية القائمة، وبيبقوا متعامدين.'))
    ].join('');

    const w2 = document.createElement('section'); c.appendChild(w2);
    w2.innerHTML = '<h3 class="s610h">⚠️ خلي بالك من الأخطاء دي</h3>' +
      '<ul class="pts">' +
      '<li>الخلط بين الزاوية القائمة والزاوية الحادة.</li>' +
      '<li>الاعتقاد أن المثلث القائم له زاويتان قائمتان.</li>' +
      '<li>نسيان أن مجموع زوايا المثلث ' + '١٨٠°' + '.</li>' +
      '<li>الاعتقاد أن الوتر هو أحد الضلعين الملتقيين عند الزاوية القائمة.</li>' +
      '<li>الاعتقاد أن الوتر يمكن أن يكون أقصر من أحد الضلعين الآخرين.</li>' +
      '<li>الخلط بين عدد الأضلاع وعدد الرؤوس.</li>' +
      '</ul>';
  };
})();
                                                                                                                                                                                                
