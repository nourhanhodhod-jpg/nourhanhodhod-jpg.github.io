/* 🌸 مهارة «أنواع الزوايا والعلاقات بينها» (s5k1):
   الأمثلة المحلولة + النشاطين + التدريب على ٣ مستويات + الاختبار + الملخص. */
(function () {
  const { dig, fmt } = FR;
  const G = window.S5G, deg = G.deg;
  const PG = S51P.pg, ID = S51P.SKILL_ID;
  const B = window.S51;
  const W = window.LQ.wd51;
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };
  const setOf = lv => B.practice.filter(q => q.lv === lv);

  const css = document.createElement('style');
  css.textContent = `.sumq{list-style:none;padding:0;margin:0}
.sumq li{display:flex;justify-content:space-between;gap:10px;border-bottom:1px dashed var(--s);padding:8px 2px}
.sumq li b{color:var(--deep)}
.sumtbl{table-layout:fixed;width:100%;font-size:.9rem}
.sumtbl th:nth-child(1),.sumtbl td:nth-child(1){width:22%}
.sumtbl th:nth-child(2),.sumtbl td:nth-child(2){width:48%}
.sumtbl th:nth-child(3),.sumtbl td:nth-child(3){width:30%}
.sumtbl th,.sumtbl td{padding:8px 3px;line-height:1.5;vertical-align:middle}`;
  document.head.appendChild(css);

  /* ---------- الأمثلة المحلولة ---------- */
  PG.ex = function (c, x) {
    const ex = [
      {
        t: 'مثال ١: زاوية متتامة',
        html: 'قياس إحدى الزاويتين المتتامتين {{٣٥}}°، فما قياس الزاوية الأخرى؟',
        fig: G.compl({ a1: 35, a2: 55, l1: deg(35), l2: '؟', alt: 'زاويتان متتامتان إحداهما ٣٥ درجة' }),
        steps: ['المتتامتان مجموعهما {{٩٠}}°', '{{٩٠ − ٣٥ = ٥٥}}°', 'يبقى الزاوية التانية {{٥٥}}°']
      },
      {
        t: 'مثال ٢: زاوية متكاملة',
        html: 'قياس إحدى الزاويتين المتكاملتين {{١٢٠}}°، فما قياس الزاوية الأخرى؟',
        fig: G.suppl({ a1: 120, a2: 60, l1: deg(120), l2: '؟', alt: 'زاويتان متكاملتان إحداهما ١٢٠ درجة' }),
        steps: ['المتكاملتان مجموعهما {{١٨٠}}°', '{{١٨٠ − ١٢٠ = ٦٠}}°', 'يبقى الزاوية التانية {{٦٠}}°']
      },
      {
        t: 'مثال ٣: متقابلتان بالرأس بمقدار جبري',
        html: 'زاويتان متقابلتان بالرأس، قياس الأولى {{(٣س + ١٠)°}} وقياس التانية {{(٥س − ٢٠)°}}. أوجدي {{س}}.',
        fig: G.vert({ a: 42, l1: '(٣س + ١٠)°', l2: '(٥س − ٢٠)°', alt: 'زاويتان متقابلتان بالرأس بمقدارين جبريين' }),
        steps: ['المتقابلتان بالرأس متساويتان: {{٣س + ١٠ = ٥س − ٢٠}}', 'ننقل الحدود: {{١٠ + ٢٠ = ٥س − ٣س}}', '{{٣٠ = ٢س}} يبقى {{س = ١٥}}', 'نتأكد: {{٣ × ١٥ + ١٠ = ٥٥}} و{{٥ × ١٥ − ٢٠ = ٥٥}} ✅']
      },
      {
        t: 'مثال ٤: متتامتان وإحداهما ضعف التانية',
        html: 'زاويتان متتامتان، قياس الأولى ضعف قياس الثانية. أوجدي قياس كل منهما.',
        fig: G.compl({ a1: 30, a2: 60, l1: '٢س', l2: 'س', alt: 'زاويتان متتامتان الأولى ضعف الثانية' }),
        steps: ['نفرض التانية {{س}}، يبقى الأولى {{٢س}}', 'المجموع {{٩٠}}°: {{س + ٢س = ٩٠}}', '{{٣س = ٩٠}} يبقى {{س = ٣٠}}', 'يبقى القياسين {{٣٠}}° و{{٦٠}}°']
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
    const items = shuf(Q.length, 's51q' + att).map(idx => {
      const q = Q[idx], oOrder = shuf(q.o.length, 's51o' + q.id + '_' + att);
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
    s1.innerHTML = '<h3>الأنواع الأربعة في جدول واحد 🎀</h3>';
    const t = document.createElement('table'); t.className = 'tbl sumtbl'; s1.appendChild(t);
    t.innerHTML = fmt('<thead><tr><th>النوع</th><th>القياس</th><th>الشكل</th></tr></thead><tbody>' +
      '<tr><td>حادة</td><td>أكبر من {{٠}}°<br>وأصغر من {{٩٠}}°</td><td>ضيقة</td></tr>' +
      '<tr><td>قائمة</td><td>{{٩٠}}° بالظبط</td><td>مربع صغير</td></tr>' +
      '<tr><td>منفرجة</td><td>أكبر من {{٩٠}}°<br>وأصغر من {{١٨٠}}°</td><td>واسعة</td></tr>' +
      '<tr><td>مستقيمة</td><td>{{١٨٠}}° بالظبط</td><td>خط مستقيم</td></tr></tbody>');
    const s2 = document.createElement('section'); s2.className = 'card'; c.appendChild(s2);
    s2.innerHTML = fmt('<h3>العلاقات الأربعة 🔗</h3><ul class="sumq">' +
      '<li><span>المتقابلتان بالرأس</span><b>متساويتان</b></li>' +
      '<li><span>المتتامتان</span><b>مجموعهم {{٩٠}}°</b></li>' +
      '<li><span>المتكاملتان</span><b>مجموعهم {{١٨٠}}°</b></li>' +
      '<li><span>المتجاورة</span><b>رأس وضلع مشتركين</b></li></ul>');
    const s3 = document.createElement('section'); s3.className = 'card pink'; c.appendChild(s3);
    s3.innerHTML = fmt('<h3>خلي بالك من الأخطاء دي 💗</h3><ol class="stps">' +
      '<li>المتتامتين مجموعهم {{٩٠}}° مش {{١٨٠}}° — متتلغبطش بينهم وبين المتكاملتين.</li>' +
      '<li>التجاور مش معناه التساوي ولا إن المجموع {{١٨٠}}°؛ التجاور رأس وضلع مشتركين بس.</li>' +
      '<li>المتقابلتان بالرأس متساويتان، لكن المتجاورتين على خط مستقيم مجموعهم {{١٨٠}}° مش متساويتين بالضرورة.</li>' +
      '<li>الزاوية الحادة أصغر من {{٩٠}}°، والقائمة {{٩٠}}° بالظبط، فالقائمة مش حادة.</li></ol>');
    s3.insertAdjacentHTML('beforeend', '<p>' + fmt('ولو حبيتي تراجعي تاني: المتتامتين بيكمّلوا {{٩٠}}°، والمتكاملتين بيكمّلوا {{١٨٠}}°، والمتقابلتان بالرأس زي بعض بالظبط.') + '</p>');
  };
})();
                    
