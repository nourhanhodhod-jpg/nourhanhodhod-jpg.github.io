/* 🌸 مهارة «الزوايا الموجبة والسالبة» (s6k6):
   الأمثلة العشرين + النشاطين + التدريب على ٤ مستويات + الاختبار + الملخص. */
(function () {
  const { dig, fmt } = FR;
  const K = window.S660K, D = K.D, DS = K.DS, DG = K.DG, TBL = K.TBL, axFig = K.axFig;
  const PG = S660P.pg, ID = S660P.SKILL_ID;
  const B = window.S660;
  const W = window.LQ.wd660;
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };
  const setOf = lv => B.practice.filter(q => q.lv === lv);
  const F = (a, cap) => '<div style="max-width:180px;margin:0 auto">' + axFig(a, { cap1: '', cap2: cap || '' }) + '</div>';

  /* ---------- الأمثلة المحلولة (العشرين) ---------- */
  const EX = [
    { n: 1, t: 'ضلع لف عكس عقارب الساعة ٦٠ درجة. اكتبي قياس الزاوية.', fig: F(60, 'عكس عقارب الساعة'), s: ['الاتجاه عكس عقارب الساعة، يبقى الإشارة موجبة.', 'المقدار ٦٠ درجة.', 'القياس = ' + DG(60) + '.'] },
    { n: 2, t: 'ضلع لف مع عقارب الساعة ٤٥ درجة. اكتبي القياس.', fig: F(-45, 'مع عقارب الساعة'), s: ['الاتجاه مع عقارب الساعة، يبقى الإشارة سالبة.', 'المقدار ٤٥ درجة.', 'القياس = ' + DG(-45) + '.'] },
    { n: 3, t: 'في الرسم، الضلع النهائي فوق المحور السيني والسهم بيلف عكس عقارب الساعة ومقداره ١٢٠ درجة. إشارة الزاوية؟', fig: F(120, 'فوق المحور: موجب'), s: ['السهم عكس عقارب الساعة.', 'يبقى الزاوية موجبة.', 'القياس = ' + DG(120) + '.'] },
    { n: 4, t: 'في الرسم، الضلع النهائي تحت المحور السيني والسهم بيلف مع عقارب الساعة ومقداره ٧٠ درجة. إشارة الزاوية؟', fig: F(-70, 'تحت المحور: سالب'), s: ['السهم مع عقارب الساعة.', 'يبقى الزاوية سالبة.', 'القياس = ' + DG(-70) + '.'] },
    { n: 5, t: 'الضلع لف ربع دورة مع عقارب الساعة. القياس؟', s: ['ربع الدورة = ٣٦٠ درجة ÷ ٤ = ٩٠ درجة.', 'الاتجاه مع عقارب الساعة = سالب.', 'القياس = ' + DG(-90) + '.'] },
    { n: 6, t: 'الضلع لف نص دورة عكس عقارب الساعة. القياس؟', fig: F(180, 'نص دورة'), s: ['نص الدورة = ١٨٠ درجة.', 'الاتجاه عكس عقارب الساعة = موجب.', 'القياس = ' + DG(180) + '، والضلع على المحور السيني السالب.'] },
    { n: 7, t: 'الضلع لف تلات أرباع دورة عكس عقارب الساعة. القياس؟', s: ['تلات أرباع = ٣٦٠ × ٣ ÷ ٤ = ٢٧٠ درجة.', 'الاتجاه موجب.', 'القياس = ' + DG(270) + '.'] },
    { n: 8, t: 'القياس ' + DG(-120) + '. حددي المقدار والاتجاه.', s: ['المقدار = الرقم من غير إشارة = ١٢٠ درجة.', 'الإشارة سالبة، يبقى الاتجاه مع عقارب الساعة.', 'يعني: دوران ١٢٠ درجة مع عقارب الساعة.'] },
    { n: 9, t: 'القياس ' + DG(200) + '. حددي المقدار والاتجاه.', s: ['المقدار = ٢٠٠ درجة.', 'الإشارة موجبة، يبقى الاتجاه عكس عقارب الساعة.', 'الزاوية أكبر من نص دورة، فبتعدّي المحور السيني السالب بـ ٢٠ درجة وتقف تحته.'] },
    { n: 10, t: 'زاوية مقدارها ٣٠ درجة واتجاهها مع عقارب الساعة. اكتبي القياس.', s: ['المقدار ٣٠ درجة.', 'الاتجاه مع عقارب الساعة = سالب.', 'القياس = ' + DG(-30) + '.'] },
    { n: 11, t: 'قارني بين ' + DG(50) + ' و' + DG(-50) + '.', s: ['المقدار في الحالتين ٥٠ درجة، يبقى متساويين في المقدار.', 'الأولى موجبة: عكس عقارب الساعة.', 'التانية سالبة: مع عقارب الساعة.', 'الفرق في الاتجاه والإشارة بس.'] },
    { n: 12, t: 'زاوية مقدارها ١٣٥ درجة واتجاهها مع عقارب الساعة. اكتبي القياس.', fig: F(-135, 'مع عقارب الساعة'), s: ['المقدار ١٣٥ درجة.', 'الاتجاه مع عقارب الساعة = سالب.', 'القياس = ' + DG(-135) + '.'] },
    { n: 13, t: 'الضلع لف عكس عقارب الساعة ٤٠ درجة، وبعدها عكس عقارب الساعة ٥٠ درجة كمان. القياس الكلي؟', s: ['نفس الاتجاه، فبنجمع المقدارين: ٤٠ + ٥٠ = ٩٠ درجة.', 'الاتجاه لسه عكس عقارب الساعة.', 'القياس = ' + DG(90) + '.'] },
    { n: 14, t: 'الضلع لف مع عقارب الساعة ٣٠ درجة، وبعدها مع عقارب الساعة ٤٠ درجة كمان. القياس الكلي؟', s: ['نفس الاتجاه، فبنجمع: ٣٠ + ٤٠ = ٧٠ درجة.', 'الاتجاه مع عقارب الساعة = سالب.', 'القياس = ' + DG(-70) + '.'] },
    { n: 15, t: 'الضلع لف عكس عقارب الساعة ٩٠ درجة، وبعدها مع عقارب الساعة ٩٠ درجة. القياس الكلي؟', s: ['الدوران التاني عكس الأول، فبيلغي أثره.', '٩٠ − ٩٠ = ٠.', 'القياس = ' + DG(0) + '، والضلع رجع على الضلع الابتدائي.'] },
    { n: 16, t: 'في الرسم، الضلع النهائي على المحور الصادي السالب والسهم بيلف مع عقارب الساعة. القياس؟', fig: F(-90, 'على المحور الصادي السالب'), s: ['الضلع على المحور الصادي السالب يعني ربع دورة لتحت = ٩٠ درجة.', 'الاتجاه مع عقارب الساعة = سالب.', 'القياس = ' + DG(-90) + '.'] },
    { n: 17, t: 'في الرسم، الضلع النهائي على المحور السيني السالب والسهم بيلف مع عقارب الساعة. القياس؟', s: ['الضلع على المحور السيني السالب يعني نص دورة = ١٨٠ درجة.', 'الاتجاه مع عقارب الساعة = سالب.', 'القياس = ' + DG(-180) + '.'] },
    { n: 18, t: 'أنهي زاويتين ليهم نفس المقدار ونفس الاتجاه: ' + DG(80) + ' و' + DG(-80) + ' ولا ' + DG(80) + ' و' + DG(80) + '؟', s: ['' + DG(80) + ' و' + DG(-80) + ' نفس المقدار لكن اتجاهين مختلفين.', '' + DG(80) + ' و' + DG(80) + ' نفس المقدار ونفس الاتجاه.', 'الإجابة: ' + DG(80) + ' و' + DG(80) + '.'] },
    { n: 19, t: 'زاوية سالبة مقدارها ١٦٠ درجة. اكتبي القياس وحددي اتجاه الدوران.', s: ['سالبة يعني الإشارة −.', 'المقدار ١٦٠ درجة.', 'القياس = ' + DG(-160) + '، والاتجاه مع عقارب الساعة.'] },
    { n: 20, t: 'ضلع لف مع عقارب الساعة ٩٠ درجة، وبعدها عكس عقارب الساعة ٣٠ درجة. القياس النهائي؟', fig: F(-60, 'النتيجة: ' + DG(-60)), s: ['الدوران الأول: ' + DG(-90) + '.', 'الدوران التاني عكس الأول، فبنطرح: ٩٠ − ٣٠ = ٦٠ درجة.', 'الاتجاه الغالب مع عقارب الساعة، يبقى القياس = ' + DG(-60) + '.'] }
  ];

  PG.ex = function (c) {
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>أمثلة محلولة ✏️</h3><p>' + dig(EX.length) + ' مثال متدرج، كل واحد بخطواته. جرّبي بنفسك الأول وبعدين اضغطي «وريني الحل».</p>';
    c.appendChild(head);
    EX.forEach(e => {
      const s = document.createElement('section'); s.className = 'card'; c.appendChild(s);
      s.innerHTML = '<h3>مثال ' + dig(e.n) + '</h3><p>' + fmt(e.t) + '</p>' + (e.fig ? '<div class="s660box">' + e.fig + '</div>' : '');
      const ol = document.createElement('ol'); ol.className = 'stps'; s.appendChild(ol);
      const b = document.createElement('button'); b.className = 'btn sm2'; b.textContent = 'وريني الحل 👀'; s.appendChild(b);
      b.onclick = () => { ol.innerHTML = e.s.map(t => '<li>' + fmt(t) + '</li>').join(''); b.hidden = true; };
    });
  };

  /* ---------- النشاطين ---------- */
  PG.a1 = (c) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.cls1(s, {}); };
  PG.a2 = (c) => { const s = document.createElement('section'); s.className = 'card'; c.appendChild(s); W.cls2(s, {}); };

  /* ---------- التدريب ---------- */
  const LVN = { 1: 'الأول: أساسيات الإشارة 🌱', 2: 'الثاني: الوضع القياسي ✏️', 3: 'الثالث: من الوصف للقياس 🧠', 4: 'الرابع: تفكير ومقارنة 🎯' };
  function practicePage(c, x, lv) {
    const qs = setOf(lv), key = 'pr' + lv;
    const i = Math.min(x.P.pi[key] || 0, qs.length - 1);
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>المستوى ' + LVN[lv] + '</h3><p>سؤال في كل مرة، والتلميح والشرح مع كل إجابة.</p>';
    c.appendChild(head);
    const q = qs[i];
    x.ask(c, Object.assign({}, q, { id: key + '_' + q.id }), { head: 'سؤال ' + dig(i + 1) + ' من ' + dig(qs.length) });
    const nav = document.createElement('div'); nav.className = 's1nav';
    const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'السؤال اللي بعده ⬅️';
    b.onclick = () => { x.P.pi[key] = i + 1 >= qs.length ? 0 : i + 1; x.save(); PG[key](c, x); window.scrollTo(0, 0); };
    nav.appendChild(b); c.appendChild(nav);
  }
  PG.pr1 = (c, x) => practicePage(c, x, 1);
  PG.pr2 = (c, x) => practicePage(c, x, 2);
  PG.pr3 = (c, x) => practicePage(c, x, 3);
  PG.pr4 = (c, x) => practicePage(c, x, 4);

  /* ---------- الاختبار ---------- */
  PG.quiz = function (c, x) {
    const Q = B.quiz.map(id => B.byId[id]), TOT = Q.length, PASS = 7;
    const att = x.P.qzAtt || 0;
    const head = document.createElement('section'); head.className = 'card pink';
    head.innerHTML = '<h3>اختبار المهارة 🧠</h3><p>' + dig(TOT) + ' أسئلة، كل سؤال درجة، والنجاح ' + dig(PASS) + ' من ' + dig(TOT) + '.</p>' +
      '<small>الأسئلة والاختيارات بتيجي بترتيب مختلف في كل محاولة.</small>';
    c.appendChild(head);
    const items = shuf(Q.length, 's660q' + att).map(idx => {
      const q = Q[idx], oOrder = shuf(q.o.length, 's660o' + q.id + '_' + att);
      return { id: q.id, q: q, o: oOrder.map(j => q.o[j]), c: oOrder.indexOf(q.c) };
    });
    items.forEach((it, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<small>السؤال ' + dig(i + 1) + ' · درجة واحدة</small>';
      c.appendChild(s);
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
        '<p>' + (pass ? 'مبروك يا بطلة 🌸 عدّيتي الاختبار.' : 'محاولة كويسة 💗 راجعي النقاط اللي تحت وجرّبي تاني.') + '</p>';
      if (wrong.length) {
        html += '<p>الأسئلة اللي محتاجة مراجعة:</p><ol>' +
          wrong.map(it => '<li>' + fmt(it.q.t) + '<br><b>الإجابة الصحيحة: ' + fmt(it.q.o[it.q.c]) + '</b><br>' + fmt(it.q.w) + '</li>').join('') + '</ol>';
      } else html += '<p>كل الأسئلة صح! 🏆</p>';
      res.innerHTML = html;
      const again = document.createElement('button'); again.className = 'btn'; again.textContent = 'جرّبي تاني 🔄';
      again.onclick = () => {
        Object.keys(x.P.ans).forEach(k => { if (k.indexOf('qz') === 0) delete x.P.ans[k]; });
        x.P.qzAtt = att + 1; x.save(); PG.quiz(c, x); window.scrollTo(0, 0);
      };
      res.appendChild(again);
    };
  };

  /* ---------- الملخص ---------- */
  PG.sum = function (c) {
    const w = document.createElement('section'); c.appendChild(w);
    w.innerHTML = '<h3 class="s660h">🎀 ملخص الزوايا الموجبة والسالبة</h3>' +
      '<div style="display:grid;gap:10px;margin:10px 0">' +
      K.card('عكس عقارب الساعة ← زاوية موجبة',
        '<div style="max-width:150px;margin:2px auto 4px">' + axFig(60, { cap1: '' }) + '</div>' +
        K.txt('الضلع النهائي بيلف عكس عقارب الساعة.') +
        K.txt('الإشارة: + أو من غير إشارة.') +
        K.txt('مثال: ' + DG(60) + ' يعني دوران ٦٠ درجة عكس عقارب الساعة.')) +
      K.card('مع عقارب الساعة ← زاوية سالبة',
        '<div style="max-width:150px;margin:2px auto 4px">' + axFig(-60, { cap1: '' }) + '</div>' +
        K.txt('الضلع النهائي بيلف مع عقارب الساعة.') +
        K.txt('الإشارة: − لازم تتكتب.') +
        K.txt('مثال: ' + DG(-60) + ' يعني دوران ٦٠ درجة مع عقارب الساعة.')) +
      '</div>' +
      '<div class="s660box">' + TBL(['الحالة', 'القياس'], [
        ['عكس عقارب الساعة', 'موجب ' + DG(90)],
        ['مع عقارب الساعة', 'سالب ' + DG(-90)],
        ['مفيش دوران', DG(0)],
        ['الضلع على المحور الصادي الموجب', DG(90)],
        ['الضلع على المحور الصادي السالب', DG(-90)],
        ['الضلع على المحور السيني السالب', DG(180) + ' أو ' + DG(-180)]
      ]) + '</div>' +
      '<div class="s660box">' + TBL(['المصطلح', 'معناه'], [
        ['الوضع القياسي', 'الرأس في نقطة الأصل والضلع الابتدائي على المحور السيني الموجب'],
        ['المقدار', 'الرقم من غير إشارة، بيقول كام درجة'],
        ['الإشارة', 'بتقول الاتجاه: + عكس عقارب الساعة، − مع عقارب الساعة']
      ]) + '</div>';

    const w2 = document.createElement('section'); c.appendChild(w2);
    w2.innerHTML = '<h3 class="s660h">⚠️ خلي بالك من الأخطاء دي</h3>' +
      '<ul class="pts">' +
      '<li>الخلط بين اتجاه الدوران وإشارة الزاوية: الإشارة من الاتجاه بس.</li>' +
      '<li>افتكروا إن الرقم الكبير معناه موجب دايماً، والصح إن الإشارة من اتجاه السهم.</li>' +
      '<li>نسيان إشارة − في الزاوية السالبة وكتابتها كأنها موجبة.</li>' +
      '<li>اعتبار ' + DG(0) + ' زاوية موجبة أو سالبة، وهي مفيش دوران.</li>' +
      '<li>الخلط بين المقدار والإشارة: ' + DG(-40) + ' مقدارها ٤٠ درجة مش −٤٠.</li>' +
      '<li>رسم الضلع الابتدائي على المحور الصادي بدل السيني الموجب.</li>' +
      '<li>الخلط بين ' + DG(90) + ' و' + DG(-90) + ': نفس المقدار واتجاهين مختلفين.</li>' +
      '</ul>';
  };
})();
     
