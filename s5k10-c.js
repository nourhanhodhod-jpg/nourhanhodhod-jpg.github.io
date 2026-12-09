/* 🌸 مهارة «أساسيات الدائرة» (s5k10):
   الأمثلة المحلولة + النشاطين + التدريب على ٣ مستويات + الاختبار + الملخص بالكروت البينك. */
(function () {
  const { dig, fmt } = FR;
  const G = window.S510G;
  const K = window.S510K;
  const PG = S510P.pg, ID = S510P.SKILL_ID;
  const B = window.S510;
  const W = window.LQ.wd510;
  const SQ = '\u2060²';
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };
  const setOf = lv => B.practice.filter(q => q.lv === lv);

  /* ---------- الأمثلة المحلولة ---------- */
  PG.ex = function (c, x) {
    const ex = [
      { t: 'مثال ١: من نصف القطر للقطر', html: 'دائرة نصف قطرها {{٧}} سم، أوجد طول قطرها.',
        fig: G.radius({ alt: 'دائرة نصف قطرها ٧ سم', rl: '٧ سم' }),
        steps: ['القطر = ٢ × نصف القطر', 'القطر = {{٢ × ٧ = ١٤}} سم'] },
      { t: 'مثال ٢: من القطر لنصف القطر', html: 'دائرة قطرها {{١٠}} سم، أوجد نصف قطرها.',
        fig: G.diameter({ alt: 'دائرة قطرها ١٠ سم', dl: '١٠ سم' }),
        steps: ['نصف القطر = القطر ÷ ٢', 'نصف القطر = {{١٠ ÷ ٢ = ٥}} سم'] },
      { t: 'مثال ٣: محيط الدائرة', html: 'دائرة نصف قطرها {{٧}} سم، أوجد محيطها، باعتبار π = ٢٢/٧.',
        fig: G.radius({ alt: 'دائرة نصف قطرها ٧ سم لحساب المحيط', rl: '٧ سم' }),
        steps: ['المحيط = ٢ × π × نصف القطر', 'المحيط = {{٢ × (٢٢/٧) × ٧}}', 'المحيط = {{٤٤}} سم'] },
      { t: 'مثال ٤: مساحة الدائرة', html: 'دائرة نصف قطرها {{٥}} سم، أوجد مساحتها، باعتبار π = ٣٫١٤.',
        fig: G.radius({ alt: 'دائرة نصف قطرها ٥ سم لحساب المساحة', rl: '٥ سم' }),
        steps: ['المساحة = π × نق' + SQ, 'المساحة = {{٣٫١٤ × ٥²}}', 'المساحة = {{٣٫١٤ × ٢٥}}', 'المساحة = {{٧٨٫٥}} سم²'] }
    ];
    ex.forEach(e => {
      const s = document.createElement('section'); s.className = 'card'; c.appendChild(s);
      s.innerHTML = '<h3>' + fmt(e.t) + '</h3><p>' + fmt(e.html) + '</p>';
      const d = document.createElement('div'); d.className = 's510box'; d.innerHTML = e.fig; s.appendChild(d);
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
    if (q.fig) { const d = document.createElement('div'); d.className = 's510box'; d.innerHTML = q.fig; head.appendChild(d); }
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
    const items = shuf(Q.length, 's510q' + att).map(idx => {
      const q = Q[idx], oOrder = shuf(q.o.length, 's510o' + q.id + '_' + att);
      return { id: q.id, q: q, o: oOrder.map(j => q.o[j]), c: oOrder.indexOf(q.c) };
    });
    items.forEach((it, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<small>السؤال ' + dig(i + 1) + ' · درجة واحدة</small>';
      c.appendChild(s);
      if (it.q.fig) { const d = document.createElement('div'); d.className = 's510box'; d.innerHTML = it.q.fig; s.appendChild(d); }
      x.ask(s, { id: 'qz' + att + '_' + i, ty: 'mcq', type: 'mcq', t: it.q.t, o: it.o, c: it.c, w: it.q.w }, { nohint: true });
    });
    const res = document.createElement('section'); res.className = 'card pink'; c.appendChild(res);
    const btn = document.createElement('button'); btn.className = 'btn'; btn.textContent = 'شوفي نتيجتك 🎀'; res.appendChild(btn);
    btn.onclick = () => {
      let marks = 0; const wrong = [];
      items.forEach((it, i) => { const a = x.P.ans['qz' + att + '_' + i]; if (a && a.r) marks += 1; else wrong.push(it); });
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

  /* ---------- الملخص بالكروت البينك ---------- */
  PG.sum = function (c, x) {
    const w1 = document.createElement('section'); c.appendChild(w1);
    w1.innerHTML = '<h3 class="s510h">🎀 عناصر الدائرة تحت بعض</h3>';
    const b1 = document.createElement('div'); b1.className = 's510cards'; w1.appendChild(b1);
    b1.innerHTML = [
      K.card(G.center({ mini: true }), 'المركز',
        K.txt('النقطة الثابتة في منتصف الدائرة.') + K.txt('كل نقاط الدائرة على بُعد متساوٍ منها.')),
      K.card(G.radius({ mini: true }), 'نصف القطر',
        K.txt('قطعة مستقيمة من المركز لأي نقطة على المحيط.') + K.txt('نصف القطر = القطر ÷ ٢')),
      K.card(G.diameter({ mini: true }), 'القطر',
        K.txt('قطعة مستقيمة بين نقطتين على المحيط وتمر بالمركز.') + K.txt('القطر = ٢ × نصف القطر')),
      K.card(G.chord({ mini: true }), 'الوتر',
        K.txt('قطعة مستقيمة بين أي نقطتين على المحيط.') + K.txt('القطر هو أطول وتر في الدائرة.')),
      K.card(G.arc({ mini: true }), 'القوس',
        K.txt('جزء من محيط الدائرة بين نقطتين عليه.')),
      K.card('', 'المحيط', K.txt('طول الخط المنحني اللي يحيط بالدائرة.'))
    ].join('');

    const w2 = document.createElement('section'); c.appendChild(w2);
    w2.innerHTML = '<h3 class="s510h">🎀 القوانين</h3>';
    const b2 = document.createElement('div'); b2.className = 's510cards'; w2.appendChild(b2);
    b2.innerHTML = [
      K.card('', 'محيط الدائرة', K.txt('محيط الدائرة = ٢ × π × نصف القطر') + K.txt('أو: محيط الدائرة = π × القطر'), 'rec'),
      K.card('', 'مساحة الدائرة', K.txt('مساحة الدائرة = π × نق' + SQ) + K.txt('المساحة بوحدات مربعة، والمحيط بوحدات طولية.'), 'rec'),
      K.card('', 'قيمة π', K.txt('π ≈ ٣٫١٤ أو ٢٢/٧') + K.txt('بنستخدم اللي المسألة تحدده.'), 'rec')
    ].join('');

    const w3 = document.createElement('section'); w3.className = 'card pink'; c.appendChild(w3);
    w3.innerHTML = fmt('<h3>خلي بالك من الأخطاء دي 💗</h3><ol class="stps">' +
      '<li>القطر <b>ضعف</b> نصف القطر، مش نصفه.</li>' +
      '<li>لو عرفتي القطر وعايزة نصف القطر، <b>اقسمي على ٢</b>.</li>' +
      '<li>المحيط = ٢ × π × نق، <b>مش</b> π × نق لوحدها.</li>' +
      '<li>المساحة = π × نق' + SQ + '، ومش بنضرب في ٢.</li>' +
      '<li>كل قطر وتر، لكن <b>مش</b> كل وتر قطر.</li>' +
      '<li>المحيط بوحدات طولية (سم)، والمساحة بوحدات مربعة (سم²).</li></ol>');
  };
})();
    
