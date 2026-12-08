/* 🌸 مهارة «تحديد إشارات المقادير الجبرية» (s4k7):
   الأمثلة المحلولة + التدريب بالمستويات الأربعة + الاختبار + الملخص والأخطاء الشائعة. */
(function () {
  const { dig, fmt } = FR;
  const S7 = window.S7, nl = S7.nl;
  const PG = S47P.pg, ID = S47P.SKILL_ID;
  const B = window.S47;
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };
  const setOf = lv => B.practice.filter(q => q.lv === lv);

  const css = document.createElement('style');
  css.textContent = `.sumq{list-style:none;padding:0;margin:0}
.sumq li{display:flex;justify-content:space-between;gap:10px;border-bottom:1px dashed var(--s);padding:8px 2px}
.sumq li b{color:var(--deep)}`;
  document.head.appendChild(css);

  /* ---------- الأمثلة المحلولة ---------- */
  PG.ex = function (c, x) {
    const box = document.createElement('div'); c.appendChild(box);
    const lv = x.P.ex.lv || 0;
    const nav = document.createElement('div');
    nav.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:10px 0';
    ['الكل', 'سهل', 'متوسط', 'متقدم'].forEach((t, i) => {
      const b = document.createElement('button'); b.className = 'opt' + (lv === i ? ' ok' : ''); b.type = 'button'; b.textContent = t;
      b.style.cssText = 'width:auto;flex:0 0 auto;margin:0;min-height:42px;padding:4px 16px;font-size:.95rem;border-radius:20px';
      b.onclick = () => { x.P.ex.lv = i; x.save(); PG.ex(c, x); };
      nav.appendChild(b);
    });
    box.appendChild(nav);
    B.examples.filter(e => !lv || e.lv === lv).forEach((e, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<h3>' + fmt(e.t) + '</h3><div class="rule">📌 النوع: ' + fmt(e.kind) + '</div>';
      if (e.line) s.appendChild(S7.line(e.line));
      if (e.tbl) s.appendChild(S7.tbl(e.tbl));
      const ol = document.createElement('ol'); ol.className = 'stps'; s.appendChild(ol);
      const btn = document.createElement('button'); btn.className = 'btn sm2'; btn.textContent = 'الخطوة التالية ⬇️'; s.appendChild(btn);
      const key = 'ex' + i; let k = x.P.ex[key] || 0;
      const paint = () => { ol.innerHTML = e.steps.slice(0, k).map(t => '<li>' + fmt(t) + '</li>').join(''); btn.hidden = k >= e.steps.length; };
      btn.onclick = () => { k = Math.min(k + 1, e.steps.length); x.P.ex[key] = k; x.save(); paint(); };
      paint();
      box.appendChild(s);
    });
  };

  /* ---------- التدريب ---------- */
  function practicePage(c, x, lv) {
    const qs = setOf(lv), key = 'pr' + lv;
    const i = Math.min(x.P.pi[key] || 0, qs.length - 1);
    const names = {
      1: 'الأول: إشارة عامل واحد 🌱',
      2: 'الثاني: حاصل ضرب عاملين ✏️',
      3: 'الثالث: جداول الإشارات والفترات 📊',
      4: 'الرابع: العوامل المكررة والإشارات المركبة 🧠'
    };
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>المستوى ' + names[lv] + '</h3>';
    c.appendChild(head);
    const q = qs[i];
    if (q.line) head.appendChild(S7.line(q.line));
    if (q.tbl) head.appendChild(S7.tbl(q.tbl));
    x.ask(c, Object.assign({}, q, { id: key + '_' + q.id }), { head: 'سؤال ' + dig(i + 1) + ' من ' + dig(qs.length) });
    const nav = document.createElement('div'); nav.className = 's1nav';
    const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'السؤال اللي بعده ⬅️';
    b.onclick = () => { x.P.pi[key] = i + 1 >= qs.length ? 0 : i + 1; x.save(); PG[key](c, x); };
    nav.appendChild(b); c.appendChild(nav);
  }
  PG.pr1 = (c, x) => practicePage(c, x, 1);
  PG.pr2 = (c, x) => practicePage(c, x, 2);
  PG.pr3 = (c, x) => practicePage(c, x, 3);
  PG.pr4 = (c, x) => practicePage(c, x, 4);

  /* ---------- الاختبار النهائي ---------- */
  PG.quiz = function (c, x) {
    const Q = B.quiz, TOT = Q.length, PASS = 7;
    const att = x.P.qzAtt || 0;
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>اختبار المهارة 🧠</h3><p>' + dig(TOT) + ' أسئلة، كل سؤال درجة، والدرجة النهائية من ' + dig(TOT) + '، والنجاح من ' + dig(PASS) + '.</p>' +
      '<small>الأسئلة والاختيارات بتيجي بترتيب مختلف في كل محاولة.</small>';
    c.appendChild(head);

    const items = shuf(Q.length, 's47q' + att).map(idx => {
      const q = Q[idx], oOrder = shuf(q.o.length, 's47o' + q.id + '_' + att);
      return { id: q.id, q: q, o: oOrder.map(j => q.o[j]), c: oOrder.indexOf(q.c) };
    });

    items.forEach((it, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<small>السؤال ' + dig(i + 1) + ' · درجة واحدة</small>';
      c.appendChild(s);
      if (it.q.line) s.appendChild(S7.line(it.q.line));
      if (it.q.tbl) s.appendChild(S7.tbl(it.q.tbl));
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
    const s1 = document.createElement('section'); s1.className = 'card pink';
    s1.innerHTML = '<h3>بطاقة مراجعة سريعة 🎀</h3><ul class="sumq">' +
      [['المقدار الموجب', 'قيمته أكبر من الصفر'],
        ['المقدار السالب', 'قيمته أصغر من الصفر'],
        ['المقدار يساوي صفرًا', 'لما أحد عوامله يساوي صفرًا'],
        ['عددين نفس الإشارة', 'حاصل ضربهم موجب'],
        ['عددين مختلفي الإشارة', 'حاصل ضربهم سالب'],
        ['عدد العوامل السالبة زوجي', 'حاصل الضرب موجب'],
        ['عدد العوامل السالبة فردي', 'حاصل الضرب سالب'],
        ['عامل مكرر بأس زوجي', 'ما بيغيرش الإشارة عند جذره'],
        ['عامل مكرر بأس فردي', 'بيغير الإشارة عند جذره'],
        ['الترتيب الصح', 'الجذور الأول، بعدين الفترات، بعدين الإشارات']]
        .map(r => '<li><b>' + fmt(r[0]) + '</b><span>' + fmt(r[1]) + '</span></li>').join('') + '</ul>';
    c.appendChild(s1);

    const s2 = document.createElement('section'); s2.className = 'card';
    s2.innerHTML = '<h3>شكل الحل كامل مرة واحدة 🔢</h3><p>' + fmt('المقدار {{(س - ٢)(س + ٣)}}: الجذور {{-٣}} و{{٢}}، وتلات فترات.') + '</p>';
    s2.appendChild(S7.line({ roots: [-3, 2], signs: ['+', '-', '+'], labels: ['س < ' + nl(-3), nl(-3) + ' < س < ' + nl(2), 'س > ' + nl(2)] }));
    s2.appendChild(S7.tbl({
      first: 'الفترة', heads: ['س < ' + nl(-3), nl(-3) + ' < س < ' + nl(2), 'س > ' + nl(2)],
      rows: [{ f: 'س − ٢', s: ['-', '-', '+'] }, { f: 'س + ٣', s: ['-', '+', '+'] }],
      prod: ['+', '-', '+']
    }));
    s2.insertAdjacentHTML('beforeend', '<p>' + fmt('يعني المقدار موجب خارج الجذرين، وسالب بينهم، وصفر عند {{-٣}} و{{٢}}.') + '</p>');
    c.appendChild(s2);

    const s3 = document.createElement('section'); s3.className = 'card';
    s3.innerHTML = '<h3>خلي بالك من الأخطاء دي ⚠️</h3><ol class="stps">' +
      ['نسيان إن حاصل ضرب عددين سالبين موجب.',
        'الاعتقاد إن وجود عامل سالب واحد بيخلي المقدار سالب دايماً، من غير ما تبصي على باقي العوامل.',
        'عدم ترتيب الجذور من الأصغر إلى الأكبر على خط الأعداد.',
        'نسيان إن المقدار بيساوي صفر عند أي قيمة بتخلي أحد عوامله صفر.',
        'الاعتقاد إن الإشارة بتتغير عند كل جذر، حتى لو العامل مكرر بأس زوجي.',
        'الخلط بين إشارة العامل وإشارة حاصل ضرب العوامل.',
        'إهمال الإشارة السالبة الموجودة بره حاصل الضرب.']
        .map(t => '<li>' + fmt(t) + '</li>').join('') + '</ol>';
    c.appendChild(s3);

    const s4 = document.createElement('section'); s4.className = 'card';
    s4.innerHTML = '<h3>حدود المهارة 📌</h3><p>المهارة دي بتقتصر على تحديد إشارات المقادير المكوّنة من عوامل خطية وعوامل مكررة، باستخدام خط الأعداد وجداول الإشارات. حل المتباينات وتحليل المقادير لمتعددات الحدود مهارات مستقلة.</p>';
    c.appendChild(s4);

    const s5 = document.createElement('section'); s5.className = 'card pink';
    s5.innerHTML = '<p>🎀 لو حاسة إنك محتاجة تدريب زيادة، ارجعي للتدريب وجرّبي مستوى تاني.</p>';
    const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'رجوع للتدريب ⬅️';
    b.onclick = () => x.go('pr1');
    s5.appendChild(b);
    c.appendChild(s5);
  };
})();
        
