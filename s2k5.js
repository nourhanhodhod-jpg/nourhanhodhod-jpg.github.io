/* 🌸 صفحة مهارة: تبسيط المقادير الجبرية (الهيكل + مرحلة «افتكري»)
   كود المهارة بيتحسب لوحده من ترتيبها في قسم التعبيرات الجبرية في skills.js (بيدوّر على عنوان «تبسيط المقادير الجبرية»)، فمش محتاجة تغيّريه (هو s2k5).
   الملفات المكمّلة: s2k5-ui.js (الأدوات) و s2k5-b.js (الشرح) و s2k5-bank.js (الأسئلة) و s2k5-c.js (الأمثلة والتدريب والاختبار والملخص). */
(function () {
  const { dig, fmt, qcard } = FR;
  const TITLE = 'تبسيط المقادير الجبرية', SKILL_ID = 's2k' + ((typeof SECTIONS !== 'undefined' && SECTIONS[1].skills.indexOf(TITLE) + 1) || 5);
  
  const ORDER = [['r1', 0, 'الحد والمعامل والثابت'], ['r2', 0, 'الحدود المتشابهة'], ['r3', 0, 'جمع وطرح الأعداد الموجبة والسالبة'], ['r4', 0, 'فك القوس المسبوق بسالب'],
    ['l1', 1, 'ما المقصود بتبسيط المقدار؟'], ['l2', 1, 'جمع الحدود المتشابهة'], ['l3', 1, 'طرح الحدود المتشابهة'], ['l4', 1, 'المعاملات السالبة'], ['l5', 1, 'أكثر من متغير'], ['l6', 1, 'فك الأقواس ثم التبسيط'], ['l7', 1, 'مسائل أكثر تعقيدًا'],
    ['ex', 2, 'أمثلة محلولة'], ['pr1', 3, 'المستوى الأول: سهل'], ['pr2', 3, 'المستوى الثاني: متوسط'], ['pr3', 3, 'المستوى الثالث: متقدم'], ['quiz', 4, 'الاختبار النهائي'], ['sum', 5, 'ملخص المعلومة']];
  const STG = ['افتكري', 'افهمي', 'شوفي الحل', 'جربي', 'اختبري نفسك', 'الملخص'], ICO = ['🌱', '💡', '✏️', '🎮', '🧠', '🎀'];
  const SP = window.SP = {}, PG = SP.pg = {}; SP.ORDER = ORDER; SP.SKILL_ID = SKILL_ID;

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

  const W = { gather: (s, a) => SG.gather(s, a), signs: (s, a) => SG.signs(s, a), anat: (s, a) => TS.anat(s, a) };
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
  SP.lesson = parts => { parts = VS.deep(parts); return (c, x) => {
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
  SP.mk = { M, T, kd };
  const L = SP.lesson, Q = TS.mk;

  /* ---------- أولًا: افتكري المعلومة (بطاقات صغيرة) ---------- */
  PG.r1 = L([
    { t: '🧱 بطاقة: الحد الجبري', html: 'الحد الجبري جزء من المقدار تفصله علامة <b>+</b> أو <b>−</b>. في {{3س - 5ص + 7}} ٣ حدود: {{3س}} و{{-5ص}} و{{7}}.', qs: [kd(Q.count('4س - 7ص + 1'))] },
    { t: '🔢 بطاقة: المعامل والحد الثابت', html: 'المعامل هو العدد المضروب في المتغير (بإشارته): معامل {{3س}} هو {{3}}، ومعامل {{-5ص}} هو {{-5}}. والحد الثابت عدد من غير متغير زي {{7}}.', qs: [kd(Q.coef('-6ص')), M('الحد الثابت في {{4س + 9}} هو:', ['{{9}}', '{{4}}', '{{س}}'], 0, '{{9}} عدد من غير متغير.')] }
  ]);
  PG.r2 = L([
    { t: '👯 بطاقة: الحدود المتشابهة', html: 'الحدود المتشابهة هي اللي لها <b>نفس الجزء الحرفي</b> (نفس المتغيرات بنفس الأسس)، حتى لو المعاملات مختلفة. {{3س}} و{{7س}} متشابهان، لكن {{3س}} و{{3ص}} لأ، و{{3س}} و{{3س^2}} لأ.', qs: [M('أي الحدود الآتية يشبه {{5ص}}؟', ['{{-2ص}}', '{{5س}}', '{{5ص^2}}'], 0, 'نفس الجزء الحرفي {{ص}}.'), M('هل {{4س^2}} و{{4س}} متشابهان؟', ['لأ، الأس مختلف', 'أيوه، المعامل واحد', 'أيوه، الحرف واحد'], 0, 'اختلاف الأس يخلي الجزء الحرفي مختلف.')] },
    { t: '🎨 شوفيها بالألوان', html: 'كل لون هو جزء حرفي. الحدود اللي لها نفس اللون هي المتشابهة:', wd: 'gather', wa: [['3س+2ص+5س-ص']] }
  ]);
  PG.r3 = L([
    { t: '➕➖ بطاقة: الأعداد الموجبة والسالبة', html: 'لو الإشارتان واحدة نجمع ونحتفظ بالإشارة: {{(-3) + (-4) = -7}}. ولو مختلفتين نطرح الأصغر من الأكبر (القيمة المطلقة) ونأخذ إشارة الأكبر: {{5 + (-8) = -3}} و{{-2 + 7 = 5}}.', qs: [M('{{-3 + 5}} =', ['{{2}}', '{{-2}}', '{{8}}'], 0, 'الإشارتان مختلفتان: ٥ − ٣ = ٢ وإشارة الأكبر موجبة.'), M('{{4 - 9}} =', ['{{-5}}', '{{5}}', '{{-13}}'], 0, '٩ أكبر من ٤ وإشارته سالبة: {{4 - 9 = -5}}.'), M('{{-4 - 2}} =', ['{{-6}}', '{{-2}}', '{{6}}'], 0, 'إشارتان واحدة (سالب وسالب): نجمع ٤ + ٢ = ٦ ونحتفظ بالسالب.')] }
  ]);
  PG.r4 = L([
    { t: '🔓 بطاقة: القوس المسبوق بسالب', html: 'علامة − قبل القوس بتغيّر إشارة <b>كل</b> حد جوه القوس: {{-(س+3) = -س - 3}} و{{-(2س-5) = -2س + 5}}. وعلامة + قبل القوس ما بتغيّرش حاجة.', qs: [M('{{-(س+4)}} بعد فك القوس تساوي:', ['{{-س - 4}}', '{{-س + 4}}', '{{س - 4}}'], 0, 'السالب بيغيّر إشارة كل الحدود جوه القوس.'), M('{{5س - (2س - 1)}} بعد فك القوس (من غير جمع):', ['{{5س - 2س + 1}}', '{{5س - 2س - 1}}', '{{5س + 2س + 1}}'], 0, 'السالب بيقلب إشارة {{2س}} و{{-1}}.')] }
  ]);
})();
      
