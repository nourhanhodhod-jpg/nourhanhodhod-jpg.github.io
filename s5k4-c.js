/* 🌸 مهارة «أنواع المثلثات وخواصها» (s5k4):
   الأمثلة المحلولة + النشاطين + التدريب على ٣ مستويات + الاختبار + الملخص. */
(function () {
  const { dig, fmt } = FR;
  const G = window.S54G, deg = G.deg;
  const PG = S54P.pg, ID = S54P.SKILL_ID;
  const B = window.S54;
  const W = window.LQ.wd54;
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };
  const setOf = lv => B.practice.filter(q => q.lv === lv);

  const css = document.createElement('style');
  css.textContent = `.sumq{list-style:none;padding:0;margin:0}
.sumq li{display:flex;justify-content:space-between;gap:10px;border-bottom:1px dashed var(--s);padding:8px 2px}
.sumq li b{color:var(--deep)}
.sumtbl{table-layout:fixed;width:100%;font-size:.88rem}
.sumtbl th:nth-child(1),.sumtbl td:nth-child(1){width:42%}
.sumtbl th:nth-child(2),.sumtbl td:nth-child(2){width:58%}
.sumtbl th,.sumtbl td{padding:8px 3px;line-height:1.5;vertical-align:middle}`;
  document.head.appendChild(css);

  /* ---------- الأمثلة المحلولة ---------- */
  PG.ex = function (c, x) {
    const ex = [
      {
        t: 'مثال ١: زاويتا القاعدة',
        html: 'مثلث متساوي الساقين قياس زاوية رأسه {{٤٠}}°، أوجدي قياس زاويتي القاعدة.',
        fig: G.tri({ A: [170, 44], B: [70, 206], C: [270, 206], v: { A: deg(40), B: '؟', C: '؟' }, hi: ['A'], alt: 'مثلث متساوي الساقين زاوية رأسه ٤٠' }),
        steps: ['مجموع زوايا المثلث = {{١٨٠}}°', 'مجموع زاويتي القاعدة = {{١٨٠ − ٤٠ = ١٤٠}}°', 'زاويتا القاعدة متساويتان، يبقى كل واحدة {{١٤٠ ÷ ٢ = ٧٠}}°']
      },
      {
        t: 'مثال ٢: تحديد النوع من الأطوال',
        html: 'مثلث أطوال أضلاعه {{٥}} سم و{{٥}} سم و{{٨}} سم. حددي نوعه حسب أطوال أضلاعه.',
        fig: G.tri({ A: [170, 44], B: [70, 206], C: [270, 206], sd: { AB: '٥ سم', BC: '٨ سم', CA: '٥ سم' }, eq: ['AB', 'CA'], alt: 'مثلث ضلعان ٥ سم والقاعدة ٨ سم' }),
        steps: ['بصّي على الأطوال: {{٥}} سم و{{٥}} سم و{{٨}} سم', 'فيه ضلعان متساويان في الطول', 'يبقى المثلث متساوي الساقين، مش متساوي الأضلاع لأن التالت مختلف']
      },
      {
        t: 'مثال ٣: متساوي الأضلاع ومحيطه',
        html: 'مثلث متساوي الأضلاع محيطه {{١٨}} سم. أوجدي طول ضلعه وقياس كل زاوية فيه.',
        fig: G.tri({ A: [170, 33], B: [70, 206], C: [270, 206], v: { A: '؟', B: '؟', C: '؟' }, eq: ['AB', 'BC', 'CA'], alt: 'مثلث متساوي الأضلاع محيطه ١٨ سم' }),
        steps: ['الأضلاع الثلاثة متساوية، يبقى طول الضلع = {{١٨ ÷ ٣ = ٦}} سم', 'الزوايا الثلاث متساوية ومجموعها {{١٨٠}}°', 'كل زاوية = {{١٨٠ ÷ ٣ = ٦٠}}°']
      }
    ];
    ex.forEach((e, i) => {
      const s = document.createElement('section'); s.className = 'card'; c.appendChild(s);
      s.innerHTML = '<h3>' + fmt(e.t) + '</h3><p>' + fmt(e.html) + '</p>';
      const d = document.createElement('div'); d.className = 's54box'; d.innerHTML = e.fig; s.appendChild(d);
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
    if (q.fig) { const d = document.createElement('div'); d.className = 's54box'; d.innerHTML = q.fig; head.appendChild(d); }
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
    const items = shuf(Q.length, 's54q' + att).map(idx => {
      const q = Q[idx], oOrder = shuf(q.o.length, 's54o' + q.id + '_' + att);
      return { id: q.id, q: q, o: oOrder.map(j => q.o[j]), c: oOrder.indexOf(q.c) };
    });
    items.forEach((it, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<small>السؤال ' + dig(i + 1) + ' · درجة واحدة</small>';
      c.appendChild(s);
      if (it.q.fig) { const d = document.createElement('div'); d.className = 's54box'; d.innerHTML = it.q.fig; s.appendChild(d); }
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
    s1.innerHTML = fmt('<h3>الأنواع في جدول واحد 🎀</h3>');
    const t = document.createElement('table'); t.className = 'tbl sumtbl'; s1.appendChild(t);
    t.innerHTML = fmt('<thead><tr><th>النوع</th><th>أهم خاصية</th></tr></thead><tbody>' +
      '<tr><td>متساوي الأضلاع</td><td>الأضلاع متساوية، وكل زاوية {{٦٠}}°</td></tr>' +
      '<tr><td>متساوي الساقين</td><td>ضلعان متساويان، وزاويتا القاعدة متساويتان</td></tr>' +
      '<tr><td>مختلف الأضلاع</td><td>الأضلاع والزوايا كلها مختلفة</td></tr>' +
      '<tr><td>حاد الزوايا</td><td>كل الزوايا أصغر من {{٩٠}}°</td></tr>' +
      '<tr><td>قائم الزاوية</td><td>زاوية {{٩٠}}°، والوتر أطول ضلع</td></tr>' +
      '<tr><td>منفرج الزاوية</td><td>زاوية واحدة أكبر من {{٩٠}}° وأصغر من {{١٨٠}}°</td></tr></tbody>');
    const s2 = document.createElement('section'); s2.className = 'card'; c.appendChild(s2);
    s2.innerHTML = fmt('<h3>تذكّر 🎀</h3><ul class="sumq">' +
      '<li><span>مجموع زوايا أي مثلث</span><b>{{١٨٠}}°</b></li>' +
      '<li><span>متساوي الأضلاع</span><b>كل زاوية {{٦٠}}°</b></li>' +
      '<li><span>متساوي الساقين</span><b>زاويتا القاعدة متساويتان</b></li>' +
      '<li><span>الوتر</span><b>مقابل الزاوية القائمة وأطول ضلع</b></li>' +
      '<li><span>أكبر زاوية</span><b>تقابل أطول ضلع</b></li>' +
      '<li><span>أصغر زاوية</span><b>تقابل أقصر ضلع</b></li>' +
      '<li><span>أي ضلعين</span><b>مجموعهم أكبر من الضلع الثالث</b></li></ul>');
    const s3 = document.createElement('section'); s3.className = 'card pink'; c.appendChild(s3);
    s3.innerHTML = fmt('<h3>خلي بالك من الأخطاء دي 💗</h3><ol class="stps">' +
      '<li>في متساوي الساقين، الضلعان المتساويان هما <b>الساقين</b>، والقاعدة هي الضلع المختلف.</li>' +
      '<li>متساوي الساقين <b>مش</b> معناه كل الأضلاع متساوية؛ ده متساوي الأضلاع بس.</li>' +
      '<li>المثلث القائم فيه زاوية قائمة <b>واحدة</b>؛ اتنين قائمتين مجموعهم {{١٨٠}}° ومش هيفضل حاجة للثالثة.</li>' +
      '<li>قبل ما تصنّفي، اتأكدي إن مجموع أي ضلعين أكبر من الضلع الثالث.</li></ol>');
    s3.insertAdjacentHTML('beforeend', '<p>' + fmt('ولو حبيتي تراجعي: الأنواع حسب الأضلاع (متساوي الأضلاع، متساوي الساقين، مختلف الأضلاع)، وحسب الزوايا (حاد، قائم، منفرج)، ومجموع الزوايا {{١٨٠}}° دايمًا.') + '</p>');
  };
})();
    
