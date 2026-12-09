/* 🌸 مهارة «مجموع زوايا المثلث» (s5k3):
   الأمثلة المحلولة + النشاطين + التدريب على ٣ مستويات + الاختبار + الملخص. */
(function () {
  const { dig, fmt } = FR;
  const G = window.S53G, deg = G.deg;
  const PG = S53P.pg, ID = S53P.SKILL_ID;
  const B = window.S53;
  const W = window.LQ.wd53;
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };
  const setOf = lv => B.practice.filter(q => q.lv === lv);

  const css = document.createElement('style');
  css.textContent = `.sumq{list-style:none;padding:0;margin:0}
.sumq li{display:flex;justify-content:space-between;gap:10px;border-bottom:1px dashed var(--s);padding:8px 2px}
.sumq li b{color:var(--deep)}
.sumtbl{table-layout:fixed;width:100%;font-size:.88rem}
.sumtbl th:nth-child(1),.sumtbl td:nth-child(1){width:52%}
.sumtbl th:nth-child(2),.sumtbl td:nth-child(2){width:48%}
.sumtbl th,.sumtbl td{padding:8px 3px;line-height:1.5;vertical-align:middle}`;
  document.head.appendChild(css);

  /* ---------- الأمثلة المحلولة ---------- */
  PG.ex = function (c, x) {
    const ex = [
      {
        t: 'مثال ١: الزاوية الثالثة',
        html: 'مثلث قياس زاويتين فيه {{٦٠}}° و{{٧٠}}°، أوجدي قياس الزاوية الثالثة.',
        fig: G.tri({ v: { A: deg(60), B: deg(70), C: '؟' }, hi: ['C'], alt: 'مثلث فيه ٦٠ و٧٠ والثالثة مجهولة' }),
        steps: ['مجموع الزوايا = {{١٨٠}}°', '{{٦٠ + ٧٠ = ١٣٠}}°', 'الزاوية الثالثة = {{١٨٠ − ١٣٠ = ٥٠}}°']
      },
      {
        t: 'مثال ٢: الزاوية الخارجية',
        html: 'إذا كان قياس زاويتي مثلث الداخليتين البعيدتين عن زاوية خارجية هو {{٥٠}}° و{{٦٥}}°، أوجدي قياس الزاوية الخارجية.',
        fig: G.ext({ av: deg(50), bv: deg(65), xv: '؟', alt: 'مثلث بعيدتين ٥٠ و٦٥ والخارجية مجهولة' }),
        steps: ['الخارجية = مجموع البعيدتين', '{{٥٠ + ٦٥ = ١١٥}}°', 'يبقى الزاوية الخارجية {{١١٥}}°']
      },
      {
        t: 'مثال ٣: زوايا بمقادير جبرية',
        html: 'في مثلث، قياسات زواياه هي {{(س + ٢٠)°}} و{{(٢س)°}} و{{(س + ٤٠)°}}. أوجدي قيمة {{س}}.',
        fig: G.tri({ v: { A: '(س + ٢٠)°', B: '(٢س)°', C: '(س + ٤٠)°' }, alt: 'مثلث زواياه بمقادير جبرية' }),
        steps: ['مجموع الزوايا = {{١٨٠}}°: {{(س + ٢٠) + ٢س + (س + ٤٠) = ١٨٠}}', 'نجمع: {{٤س + ٦٠ = ١٨٠}}', '{{٤س = ١٢٠}} يبقى {{س = ٣٠}}', 'نتأكد: الزوايا {{٥٠}}° و{{٦٠}}° و{{٧٠}}° ومجموعهم {{١٨٠}} ✅']
      },
      {
        t: 'مثال ٤: متساوي الساقين',
        html: 'مثلث متساوي الساقين قياس زاوية رأسه {{٤٠}}°، أوجدي قياس كل زاوية من زاويتي القاعدة.',
        fig: G.tri({ A: [170, 44], B: [70, 206], C: [270, 206], v: { A: deg(40), B: '؟', C: '؟' }, hi: ['A'], alt: 'مثلث متساوي الساقين زاوية رأسه ٤٠' }),
        steps: ['{{١٨٠ − ٤٠ = ١٤٠}}°', 'زاويتا القاعدة متساويتان، يبقى {{١٤٠ ÷ ٢ = ٧٠}}°', 'كل زاوية من زاويتي القاعدة {{٧٠}}°']
      }
    ];
    ex.forEach((e, i) => {
      const s = document.createElement('section'); s.className = 'card'; c.appendChild(s);
      s.innerHTML = '<h3>' + fmt(e.t) + '</h3><p>' + fmt(e.html) + '</p>';
      const d = document.createElement('div'); d.className = 's5box'; d.innerHTML = e.fig; s.appendChild(d);
      const ol = document.createElement('ol'); ol.className = 'stps'; s.appendChild(ol);
      const b = document.createElement('button'); b.className = 'btn sm2'; b.textContent = 'وريني الحل 👀'; s.appendChild(b);
      b.onclick = () => { ol.innerHTML = e.steps.map(t => '<li>' + fmt(t) + '</li>').join(''); b.hidden = true; };
    });
  };

  /* ---------- النشاطين ---------- */
  PG.a1 = (c, x) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.gap(s, {}); };
  PG.a2 = (c, x) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.out(s, {}); };

  /* ---------- التدريب ---------- */
  function practicePage(c, x, lv) {
    const qs = setOf(lv), key = 'pr' + lv;
    const i = Math.min(x.P.pi[key] || 0, qs.length - 1);
    const names = { 1: 'الأول: لسه بتعلم 🌱', 2: 'الثاني: بدأت أفهم ✏️', 3: 'الثالث: أقدر أحل لوحدي 🧠' };
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>المستوى ' + names[lv] + '</h3>';
    c.appendChild(head);
    const q = qs[i];
    if (q.fig) { const d = document.createElement('div'); d.className = 's5box'; d.innerHTML = q.fig; head.appendChild(d); }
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
    const items = shuf(Q.length, 's53q' + att).map(idx => {
      const q = Q[idx], oOrder = shuf(q.o.length, 's53o' + q.id + '_' + att);
      return { id: q.id, q: q, o: oOrder.map(j => q.o[j]), c: oOrder.indexOf(q.c) };
    });
    items.forEach((it, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<small>السؤال ' + dig(i + 1) + ' · درجة واحدة</small>';
      c.appendChild(s);
      if (it.q.fig) { const d = document.createElement('div'); d.className = 's5box'; d.innerHTML = it.q.fig; s.appendChild(d); }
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
    s1.innerHTML = fmt('<h3>القواعد في جدول واحد 🎀</h3>');
    const t = document.createElement('table'); t.className = 'tbl sumtbl'; s1.appendChild(t);
    t.innerHTML = fmt('<thead><tr><th>القاعدة</th><th>النتيجة</th></tr></thead><tbody>' +
      '<tr><td>مجموع الزوايا الداخلية للمثلث</td><td>{{١٨٠}}°</td></tr>' +
      '<tr><td>الزاوية المجهولة</td><td>{{١٨٠ − (المعلومتين)}}</td></tr>' +
      '<tr><td>الزاوية الخارجية</td><td>مجموع البعيدتين عنها</td></tr>' +
      '<tr><td>الخارجية + الداخلية المجاورة</td><td>{{١٨٠}}°</td></tr></tbody>');
    const s2 = document.createElement('section'); s2.className = 'card'; c.appendChild(s2);
    s2.innerHTML = fmt('<h3>تذكّر 🎀</h3><ul class="sumq">' +
      '<li><span>مجموع زوايا المثلث</span><b>{{١٨٠}}°</b></li>' +
      '<li><span>الزاوية المجهولة</span><b>{{١٨٠}} ناقص المعلومتين</b></li>' +
      '<li><span>الزاوية الخارجية</span><b>مجموع البعيدتين</b></li>' +
      '<li><span>الخارجية والمجاورة</span><b>مجموعهم {{١٨٠}}°</b></li>' +
      '<li><span>زاويتا القاعدة في متساوي الساقين</span><b>متساويتان</b></li></ul>');
    const s3 = document.createElement('section'); s3.className = 'card pink'; c.appendChild(s3);
    s3.innerHTML = fmt('<h3>خلي بالك من الأخطاء دي 💗</h3><ol class="stps">' +
      '<li>الزاوية الخارجية <b>مش</b> تساوي الداخلية المجاورة؛ مجموعهم {{١٨٠}}° بس.</li>' +
      '<li>في المثلث المتساوي الساقين زاويتا <b>القاعدة</b> هما المتساويتان، مش زاوية الرأس.</li>' +
      '<li>لما تكون الزاوية منفرجة (أكبر من {{٩٠}}°)، الباقي بتبقى صغيرة، فاتأكدي إن المجموع {{١٨٠}}° بالظبط.</li>' +
      '<li>في المسألة الجبرية اجمعي الحدود المتشابهة الأول، وبعدين اقسمي على معامل {{س}}.</li></ol>');
    s3.insertAdjacentHTML('beforeend', '<p>' + fmt('ولو حبيتي تراجعي: مجموع الزوايا {{١٨٠}}°، والخارجية = مجموع البعيدتين، والخارجية مع المجاورة {{١٨٠}}°.') + '</p>');
  };
})();
          
