/* 🌸 صفحات مهارة «المعادلات التي تحتوي على كسور وأقواس» (s3k2):
   الأمثلة المحلولة + التدريب بالمستويات + الاختبار النهائي + الملخص. */
(function () {
  const { dig, fmt } = FR;
  const F = s => fmt(LQ.fx(s));
  const PG = S32P.pg, ORDER = S32P.ORDER, ID = S32P.SKILL_ID;
  const B = window.S32;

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
      s.innerHTML = '<h3>' + F('مثال ' + dig(i + 1) + ': ' + e.t) + '</h3>' +
        (e.tip ? '<p>' + F(e.tip) + '</p>' : '') +
        '<div class="rule">📌 النوع: ' + e.kind + '</div>';
      const ol = document.createElement('ol'); ol.className = 'stps'; s.appendChild(ol);
      const btn = document.createElement('button'); btn.className = 'btn sm2'; btn.textContent = 'الخطوة التالية ⬇️'; s.appendChild(btn);
      const key = 'ex' + i; let k = x.P.ex[key] || 0;
      const draw = () => { ol.innerHTML = e.steps.slice(0, k).map(t => '<li>' + F(t) + '</li>').join(''); btn.hidden = k >= e.steps.length; };
      btn.onclick = () => { x.P.ex[key] = ++k; x.save(); draw(); };
      draw();
      const ans = document.createElement('p'); ans.className = 'sc'; ans.innerHTML = k >= e.steps.length ? '🎀 ' + F('الحل: ' + e.ans) : '';
      s.appendChild(ans);
      box.appendChild(s);
    });
  };

  /* ---------- التدريب ---------- */
  const setOf = lv => B.practice.filter(q => (lv === 1 ? q.id.match(/^p(\d+)$/) && +q.id.slice(1) <= 15 : lv === 2 ? q.id.match(/^p(\d+)$/) && +q.id.slice(1) > 15 && +q.id.slice(1) <= 30 : q.id.match(/^p(\d+)$/) && +q.id.slice(1) > 30));
  function practicePage(c, x, lv) {
    const qs = setOf(lv), key = 'pr' + lv;
    const i = Math.min(x.P.pi[key] || 0, qs.length - 1);
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>المستوى ' + (lv === 1 ? 'الأول: سهل 🌱' : lv === 2 ? 'الثاني: متوسط 🌸' : 'الثالث: متقدم 🏆') + '</h3><small>سؤال ' + dig(i + 1) + ' من ' + dig(qs.length) + '</small>';
    c.appendChild(head);
    const q = qs[i];
    x.ask(c, q, { head: 'سؤال ' + dig(i + 1) + ' من ' + dig(qs.length) });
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
    const Q = B.quiz, TOT = Q.reduce((s, q) => s + (q.m || 1), 0);
    const st = x.P.st.quiz || {};
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>الاختبار النهائي 🧠</h3><p>' + dig(Q.length) + ' أسئلة، الدرجة النهائية ' + dig(TOT) + '، والنجاح من ' + dig(Math.round(TOT * 2 / 3)) + '.</p>';
    c.appendChild(head);
    let answered = 0;
    Q.forEach((q, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<small>السؤال ' + dig(i + 1) + ' · ' + dig(q.m || 1) + ' درجة</small>';
      c.appendChild(s);
      const el = x.ask(s, Object.assign({}, q, { id: 'qz_' + q.id }), { head: '' });
      const done = x.P.ans['qz_' + q.id];
      if (done) { if (done.r) { st[q.id] = true; answered++; } }
    });
    const res = document.createElement('section'); res.className = 'card pink'; c.appendChild(res);
    const btn = document.createElement('button'); btn.className = 'btn'; btn.textContent = 'شوفي نتيجتك 🎀'; res.appendChild(btn);
    btn.onclick = () => {
      let marks = 0, wrong = [];
      Q.forEach(q => { const a = x.P.ans['qz_' + q.id]; if (a && a.r) marks += (q.m || 1); else wrong.push(q); });
      const pass = marks >= Math.round(TOT * 2 / 3);
      x.api.done(ID, Math.round(marks / TOT * 10), pass);
      let html = '<h3>نتيجتك: ' + dig(marks) + ' من ' + dig(TOT) + '</h3><p>' + (pass ? 'مبروك يا بطلة 🌸 عدّيتي الاختبار.' : 'محاولة كويسة 💗 لسه محتاجة تراجعي شوية.') + '</p>';
      if (wrong.length) {
        html += '<p>راجعي الأسئلة دي:</p><ol>' + wrong.map(q => '<li>' + F(q.t) + '</li>').join('') + '</ol>';
        html += '<p>الأجزاء اللي محتاجة مراجعة: ' + (wrong.some(q => q.id === 'q8') ? 'الضرب في المضاعف المشترك الأصغر لكل حدود المعادلة، ' : '') + 'الكسور والأقواس وترتيب الخطوات.</p>';
      } else html += '<p>كل الأسئلة صح! 🏆</p>';
      res.innerHTML = html;
    };
  };

  /* ---------- الملخص ---------- */
  PG.sum = function (c, x) {
    const s1 = document.createElement('section'); s1.className = 'card pink';
    s1.innerHTML = '<h3>كيف أحل معادلة تحتوي على كسور وأقواس؟</h3><ol class="stps">' +
      ['أحدد المقامات.', 'ألاقي المضاعف المشترك الأصغر.', 'أتخلص من المقامات بضرب طرفي المعادلة كلهم.', 'أفك الأقواس بخاصية التوزيع.', 'أجمع الحدود المتشابهة.', 'أجمع المجهولات في طرف والثوابت في الطرف التاني.', 'أقسم على معامل المجهول عشان ألاقي قيمته.', 'أتحقق بالتعويض في المعادلة الأصلية.'].map(t => '<li>' + t + '</li>').join('') + '</ol>';
    c.appendChild(s1);
    const s2 = document.createElement('section'); s2.className = 'card';
    s2.innerHTML = '<h3>أخطاء شائعة ⚠️</h3><ol class="stps">' +
      ['نسيان ضرب أحد حدود المعادلة في المضاعف المشترك الأصغر.', 'ضرب الكسور بس وسيبان باقي الحدود من غير ضرب.', 'الخطأ في فك الأقواس أو نسيان حد جوّه القوس.', 'عدم تغيير الإشارات عند التعامل مع السالب قبل القوس.', 'الخطأ في جمع الكسور أو في الحساب.', 'نقل الحدود من طرف لطرف من غير تغيير الإشارة.', 'عدم التحقق بالتعويض في المعادلة الأصلية.'].map(t => '<li>' + t + '</li>').join('') + '</ol>';
    c.appendChild(s2);
    const s3 = document.createElement('section'); s3.className = 'card pink';
    s3.innerHTML = '<p>🎀 لو حسّيتي إنك لسه محتاجة تدريب، ارجعي لصفحة التدريب وجرّبي مستوى تاني.</p>';
    const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'رجوع للتدريب ⬅️';
    b.onclick = () => x.go('pr1');
    s3.appendChild(b);
    c.appendChild(s3);
  };
})();
      
