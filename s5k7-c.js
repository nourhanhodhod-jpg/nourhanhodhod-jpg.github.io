/* 🌸 مهارة «الأضلاع والزوايا المتناظرة» (s5k7):
   الأمثلة المحلولة + النشاطين + التدريب على ٣ مستويات + الاختبار + الملخص. */
(function () {
  const { dig, fmt } = FR;
  const G = window.S57G;
  const PG = S57P.pg, ID = S57P.SKILL_ID;
  const B = window.S57;
  const W = window.LQ.wd57;
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };
  const setOf = lv => B.practice.filter(q => q.lv === lv);

  const css = document.createElement('style');
  css.textContent = `.sumq{list-style:none;padding:0;margin:0}
.sumq li{display:flex;justify-content:space-between;gap:10px;border-bottom:1px dashed var(--s);padding:8px 2px}
.sumq li b{color:var(--deep)}
.sumtbl3{table-layout:fixed;width:100%;font-size:.86rem}
.sumtbl3 th:nth-child(1),.sumtbl3 td:nth-child(1){width:28%}
.sumtbl3 th:nth-child(2),.sumtbl3 td:nth-child(2){width:36%}
.sumtbl3 th:nth-child(3),.sumtbl3 td:nth-child(3){width:36%}
.sumtbl3 th,.sumtbl3 td{padding:8px 3px;line-height:1.5;vertical-align:middle}`;
  document.head.appendChild(css);

  /* ---------- الأمثلة المحلولة ---------- */
  PG.ex = function (c, x) {
    const ex = [
      {
        t: 'مثال ١: الضلع المناظر',
        html: 'إذا كان المثلث أ ب ج يشابه المثلث د هـ و، وكان أ ↔ د، ب ↔ هـ، ج ↔ و، فما الضلع المناظر للضلع أ ج؟',
        fig: G.cs('CA'),
        steps: ['نبدأ من الرؤوس: أ يناظر {{د}}، و ج يناظر {{و}}', 'الضلع أ ج بيتكوّن من الرأسين أ و ج', 'فنظيره بيتكوّن من نظيريهم: د و و', 'إذن الضلع المناظر للضلع أ ج هو {{د و}}']
      },
      {
        t: 'مثال ٢: طول الضلع المناظر في المتطابقين',
        html: 'مثلثان متطابقان، وكان طول الضلع أ ب = {{٧}} سم، فما طول الضلع المناظر له في المثلث الآخر؟',
        fig: G.cong({ marks: [
          { t: 'side', k: 'AB', n: 1, lab: '٧', lab2: '٧', d: 18 },
          { t: 'side', k: 'BC', n: 2 }, { t: 'side', k: 'CA', n: 3 }] }),
        steps: ['في المثلثين المتطابقين الأضلاع المتناظرة {{متساوية}}', 'الضلع المناظر للضلع أ ب هو د هـ', 'إذن طوله = {{٧}} سم زي ما هو']
      },
      {
        t: 'مثال ٣: نسبة التشابه',
        html: 'مثلثان متشابهان، وطول ضلع في المثلث الأول {{٤}} سم، ويقابله ضلع طوله {{١٢}} سم في المثلث الثاني. أوجد نسبة التشابه من المثلث الأول إلى الثاني.',
        fig: G.cs('AB'),
        steps: ['نسبة التشابه = الضلع في الأول : الضلع المناظر في الثاني', 'النسبة = {{٤ : ١٢}}', 'نقسم الطرفين على {{٤}}: {{٤ ÷ ٤ = ١}} و{{١٢ ÷ ٤ = ٣}}', 'إذن نسبة التشابه = {{١ : ٣}}']
      }
    ];
    ex.forEach((e, i) => {
      const s = document.createElement('section'); s.className = 'card'; c.appendChild(s);
      s.innerHTML = '<h3>' + fmt(e.t) + '</h3><p>' + fmt(e.html) + '</p>';
      const d = document.createElement('div'); d.className = 's77box'; d.innerHTML = e.fig; s.appendChild(d);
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
    if (q.fig) { const d = document.createElement('div'); d.className = 's77box'; d.innerHTML = q.fig; head.appendChild(d); }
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
    const items = shuf(Q.length, 's57q' + att).map(idx => {
      const q = Q[idx], oOrder = shuf(q.o.length, 's57o' + q.id + '_' + att);
      return { id: q.id, q: q, o: oOrder.map(j => q.o[j]), c: oOrder.indexOf(q.c) };
    });
    items.forEach((it, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<small>السؤال ' + dig(i + 1) + ' · درجة واحدة</small>';
      c.appendChild(s);
      if (it.q.fig) { const d = document.createElement('div'); d.className = 's77box'; d.innerHTML = it.q.fig; s.appendChild(d); }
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
    s1.innerHTML = fmt('<h3>الأضلاع والزوايا المتناظرة في جدول واحد 🎀</h3>');
    const t = document.createElement('table'); t.className = 'tbl sumtbl3'; s1.appendChild(t);
    t.innerHTML = fmt('<thead><tr><th>العنصر</th><th>في المثلثين المتطابقين</th><th>في المثلثين المتشابهين</th></tr></thead><tbody>' +
      '<tr><td>الأضلاع المتناظرة</td><td>متساوية في الطول</td><td>متناسبة</td></tr>' +
      '<tr><td>الزوايا المتناظرة</td><td>متساوية في القياس</td><td>متساوية في القياس</td></tr>' +
      '<tr><td>الحجم</td><td>نفس الحجم</td><td>ممكن يختلف</td></tr>' +
      '<tr><td>الرؤوس المتناظرة</td><td>نفس الموضع النسبي</td><td>نفس الموضع النسبي</td></tr></tbody>');
    const s2 = document.createElement('section'); s2.className = 'card'; c.appendChild(s2);
    s2.innerHTML = fmt('<h3>تذكّر 🎀</h3><ul class="sumq">' +
      '<li><span>العناصر المتناظرة</span><b>اللي في نفس الموضع النسبي في الشكلين</b></li>' +
      '<li><span>قبل أي حاجة</span><b>حددي الرؤوس المتناظرة الأول</b></li>' +
      '<li><span>الزوايا المتناظرة</span><b>الزاوية أ ↔ د، ب ↔ هـ، ج ↔ و</b></li>' +
      '<li><span>الأضلاع المتناظرة</span><b>أ ب ↔ د هـ، ب ج ↔ هـ و، أ ج ↔ د و</b></li>' +
      '<li><span>في المتطابقة</span><b>الأضلاع والزوايا المتناظرة متساوية</b></li>' +
      '<li><span>في المتشابهة</span><b>الزوايا متساوية والأضلاع متناسبة</b></li>' +
      '<li><span>ترتيب الكتابة</span><b>مهم جدًا في تحديد التناظر</b></li></ul>');
    const s3 = document.createElement('section'); s3.className = 'card pink'; c.appendChild(s3);
    s3.innerHTML = fmt('<h3>خلي بالك من الأخطاء دي 💗</h3><ol class="stps">' +
      '<li>المناظر بيتحدد من <b>الرؤوس</b>، مش من طول الضلع ولا شكله.</li>' +
      '<li>الزاوية أ تناظر <b>الزاوية د</b>، إنما الضلع أ ب يناظر <b>الضلع د هـ</b>؛ متخلطيش بين الاتنين.</li>' +
      '<li>في المتشابهين الأضلاع <b>متناسبة</b> مش متساوية؛ اللي بيتساوى هو الزوايا.</li>' +
      '<li>لو غيّرتي ترتيب الحروف في اسم المثلث، التناظر كله بيتغيّر.</li></ol>');
    s3.insertAdjacentHTML('beforeend', '<p>' + fmt('ولو حبيتي تراجعي: مفهوم التناظر، وإزاي تحدديه من الرؤوس، والفرق بين المتطابقين والمتشابهين في الأضلاع والزوايا.') + '</p>');
  };
})();
      
