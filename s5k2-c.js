/* 🌸 مهارة «الزوايا الناتجة عن مستقيمين متوازيين وقاطع» (s5k2):
   الأمثلة المحلولة + النشاطين + التدريب على ٣ مستويات + الاختبار + الملخص. */
(function () {
  const { dig, fmt } = FR;
  const G = window.S52G, deg = G.deg;
  const PG = S52P.pg, ID = S52P.SKILL_ID;
  const B = window.S52;
  const W = window.LQ.wd52;
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };
  const setOf = lv => B.practice.filter(q => q.lv === lv);

  const css = document.createElement('style');
  css.textContent = `.sumq{list-style:none;padding:0;margin:0}
.sumq li{display:flex;justify-content:space-between;gap:10px;border-bottom:1px dashed var(--s);padding:8px 2px}
.sumq li b{color:var(--deep)}
.sumtbl{table-layout:fixed;width:100%;font-size:.88rem}
.sumtbl th:nth-child(1),.sumtbl td:nth-child(1){width:34%}
.sumtbl th:nth-child(2),.sumtbl td:nth-child(2){width:34%}
.sumtbl th:nth-child(3),.sumtbl td:nth-child(3){width:32%}
.sumtbl th,.sumtbl td{padding:8px 3px;line-height:1.5;vertical-align:middle}`;
  document.head.appendChild(css);

  /* ---------- الأمثلة المحلولة ---------- */
  PG.ex = function (c, x) {
    const ex = [
      {
        t: 'مثال ١: زاويتان متناظرتان',
        html: 'إذا كان قياس إحدى الزاويتين المتناظرتين {{٧٠}}°، فما قياس الزاوية الأخرى؟',
        fig: G.par({ hi: [1, 5], v: { 1: deg(70), 5: '؟' }, alt: 'زاويتان متناظرتان إحداهما ٧٠ درجة' }),
        steps: ['المتناظرتان متساويتان في القياس', 'يبقى قياس الزاوية الأخرى = {{٧٠}}°']
      },
      {
        t: 'مثال ٢: زاويتان متبادلتان داخليًا',
        html: 'إذا كان قياس زاوية متبادلة داخليًا {{١٢٠}}°، فما قياس الزاوية الأخرى؟',
        fig: G.par({ hi: [3, 5], v: { 3: deg(120), 5: '؟' }, alt: 'زاويتان متبادلتان داخليًا إحداهما ١٢٠ درجة' }),
        steps: ['المتبادلتان داخليًا متساويتان', 'يبقى قياس الزاوية الأخرى = {{١٢٠}}°']
      },
      {
        t: 'مثال ٣: زاويتان متحالفتان داخليًا',
        html: 'إذا كان قياس إحدى الزاويتين المتحالفتين داخليًا {{٦٥}}°، فأوجد قياس الزاوية الأخرى.',
        fig: G.par({ hi: [3, 6], v: { 3: deg(65), 6: '؟' }, alt: 'زاويتان متحالفتان داخليًا إحداهما ٦٥ درجة' }),
        steps: ['مجموع الزاويتين المتحالفتين داخليًا = {{١٨٠}}°', '{{١٨٠ − ٦٥ = ١١٥}}°', 'يبقى الزاوية الأخرى {{١١٥}}°']
      },
      {
        t: 'مثال ٤: متحالفتان داخليًا بمقدار جبري',
        html: 'زاويتان متحالفتان داخليًا، قياس الأولى {{(٣س + ٢٠)°}} وقياس التانية {{(٢س + ٣٥)°}}. أوجدي قيمة {{س}}.',
        fig: G.par({ hi: [3, 6], v: { 3: '(٣س + ٢٠)°', 6: '(٢س + ٣٥)°' }, pos: { 3: [252, 102], 6: [252, 154] }, alt: 'زاويتان متحالفتان داخليًا بمقدارين جبريين' }),
        steps: ['المتحالفتان داخليًا مجموعهما {{١٨٠}}°: {{٣س + ٢٠ + ٢س + ٣٥ = ١٨٠}}', 'نجمع: {{٥س + ٥٥ = ١٨٠}}', '{{٥س = ١٢٥}} يبقى {{س = ٢٥}}', 'نتأكد: {{٣ × ٢٥ + ٢٠ = ٩٥}} و{{٢ × ٢٥ + ٣٥ = ٨٥}} ومجموعهم {{١٨٠}} ✅']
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
  PG.a1 = (c, x) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.kind(s, {}); };
  PG.a2 = (c, x) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.rel(s, {}); };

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
    const items = shuf(Q.length, 's52q' + att).map(idx => {
      const q = Q[idx], oOrder = shuf(q.o.length, 's52o' + q.id + '_' + att);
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
    s1.innerHTML = fmt('<h3>العلاقات الخمسة في جدول واحد 🎀</h3>');
    const t = document.createElement('table'); t.className = 'tbl sumtbl'; s1.appendChild(t);
    t.innerHTML = fmt('<thead><tr><th>الزوج</th><th>مكانه</th><th>العلاقة</th></tr></thead><tbody>' +
      '<tr><td>متناظرتان</td><td>نفس الموضع</td><td>متساويتان</td></tr>' +
      '<tr><td>متبادلتان داخليًا</td><td>جوّه، على جهتين</td><td>متساويتان</td></tr>' +
      '<tr><td>متبادلتان خارجيًا</td><td>برّه، على جهتين</td><td>متساويتان</td></tr>' +
      '<tr><td>متحالفتان داخليًا</td><td>جوّه، على نفس الجهة</td><td>مجموعهم {{١٨٠}}°</td></tr>' +
      '<tr><td>متحالفتان خارجيًا</td><td>برّه، على نفس الجهة</td><td>مجموعهم {{١٨٠}}°</td></tr></tbody>');
    const s2 = document.createElement('section'); s2.className = 'card'; c.appendChild(s2);
    s2.innerHTML = fmt('<h3>تذكّر 🎀</h3><ul class="sumq">' +
      '<li><span>الزوايا المتناظرة</span><b>متساوية</b></li>' +
      '<li><span>المتبادلة داخليًا</span><b>متساوية</b></li>' +
      '<li><span>المتبادلة خارجيًا</span><b>متساوية</b></li>' +
      '<li><span>المتحالفة داخليًا</span><b>مجموعها {{١٨٠}}°</b></li>' +
      '<li><span>المتحالفة خارجيًا</span><b>مجموعها {{١٨٠}}°</b></li></ul>');
    const s3 = document.createElement('section'); s3.className = 'card pink'; c.appendChild(s3);
    s3.innerHTML = fmt('<h3>خلي بالك من الأخطاء دي 💗</h3><ol class="stps">' +
      '<li>المتحالفة داخليًا مجموعها {{١٨٠}}° مش متساوية — التساوي للمتبادلة والمتناظرة بس.</li>' +
      '<li>المتبادلة داخليًا جوّه وعلى جهتين مختلفتين، والمتحالفة داخليًا جوّه وعلى نفس الجهة.</li>' +
      '<li>الخارجية برّه المستقيمين المتوازيين (فوق الأول وتحت التاني)، والداخلية بينهم.</li>' +
      '<li>كل العلاقات دي بتشتغل بس لما المستقيمين <b>متوازيين</b>. لو مش متوازيين مفيش تساوي ولا مجموع {{١٨٠}}°.</li></ol>');
    s3.insertAdjacentHTML('beforeend', '<p>' + fmt('ولو حبيتي تراجعي تاني: المتناظرة والمتبادلة (داخليًا وخارجيًا) متساويين، والمتحالفة (داخليًا وخارجيًا) مجموعها {{١٨٠}}°.') + '</p>');
  };
})();
      
