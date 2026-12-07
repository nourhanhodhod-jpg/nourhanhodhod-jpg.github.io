/* 🌸 صفحات مهارة «المستوى الإحداثي» (s4k1):
   الأمثلة المحلولة برسوماتها + التدريب بالمستويات + الاختبار النهائي + الملخص. */
(function () {
  const { dig } = FR;
  const fmt0 = FR.fmt;
  const fmt = s => fmt0(String(s).replace(/(?<!\{)(\(\s*[−-]?\s*[٠-٩سص]+\s*،\s*[−-]?\s*[٠-٩سص]+\s*\))/g, '{{$1}}').replace(/ = /g, ' {{=}} '));
  const F = s => fmt(s);
  const PG = S41P.pg, ID = S41P.SKILL_ID;
  const B = window.S41, M = window.MP8;
  const setOf = lv => B.practice.filter(q => q.lv === lv);

  const css = document.createElement('style');
  css.textContent = `.figs8{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}
.figs8 figure{margin:0;text-align:center;border:2px solid var(--s);border-radius:14px;padding:6px 2px;background:#fff}
.figs8 .lbl{display:block;font-weight:700;color:var(--deep);font-size:.85rem;margin-bottom:2px}
.figone{max-width:300px;margin:10px auto}
.figone svg,.figs8 svg{max-width:100%;height:auto}
table.t8{width:100%;border-collapse:collapse;margin-top:8px}
table.t8 th,table.t8 td{border:1px solid var(--s);padding:8px 6px;text-align:center}
table.t8 th{background:var(--s);color:var(--deep)}`;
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
      s.innerHTML = '<h3>' + F('مثال ' + dig(i + 1) + ': ' + e.t) + '</h3>' +
        (e.tip ? '<p>' + F(e.tip) + '</p>' : '') +
        '<div class="rule">📌 النوع: ' + e.kind + '</div>' +
        (e.pts && e.pts.length ? '<div class="figone">' + M.plane({ n: 5, grid: true, pts: e.pts }) + '</div>' : '');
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
      const wrap = document.createElement('div');
      wrap.className = q.one ? 'figone' : 'figs8';
      wrap.innerHTML = q.one ? q.figs[0]
        : q.figs.map((f, k) => '<figure><span class="lbl">الرسم ' + ['أ', 'ب', 'ج', 'د'][k] + '</span>' + f + '</figure>').join('');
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
        const wrap = document.createElement('div');
        wrap.className = q.one ? 'figone' : 'figs8';
        wrap.innerHTML = q.one ? q.figs[0]
          : q.figs.map((f, k) => '<figure><span class="lbl">الرسم ' + ['أ', 'ب', 'ج', 'د'][k] + '</span>' + f + '</figure>').join('');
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
        html += '<p>الأجزاء اللي محتاجة مراجعة: ترتيب الإحداثيين، وإشارات كل ربع، والنقاط اللي على المحاور.</p>';
      } else html += '<p>كل الأسئلة صح! 🏆</p>';
      res.innerHTML = html;
    };
  };

  /* ---------- الملخص ---------- */
  PG.sum = function (c, x) {
    const s1 = document.createElement('section'); s1.className = 'card pink';
    s1.innerHTML = '<h3>المستوى الإحداثي في صورة</h3><p>' + F('محورين متعامدين بيتقاطعوا في نقطة الأصل ' + '{{(٠، ٠)}}' + '، وكل نقطة بتتحدد بزوج مرتب ' + '{{(س، ص)}}' + '.') + '</p>' +
      '<div class="figone">' + M.plane({ n: 5, grid: true, quadNames: true, pts: [{ x: 3, y: 2, label: 'أ' }] }) + '</div>' +
      '<div class="rule">📌 ' + F('السيني أفقي والصادي رأسي، والأول في الزوج هو السيني.') + '</div>';
    c.appendChild(s1);

    const s2 = document.createElement('section'); s2.className = 'card';
    const rows = [
      ['الربع الأول', 'موجب، موجب', 'فوق اليمين'],
      ['الربع الثاني', 'سالب، موجب', 'فوق الشمال'],
      ['الربع الثالث', 'سالب، سالب', 'تحت الشمال'],
      ['الربع الرابع', 'موجب، سالب', 'تحت اليمين']
    ];
    s2.innerHTML = '<h3>الأرباع وإشاراتها 🔢</h3><table class="t8"><tr><th>الربع</th><th>إشارات <bdi class="ex" dir="ltr">(س، ص)</bdi></th><th>مكانه</th></tr>' +
      rows.map(r => '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>').join('') + '</table>' +
      '<p>' + F('والنقاط اللي على المحاور إحداثيها واحد صفر، ومش تابعة لأي ربع.') + '</p>';
    c.appendChild(s2);

    const s3 = document.createElement('section'); s3.className = 'card';
    s3.innerHTML = '<h3>إزاي تحدي مكان نقطة ✏️</h3><ol class="stps">' +
      ['ابدئي من نقطة الأصل ' + '{{(٠، ٠)}}' + '.', 'اتحركي أفقي حسب الإحداثي السيني: يمين لو موجب، شمال لو سالب.', 'اتحركي رأسي حسب الإحداثي الصادي: فوق لو موجب، تحت لو سالب.', 'حددي الربع من إشارة الإحداثيين، ولو واحد منهم صفر النقطة على المحور.'].map(t => '<li>' + F(t) + '</li>').join('') + '</ol>';
    c.appendChild(s3);

    const s4 = document.createElement('section'); s4.className = 'card';
    s4.innerHTML = '<h3>إزاي تقري إحداثيات نقطة ✏️</h3><ol class="stps">' +
      ['شوفي النقطة على المحور السيني فين، وده الإحداثي الأول.', 'شوفيها على المحور الصادي فين، وده الإحداثي التاني.', 'اكتبي الزوج بالترتيب ' + '{{(س، ص)}}' + '، وخدي بالك من الإشارات.'].map(t => '<li>' + F(t) + '</li>').join('') + '</ol>';
    c.appendChild(s4);

    const s5 = document.createElement('section'); s5.className = 'card';
    s5.innerHTML = '<h3>أخطاء شائعة ⚠️</h3><ol class="stps">' +
      ['تبديل الإحداثي السيني والصادي، وكتابة ' + '{{(٢، ٣)}}' + ' بدل ' + '{{(٣، ٢)}}' + '.', 'الخلط بين المحور السيني والمحور الصادي.', 'الخطأ في تحديد الربع من الإشارات.', 'نسيان الإشارة السالبة وقت الرسم أو القراءة.', 'اعتبار النقاط الواقعة على المحورين تابعة لأحد الأرباع.'].map(t => '<li>' + F(t) + '</li>').join('') + '</ol>';
    c.appendChild(s5);

    const s6 = document.createElement('section'); s6.className = 'card pink';
    s6.innerHTML = '<p>🎀 لو حسّيتي إنك لسه محتاجة تدريب على القراءة أو الرسم، ارجعي للتدريب وجرّبي مستوى تاني.</p>';
    const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'رجوع للتدريب ⬅️';
    b.onclick = () => x.go('pr1');
    s6.appendChild(b);
    c.appendChild(s6);
  };
})();
                 
