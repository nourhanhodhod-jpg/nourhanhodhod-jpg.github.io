/* 🌸 مهارة «نظرية فيثاغورس» (s5k9):
   الأمثلة المحلولة + النشاطين + التدريب على ٣ مستويات + الاختبار + الملخص. */
(function () {
  const { dig, fmt } = FR;
  const G = window.S59G;
  const RT = S59G.RT;
  const PG = S59P.pg, ID = S59P.SKILL_ID;
  const B = window.S59;
  const W = window.LQ.wd59;
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };
  const setOf = lv => B.practice.filter(q => q.lv === lv);

  const css = document.createElement('style');
  css.textContent = `.sumq{list-style:none;padding:0;margin:0}
.sumq li{display:block;border-bottom:1px dashed var(--s);padding:8px 2px}
.sumq li span{display:block;font-size:.9em;color:#A3175A;font-weight:800;margin-bottom:2px}
.sumq li b{display:block;color:var(--deep)}
.sumlaw{list-style:none;padding:0;margin:0}
.sumlaw li{border-bottom:1px dashed var(--s);padding:10px 2px}
.sumlaw li b{display:block;color:var(--deep);margin-bottom:2px}
.sumlaw li,.sumlaw li span{direction:rtl;text-align:right}
.sumlaw li span{display:block;line-height:2}
.sumlaw li span i{display:block;font-style:normal;color:#A3175A;font-weight:800;font-size:.9em;margin-bottom:1px}`;
  document.head.appendChild(css);

  /* ---------- الأمثلة المحلولة ---------- */
  PG.ex = function (c, x) {
    const ex = [
      {
        t: 'مثال ١: إيجاد الوتر',
        html: 'مثلث قائم الزاوية طولا ضلعيه القائمين {{٣}} سم و{{٤}} سم، أوجد طول الوتر.',
        fig: G.tri({ h: '٣ سم', b: '٤ سم', c: '؟' }),
        steps: ['الوتر⁠² = {{٣² + ٤²}}', 'الوتر⁠² = {{٩ + ١٦ = ٢٥}}', 'الوتر = ' + RT('٢٥') + ' = ٥ سم']
      },
      {
        t: 'مثال ٢: إيجاد ضلع قائم',
        html: 'مثلث قائم الزاوية طول الوتر فيه {{١٣}} سم، وأحد ضلعيه القائمين {{٥}} سم، أوجد طول الضلع الآخر.',
        fig: G.tri({ h: '٥ سم', b: '؟', c: '١٣ سم' }),
        steps: ['الضلع المجهول⁠² = {{١٣² − ٥²}}', '= {{١٦٩ − ٢٥}}', '= {{١٤٤}}', 'الضلع المجهول = ' + RT('١٤٤') + ' = ١٢ سم']
      },
      {
        t: 'مثال ٣: السلّم على الحائط',
        html: 'سلّم طوله {{١٣}} مترًا يستند إلى حائط رأسي، وتبعد قاعدته عن الحائط {{٥}} أمتار. أوجد ارتفاع النقطة التي يصل إليها السلّم على الحائط.',
        fig: G.ladder({}),
        steps: ['السلّم هو الوتر، والمسافة عن الحائط ضلع قائم', 'الارتفاع⁠² = {{١٣² − ٥² = ١٦٩ − ٢٥ = ١٤٤}}', 'الارتفاع = ' + RT('١٤٤') + ' = ١٢ م']
      },
      {
        t: 'مثال ٤: التحقق بعكس النظرية',
        html: 'مثلث أطوال أضلاعه {{٦}} سم، {{٨}} سم، {{١٠}} سم. تحقق مما إذا كان المثلث قائم الزاوية.',
        fig: G.conv({ letters: true }),
        steps: ['أكبر ضلع هو {{١٠}}', '{{٦² + ٨² = ٣٦ + ٦٤ = ١٠٠}}', '{{١٠² = ١٠٠}}', 'الاتنين متساويين ← المثلث {{قائم الزاوية}}']
      }
    ];
    ex.forEach((e, i) => {
      const s = document.createElement('section'); s.className = 'card'; c.appendChild(s);
      s.innerHTML = '<h3>' + fmt(e.t) + '</h3><p>' + fmt(e.html) + '</p>';
      const d = document.createElement('div'); d.className = 's99box'; d.innerHTML = e.fig; s.appendChild(d);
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
    if (q.fig) { const d = document.createElement('div'); d.className = 's99box'; d.innerHTML = q.fig; head.appendChild(d); }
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
    const items = shuf(Q.length, 's59q' + att).map(idx => {
      const q = Q[idx], oOrder = shuf(q.o.length, 's59o' + q.id + '_' + att);
      return { id: q.id, q: q, o: oOrder.map(j => q.o[j]), c: oOrder.indexOf(q.c) };
    });
    items.forEach((it, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<small>السؤال ' + dig(i + 1) + ' · درجة واحدة</small>';
      c.appendChild(s);
      if (it.q.fig) { const d = document.createElement('div'); d.className = 's99box'; d.innerHTML = it.q.fig; s.appendChild(d); }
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
    s1.innerHTML = fmt('<h3>نظرية فيثاغورس كلها تحت بعض 🎀</h3>');
    const t = document.createElement('ul'); t.className = 'sumlaw'; s1.appendChild(t);
    t.innerHTML = fmt(
      '<li><b>نص النظرية</b><span><i>الوتر⁠²</i>{{الضلع القائم الأول⁠² + الضلع القائم الثاني⁠²}}</span></li>' +
      '<li><b>إيجاد طول الوتر</b><span><i>الوتر</i>' + RT('الضلع الأول⁠² + الضلع الثاني⁠²') + '</span></li>' +
      '<li><b>إيجاد ضلع قائم</b><span><i>الضلع القائم</i>' + RT('الوتر⁠² − الضلع الثاني⁠²') + '</span></li>' +
      '<li><b>عكس النظرية</b><span><i>الشرط</i>{{أكبر ضلع⁠² = مجموع مربعي الآخرين}}</span><span><i>النتيجة</i>{{المثلث قائم الزاوية}}</span></li>' +
      '<li><b>في المثلث أ ب ج القائم في ب</b><span><i>الوتر</i>{{أ ج}}</span><span><i>القائمان</i>{{أ ب و ب ج}}</span><span><i>الصيغة</i>{{أ ج⁠² = أ ب⁠² + ب ج⁠²}}</span></li>');
    const s2 = document.createElement('section'); s2.className = 'card'; c.appendChild(s2);
    s2.innerHTML = fmt('<h3>ثلاثيات فيثاغورس 🎀</h3><ul class="sumlaw">' +
      '<li><b>الأشهر</b><span><i>الثلاثي</i>{{٣ ، ٤ ، ٥}}</span></li>' +
      '<li><b>اللي بعده</b><span><i>الثلاثي</i>{{٥ ، ١٢ ، ١٣}}</span></li>' +
      '<li><b>ضعف الأول</b><span><i>الثلاثي</i>{{٦ ، ٨ ، ١٠}}</span></li>' +
      '<li><b>الأكبر</b><span><i>الثلاثي</i>{{٨ ، ١٥ ، ١٧}}</span></li></ul>');
    const s3 = document.createElement('section'); s3.className = 'card'; c.appendChild(s3);
    s3.innerHTML = fmt('<h3>تذكّر 🎀</h3><ul class="sumq">' +
      '<li><span>الشرط</span><b>النظرية تنطبق على المثلث القائم الزاوية فقط</b></li>' +
      '<li><span>القانون</span><b>مربع الوتر = مجموع مربعي الضلعين القائمين</b></li>' +
      '<li><span>لإيجاد الوتر</span><b>نجمع المربعين ثم نأخذ الجذر</b></li>' +
      '<li><span>لإيجاد ضلع قائم</span><b>نطرح من مربع الوتر ثم نأخذ الجذر</b></li>' +
      '<li><span>الوتر</span><b>دائمًا أطول أضلاع المثلث القائم</b></li>' +
      '<li><span>عكس النظرية</span><b>بنستخدمه للتحقق إذا كان المثلث قائم الزاوية أم لا</b></li></ul>');
    const s4 = document.createElement('section'); s4.className = 'card pink'; c.appendChild(s4);
    s4.innerHTML = fmt('<h3>خلي بالك من الأخطاء دي 💗</h3><ol class="stps">' +
      '<li>الوتر = <b>مجموع مربعي الضلعين</b>، مش مجموع الضلعين؛ {{٣ + ٤}} مش الوتر، الوتر {{٥}}.</li>' +
      '<li>لو المجهول ضلع قائم، بنستخدم <b>الطرح</b> مش الجمع.</li>' +
      '<li>الجذر آخر خطوة، بعد الجمع أو الطرح، مش قبلهم.</li>' +
      '<li>في السلم والحائط، <b>السلّم هو الوتر</b>، مش الحائط.</li>' +
      '<li>النظرية للمثلث <b>القائم فقط</b>؛ متستخدميهاش في مثلث عادي.</li></ol>');
    s4.insertAdjacentHTML('beforeend', '<p>' + fmt('ولو حبيتي تراجعي: معنى الوتر، ونص النظرية، وحالتي الجمع والطرح، والثلاثيات، وعكس النظرية.') + '</p>');
  };
})();
                                                                                                                                                                                                
