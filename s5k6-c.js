/* 🌸 مهارة «التطابق والتشابه» (s5k6):
   الأمثلة المحلولة + النشاطين + التدريب على ٣ مستويات + الاختبار + الملخص. */
(function () {
  const { dig, fmt } = FR;
  const G = window.S56G;
  const PG = S56P.pg, ID = S56P.SKILL_ID;
  const B = window.S56;
  const W = window.LQ.wd56;
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };
  const setOf = lv => B.practice.filter(q => q.lv === lv);

  const css = document.createElement('style');
  css.textContent = `.sumq{list-style:none;padding:0;margin:0}
.sumq li{display:flex;justify-content:space-between;gap:10px;border-bottom:1px dashed var(--s);padding:8px 2px}
.sumq li b{color:var(--deep)}
.sumtbl3{table-layout:fixed;width:100%;font-size:.86rem}
.sumtbl3 th:nth-child(1),.sumtbl3 td:nth-child(1){width:26%}
.sumtbl3 th:nth-child(2),.sumtbl3 td:nth-child(2){width:37%}
.sumtbl3 th:nth-child(3),.sumtbl3 td:nth-child(3){width:37%}
.sumtbl3 th,.sumtbl3 td{padding:8px 3px;line-height:1.5;vertical-align:middle}`;
  document.head.appendChild(css);

  /* ---------- الأمثلة المحلولة ---------- */
  PG.ex = function (c, x) {
    const ex = [
      {
        t: 'مثال ١: متطابقان ولا لأ؟',
        html: 'مثلثان أطوال أضلاعهما على الترتيب: المثلث الأول {{٣}} سم، {{٤}} سم، {{٥}} سم. المثلث الثاني {{٣}} سم، {{٤}} سم، {{٥}} سم. هل المثلثان متطابقان؟',
        fig: G.cong({ marks: [
          { t: 'side', k: 'AB', n: 1, lab: '٣', lab2: '٣', d: 18 },
          { t: 'side', k: 'BC', n: 2, lab: '٤', lab2: '٤', d: 18 },
          { t: 'side', k: 'CA', n: 3, lab: '٥', lab2: '٥', d: 22 }] }),
        steps: ['نقارن الأضلاع المتناظرة: {{٣ = ٣}} و{{٤ = ٤}} و{{٥ = ٥}}', 'الأضلاع الثلاثة المتناظرة متساوية', 'إذن المثلثان {{متطابقان}} بشرط (ض ض ض)']
      },
      {
        t: 'مثال ٢: متشابهان ولا لأ؟',
        html: 'مثلث أطوال أضلاعه {{٣}} سم، {{٤}} سم، {{٥}} سم، ومثلث آخر أطوال أضلاعه {{٦}} سم، {{٨}} سم، {{١٠}} سم. هل المثلثان متشابهان؟',
        fig: G.sim({}),
        steps: ['نقارن نسب الأضلاع المتناظرة:', '{{٦ ÷ ٣ = ٢}}', '{{٨ ÷ ٤ = ٢}}', '{{١٠ ÷ ٥ = ٢}}', 'كل النسب متساوية، إذن الأضلاع المتناظرة {{متناسبة}} والمثلثان {{متشابهان}}']
      },
      {
        t: 'مثال ٣: إيجاد ضلع بمعلومية معامل التشابه',
        html: 'مثلثان متشابهان معامل التشابه بينهما {{٣}}. إذا كان طول ضلع في المثلث الأول {{٤}} سم، وطول ضلع آخر فيه {{٧}} سم، أوجد طول الضلعين المناظرين لهما في المثلث الثاني.',
        fig: G.scrit('aa', {}),
        steps: ['معامل التشابه = الضلع في الثاني ÷ الضلع المناظر في الأول', 'الضلع الأول المناظر = {{٤ × ٣ = ١٢}} سم', 'الضلع الثاني المناظر = {{٧ × ٣ = ٢١}} سم', 'إذن الأطوال هي {{١٢}} سم و{{٢١}} سم']
      }
    ];
    ex.forEach((e, i) => {
      const s = document.createElement('section'); s.className = 'card'; c.appendChild(s);
      s.innerHTML = '<h3>' + fmt(e.t) + '</h3><p>' + fmt(e.html) + '</p>';
      const d = document.createElement('div'); d.className = 's66box'; d.innerHTML = e.fig; s.appendChild(d);
      const ol = document.createElement('ol'); ol.className = 'stps'; s.appendChild(ol);
      const b = document.createElement('button'); b.className = 'btn sm2'; b.textContent = 'وريني الحل 👀'; s.appendChild(b);
      b.onclick = () => { ol.innerHTML = e.steps.map(t => '<li>' + fmt(t) + '</li>').join(''); b.hidden = true; };
    });
  };

  /* ---------- النشاطين ---------- */
  PG.a1 = (c, x) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.cls1(s, {}); };
  PG.a2 = (c, x) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.cls2(s, {}); };

  /* ---------- التدريب ---------- */
  function practicePage(c, x, lv) {
    const qs = setOf(lv), key = 'pr' + lv;
    const i = Math.min(x.P.pi[key] || 0, qs.length - 1);
    const names = { 1: 'الأول: لسه بتعلم 🌱', 2: 'الثاني: بدأت أفهم ✏️', 3: 'الثالث: أقدر أحل لوحدي 🧠' };
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>المستوى ' + names[lv] + '</h3>';
    c.appendChild(head);
    const q = qs[i];
    if (q.fig) { const d = document.createElement('div'); d.className = 's66box'; d.innerHTML = q.fig; head.appendChild(d); }
    x.ask(c, Object.assign({}, q, { id: key + '_' + q.id }), { head: 'سؤال ' + dig(i + 1) + ' من ' + dig(qs.length) });
    const nav = document.createElement('div'); nav.className = 's1nav';
    const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'السؤال اللي بعده ⬅️';
    b.onclick = () => { x.P.pi[key] = i + 1 >= qs.length ? 0 : i + 1; x.save(); PG[key](c, x); };
    nav.appendChild(b); c.appendChild(nav);
  }
  PG.pr1 = (c, x) => practicePage(c, x, 1);
  PG.pr2 = (c, x) => practicePage(c, x, 2);
  PG.pr3 = (c, x) => practicePage(c, x, 3);

  /* ---------- الاختبار ---------- */
  PG.quiz = function (c, x) {
    const Q = B.quiz.map(id => B.byId[id]), TOT = Q.length, PASS = 4;
    const att = x.P.qzAtt || 0;
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>اختبار المهارة 🧠</h3><p>' + dig(TOT) + ' أسئلة من بنك الأسئلة، كل سؤال درجة، والنجاح من ' + dig(PASS) + '.</p>' +
      '<small>الأسئلة والاختيارات بتيجي بترتيب مختلف في كل محاولة.</small>';
    c.appendChild(head);
    const items = shuf(Q.length, 's56q' + att).map(idx => {
      const q = Q[idx], oOrder = shuf(q.o.length, 's56o' + q.id + '_' + att);
      return { id: q.id, q: q, o: oOrder.map(j => q.o[j]), c: oOrder.indexOf(q.c) };
    });
    items.forEach((it, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<small>السؤال ' + dig(i + 1) + ' · درجة واحدة</small>';
      c.appendChild(s);
      if (it.q.fig) { const d = document.createElement('div'); d.className = 's66box'; d.innerHTML = it.q.fig; s.appendChild(d); }
      x.ask(s, { id: 'qz' + att + '_' + i, ty: 'mcq', type: 'mcq', t: it.q.t, o: it.o, c: it.c, w: it.q.w }, { nohint: true });
    });
    const res = document.createElement('section'); res.className = 'card pink'; c.appendChild(res);
    const btn = document.createElement('button'); btn.className = 'btn'; btn.textContent = 'شوفي نتيجتك 🎀'; res.appendChild(btn);
    btn.onclick = () => {
      let marks = 0; const wrong = [];
      items.forEach((it, i) => {
        const a = x.P.ans['qz' + att + '_' + i];
        if (a && a.r) marks += 1; else wrong.push(it);
      });
      const pass = marks >= PASS;
      x.api.done(ID, marks, pass);
      let html = '<h3>نتيجتك: ' + dig(marks) + ' من ' + dig(TOT) + '</h3>' +
        '<p>' + (pass ? 'مبروك يا بطلة 🌸 عدّيتي الاختبار.' : 'محاولة كويسة 💗 لسه محتاجة تراجعي شوية، وجرّبي تاني.') + '</p>';
      if (wrong.length) {
        html += '<p>الإجابات الصحيحة للأسئلة اللي محتاجة مراجعة:</p><ol>' +
          wrong.map(it => '<li>' + fmt(it.q.t) + '<br><b>الإجابة الصحيحة: ' + fmt(it.q.o[it.q.c]) + '</b><br>' + fmt(it.q.w) + '</li>').join('') + '</ol>';
      } else html += '<p>كل الأسئلة صح! 🏆</p>';
      res.innerHTML = html;
      const again = document.createElement('button'); again.className = 'btn'; again.textContent = 'جرّبي تاني 🔄';
      again.onclick = () => {
        Object.keys(x.P.ans).forEach(k => { if (k.indexOf('qz') === 0) delete x.P.ans[k]; });
        x.P.qzAtt = att + 1; x.save(); PG.quiz(c, x);
      };
      res.appendChild(again);
    };
  };

  /* ---------- الملخص ---------- */
  PG.sum = function (c, x) {
    const s1 = document.createElement('section'); s1.className = 'card'; c.appendChild(s1);
    s1.innerHTML = fmt('<h3>التطابق والتشابه في جدول واحد 🎀</h3>');
    const t = document.createElement('table'); t.className = 'tbl sumtbl3'; s1.appendChild(t);
    t.innerHTML = fmt('<thead><tr><th>الوجه</th><th>التطابق</th><th>التشابه</th></tr></thead><tbody>' +
      '<tr><td>الشكل</td><td>نفس الشكل</td><td>نفس الشكل</td></tr>' +
      '<tr><td>الحجم</td><td>نفس الحجم</td><td>ممكن يختلف</td></tr>' +
      '<tr><td>الأضلاع المتناظرة</td><td>متساوية</td><td>متناسبة</td></tr>' +
      '<tr><td>الزوايا المتناظرة</td><td>متساوية</td><td>متساوية</td></tr>' +
      '<tr><td>الشروط</td><td>ض ض ض، ض ز ض، ز ض ز، الوتر وأحد الضلعين القائمين</td><td>ز ز، ض ز ض، ض ض ض</td></tr></tbody>');
    const s2 = document.createElement('section'); s2.className = 'card'; c.appendChild(s2);
    s2.innerHTML = fmt('<h3>تذكّر 🎀</h3><ul class="sumq">' +
      '<li><span>التطابق</span><b>نفس الشكل ونفس الحجم</b></li>' +
      '<li><span>التشابه</span><b>نفس الشكل وممكن يختلف الحجم</b></li>' +
      '<li><span>في المتطابقة</span><b>الأضلاع والزوايا المتناظرة متساوية</b></li>' +
      '<li><span>في المتشابهة</span><b>الزوايا متساوية والأضلاع متناسبة</b></li>' +
      '<li><span>شروط التطابق</span><b>ض ض ض، ض ز ض، ز ض ز، الوتر وأحد الضلعين القائمين</b></li>' +
      '<li><span>شروط التشابه</span><b>ز ز، ض ز ض، ض ض ض</b></li>' +
      '<li><span>معامل التشابه</span><b>الضلع في الثاني ÷ الضلع المناظر في الأول</b></li></ul>');
    const s3 = document.createElement('section'); s3.className = 'card pink'; c.appendChild(s3);
    s3.innerHTML = fmt('<h3>خلي بالك من الأخطاء دي 💗</h3><ol class="stps">' +
      '<li>في شرط ض ز ض الزاوية لازم تكون <b>محصورة</b> بين الضلعين، ومش أي زاوية في المثلث.</li>' +
      '<li>في شرط ز ض ز الضلع لازم يكون <b>بين الزاويتين</b>.</li>' +
      '<li>حالة الوتر وأحد الضلعين القائمين <b>للمثلثات القائمة بس</b>.</li>' +
      '<li>في التشابه الأضلاع <b>متناسبة</b> مش متساوية؛ اللي بيتساوى هو الزوايا.</li>' +
      '<li>كل متطابق متشابه، لكن مش كل متشابه متطابق.</li></ol>');
    s3.insertAdjacentHTML('beforeend', '<p>' + fmt('ولو حبيتي تراجعي: مفهوم التطابق والتشابه، وشروط كل واحد، والفرق بينهم، وإزاي تطلعي معامل التشابه.') + '</p>');
  };
})();
                                        
