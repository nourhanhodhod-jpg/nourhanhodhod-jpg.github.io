/* 🌸 مهارة «قراءة ورسم التمثيلات البيانية» (s4k6):
   الأمثلة المحلولة + التدريب بالمستويات الأربعة + الاختبار + الملخص والأخطاء الشائعة. */
(function () {
  const { dig, fmt } = FR;
  const D6 = window.D6;
  const PG = S46P.pg, ID = S46P.SKILL_ID;
  const B = window.S46;
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };
  const setOf = lv => B.practice.filter(q => q.lv === lv);
  const draw = (box, o, gc) => { if (!o) return; box.appendChild(gc === 'bar' ? D6.barC(o) : gc === 'line' ? D6.lineC(o) : D6.plot(o)); };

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
    const list = B.examples.filter(e => !lv || e.lv === lv);
    list.forEach((e, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<h3>' + fmt(e.t) + '</h3>' +
        (e.tip ? '<p>' + fmt(e.tip) + '</p>' : '') +
        '<div class="rule">📌 النوع: ' + fmt(e.kind) + '</div>';
      if (e.tbl) s.insertAdjacentHTML('beforeend', D6.tbl(e.tbl));
      draw(s, e.g, e.gc);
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
      1: 'الأول: قراءة الإحداثيات 🌱',
      2: 'الثاني: رسم النقاط والجدول ✏️',
      3: 'الثالث: قراءة الرسوم 📈',
      4: 'الرابع: فهم وتطبيق 🧠'
    };
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>المستوى ' + names[lv] + '</h3>';
    c.appendChild(head);
    const q = qs[i];
    if (q.tbl) head.insertAdjacentHTML('beforeend', D6.tbl(q.tbl));
    if (q.g) draw(head, q.g, q.gc);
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
    const Q = B.quiz, TOT = Q.length, PASS = Math.round(TOT * 0.7);
    const att = x.P.qzAtt || 0;
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>اختبار المهارة 🧠</h3><p>' + dig(TOT) + ' أسئلة، كل سؤال درجة، والدرجة النهائية من ' + dig(TOT) + '، والنجاح من ' + dig(PASS) + '.</p>' +
      '<small>الأسئلة والاختيارات بتيجي بترتيب مختلف في كل محاولة.</small>';
    c.appendChild(head);

    const items = shuf(Q.length, 's46q' + att).map(idx => {
      const q = Q[idx], oOrder = shuf(q.o.length, 's46o' + q.id + '_' + att);
      return { id: q.id, q: q, o: oOrder.map(j => q.o[j]), c: oOrder.indexOf(q.c) };
    });

    items.forEach((it, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<small>السؤال ' + dig(i + 1) + ' · درجة واحدة</small>';
      c.appendChild(s);
      if (it.q.tbl) s.insertAdjacentHTML('beforeend', D6.tbl(it.q.tbl));
      if (it.q.g) draw(s, it.q.g, it.q.gc);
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
      [['التمثيل البياني', 'وسيلة لعرض البيانات بصريًا'],
        ['المحور السيني', 'أفقي، وبيتحرك يمين وشمال'],
        ['المحور الصادي', 'رأسي، وبيتحرك فوق وتحت'],
        ['ترتيب القراءة', 'السيني الأول ثم الصادي'],
        ['كل نقطة', 'بتمثل زوجًا مرتبًا'],
        ['الرسم من جدول', 'نختار تدريج مناسب الأول وبعدين نحدد النقاط'],
        ['الرسم الخطي', 'بيساعد على فهم التغير'],
        ['الرسم بالأعمدة', 'بيساعد على مقارنة البيانات'],
        ['خط أفقي', 'معناه ثبات قيمة ص'],
        ['خط رأسي', 'معناه ثبات قيمة س']]
        .map(r => '<li><b>' + fmt(r[0]) + '</b><span>' + fmt(r[1]) + '</span></li>').join('') + '</ul>';
    c.appendChild(s1);

    const s2 = document.createElement('section'); s2.className = 'card';
    s2.innerHTML = '<h3>نفس البيانات بأربع طرق 🔢</h3>' +
      '<p>الجدول:</p>' + D6.tbl({ head: ['س', 'ص'], rows: [[1, 2], [2, 4], [3, 6]] }) +
      '<p>الأزواج المرتبة: ' + D6.pairs([[1, 2], [2, 4], [3, 6]]) + '</p>' +
      '<p>النقاط على المستوى الإحداثي:</p>';
    draw(s2, { pts: [[1, 2], [2, 4], [3, 6]], xmin: -1, xmax: 5, ymin: -1, ymax: 8, alt: 'ثلاث نقاط من الجدول' });
    s2.insertAdjacentHTML('beforeend', '<p>ونفس البيانات كرسم خطي:</p>');
    draw(s2, { cats: ['١', '٢', '٣'], vals: [2, 4, 6], t: 'العلاقة بين س وص' }, 'line');
    c.appendChild(s2);

    const s3 = document.createElement('section'); s3.className = 'card';
    s3.innerHTML = '<h3>خلي بالك من الأخطاء دي ⚠️</h3><ol class="stps">' +
      ['عكس ترتيب الزوج المرتب وكتابة ص قبل س.',
        'الخلط بين المحور السيني والمحور الصادي.',
        'التحرك في الاتجاه الموجب بدل السالب عند رسم نقطة سالبة.',
        'اختيار تدريج غير مناسب للمحاور.',
        'وضع النقطة عند الإحداثي السيني فقط دون مراعاة الإحداثي الصادي.',
        'توصيل النقاط في كل الحالات حتى عندما لا يكون التوصيل مطلوبًا.',
        'قراءة قيمة النقطة من المحور الخطأ.']
        .map(t => '<li>' + fmt(t) + '</li>').join('') + '</ol>';
    c.appendChild(s3);

    const s4 = document.createElement('section'); s4.className = 'card pink';
    s4.innerHTML = '<p>🎀 لو حاسة إن محتاجة تدريب على قراءة الرسوم، ارجعي للتدريب وجرّبي مستوى تاني.</p>';
    const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'رجوع للتدريب ⬅️';
    b.onclick = () => x.go('pr1');
    s4.appendChild(b);
    c.appendChild(s4);
  };
})();
                                                                                                                                                                                                                                                                                                      
