/* 🌸 صفحة مهارة: الحدود المتشابهة (الهيكل + مرحلة «افتكري»)
   كود المهارة بيتحسب لوحده من ترتيبها في قسم التعبيرات الجبرية في skills.js (بيدوّر على عنوان «الحدود المتشابهة»)، فمش محتاجة تغيّريه (هو s2k3).
   الملفات المكمّلة: s2k3-ui.js (الأدوات) و s2k3-b.js (الشرح) و s2k3-bank.js (الأسئلة) و s2k3-c.js (الأمثلة والتدريب والاختبار والملخص). */
(function () {
  const { dig, fmt, qcard } = FR;
  const TITLE = 'الحدود المتشابهة', SKILL_ID = 's2k' + ((typeof SECTIONS !== 'undefined' && SECTIONS[1].skills.indexOf(TITLE) + 1) || 3);
  
  const ORDER = [['r1', 0, 'الحد والمتغير والمعامل'], ['r2', 0, 'الجزء الحرفي والأس'], ['r3', 0, 'مكونات الحد الجبري'],
    ['l1', 1, 'ما معنى الحدود المتشابهة؟'], ['l2', 1, 'لماذا تعتبر الحدود متشابهة؟'], ['l3', 1, 'التشابه في متغير واحد'], ['l4', 1, 'هل اختلاف الأس يمنع التشابه؟'], ['l5', 1, 'التشابه في أكثر من متغير'], ['l6', 1, 'الحدود الثابتة'], ['l7', 1, 'اكتشفي الحدود المتشابهة في مقدار'],
    ['ex', 2, 'أمثلة محلولة'], ['pr1', 3, 'المستوى الأول: سهل'], ['pr2', 3, 'المستوى الثاني: متوسط'], ['pr3', 3, 'المستوى الثالث: متقدم'], ['quiz', 4, 'الاختبار النهائي'], ['sum', 5, 'ملخص المعلومة']];
  const STG = ['افتكري', 'افهمي', 'شوفي الحل', 'جربي', 'اختبري نفسك', 'الملخص'], ICO = ['🌱', '💡', '✏️', '🎮', '🧠', '🎀'];
  const LK = window.LK = {}, PG = LK.pg = {}; LK.ORDER = ORDER; LK.SKILL_ID = SKILL_ID;

  window.SKILL_PAGES = window.SKILL_PAGES || {};
  SKILL_PAGES[SKILL_ID] = function (root, api) {
    const P = api.get(SKILL_ID + '_prog') || {};
    P.page = P.page || 0; P.mx = P.mx || 0; ['ans', 'ex', 'pi', 'rv', 'st'].forEach(k => P[k] = P[k] || {});
    const save = () => api.set(SKILL_ID + '_prog', P);
    const go = i => { if (typeof i === 'string') i = ORDER.findIndex(x => x[0] === i); P.page = Math.max(0, Math.min(ORDER.length - 1, i)); P.mx = Math.max(P.mx, P.page); save(); draw(); window.scrollTo(0, 0); };
    const ask = (c, q, o) => {
      o = o || {}; const el = qcard(q, P.ans[q.id], { nm: api.nm(), head: o.head, nohint: o.nohint, onAnswer: (a, r, why) => { P.ans[q.id] = { a, r, why }; save(); if (o.after) o.after(a, r, el); } });
      c.appendChild(el); return el;
    };
    const ctx = { P, save, api, go, ask, gate: ok => { const b = root.querySelector('[data-n]'); if (b) b.disabled = !ok; } };
    function draw() {
      const [id, stg, title] = ORDER[P.page], n = ORDER.length;
      root.innerHTML = `<div class="crumb"><button class="sm" data-x="home">🏠 الأقسام</button><button class="sm" data-x="sec">⬅️ المهارات</button></div>
<section class="card pink"><div class="bow">👯</div><h2>${TITLE}</h2></section>
<nav class="stg" aria-label="مراحل المهارة">${STG.map((s, i) => `<button data-st="${i}" class="${i === stg ? 'on' : i < stg ? 'dn' : ''}" ${i === stg ? 'aria-current="step"' : ''}><span>${ICO[i]}</span><small>${s}</small></button>`).join('')}</nav>
<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round((P.page + 1) / n * 100)}"><i style="width:${(P.page + 1) / n * 100}%"></i></div>
<small>الصفحة ${dig(P.page + 1)} من ${dig(n)} · ${title}</small>
<div id="s2l"></div>
<div class="s1nav"><button class="btn" data-p ${P.page ? '' : 'disabled'}>➡️ السابق</button><button class="btn" data-n ${P.page < n - 1 ? '' : 'hidden'}>التالي ⬅️</button></div>`;
      const c = root.querySelector('#s2l');
      try { PG[id](c, ctx); } catch (e) { c.innerHTML = '<section class="card"><p>حصلت مشكلة بسيطة في عرض الصفحة 💗 جرّبي ترجعي للمهارات وتفتحيها تاني.</p></section>'; if (window.console) console.error(e); }
      root.querySelector('[data-p]').onclick = () => go(P.page - 1);
      root.querySelector('[data-n]').onclick = () => go(P.page + 1);
      root.querySelectorAll('[data-st]').forEach(b => b.onclick = () => go(ORDER.findIndex(x => x[1] === +b.dataset.st)));
      root.querySelectorAll('[data-x]').forEach(b => b.onclick = () => api.go(b.dataset.x, SKILL_ID));
    }
    draw();
  };

  const W = { anat: (s, a) => TS.anat(s, a), colorpair: (s, a) => LM.colorpair(s, a), fruit: s => LM.fruit(s), chk: (s, a) => LM.chk(s, a), grpview: (s, a) => LM.grpview(s, a) };
  /* ---------- محرك الدروس: أجزاء بتظهر واحدة واحدة ---------- */
  function part(box, x, p, id) {
    const s = document.createElement('section'); s.className = 'card'; box.appendChild(s);
    s.innerHTML = `<h3>${fmt(p.t)}</h3>${p.html ? '<p>' + fmt(p.html) + '</p>' : ''}${p.rule ? `<div class="rule">📌 ${fmt(p.rule)}</div>` : ''}`;
    if (p.wd) W[p.wd](s, p.wa);
    if (p.steps) {
      const ol = document.createElement('ol'); ol.className = 'stps'; s.appendChild(ol);
      const b = document.createElement('button'); b.className = 'btn sm2'; b.textContent = 'الخطوة التالية ⬇️'; s.appendChild(b);
      const draw = () => { const k = x.P.st[id] || 0; ol.innerHTML = p.steps.slice(0, k).map(t => `<li>${fmt(t)}</li>`).join(''); b.hidden = k >= p.steps.length; };
      b.onclick = () => { x.P.st[id] = (x.P.st[id] || 0) + 1; x.save(); draw(); }; draw();
    }
    (p.qs || []).forEach((q, j) => x.ask(s, Object.assign({}, q, { id: id + '_' + j })));
    return s;
  }
  LK.lesson = parts => { parts = VS.deep(parts); return (c, x) => {
    const key = ORDER[x.P.page][0], box = document.createElement('div'); c.appendChild(box);
    let k = x.P.rv[key] || 1; const nb = document.createElement('button'); nb.className = 'btn'; nb.style.display = 'block'; nb.style.margin = '0 auto';
    const end = () => { nb.remove(); if (k < parts.length) { nb.textContent = 'كمّلي ⬇️ (' + dig(k) + ' من ' + dig(parts.length) + ')'; c.appendChild(nb); } else { const d = document.createElement('p'); d.className = 'sc'; d.style.textAlign = 'center'; d.textContent = '🎀 خلصتي الدرس! كمّلي للصفحة اللي بعدها'; c.appendChild(d); } };
    for (let i = 0; i < k; i++) part(box, x, parts[i], key + i);
    nb.onclick = () => { const s = part(box, x, parts[k], key + k); k++; x.P.rv[key] = k; x.save(); end(); s.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    end();
  }; };

  /* ---------- مساعدات الأسئلة الصغيرة ---------- */
  const K = 'نشاط صغير';
  const kd = q => Object.assign(q, { kind: K });
  const M = (t, o, c, w) => kd({ type: 'mcq', t, o, c, w }), T = (t, c, w) => kd({ type: 'tf', t, c, w });
  LK.mk = { M, T, kd };
  const L = LK.lesson, Q = TS.mk;

  /* ---------- أولًا: افتكري المعلومة (بطاقات صغيرة) ---------- */
  PG.r1 = L([
    { t: '🧱 بطاقة: الحد الجبري', html: 'الحد الجبري جزء من المقدار الجبري يفصل بينه وبين الحدود الأخرى علامة <b>+</b> أو <b>−</b>. مثال: {{3س + 5ص - 2}} فيه ٣ حدود: {{3س}} ، {{5ص}} ، {{-2}}.', qs: [kd(TS.mk.count('4س - 7ص + 1'))] },
    { t: '🔤 بطاقة: المتغير', html: 'المتغير رمز (حرف) بيمثل عددًا قيمته ممكن تتغير، زي {{س}} و{{ص}} و{{ع}}.', qs: [M('أي الآتي متغير؟', ['{{س}}', '{{7}}', '{{+}}'], 0, 'الحرف {{س}} هو المتغير.')] },
    { t: '🔢 بطاقة: المعامل العددي', html: 'المعامل العددي هو العدد المضروب في الجزء الحرفي (بإشارته). معامل {{س}} في {{5س}} هو {{5}}، وفي {{-س}} هو {{-1}}.', qs: [kd(Q.coef('-6ص')), kd(Q.coef('س^2'))] }
  ]);
  PG.r2 = L([
    { t: '🔠 بطاقة: الجزء الحرفي', html: 'الجزء الحرفي هو الحروف (المتغيرات) بأسّها من غير المعامل. في {{5س}} الجزء الحرفي {{س}}، وفي {{3س^2ص}} الجزء الحرفي {{س^2ص}}.', qs: [kd(Q.lit('4سص')), kd(Q.lit('-7س^2'))] },
    { t: '🔺 بطاقة: الأس', html: 'الأس هو العدد الصغير فوق المتغير، وبيقول كام مرة اتضرب المتغير في نفسه: {{س^2 = س × س}}. والمتغير من غير أس مكتوب أسه {{1}}.', qs: [M('أس {{ص}} في {{4ص}} هو:', ['{{1}} (ضمنيًا)', '{{4}}', '{{0}}'], 0, 'لو مفيش أس مكتوب فالأس ١.'), M('أس {{س}} في {{3س^2}} هو:', ['{{2}}', '{{3}}', '{{1}}'], 0, 'الأس هو العدد الصغير فوق {{س}}.')] }
  ]);
  PG.r3 = L([
    { t: '🔬 مكونات الحد الجبري', html: 'جرّبي الأداة على الأمثلة دي، وشوفي المعامل والمتغير والأس لكل حد:', wd: 'anat', wa: [['5س', '3س^2', '4ص', '2سص', '7']], qs: [M('في {{2سص}} أس كل متغير:', ['{{1}} لكل واحد', '{{2}}', '{{0}}'], 0, 'مفيش أس مكتوب، فهو ١ ضمنيًا.'), M('{{7}} هو:', ['حد ثابت مفيهوش متغيرات', 'حد فيه متغير', 'مقدار'], 0, 'عدد من غير متغير = حد ثابت.')] }
  ]);
})();
        
