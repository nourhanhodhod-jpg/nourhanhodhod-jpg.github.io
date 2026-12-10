/* 🌸 مهارة «النسب المثلثية (جا، جتا، ظا)» (s6k3):
   الأمثلة العشرين + النشاطين + التدريب على ٤ مستويات + الاختبار + الملخص. */
(function () {
  const { dig, fmt } = FR;
  const G = window.S630G;
  const K = window.S630K;
  const PG = S630P.pg, ID = S630P.SKILL_ID;
  const B = window.S630;
  const W = window.LQ.wd630;
  const F = (a, b) => '{{' + a + '/' + b + '}}';
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };
  const setOf = lv => B.practice.filter(q => q.lv === lv);
  const T = { ab: '٣ سم', ac: '٤ سم', bc: '٥ سم' };
  const T2 = { ab: '٥ سم', bc: '١٢ سم', ac: '١٣ سم' };
  const T3 = { ab: '٨ سم', ac: '٦ سم', bc: '١٠ سم' };

  /* ---------- الأمثلة المحلولة (العشرين) ---------- */
  const EX = [
    { n: 1, t: 'مثلث قائم، طول المقابل = ٣، وطول الوتر = ٥. أوجدي جا الزاوية.', s: ['جا = المقابل ÷ الوتر.', 'الإجابة: جا = ' + F('٣', '٥') + '.'] },
    { n: 2, t: 'طول المجاور = ٤، وطول الوتر = ٥. أوجدي جتا الزاوية.', s: ['جتا = المجاور ÷ الوتر.', 'الإجابة: جتا = ' + F('٤', '٥') + '.'] },
    { n: 3, t: 'طول المقابل = ٤، وطول المجاور = ٣. أوجدي ظا الزاوية.', s: ['ظا = المقابل ÷ المجاور.', 'الإجابة: ظا = ' + F('٤', '٣') + '.'] },
    { n: 4, t: 'طول المقابل = ٦، وطول الوتر = ١٠. أوجدي جا الزاوية.', s: ['جا = ٦ ÷ ١٠.', 'نبسّط بالقسمة على ٢: ' + F('٦', '١٠') + ' = ' + F('٣', '٥') + '.'] },
    { n: 5, t: 'طول المجاور = ٨، وطول الوتر = ١٠. أوجدي جتا الزاوية.', s: ['جتا = ٨ ÷ ١٠.', 'بالتبسيط: ' + F('٨', '١٠') + ' = ' + F('٤', '٥') + '.'] },
    { n: 6, t: 'طول المقابل = ٩، وطول المجاور = ٦. أوجدي ظا الزاوية.', s: ['ظا = ٩ ÷ ٦.', 'بالتبسيط (قسمة على ٣): ' + F('٩', '٦') + ' = ' + F('٣', '٢') + '.'] },
    { n: 7, t: 'مثلث قائم أضلاعه ٣، ٤، ٥. أوجدي جا الزاوية المقابلة للضلع الذي طوله ٤.', s: ['المقابل = ٤، والوتر = أطول ضلع = ٥.', 'الإجابة: جا = ' + F('٤', '٥') + '.'] },
    { n: 8, t: 'في المثلث السابق، أوجدي جتا الزاوية نفسها.', s: ['المجاور = ٣، والوتر = ٥.', 'الإجابة: جتا = ' + F('٣', '٥') + '.'] },
    { n: 9, t: 'في المثلث السابق، أوجدي ظا الزاوية نفسها.', s: ['المقابل = ٤، والمجاور = ٣.', 'الإجابة: ظا = ' + F('٤', '٣') + '.'] },
    { n: 10, t: 'مثلث قائم أضلاعه ٥، ١٢، ١٣. أوجدي جا الزاوية المقابلة للضلع الذي طوله ٥.', s: ['المقابل = ٥، والوتر = ١٣.', 'الإجابة: جا = ' + F('٥', '١٣') + '.'], fig: G.tri({ right: 'B', rot: 90, ang: 'A', sides: T2, alt: 'مثلث أضلاعه ٥ و١٢ و١٣ سم' }) },
    { n: 11, t: 'في المثلث السابق، أوجدي جتا الزاوية نفسها.', s: ['المجاور = ١٢، والوتر = ١٣.', 'الإجابة: جتا = ' + F('١٢', '١٣') + '.'] },
    { n: 12, t: 'في المثلث السابق، أوجدي ظا الزاوية نفسها.', s: ['المقابل = ٥، والمجاور = ١٢.', 'الإجابة: ظا = ' + F('٥', '١٢') + '.'] },
    { n: 13, t: 'مثلث قائم، المقابل = ١٠، والوتر = ١٥. أوجدي جا الزاوية في أبسط صورة.', s: ['جا = ١٠ ÷ ١٥.', 'القسمة على ٥: ' + F('١٠', '١٥') + ' = ' + F('٢', '٣') + '.'] },
    { n: 14, t: 'مثلث قائم، المجاور = ١٢، والوتر = ١٨. أوجدي جتا الزاوية في أبسط صورة.', s: ['جتا = ١٢ ÷ ١٨.', 'القسمة على ٦: ' + F('١٢', '١٨') + ' = ' + F('٢', '٣') + '.'] },
    { n: 15, t: 'مثلث قائم، المقابل = ١٢، والمجاور = ٨. أوجدي ظا الزاوية في أبسط صورة.', s: ['ظا = ١٢ ÷ ٨.', 'القسمة على ٤: ' + F('١٢', '٨') + ' = ' + F('٣', '٢') + '.'] },
    { n: 16, t: 'في مثلث أ ب ج قائم عند أ، أطوال الأضلاع أ ب = ٨، أ ج = ٦، ب ج = ١٠. أوجدي جا الزاوية ب.', s: ['المقابل للزاوية ب هو أ ج = ٦، والوتر ب ج = ١٠.', 'جا ب = ' + F('٦', '١٠') + ' = ' + F('٣', '٥') + '.'], fig: G.tri({ right: 'A', rot: 0, ang: 'B', sides: T3, alt: 'مثلث أضلاعه ٦ و٨ و١٠ سم والزاوية ب مميزة' }) },
    { n: 17, t: 'في المثلث السابق، أوجدي جتا الزاوية ب.', s: ['المجاور للزاوية ب هو أ ب = ٨، والوتر ١٠.', 'جتا ب = ' + F('٨', '١٠') + ' = ' + F('٤', '٥') + '.'] },
    { n: 18, t: 'في المثلث السابق، أوجدي ظا الزاوية ب.', s: ['المقابل ٦ والمجاور ٨.', 'ظا ب = ' + F('٦', '٨') + ' = ' + F('٣', '٤') + '.'] },
    { n: 19, t: 'في المثلث أ ب ج السابق، أوجدي جا الزاوية ج.', s: ['المقابل للزاوية ج هو أ ب = ٨، والوتر ١٠.', 'جا ج = ' + F('٨', '١٠') + ' = ' + F('٤', '٥') + '.'], fig: G.tri({ right: 'A', rot: 0, ang: 'C', sides: T3, alt: 'مثلث أضلاعه ٦ و٨ و١٠ سم والزاوية ج مميزة' }) },
    { n: 20, t: 'في المثلث أ ب ج السابق، أوجدي ظا الزاوية ج.', s: ['المقابل للزاوية ج هو أ ب = ٨، والمجاور أ ج = ٦.', 'ظا ج = ' + F('٨', '٦') + ' = ' + F('٤', '٣') + '.'] }
  ];

  PG.ex = function (c, x) {
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>أمثلة محلولة ✏️</h3><p>' + dig(EX.length) + ' مثال من درس المهارة، كل واحد بخطواته. اضغطي «وريني الحل» بعد ما تحاولي بنفسك.</p>';
    c.appendChild(head);
    EX.forEach(e => {
      const s = document.createElement('section'); s.className = 'card'; c.appendChild(s);
      s.innerHTML = '<h3>مثال ' + dig(e.n) + '</h3><p>' + fmt(e.t) + '</p>';
      if (e.fig) { const d = document.createElement('div'); d.className = 's630box'; d.innerHTML = e.fig; s.appendChild(d); }
      const ol = document.createElement('ol'); ol.className = 'stps'; s.appendChild(ol);
      const b = document.createElement('button'); b.className = 'btn sm2'; b.textContent = 'وريني الحل 👀'; s.appendChild(b);
      b.onclick = () => { ol.innerHTML = e.s.map(t => '<li>' + fmt(t) + '</li>').join(''); b.hidden = true; };
    });
  };

  /* ---------- النشاطين ---------- */
  PG.a1 = (c) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.cls1(s, {}); };
  PG.a2 = (c) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.cls2(s, {}); };

  /* ---------- التدريب ---------- */
  const LVN = { 1: 'الأول: فهم القوانين 🌱', 2: 'الثاني: جا وجتا ✏️', 3: 'الثالث: ظا 🧠', 4: 'الرابع: تطبيق على مثلثات 🎯' };
  function practicePage(c, x, lv) {
    const qs = setOf(lv), key = 'pr' + lv;
    const i = Math.min(x.P.pi[key] || 0, qs.length - 1);
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>المستوى ' + LVN[lv] + '</h3><p>سؤال في كل مرة، والتلميح والشرح مع كل إجابة.</p>';
    c.appendChild(head);
    const q = qs[i];
    if (q.fig) { const d = document.createElement('div'); d.className = 's630box'; d.innerHTML = q.fig; head.appendChild(d); }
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
    const items = shuf(Q.length, 's630q' + att).map(idx => {
      const q = Q[idx], oOrder = shuf(q.o.length, 's630o' + q.id + '_' + att);
      return { id: q.id, q: q, o: oOrder.map(j => q.o[j]), c: oOrder.indexOf(q.c) };
    });
    items.forEach((it, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<small>السؤال ' + dig(i + 1) + ' · درجة واحدة</small>';
      c.appendChild(s);
      if (it.q.fig) { const d = document.createElement('div'); d.className = 's630box'; d.innerHTML = it.q.fig; s.appendChild(d); }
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
    w.innerHTML = '<h3 class="s630h">🎀 القوانين التلاتة</h3>' + K.legend();
    const box = document.createElement('div'); box.className = 's630cards'; w.appendChild(box);
    box.innerHTML = [
      K.law('جا', 'المقابل', 'الوتر', 'المقابل = الضلع المقابل للزاوية <bdi class="th630">θ</bdi>، والوتر = الضلع المقابل للزاوية القائمة.'),
      K.law('جتا', 'المجاور', 'الوتر', 'المجاور = الضلع اللي بيلامس الزاوية <bdi class="th630">θ</bdi> ومش الوتر.'),
      K.law('ظا', 'المقابل', 'المجاور', 'المقابل والمجاور زي ما فوق، ومفيش وتر.'),
      '<p class="s630sumline">الزاوية اللي تختاريها هي اللي بتحدد المقابل والمجاور.</p>',
      K.card(G.mini({ right: 'A', rot: 0, ang: 'B', pick: ['opp', 'hyp'] }), 'خطوات الحل',
        K.step('١', 'حددي الزاوية') + K.step('٢', 'حددي المقابل والمجاور والوتر') + K.step('٣', 'اختاري القانون') + K.step('٤', 'عوّضي') + K.step('٥', 'بسّطي الكسر')),
      K.card(G.mini({ right: 'A', rot: 0, ang: 'B', pick: ['adj', 'hyp'] }), 'الوتر في جا وجتا', K.txt('ظا مفيهاش وتر خالص.') + K.txt('مقابل ÷ مجاور')),
      K.card(G.mini({ right: 'A', rot: 0, ang: 'B', pick: ['opp', 'adj'] }), 'جا وجتا أقل من ١', K.txt('لأن المقابل والمجاور أقصر من الوتر، لكن ظا ممكن تزيد عن ١.'))
    ].join('');

    const w2 = document.createElement('section'); c.appendChild(w2);
    w2.innerHTML = '<h3 class="s630h">⚠️ خلي بالك من الأخطاء دي</h3>' +
      '<ul class="pts">' +
      '<li>الخلط بين جا وجتا.</li>' +
      '<li>استخدام الوتر في مقام ظا بدلًا من المجاور.</li>' +
      '<li>عكس البسط والمقام.</li>' +
      '<li>نسيان تحديد الزاوية المختارة قبل تحديد المقابل والمجاور.</li>' +
      '<li>استخدام الضلع المقابل لزاوية مختلفة.</li>' +
      '<li>عدم تبسيط الكسر عند الحاجة.</li>' +
      '<li>الاعتقاد أن المقابل والمجاور ثابتان عند تغيير الزاوية المختارة.</li>' +
      '</ul>';
  };
})();
                                                                   
