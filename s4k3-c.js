/* 🌸 صفحات مهارة «المحاور والأرباع الأربعة» (s4k3):
   الأمثلة المحلولة برسوماتها + التدريب بالمستويات الأربعة + الاختبار + الملخص والأخطاء الشائعة. */
(function () {
  const { dig } = FR;
  const fmt0 = FR.fmt;
  const wrapOut = (s, fn) => String(s).split(/(\{\{[\s\S]*?\}\})/).map((p, i) => i % 2 ? p : fn(p)).join('');
  const fmt = s => fmt0(wrapOut(s, t => t.replace(/(?<!\{)(\(\s*[−-]?\s*[٠-٩سص]+\s*،\s*[−-]?\s*[٠-٩سص]+\s*\))/g, '{{$1}}')));
  const F = s => fmt(s);
  const PG = S43P.pg, ID = S43P.SKILL_ID;
  const B = window.S43, M = window.MP10;
  const setOf = lv => B.practice.filter(q => q.lv === lv);

  const css = document.createElement('style');
  css.textContent = `.figone{max-width:300px;margin:10px auto}
.figone svg{max-width:100%;height:auto}
table.t10{width:100%;border-collapse:collapse;margin-top:8px}
table.t10 th,table.t10 td{border:1px solid var(--s);padding:8px 6px;text-align:center}
table.t10 th{background:var(--s);color:var(--deep)}
.sumq{list-style:none;padding:0;margin:0}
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
      s.innerHTML = '<h3>' + F('مثال ' + dig(i + 1) + ': ' + e.t) + '</h3>' +
        (e.tip ? '<p>' + F(e.tip) + '</p>' : '') +
        '<div class="rule">📌 النوع: ' + e.kind + '</div>' +
        ((e.pts && e.pts.length) || e.shade ? '<div class="figone">' + M.plane({ n: e.n || 5, step: e.step || 1, grid: true, pts: e.pts || [], shade: e.shade, quadNames: e.quadNames }) + '</div>' : '');
      const ol = document.createElement('ol'); ol.className = 'stps'; s.appendChild(ol);
      const btn = document.createElement('button'); btn.className = 'btn sm2'; btn.textContent = 'الخطوة التالية ⬇️'; s.appendChild(btn);
      const key = 'ex' + i; let k = x.P.ex[key] || 0;
      const draw = () => { ol.innerHTML = e.steps.slice(0, k).map(t => '<li>' + F(t) + '</li>').join(''); btn.hidden = k >= e.steps.length; };
      btn.onclick = () => { k = Math.min(k + 1, e.steps.length); x.P.ex[key] = k; x.save(); draw(); };
      draw();
      box.appendChild(s);
    });
  };

  /* ---------- التدريب ---------- */
  function practicePage(c, x, lv) {
    const qs = setOf(lv), key = 'pr' + lv;
    const i = Math.min(x.P.pi[key] || 0, qs.length - 1);
    const names = { 1: 'الأول: التعرف على المحاور والأرباع 🌱', 2: 'الثاني: تحديد الربع من الإحداثيات 🌸', 3: 'الثالث: المحاور والأرباع 🔎', 4: 'الرابع: الفهم والتطبيق 🏆' };
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>المستوى ' + names[lv] + '</h3>';
    c.appendChild(head);
    const q = qs[i];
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

    /* ترتيب الأسئلة والاختيارات بيتغير مع كل محاولة */
    const qOrder = M.shuf(Q.length, 's43q' + att);
    const items = qOrder.map(idx => {
      const q = Q[idx];
      const oOrder = M.shuf(q.o.length, 's43o' + q.id + '_' + att);
      return { id: q.id, q: q, o: oOrder.map(j => q.o[j]), c: oOrder.indexOf(q.c) };
    });

    items.forEach((it, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<small>السؤال ' + dig(i + 1) + ' · درجة واحدة</small>';
      c.appendChild(s);
      x.ask(s, { id: 'qz' + att + '_' + i, ty: 'mcq', type: 'mcq', t: it.q.t, o: it.o, c: it.c, w: it.q.w, h: it.q.h }, { head: '', nohint: true });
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
        '<p>' + (pass ? 'مبروك يا بطلة 🌸 عدّيتي الاختبار، وده تقييم ممتاز.' : 'محاولة كويسة 💗 لسه محتاجة تراجعي شوية، وجرّبي تاني.') + '</p>';
      if (wrong.length) {
        html += '<p>الإجابات الصحيحة للأسئلة اللي محتاجة مراجعة:</p><ol>' +
          wrong.map(it => '<li>' + F(it.q.t) + '<br><b>الإجابة الصحيحة: ' + F(it.q.o[it.q.c]) + '</b><br>' + F(it.q.w) + '</li>').join('') + '</ol>';
        html += '<p>راجعي جدول إشارات الأرباع، وخدي بالك من النقاط اللي على المحاور.</p>';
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
      [['المحور السيني', 'أفقي'],
        ['المحور الصادي', 'رأسي'],
        ['نقطة الأصل', '{{(٠، ٠)}}'],
        ['الربع الأول', '{{(موجب، موجب)}}'],
        ['الربع الثاني', '{{(سالب، موجب)}}'],
        ['الربع الثالث', '{{(سالب، سالب)}}'],
        ['الربع الرابع', '{{(موجب، سالب)}}'],
        ['إذا كان ' + '{{س = ٠}}', 'فالنقطة على المحور الصادي'],
        ['إذا كان ' + '{{ص = ٠}}', 'فالنقطة على المحور السيني'],
        ['النقاط على المحاور', 'لا تنتمي إلى الأرباع']]
        .map(r => '<li><b>' + F(r[0]) + '</b><span>' + F(r[1]) + '</span></li>').join('') + '</ul>';
    c.appendChild(s1);

    const s2 = document.createElement('section'); s2.className = 'card';
    s2.innerHTML = '<h3>جدول الأرباع 🔢</h3><table class="t10"><tr><th>الربع</th><th>' + F('إشارة {{س}}') + '</th><th>' + F('إشارة {{ص}}') + '</th><th>مكانه</th></tr>' +
      [['الأول', 'موجبة', 'موجبة', 'فوق يمين'],
        ['الثاني', 'سالبة', 'موجبة', 'فوق شمال'],
        ['الثالث', 'سالبة', 'سالبة', 'تحت شمال'],
        ['الرابع', 'موجبة', 'سالبة', 'تحت يمين']]
        .map(r => '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>').join('') + '</table>' +
      '<div class="figone">' + M.plane({ n: 5, grid: true, quadNames: true }) + '</div>';
    c.appendChild(s2);

    const s3 = document.createElement('section'); s3.className = 'card';
    s3.innerHTML = '<h3>خلي بالك من الأخطاء دي ⚠️</h3><ol class="stps">' +
      ['الخلط بين المحور السيني والمحور الصادي: السيني أفقي والصادي رأسي.',
        'الخلط بين الربع الثاني والرابع: في الثاني س سالبة وص موجبة، وفي الرابع س موجبة وص سالبة.',
        'الاعتقاد أن النقطة الواقعة على المحور تنتمي إلى أحد الأرباع: النقاط على المحاور لا تنتمي لأي ربع.',
        'نسيان أن نقطة الأصل هي ' + '{{(٠، ٠)}}' + '.',
        'تحديد الربع اعتمادًا على إشارة الإحداثي الأول فقط، مع ضرورة النظر إلى إشارتي الإحداثيين معًا.']
        .map(t => '<li>' + F(t) + '</li>').join('') + '</ol>';
    c.appendChild(s3);

    const s4 = document.createElement('section'); s4.className = 'card pink';
    s4.innerHTML = '<p>🎀 لو حسّيتي إنك لسه محتاجة تدريب على الأرباع أو على النقاط اللي على المحاور، ارجعي للتدريب وجرّبي مستوى تاني.</p>';
    const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'رجوع للتدريب ⬅️';
    b.onclick = () => x.go('pr1');
    s4.appendChild(b);
    c.appendChild(s4);
  };
})();
        
