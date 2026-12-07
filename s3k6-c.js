/* 🌸 صفحات مهارة «حل المتباينات» (s3k6):
   الأمثلة المحلولة + التدريب بالمستويات + الاختبار النهائي + الملخص. */
(function () {
  const { dig, fmt } = FR;
  const F = s => fmt(s);
  const PG = S36P.pg, ORDER = S36P.ORDER, ID = S36P.SKILL_ID;
  const B = window.S36, M = window.MV6;
  const numOf = q => +String(q.id).replace(/\D/g, '');
  const setOf = lv => B.practice.filter(q => lv === 1 ? numOf(q) <= 15 : lv === 2 ? numOf(q) > 15 && numOf(q) <= 30 : numOf(q) > 30);

  const css = document.createElement('style');
  css.textContent = `.figs6{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}
.figs6 figure{margin:0;text-align:center;border:2px solid var(--s);border-radius:14px;padding:6px 2px;background:#fff}
.figs6 .lbl{display:block;font-weight:700;color:var(--deep);font-size:.85rem;margin-bottom:2px}
.nl6{max-width:100%;height:auto}
.nl-axis{stroke:#b98aa3;stroke-width:2}
.nl-shade{stroke:#c2456f;stroke-width:5;stroke-linecap:round}
.nl-head{fill:#c2456f}
.nl-tick{stroke:#b98aa3;stroke-width:2}
.nl-lab{font:600 12px Cairo,Tahoma,sans-serif;fill:#6b3b52}
.nl-full{fill:#c2456f;stroke:#c2456f;stroke-width:2}
.nl-open{fill:#fff;stroke:#c2456f;stroke-width:2.5}
table.t3{width:100%;border-collapse:collapse;margin-top:8px}
table.t3 th,table.t3 td{border:1px solid var(--s);padding:8px 6px;text-align:center}
table.t3 th{background:var(--s);color:var(--deep)}`;
  document.head.appendChild(css);

  /* ---------- الأمثلة المحلولة ---------- */
  PG.ex = function (c, x) {
    const box = document.createElement('div'); c.appendChild(box);
    const lv = x.P.ex.lv || 0;
    const nav = document.createElement('div'); nav.className = 'opts'; nav.style.margin = '10px 0';
    ['الكل', 'سهل', 'متوسط', 'متقدم'].forEach((t, i) => {
      const b = document.createElement('button'); b.className = 'opt' + (lv === i ? ' ok' : ''); b.type = 'button'; b.textContent = t;
      b.onclick = () => { x.P.ex.lv = i; x.save(); PG.ex(c, x); };
      nav.appendChild(b);
    });
    box.appendChild(nav);
    const list = B.examples.filter(e => !lv || e.lv === lv);
    list.forEach((e, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<h3>' + F('مثال ' + dig(i + 1) + ': ' + '{{' + e.t + '}}') + '</h3>' +
        (e.tip ? '<p>' + F(e.tip) + '</p>' : '') +
        '<div class="rule">📌 النوع: ' + e.kind + '</div>';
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
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>المستوى ' + (lv === 1 ? 'الأول: سهل 🌱' : lv === 2 ? 'الثاني: متوسط 🌸' : 'الثالث: متقدم 🏆') + '</h3><small>سؤال ' + dig(i + 1) + ' من ' + dig(qs.length) + '</small>';
    c.appendChild(head);
    const q = qs[i];
    const el = x.ask(c, q, { head: 'سؤال ' + dig(i + 1) + ' من ' + dig(qs.length) });
    if (q.figs) {
      const wrap = document.createElement('div'); wrap.className = 'figs6';
      wrap.innerHTML = q.figs.map((f, k) => '<figure><span class="lbl">الرسم ' + ['أ', 'ب', 'ج', 'د'][k] + '</span>' + f + '</figure>').join('');
      const opts = el.querySelector('.opts');
      if (opts) el.insertBefore(wrap, opts); else el.appendChild(wrap);
    }
    const nav = document.createElement('div'); nav.className = 's1nav';
    const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'السؤال اللي بعده ⬅️';
    b.onclick = () => { x.P.pi[key] = i + 1 >= qs.length ? 0 : i + 1; x.save(); PG[key](c, x); };
    nav.appendChild(b); c.appendChild(nav);
  }
  PG.pr1 = (c, x) => practicePage(c, x, 1);
  PG.pr2 = (c, x) => practicePage(c, x, 2);
  PG.pr3 = (c, x) => practicePage(c, x, 3);

  /* ---------- الاختبار النهائي ---------- */
  PG.quiz = function (c, x) {
    const Q = B.quiz, TOT = Q.reduce((s, q) => s + (q.mk || 1), 0);
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>الاختبار النهائي 🧠</h3><p>' + dig(Q.length) + ' أسئلة، الدرجة النهائية ' + dig(TOT) + '، والنجاح من ' + dig(Math.round(TOT * 2 / 3)) + '.</p>';
    c.appendChild(head);
    Q.forEach((q, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<small>السؤال ' + dig(i + 1) + ' · ' + dig(q.mk || 1) + ' درجة</small>';
      c.appendChild(s);
      const el = x.ask(s, Object.assign({}, q, { id: 'qz_' + q.id }), { head: '' });
      if (q.figs) {
        const wrap = document.createElement('div'); wrap.className = 'figs6';
        wrap.innerHTML = q.figs.map((f, k) => '<figure><span class="lbl">الرسم ' + ['أ', 'ب', 'ج', 'د'][k] + '</span>' + f + '</figure>').join('');
        const opts = el.querySelector('.opts');
        if (opts) el.insertBefore(wrap, opts); else el.appendChild(wrap);
      }
    });
    const res = document.createElement('section'); res.className = 'card pink'; c.appendChild(res);
    const btn = document.createElement('button'); btn.className = 'btn'; btn.textContent = 'شوفي نتيجتك 🎀'; res.appendChild(btn);
    btn.onclick = () => {
      let marks = 0; const wrong = [];
      Q.forEach(q => { const a = x.P.ans['qz_' + q.id]; if (a && a.r) marks += (q.mk || 1); else wrong.push(q); });
      const pass = marks >= Math.round(TOT * 2 / 3);
      x.api.done(ID, Math.round(marks / TOT * 10), pass);
      let html = '<h3>نتيجتك: ' + dig(marks) + ' من ' + dig(TOT) + '</h3><p>' + (pass ? 'مبروك يا بطلة 🌸 عدّيتي الاختبار.' : 'محاولة كويسة 💗 لسه محتاجة تراجعي شوية.') + '</p>';
      if (wrong.length) {
        html += '<p>راجعي الأسئلة دي:</p><ol>' + wrong.map(q => '<li>' + F(q.t) + '</li>').join('') + '</ol>';
        html += '<p>الأجزاء اللي محتاجة مراجعة: متى نقلب اتجاه العلامة، وكتابة مجموعة الحل كفترة، والتمثيل على خط الأعداد.</p>';
      } else html += '<p>كل الأسئلة صح! 🏆</p>';
      res.innerHTML = html;
    };
  };

  /* ---------- الملخص ---------- */
  PG.sum = function (c, x) {
    const s1 = document.createElement('section'); s1.className = 'card pink';
    s1.innerHTML = '<h3>المتباينة إيه؟</h3><p>' + F('المتباينة جملة بتقارن بين مقدارين. حلّها مش قيمة واحدة، لكن مجموعة قيم، وبنكتبها كفترة ونرسمها على خط الأعداد.') + '</p>' +
      '<div class="rule">📌 ' + F('الفتحة ناحية المقدار الأكبر دايمًا، والقيمة اللي عند الحد بتتحدد بالدائرة مفتوحة ولا مغلقة.') + '</div>';
    c.appendChild(s1);

    const s2 = document.createElement('section'); s2.className = 'card';
    s2.innerHTML = '<h3>رموز المتباينات 🔣</h3><table class="t3"><tr><th>الرمز</th><th>المعنى</th><th>مثال</th></tr>' +
      [['>', 'أكبر من', 'س > 3'], ['<', 'أصغر من', 'س < 3'], ['≥', 'أكبر من أو يساوي', 'س ≥ 3'], ['≤', 'أصغر من أو يساوي', 'س ≤ 3']]
        .map(r => '<tr><td>' + F('{{' + r[0] + '}}') + '</td><td>' + r[1] + '</td><td>' + F('{{' + r[2] + '}}') + '</td></tr>').join('') + '</table>';
    c.appendChild(s2);

    const s3 = document.createElement('section'); s3.className = 'card';
    s3.innerHTML = '<h3>خطوات حل المتباينة ✏️</h3><ol class="stps">' +
      ['أفك الأقواس لو فيه.', 'أنقل حدود س في ناحية والأعداد في الناحية التانية.', 'أجمع الحدود المتشابهة.', 'أقسم على معامل س، ولو سالب أقلب اتجاه العلامة.', 'أكتب مجموعة الحل كفترة وأرسمها على خط الأعداد.'].map(t => '<li>' + F(t) + '</li>').join('') + '</ol>';
    c.appendChild(s3);

    const s4 = document.createElement('section'); s4.className = 'card';
    s4.innerHTML = '<h3>قاعدة عكس الاتجاه 🔄</h3><p>' + F('لما نضرب أو نقسم طرفي المتباينة على عدد سالب، اتجاه العلامة بيتقلب: ' + '{{>}}' + ' بتبقى ' + '{{<}}' + '، و' + '{{≥}}' + ' بتبقى ' + '{{≤}}' + '. ولو العدد موجب، الاتجاه بيفضل زي ما هو.') + '</p>' +
      '<div class="rule">📌 ' + F('مثال: ' + '{{2 < 5}}' + '، وبالضرب في -١ بتبقى ' + '{{-2 > -5}}' + '.') + '</div>';
    c.appendChild(s4);

    const s5 = document.createElement('section'); s5.className = 'card';
    s5.innerHTML = '<h3>الدائرة المفتوحة والمغلقة ⭕</h3><table class="t3"><tr><th>الحالة</th><th>المثال</th><th>الدائرة</th></tr>' +
      [['صارمة، القيمة مش من الحل', 'س > 3', 'مفتوحة'], ['فيها «أو يساوي»، القيمة من الحل', 'س ≥ 3', 'مغلقة'], ['أصغر من، القيمة مش من الحل', 'س < 3', 'مفتوحة'], ['أصغر من أو يساوي', 'س ≤ 3', 'مغلقة']]
        .map(r => '<tr><td>' + r[0] + '</td><td>' + F('{{' + r[1] + '}}') + '</td><td>' + r[2] + '</td></tr>').join('') + '</table>' +
      '<p>' + F('والسهم بيتظلل ناحية الحل: يمين لو الحل أكبر، وشمال لو الحل أصغر.') + '</p>';
    c.appendChild(s5);

    const s6 = document.createElement('section'); s6.className = 'card';
    s6.innerHTML = '<h3>أخطاء شائعة ⚠️</h3><ol class="stps">' +
      ['الخلط بين علامة الأكبر ' + '{{>}}' + ' وعلامة الأصغر ' + '{{<}}' + '.', 'نسيان قلب اتجاه العلامة عند الضرب أو القسمة في عدد سالب.', 'استخدام دائرة مغلقة بدل المفتوحة أو العكس.', 'تظليل الاتجاه الغلط على خط الأعداد.', 'كتابة مجموعة الحل بصورة غير صحيحة، زي نسيان نوع القوس أو قلب ترتيب الفترة.'].map(t => '<li>' + F(t) + '</li>').join('') + '</ol>';
    c.appendChild(s6);

    const s7 = document.createElement('section'); s7.className = 'card pink';
    s7.innerHTML = '<p>🎀 لو حسّيتي إنك لسه محتاجة تدريب على عكس العلامة أو الرسم، ارجعي للتدريب وجرّبي مستوى تاني.</p>';
    const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'رجوع للتدريب ⬅️';
    b.onclick = () => x.go('pr1');
    s7.appendChild(b);
    c.appendChild(s7);
  };
})();
                                                                  
