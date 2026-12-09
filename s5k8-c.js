/* 🌸 مهارة «المحيط والمساحة» (s5k8):
   الأمثلة المحلولة + النشاطين + التدريب على ٣ مستويات + الاختبار + الملخص. */
(function () {
  const { dig, fmt } = FR;
  const G = window.S58G;
  const PG = S58P.pg, ID = S58P.SKILL_ID;
  const B = window.S58;
  const W = window.LQ.wd58;
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };
  const setOf = lv => B.practice.filter(q => q.lv === lv);

  const css = document.createElement('style');
  css.textContent = `.s58h{font-family:'Marhey',Tahoma,sans-serif;font-size:1.05rem;font-weight:700;color:var(--deep);margin:20px 2px 10px}
.s58cards{display:flex;flex-direction:column;gap:12px}
.s58c{position:relative;background:#FFB3D1;border:1px solid rgba(0,0,0,.10);border-radius:18px;padding:14px}
.s58c .row{display:flex;align-items:center;gap:10px;direction:rtl}
.s58c .fig{width:92px;height:92px;flex:0 0 92px}
.s58c .fig svg{display:block;width:100%;height:100%}
.s58c .body{flex:1;min-width:0}
.s58c .nm{font-family:'Marhey',Tahoma,sans-serif;font-size:18px;font-weight:800;color:#111;margin:0 0 8px;padding:0 0 6px 32px;border-bottom:1px solid rgba(0,0,0,.16);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s58c.rec .nm{font-size:16.5px}
.s58c .ln{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:5px;font-size:14px;color:#2B2B2B;font-weight:600;margin:0 0 6px;line-height:1.85}
.s58c .ln .v{white-space:nowrap}
.s58c .ln:last-child{margin-bottom:0}
.s58c .k{font-size:12px;color:#6E6E6E;font-weight:700;white-space:nowrap}
.s58c .bow58{position:absolute;top:9px;left:11px;width:28px;height:19px}
.slb{font-family:'Cairo',Tahoma,sans-serif;font-weight:700;font-size:13px;fill:#4F4F4F;stroke:none}`;
  document.head.appendChild(css);

  /* ---------- الأمثلة المحلولة ---------- */
  PG.ex = function (c, x) {
    const ex = [
      {
        t: 'مثال ١: مربع',
        html: 'مربع طول ضلعه {{٦}} سم، أوجد محيطه ومساحته.',
        fig: G.square({ s: '٦' }),
        steps: ['قانون المحيط: {{٤ × طول الضلع}}', 'المحيط = {{٤ × ٦ = ٢٤}} سم', 'قانون المساحة: {{الضلع × الضلع}}', 'المساحة = {{٦ × ٦ = ٣٦}} سم²']
      },
      {
        t: 'مثال ٢: مستطيل',
        html: 'مستطيل طوله {{٨}} سم وعرضه {{٥}} سم، أوجد محيطه ومساحته.',
        fig: G.rect({ lw: '٨', lh: '٥' }),
        steps: ['قانون المحيط: {{٢ × (الطول + العرض)}}', 'المحيط = {{٢ × (٨ + ٥) = ٢٦}} سم', 'المساحة = {{٨ × ٥ = ٤٠}} سم²']
      },
      {
        t: 'مثال ٣: مثلث',
        html: 'مثلث طول قاعدته {{١٠}} سم وارتفاعه {{٦}} سم، أوجد مساحته.',
        fig: G.triangle({ lb: '١٠', lh: '٦' }),
        steps: ['قانون المساحة: {{1/2 × القاعدة × الارتفاع}}', 'المساحة = {{1/2 × ١٠ × ٦ = ٣٠}} سم²']
      },
      {
        t: 'مثال ٤: دائرة',
        html: 'دائرة نصف قطرها {{٧}} سم، أوجد محيطها ومساحتها، باعتبار π = ٢٢⁄٧.',
        fig: G.circ({ r: '٧' }),
        steps: ['قانون المحيط: {{٢ × π × نق}}', 'المحيط = {{٢ × ٢٢⁄٧ × ٧ = ٤٤}} سم', 'قانون المساحة: {{π × نق²}}', 'المساحة = {{٢٢⁄٧ × ٧ × ٧ = ١٥٤}} سم²']
      }
    ];
    ex.forEach((e, i) => {
      const s = document.createElement('section'); s.className = 'card'; c.appendChild(s);
      s.innerHTML = '<h3>' + fmt(e.t) + '</h3><p>' + fmt(e.html) + '</p>';
      const d = document.createElement('div'); d.className = 's88box'; d.innerHTML = e.fig; s.appendChild(d);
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
    if (q.fig) { const d = document.createElement('div'); d.className = 's88box'; d.innerHTML = q.fig; head.appendChild(d); }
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
    const items = shuf(Q.length, 's58q' + att).map(idx => {
      const q = Q[idx], oOrder = shuf(q.o.length, 's58o' + q.id + '_' + att);
      return { id: q.id, q: q, o: oOrder.map(j => q.o[j]), c: oOrder.indexOf(q.c) };
    });
    items.forEach((it, i) => {
      const s = document.createElement('section'); s.className = 'card';
      s.innerHTML = '<small>السؤال ' + dig(i + 1) + ' · درجة واحدة</small>';
      c.appendChild(s);
      if (it.q.fig) { const d = document.createElement('div'); d.className = 's88box'; d.innerHTML = it.q.fig; s.appendChild(d); }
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

  /* ---------- رسومات صغيرة للشكل في الملخص ---------- */
  const ico = b => '<svg viewBox="0 0 120 120" role="img" aria-hidden="true" fill="none" stroke="#2B2B2B" stroke-width="1.5" stroke-linejoin="round">' + b + '</svg>';
  const BOW = '<svg class="bow58" viewBox="0 0 44 30" aria-hidden="true">' +
    '<g fill="#EE5C93" stroke="#B0355F" stroke-width="1.7" stroke-linejoin="round">' +
    '<path d="M22 15C17.6 7.4 8.6 3.4 4.6 7.8 .6 12.2 5.4 20.6 13.2 19.7 17.6 19.2 20.6 17.4 22 15z"/>' +
    '<path d="M22 15c4.4-7.6 13.4-11.6 17.4-7.2 4 4.4-.8 12.8-8.6 11.9C26.4 19.2 23.4 17.4 22 15z"/>' +
    '</g>' +
    '<circle cx="22" cy="15.3" r="3.5" fill="#C33F6D" stroke="#9E2C52" stroke-width="1.2"/>' +
    '<ellipse cx="16.2" cy="10.4" rx="1.7" ry="1.2" fill="#fff" opacity=".95" transform="rotate(-28 16.2 10.4)"/></svg>';
  const lb = (x, y, t) => '<text class="slb" x="' + x + '" y="' + y + '" text-anchor="middle">' + t + '</text>';
  const dash = (x1, y1, x2, y2) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke-dasharray="5 4" stroke-width="1.6"/>';
  const ICO = {
    /* المربع: الضلع */
    sq: ico('<rect x="8" y="8" width="104" height="104"/>' + lb(60, 88, 'الضلع')),
    /* المستطيل: الطول والعرض */
    rect: ico('<rect x="6" y="26" width="108" height="68"/>' + lb(60, 114, 'الطول') + lb(36, 64, 'العرض')),
    /* المثلث: القاعدة والارتفاع */
    tri: ico('<polygon points="18,96 114,96 72,16"/>' + dash(72, 16, 72, 96) +
      lb(60, 114, 'القاعدة') + lb(24, 34, 'الارتفاع') + dash(46, 38, 68, 46)),
    /* متوازي الأضلاع: القاعدة والارتفاع */
    para: ico('<polygon points="14,96 110,96 104,20 8,20"/>' + dash(76, 20, 76, 96) +
      lb(60, 114, 'القاعدة') + lb(34, 60, 'الارتفاع')),
    /* المعين: القطران ق١ و ق٢ */
    rhom: ico('<polygon points="60,6 116,56 60,106 4,56"/>' + dash(4, 56, 116, 56) + dash(60, 6, 60, 106) +
      lb(33, 47, 'ق١') + lb(74, 31, 'ق٢')),
    /* شبه المنحرف: القاعدتان والارتفاع */
    trap: ico('<polygon points="6,96 114,96 82,20 38,20"/>' + dash(82, 20, 82, 96) +
      lb(60, 12, 'ق١') + lb(60, 114, 'ق٢') + lb(44, 60, 'الارتفاع')),
    /* الدائرة: نق */
    circ: ico('<circle cx="60" cy="58" r="48"/>' + dash(60, 58, 108, 58) +
      '<circle cx="60" cy="58" r="2.4" fill="var(--deep)" stroke="none"/>' + lb(86, 50, 'نق')),
    poly: ico('<polygon points="10,94 30,20 74,12 112,44 94,96"/>')
  };
  const row = (ic, name) => '<div class="srow"><span class="sicon">' + (ic || '') + '</span><b class="sname">' + fmt(name) + '</b></div>';

  /* ---------- الملخص ---------- */
  PG.sum = function (c, x) {
    const LAWS = [
      ['sq', 'المربع', '٤ × طول الضلع', 'الضلع × الضلع'],
      ['rect', 'المستطيل', '٢ × (الطول + العرض)', 'الطول × العرض'],
      ['tri', 'المثلث', 'مجموع الأضلاع الثلاثة', '1/2 × القاعدة × الارتفاع'],
      ['para', 'متوازي الأضلاع', '٢ × (القاعدة + الضلع)', 'القاعدة × الارتفاع'],
      ['rhom', 'المعين', '٤ × طول الضلع', '1/2 × ق١ × ق٢'],
      ['trap', 'شبه المنحرف', 'مجموع الأضلاع الأربعة', '1/2 × (ق١ + ق٢) × ع'],
      ['circ', 'الدائرة', '٢ × π × نق', 'π × نق²']
    ];
    const REC = [
      ['poly', 'المحيط', 'مجموع أطوال أضلاع الشكل'],
      ['sq', 'مساحة المربع', 'الضلع × الضلع'],
      ['rect', 'مساحة المستطيل', 'الطول × العرض'],
      ['tri', 'مساحة المثلث', '1/2 × القاعدة × الارتفاع'],
      ['para', 'مساحة متوازي الأضلاع', 'القاعدة × الارتفاع'],
      ['rhom', 'مساحة المعين', '1/2 × حاصل ضرب القطرين'],
      ['trap', 'مساحة شبه المنحرف', '1/2 × مجموع القاعدتين × الارتفاع'],
      ['circ', 'محيط الدائرة', '٢ × π × نق'],
      ['circ', 'مساحة الدائرة', 'π × نق²'],
      ['', 'الوحدات', 'المحيط طولي، والمساحة مربعة']
    ];
    const line = (k, v) => '<p class="ln">' + (k ? '<span class="k">' + k + '</span><span class="eq">=</span>' : '') + '<span class="v">' + fmt('{{' + v + '}}') + '</span></p>';
    const card = (ic, name, lines, cls) => '<section class="s58c' + (cls ? ' ' + cls : '') + '">' + BOW +
      '<div class="row">' + (ic ? '<div class="fig">' + ic + '</div>' : '') +
      '<div class="body"><div class="nm">' + fmt(name) + '</div>' + lines + '</div></div></section>';
    const box = document.createElement('div'); c.appendChild(box);
    box.innerHTML = '<h4 class="s58h">' + fmt('قوانين المحيط والمساحة 🎀') + '</h4>' +
      '<div class="s58cards">' + LAWS.map(r => card(ICO[r[0]], r[1], line('المحيط', r[2]) + line('المساحة', r[3]))).join('') + '</div>' +
      '<h4 class="s58h">' + fmt('تذكّر 🎀') + '</h4>' +
      '<div class="s58cards">' + REC.map(r => card(ICO[r[0]], r[1], line('', r[2]), 'rec')).join('') + '</div>';
    const s3 = document.createElement('section'); s3.className = 'card pink'; c.appendChild(s3);
    s3.innerHTML = fmt('<h3>خلي بالك من الأخطاء دي 💗</h3><ol class="stps">' +
      '<li>محيط المربع <b>٤ × الضلع</b>، ومساحته <b>الضلع × الضلع</b>؛ متخلطيش بينهم.</li>' +
      '<li>مساحة المثلث فيها <b><span class="fr"><span class="fn">١</span><span class="fd">٢</span></span></b>، ولو نسيتيها الناتج بيبقى الضعف.</li>' +
      '<li>في متوازي الأضلاع الارتفاع <b>عمودي</b> على القاعدة، مش الضلع المايل.</li>' +
      '<li>في الدائرة <b>نق</b> هو نصف القطر؛ لو عندك القطر اقسميه على ٢ الأول.</li>' +
      '<li>المحيط بوحدات <b>طولية</b>، والمساحة بوحدات <b>مربعة</b>.</li></ol>');
    s3.insertAdjacentHTML('beforeend', '<p>' + fmt('ولو حبيتي تراجعي: معنى المحيط والمساحة، وقوانين الأشكال السبعة، وإمتى تستخدمي π ونق.') + '</p>');
  };
})();
  
