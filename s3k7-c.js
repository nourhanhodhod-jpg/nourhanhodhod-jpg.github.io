/* 🌸 صفحات مهارة «تأثير الضرب والقسمة في عدد سالب على اتجاه المتباينة» (s3k7):
   الأمثلة المحلولة + التدريب بالمستويات + الاختبار النهائي + الملخص. */
(function () {
  const { dig, fmt } = FR;
  const F = s => fmt(s);
  const PG = S37P.pg, ORDER = S37P.ORDER, ID = S37P.SKILL_ID;
  const B = window.S37, M = window.MV7;
  const setOf = lv => B.practice.filter(q => q.lv === lv);

  const css = document.createElement('style');
  css.textContent = `.figs7{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}
.figs7 figure{margin:0;text-align:center;border:2px solid var(--s);border-radius:14px;padding:6px 2px;background:#fff}
.figs7 .lbl{display:block;font-weight:700;color:var(--deep);font-size:.85rem;margin-bottom:2px}
.nl6{max-width:100%;height:auto}
.nl-axis{stroke:#b98aa3;stroke-width:2}
.nl-shade{stroke:#c2456f;stroke-width:5;stroke-linecap:round}
.nl-head{fill:#c2456f}
.nl-tick{stroke:#b98aa3;stroke-width:2}
.nl-lab{font:600 12px Cairo,Tahoma,sans-serif;fill:#6b3b52}
.nl-full{fill:#c2456f;stroke:#c2456f;stroke-width:2}
.nl-open{fill:#fff;stroke:#c2456f;stroke-width:2.5}
table.t7{width:100%;border-collapse:collapse;margin-top:8px}
table.t7 th,table.t7 td{border:1px solid var(--s);padding:8px 6px;text-align:center}
table.t7 th{background:var(--s);color:var(--deep)}
.bad{background:#fff0f3;border-radius:14px;padding:8px 12px;margin-top:8px;line-height:1.9}
.good{background:#eefaf1;border-radius:14px;padding:8px 12px;margin-top:8px;line-height:1.9}`;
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
      const wrap = document.createElement('div'); wrap.className = 'figs7';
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
        const wrap = document.createElement('div'); wrap.className = 'figs7';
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
        html += '<p>الأجزاء اللي محتاجة مراجعة: إمتى نقلب العلامة، والفرق بين الضرب في موجب والضرب في سالب، وتصحيح الحلول اللي ما اتقلبتش.</p>';
      } else html += '<p>كل الأسئلة صح! 🏆</p>';
      res.innerHTML = html;
    };
  };

  /* ---------- الملخص ---------- */
  PG.sum = function (c, x) {
    const s1 = document.createElement('section'); s1.className = 'card pink';
    s1.innerHTML = '<h3>القاعدة في سطرين</h3><p>' + F('الضرب أو القسمة في عدد سالب بيقلب اتجاه العلامة، والضرب أو القسمة في عدد موجب مش بيغيّره. الجمع والطرح مش بيقلبوا الاتجاه خالص.') + '</p>' +
      '<div class="rule">📌 ' + F('القلب بيحصل في نفس خطوة الضرب أو القسمة على العدد السالب، مش قبلها ولا بعدها.') + '</div>';
    c.appendChild(s1);

    const s2 = document.createElement('section'); s2.className = 'card';
    const rows = [
      ['ضرب في عدد موجب', 'بيفضل زي ما هو', '2س > 8', 'س > 4'],
      ['قسمة على عدد موجب', 'بيفضل زي ما هو', '3س < 9', 'س < 3'],
      ['ضرب في عدد سالب', 'بيتقلب', '-2س > 8', 'س < -4'],
      ['قسمة على عدد سالب', 'بيتقلب', '-3س < 9', 'س > -3'],
      ['جمع أو طرح عدد', 'بيفضل زي ما هو', 'س + 3 > 7', 'س > 4']
    ];
    s2.innerHTML = '<h3>موجب ولا سالب؟ 🔀</h3><table class="t7"><tr><th>العملية</th><th>اتجاه العلامة</th><th>مثال</th></tr>' +
      rows.map(r => '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + F('{{' + r[2] + '}}') + ' يبقى ' + F('{{' + r[3] + '}}') + '</td></tr>').join('') + '</table>';
    c.appendChild(s2);

    const s3 = document.createElement('section'); s3.className = 'card';
    s3.innerHTML = '<h3>ليه العلامة بتتقلب؟ 💡</h3><p>' + F('خدي عددين: ' + '{{2 < 3}}' + '. لو ضربناهم في ' + '{{-1}}' + ' بقوا ' + '{{-2}}' + ' و' + '{{-3}}' + '، والعدد ' + '{{-2}}' + ' أكبر من ' + '{{-3}}' + '، يبقى ' + '{{-2 > -3}}' + '. الضرب في سالب بيحوّل كل عدد للناحية التانية من الصفر، فترتيب الأعداد بينقلب.') + '</p>' +
      '<div class="rule">📌 ' + F('عشان كده ' + '{{س > 2}}' + ' لما نضرب الطرفين في ' + '{{-1}}' + ' بتبقى ' + '{{-س < -2}}' + '.') + '</div>';
    c.appendChild(s3);

    const s4 = document.createElement('section'); s4.className = 'card';
    s4.innerHTML = '<h3>فين بالظبط بنقلب؟ ✏️</h3><ol class="stps">' +
      ['أفك الأقواس الأول.', 'أنقل حدود س في ناحية والأعداد في الناحية، والعملية دي مش بتقلب العلامة.', 'أجمع الحدود المتشابهة.', 'أقسم على معامل س: لو موجب، العلامة بتفضل زي ما هي؛ ولو سالب، أقلب العلامة في نفس اللحظة دي.', 'أكتب مجموعة الحل كفترة وأرسمها على خط الأعداد.'].map(t => '<li>' + F(t) + '</li>').join('') + '</ol>';
    c.appendChild(s4);

    const s5 = document.createElement('section'); s5.className = 'card';
    s5.innerHTML = '<h3>حل غلط وحل صح ⚠️</h3>' +
      '<div class="bad">' + F('حل غلط: ' + '{{-2س > 6}}' + ' ← ' + '{{س > -3}}' + '، والغلط إن العلامة ما اتقلبتش عند القسمة على ' + '{{-2}}' + '.') + '</div>' +
      '<div class="good">' + F('حل صح: ' + '{{-2س > 6}}' + ' ← نقسم على ' + '{{-2}}' + ' ونقلب العلامة ← ' + '{{س < -3}}' + '، ومجموعة الحل ' + '{{(−∞، -3)}}' + '.') + '</div>';
    c.appendChild(s5);

    const s6 = document.createElement('section'); s6.className = 'card';
    s6.innerHTML = '<h3>أخطاء شائعة ⚠️</h3><ol class="stps">' +
      ['نسيان قلب اتجاه العلامة عند الضرب أو القسمة في عدد سالب.', 'قلب العلامة عند الضرب أو القسمة في عدد موجب.', 'قلب العلامة قبل إجراء العملية اللي تستلزم القلب.', 'إجراء العملية على طرف واحد بس، يعني نقلب العلامة من غير ما نعملها على الطرفين.', 'الخلط بين ' + '{{>}}' + ' و' + '{{<}}' + ' وقت كتابة الحل بعد القلب.'].map(t => '<li>' + F(t) + '</li>').join('') + '</ol>';
    c.appendChild(s6);

    const s7 = document.createElement('section'); s7.className = 'card pink';
    s7.innerHTML = '<p>🎀 لو حسّيتي إنك لسه محتاجة تدريب على القلب أو على تصحيح الحلول الغلط، ارجعي للتدريب وجرّبي مستوى تاني.</p>';
    const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'رجوع للتدريب ⬅️';
    b.onclick = () => x.go('pr1');
    s7.appendChild(b);
    c.appendChild(s7);
  };
})();
          
