/* 🌸 مهارة «عناصر المثلث» (s5k5):
   الأمثلة المحلولة + النشاطين + التدريب على ٣ مستويات + الاختبار + الملخص. */
(function () {
  const { dig, fmt } = FR;
  const G = window.S55G;
  const PG = S55P.pg, ID = S55P.SKILL_ID;
  const B = window.S55;
  const W = window.LQ.wd55;
  const NM = { A: 'أ', B: 'ب', C: 'ج' };
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };
  const setOf = lv => B.practice.filter(q => q.lv === lv);

  const css = document.createElement('style');
  css.textContent = `.sumq{list-style:none;padding:0;margin:0}
.sumq li{display:flex;justify-content:space-between;gap:10px;border-bottom:1px dashed var(--s);padding:8px 2px}
.sumq li b{color:var(--deep)}
.sumtbl{table-layout:fixed;width:100%;font-size:.88rem}
.sumtbl th:nth-child(1),.sumtbl td:nth-child(1){width:38%}
.sumtbl th:nth-child(2),.sumtbl td:nth-child(2){width:62%}
.sumtbl th,.sumtbl td{padding:8px 3px;line-height:1.5;vertical-align:middle}`;
  document.head.appendChild(css);

  /* ---------- الأمثلة المحلولة ---------- */
  PG.ex = function (c, x) {
    const ex = [
      {
        t: 'مثال ١: منتصف الضلع',
        html: 'في مثلث أ ب ج، إذا كان د منتصف الضلع ب ج، ووصلنا الرأس أ بالنقطة د، فما اسم القطعة أ د؟',
        fig: G.med({ nm: NM, alt: 'مثلث أ ب ج والنقطة د منتصف ب ج والقطعة أ د' }),
        steps: ['د منتصف ب ج، يبقى ب د = د ج', 'القطعة أ د بتوصل الرأس أ بمنتصف الضلع المقابل (ب ج)', 'يبقى أ د {{متوسط}} في المثلث']
      },
      {
        t: 'مثال ٢: قطعة عمودية',
        html: 'في مثلث، رُسمت قطعة مستقيمة من أحد الرؤوس عموديًا على الضلع المقابل، فما اسم هذه القطعة؟',
        fig: G.alt({ nm: NM, alt: 'مثلث فيه قطعة عمودية من الرأس على الضلع المقابل' }),
        steps: ['القطعة بتبدأ من رأس وعمودية على الضلع المقابل', 'وفيها زاوية قائمة عند الضلع', 'يبقى القطعة دي {{ارتفاع}} المثلث']
      },
      {
        t: 'مثال ٣: عمودي وبيمر بالمنتصف',
        html: 'في مثلث أ ب ج، مر مستقيم بالنقطة م (منتصف ب ج) وعمودي على ب ج. ما اسم هذا المستقيم؟ وإيه أهم خاصية فيه؟',
        fig: G.pbis({ nm: NM, alt: 'مثلث والعمود المنصف للضلع ب ج' }),
        steps: ['المستقيم بيمر بمنتصف ب ج (النقطة م)', 'وهو عمودي على ب ج', 'يبقى اسمه {{العمود المنصف}} للضلع ب ج', 'وأي نقطة عليه بتكون متساوية البعد عن ب و ج']
      }
    ];
    ex.forEach((e, i) => {
      const s = document.createElement('section'); s.className = 'card'; c.appendChild(s);
      s.innerHTML = '<h3>' + fmt(e.t) + '</h3><p>' + fmt(e.html) + '</p>';
      const d = document.createElement('div'); d.className = 's55box'; d.innerHTML = e.fig; s.appendChild(d);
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
    if (q.fig) { const d = document.createElement('div'); d.className = 's55box'; d.innerHTML = q.fig; head.appendChild(d); }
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
    const items = shuf(Q.length, 's55q' + att).map(idx => {
      const q = Q[idx], oOrder = shuf(q.o.length, 's55o' + q.id + '_' + att);
      return { id: q.id, q: q, o: oOrder.map(j => q.o[j]), c: oOrder.indexOf(q.c) };
    });
    items.forEach((it, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<small>السؤال ' + dig(i + 1) + ' · درجة واحدة</small>';
      c.appendChild(s);
      if (it.q.fig) { const d = document.createElement('div'); d.className = 's55box'; d.innerHTML = it.q.fig; s.appendChild(d); }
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
    s1.innerHTML = fmt('<h3>العناصر الأربعة في جدول واحد 🎀</h3>');
    const t = document.createElement('table'); t.className = 'tbl sumtbl'; s1.appendChild(t);
    t.innerHTML = fmt('<thead><tr><th>القطعة</th><th>أهم خاصية</th></tr></thead><tbody>' +
      '<tr><td>المتوسط</td><td>من الرأس لمنتصف الضلع المقابل، ويقسمه لجزأين متساويين</td></tr>' +
      '<tr><td>الارتفاع</td><td>عمودي على الضلع المقابل أو امتداده</td></tr>' +
      '<tr><td>منصف الزاوية</td><td>يقسم الزاوية إلى زاويتين متساويتين</td></tr>' +
      '<tr><td>العمود المنصف</td><td>عمودي على الضلع وبيمر بمنتصفه، وأي نقطة عليه متساوية البعد عن طرفيه</td></tr></tbody>');
    const s2 = document.createElement('section'); s2.className = 'card'; c.appendChild(s2);
    s2.innerHTML = fmt('<h3>تذكّر 🎀</h3><ul class="sumq">' +
      '<li><span>المتوسط</span><b>من الرأس لمنتصف الضلع المقابل</b></li>' +
      '<li><span>الارتفاع</span><b>عمودي على الضلع المقابل أو امتداده</b></li>' +
      '<li><span>منصف الزاوية</span><b>يقسمها إلى زاويتين متساويتين</b></li>' +
      '<li><span>العمود المنصف</span><b>بيمر بالمنتصف ويكون عموديًا على الضلع</b></li>' +
      '<li><span>مركز الثقل</span><b>تقاطع المتوسطات</b></li>' +
      '<li><span>مركز الارتفاعات</span><b>تقاطع الارتفاعات</b></li>' +
      '<li><span>مركز الدائرة الداخلية</span><b>تقاطع منصفات الزوايا</b></li>' +
      '<li><span>مركز الدائرة الخارجية</span><b>تقاطع الأعمدة المنصفة</b></li></ul>');
    const s3 = document.createElement('section'); s3.className = 'card pink'; c.appendChild(s3);
    s3.innerHTML = fmt('<h3>خلي بالك من الأخطاء دي 💗</h3><ol class="stps">' +
      '<li>المتوسط <b>مش</b> لازم يكون عمودي على الضلع المقابل؛ هو بس بيوصل الرأس بالمنتصف.</li>' +
      '<li>الارتفاع ممكن يقع على <b>امتداد</b> الضلع لو المثلث منفرج، ومش شرط يقع جوه المثلث.</li>' +
      '<li>منصف الزاوية بيقسم <b>الزاوية</b>، والعمود المنصف بيقسم <b>الضلع</b>؛ دول حاجتين مختلفتين.</li>' +
      '<li>كل قطعة ليها نقطة تقاطع مختلفة: المتوسطات ← مركز الثقل، الارتفاعات ← مركز الارتفاعات، منصفات الزوايا ← مركز الدائرة الداخلية، الأعمدة المنصفة ← مركز الدائرة الخارجية.</li></ol>');
    s3.insertAdjacentHTML('beforeend', '<p>' + fmt('ولو حبيتي تراجعي: العناصر الأساسية (٣ رؤوس، ٣ أضلاع، ٣ زوايا)، والمتوسط والارتفاع ومنصف الزاوية والعمود المنصف، ونقطة تقاطع كل نوع.') + '</p>');
  };
})();
  
