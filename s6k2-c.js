/* 🌸 مهارة «الوتر والضلع المقابل والمجاور» (s6k2):
   الأمثلة المحلولة + النشاطين + التدريب على ٥ مستويات + الاختبار + الملخص بالكروت البينك. */
(function () {
  const { dig, fmt } = FR;
  const G = window.S620G;
  const K = window.S620K;
  const PG = S620P.pg, ID = S620P.SKILL_ID;
  const B = window.S620;
  const W = window.LQ.wd620;
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };
  const setOf = lv => B.practice.filter(q => q.lv === lv);

  /* ---------- الأمثلة المحلولة (العشرين) ---------- */
  const EX = [
    { n: 1, t: 'مثلث أ ب ج قائم عند أ. ما الوتر؟', s: ['الوتر هو الضلع المقابل للزاوية القائمة.', 'الزاوية القائمة عند أ، فالوتر هو <b>ب ج</b>.'], fig: G.tri({ right: 'A', rot: 0, hl: 'hyp', alt: 'الوتر ب ج' }) },
    { n: 2, t: 'في المثلث نفسه، ما الضلع المقابل للزاوية ب؟', s: ['المقابل بيقع قدام الزاوية ب ومش بيلامسها.', 'الإجابة: <b>أ ج</b>.'], fig: G.tri({ right: 'A', rot: 0, ang: 'B', alt: 'المقابل للزاوية ب هو أ ج' }) },
    { n: 3, t: 'في المثلث نفسه، ما الضلع المجاور للزاوية ب؟', s: ['المجاور بيلامس الزاوية ب ومش الوتر.', 'أ ج مش بيلامس ب، وب ج هو الوتر.', 'الإجابة: <b>أ ب</b>.'] },
    { n: 4, t: 'في المثلث أ ب ج القائم عند أ، ما الضلع المقابل للزاوية ج؟', s: ['قدام الزاوية ج بنلاقي أ ب.', 'الإجابة: <b>أ ب</b>.'], fig: G.tri({ right: 'A', rot: 0, ang: 'C', alt: 'المقابل للزاوية ج هو أ ب' }) },
    { n: 5, t: 'في المثلث نفسه، ما الضلع المجاور للزاوية ج؟', s: ['بيلامس الزاوية ج ومش الوتر: أ ج.', 'الإجابة: <b>أ ج</b>.'] },
    { n: 6, t: 'هل يتغير الوتر عند اختيار زاوية حادة مختلفة؟', s: ['الوتر مربوط بالزاوية القائمة مش بالزاوية الحادة.', 'الإجابة: <b>لا</b>، الوتر يظل ب ج.'], fig: G.tri({ right: 'A', rot: 0, ang: 'C', alt: 'الوتر ب ج ثابت' }) },
    { n: 7, t: 'هل يتغير الضلع المقابل عند الانتقال من الزاوية ب إلى الزاوية ج؟', s: ['المقابل للزاوية ب هو أ ج.', 'المقابل للزاوية ج هو أ ب.', 'الإجابة: <b>نعم</b>، يتغير من أ ج إلى أ ب.'], fig2: G.pair() },
    { n: 8, t: 'هل يمكن أن يكون الوتر هو الضلع المجاور للزاوية الحادة؟', s: ['شرط المجاور إنه مش يكون الوتر.', 'الإجابة: <b>لا</b>.'], fig: G.tri({ right: 'A', rot: 0, ang: 'B', alt: 'الوتر والمجاور مختلفين' }) },
    { n: 9, t: 'مثلث قائم عند ج، والزاوية المختارة هي أ. ما الوتر؟', s: ['الوتر مقابل للزاوية القائمة عند ج.', 'الإجابة: <b>أ ب</b>.'], fig: G.tri({ right: 'C', rot: 180, hl: 'hyp', alt: 'الوتر أ ب' }) },
    { n: 10, t: 'في المثلث السابق، ما الضلع المقابل للزاوية أ؟', s: ['قدام الزاوية أ بنلاقي ب ج.', 'الإجابة: <b>ب ج</b>.'], fig: G.tri({ right: 'C', rot: 180, ang: 'A', alt: 'المقابل للزاوية أ هو ب ج' }) },
    { n: 11, t: 'في المثلث السابق، ما الضلع المجاور للزاوية أ؟', s: ['بيلامس الزاوية أ ومش الوتر: أ ج.', 'الإجابة: <b>أ ج</b>.'] },
    { n: 12, t: 'مثلث أ ب ج قائم عند ب. ما الوتر؟', s: ['الوتر مقابل للزاوية القائمة عند ب.', 'الإجابة: <b>أ ج</b>.'], fig: G.tri({ right: 'B', rot: 90, hl: 'hyp', alt: 'الوتر أ ج' }) },
    { n: 13, t: 'في المثلث القائم عند ب، ما الضلع المقابل للزاوية أ؟', s: ['قدام الزاوية أ بنلاقي ب ج.', 'الإجابة: <b>ب ج</b>.'], fig: G.tri({ right: 'B', rot: 90, ang: 'A', alt: 'المقابل للزاوية أ هو ب ج' }) },
    { n: 14, t: 'في المثلث نفسه، ما الضلع المجاور للزاوية أ؟', s: ['بيلامس الزاوية أ ومش الوتر: أ ب.', 'الإجابة: <b>أ ب</b>.'] },
    { n: 15, t: 'في المثلث القائم عند ب، ما الضلع المقابل للزاوية ج؟', s: ['قدام الزاوية ج بنلاقي أ ب.', 'الإجابة: <b>أ ب</b>.'] },
    { n: 16, t: 'في المثلث نفسه، ما الضلع المجاور للزاوية ج؟', s: ['بيلامس الزاوية ج ومش الوتر: ب ج.', 'الإجابة: <b>ب ج</b>.'], fig: G.tri({ right: 'B', rot: 90, ang: 'C', alt: 'المجاور للزاوية ج هو ب ج' }) },
    { n: 17, t: 'مثلث قائم عند أ، وأطوال أضلاعه أ ب = ٣ سم، أ ج = ٤ سم، ب ج = ٥ سم. حددي الوتر.', s: ['الوتر مقابل للزاوية القائمة.', 'وهو أطول الأضلاع.', 'الإجابة: <b>ب ج = ٥ سم</b>.'], fig: G.tri({ right: 'A', rot: 0, hl: 'hyp', sides: { ab: '٣ سم', ac: '٤ سم', bc: '٥ سم' }, alt: 'أطوال ٣ و٤ و٥ سم' }) },
    { n: 18, t: 'في المثلث السابق، حددي المقابل والمجاور بالنسبة للزاوية ب.', s: ['قدام الزاوية ب: أ ج ← فهو <b>المقابل</b>.', 'بيلامس الزاوية ب ومش الوتر: أ ب ← فهو <b>المجاور</b>.'], fig: G.tri({ right: 'A', rot: 0, ang: 'B', alt: 'الزاوية ب مميزة' }) },
    { n: 19, t: 'في المثلث السابق، حددي المقابل والمجاور بالنسبة للزاوية ج.', s: ['قدام الزاوية ج: أ ب ← فهو <b>المقابل</b>.', 'بيلامس الزاوية ج ومش الوتر: أ ج ← فهو <b>المجاور</b>.'], fig: G.tri({ right: 'A', rot: 0, ang: 'C', alt: 'الزاوية ج مميزة' }) },
    { n: 20, t: 'طالب قال إن الضلع أ ج هو المقابل دايمًا في المثلث أ ب ج القائم عند أ. هل كلامه صحيح؟', s: ['المقابل بيتحدد بالنسبة للزاوية المختارة.', 'أ ج مقابل للزاوية ب، لكنه مجاور للزاوية ج.', 'الإجابة: <b>لا</b>.'], fig2: G.pair() }
  ];

  PG.ex = function (c, x) {
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>أمثلة محلولة ✏️</h3><p>' + dig(EX.length) + ' مثال من درس المهارة، كل واحد بخطواته. اضغطي «وريني الحل» بعد ما تحاولي بنفسك.</p>';
    c.appendChild(head);
    EX.forEach(e => {
      const s = document.createElement('section'); s.className = 'card'; c.appendChild(s);
      s.innerHTML = '<h3>مثال ' + dig(e.n) + '</h3><p>' + fmt(e.t) + '</p>';
      if (e.fig || e.fig2) { const d = document.createElement('div'); d.className = 's620box'; d.innerHTML = (e.fig || '') + (e.fig2 || ''); s.appendChild(d); }
      const ol = document.createElement('ol'); ol.className = 'stps'; s.appendChild(ol);
      const b = document.createElement('button'); b.className = 'btn sm2'; b.textContent = 'وريني الحل 👀'; s.appendChild(b);
      b.onclick = () => { ol.innerHTML = e.s.map(t => '<li>' + fmt(t) + '</li>').join(''); b.hidden = true; };
    });
  };

  /* ---------- النشاطين ---------- */
  PG.a1 = (c) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.cls1(s, {}); };
  PG.a2 = (c) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.cls2(s, {}); };

  /* ---------- التدريب ---------- */
  const LVN = { 1: 'الأول: الوتر 🌱', 2: 'الثاني: الضلع المقابل ✏️', 3: 'الثالث: الضلع المجاور 🧠', 4: 'الرابع: المقابل ولا المجاور؟ 🎯', 5: 'الخامس: تطبيقات ورسومات 📐' };
  function practicePage(c, x, lv) {
    const qs = setOf(lv), key = 'pr' + lv;
    const i = Math.min(x.P.pi[key] || 0, qs.length - 1);
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>المستوى ' + LVN[lv] + '</h3><p>سؤال في كل مرة، والتلميح والشرح مع كل إجابة.</p>';
    c.appendChild(head);
    const q = qs[i];
    if (q.fig) { const d = document.createElement('div'); d.className = 's620box'; d.innerHTML = q.fig; head.appendChild(d); }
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
  PG.pr5 = (c, x) => practicePage(c, x, 5);

  /* ---------- الاختبار ---------- */
  PG.quiz = function (c, x) {
    const Q = B.quiz.map(id => B.byId[id]), TOT = Q.length, PASS = 7;
    const att = x.P.qzAtt || 0;
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>اختبار المهارة 🧠</h3><p>' + dig(TOT) + ' أسئلة، كل سؤال درجة، والنجاح ' + dig(PASS) + ' من ' + dig(TOT) + '.</p>' +
      '<small>الأسئلة والاختيارات بتيجي بترتيب مختلف في كل محاولة.</small>';
    c.appendChild(head);
    const items = shuf(Q.length, 's620q' + att).map(idx => {
      const q = Q[idx], oOrder = shuf(q.o.length, 's620o' + q.id + '_' + att);
      return { id: q.id, q: q, o: oOrder.map(j => q.o[j]), c: oOrder.indexOf(q.c) };
    });
    items.forEach((it, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<small>السؤال ' + dig(i + 1) + ' · درجة واحدة</small>';
      c.appendChild(s);
      if (it.q.fig) { const d = document.createElement('div'); d.className = 's620box'; d.innerHTML = it.q.fig; s.appendChild(d); }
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
    w.innerHTML = '<h3 class="s620h">🎀 الأضلاع في كروت</h3>' + K.legend();
    const box = document.createElement('div'); box.className = 's620cards'; w.appendChild(box);
    box.innerHTML = [
      K.card(G.mini({ right: 'A', rot: 0, ang: 'B', only: 'hyp' }), 'الوتر', K.txt('الضلع المقابل للزاوية القائمة.')),
      K.card(G.mini({ right: 'A', rot: 0, ang: 'B', only: 'opp' }), 'الضلع المقابل', K.txt('قدام الزاوية الحادة المختارة.')),
      K.card(G.mini({ right: 'A', rot: 0, ang: 'B', only: 'adj' }), 'الضلع المجاور', K.txt('بيلامس الزاوية الحادة المختارة ومش الوتر.')),
      K.card(G.mini({ right: 'B', rot: 90, ang: 'C', only: 'hyp' }), 'الوتر ثابت', K.txt('مش بيتغير لما نغيّر الزاوية الحادة.')),
      K.card(G.mini({ right: 'A', rot: 0, ang: 'C' }), 'المقابل والمجاور بيتغيروا', K.txt('حسب الزاوية الحادة اللي نختارها.')),
      K.card(G.mini({ right: 'C', rot: 180, ang: 'A' }), 'ابدئي بالزاوية', K.txt('حددي الزاوية الأول، بعدين المقابل والمجاور.'))
    ].join('');

    const w2 = document.createElement('section'); c.appendChild(w2);
    w2.innerHTML = '<h3 class="s620h">⚠️ خلي بالك من الأخطاء دي</h3>' +
      '<ul class="pts">' +
      '<li>تحديد المقابل والمجاور من غير ما نحدد الزاوية الحادة الأول.</li>' +
      '<li>الاعتقاد أن الضلع المقابل ثابت في كل الأحوال.</li>' +
      '<li>الخلط بين الوتر والضلع المجاور.</li>' +
      '<li>اعتبار الوتر ضلعًا مجاورًا للزاوية الحادة.</li>' +
      '<li>الاعتقاد أن المقابل هو الضلع الأطول دايمًا.</li>' +
      '<li>تحديد المقابل والمجاور حسب اتجاه الرسم بدل مكان الزاوية.</li>' +
      '</ul>';
  };
})();
     
