/* 🌸 صفحة مهارة: التحليل وإخراج العامل المشترك (الهيكل + مرحلة «افتكري»)
   كود المهارة بيتحسب لوحده من ترتيبها في قسم التعبيرات الجبرية في skills.js (بيدوّر على عنوان «التحليل وإخراج العامل المشترك»)، فمش محتاجة تغيّريه (هو s2k6).
   الملفات المكمّلة: s2k6-ui.js (الأدوات) و s2k6-b.js (الشرح) و s2k6-bank.js (الأسئلة) و s2k6-c.js (الأمثلة والتدريب والاختبار والملخص). */
(function () {
  const { dig, fmt, qcard } = FR;
  const TITLE = 'التحليل وإخراج العامل المشترك', SKILL_ID = 's2k' + ((typeof SECTIONS !== 'undefined' && SECTIONS[1].skills.indexOf(TITLE) + 1) || 6);
  
  const ORDER = [['r1', 0, 'الحد والمعامل والجزء الحرفي'], ['r2', 0, 'عوامل الأعداد والعوامل المشتركة'], ['r3', 0, 'قواعد ضرب الإشارات'], ['r4', 0, 'خاصية التوزيع وفك الأقواس'],
    ['l1', 1, 'ما المقصود بالتحليل؟'], ['l2', 1, 'العامل المشترك العددي'], ['l3', 1, 'العامل المشترك الحرفي'], ['l4', 1, 'العامل العددي والحرفي معًا'], ['l5', 1, 'العامل المشترك مع الإشارات السالبة'], ['l6', 1, 'ثلاثة حدود أو أكثر'], ['l7', 1, 'مسائل متنوعة وتطبيقات'],
    ['ex', 2, 'أمثلة محلولة'], ['pr1', 3, 'المستوى الأول: سهل'], ['pr2', 3, 'المستوى الثاني: متوسط'], ['pr3', 3, 'المستوى الثالث: متقدم'], ['quiz', 4, 'الاختبار النهائي'], ['sum', 5, 'ملخص المعلومة']];
  const STG = ['افتكري', 'افهمي', 'شوفي الحل', 'جربي', 'اختبري نفسك', 'الملخص'], ICO = ['🌱', '💡', '✏️', '🎮', '🧠', '🎀'];
  const FC = window.FC = {}, PG = FC.pg = {}; FC.ORDER = ORDER; FC.SKILL_ID = SKILL_ID;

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

  const W = { fsplit: (s, a) => FG.fsplit(s, a), inverse: (s, a) => FG.inverse(s, a), anat: (s, a) => TS.anat(s, a) };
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
  FC.lesson = parts => { parts = VS.deep(parts); return (c, x) => {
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
  FC.mk = { M, T, kd };
  const L = FC.lesson, Q = TS.mk;

  /* ---------- أولًا: افتكري المعلومة (بطاقات صغيرة) ---------- */
  PG.r1 = L([
    { t: '🧱 بطاقة: الحد الجبري', html: 'الحد الجبري جزء من المقدار تفصله علامة <b>+</b> أو <b>−</b>. في {{4س^2 - 6س + 8}} ٣ حدود: {{4س^2}} و{{-6س}} و{{8}}.', qs: [kd(TS.mk.count('4س - 7ص + 1'))] },
    { t: '🔠 بطاقة: المعامل والجزء الحرفي', html: 'في {{12س^2ص}} المعامل {{12}} والجزء الحرفي {{س^2ص}}.', wd: 'anat', wa: [['12س^2ص', '-6س', '9']], qs: [kd(TS.mk.coef('-6ص')), kd(TS.mk.lit('5س^2ص'))] }
  ]);
  PG.r2 = L([
    { t: '🔢 بطاقة: عوامل العدد', html: 'عوامل العدد هي الأعداد اللي بتقسمه من غير باقي. عوامل {{12}}: {{1}} و{{2}} و{{3}} و{{4}} و{{6}} و{{12}}. وعوامل {{18}}: {{1}} و{{2}} و{{3}} و{{6}} و{{9}} و{{18}}.', qs: [M('عوامل العدد {{10}} هي:', ['{{1}} و{{2}} و{{5}} و{{10}}', '{{2}} و{{5}} بس', '{{1}} و{{10}} بس'], 0, '{{10}} بتقبل القسمة على {{1}} و{{2}} و{{5}} و{{10}}.')] },
    { t: '🤝 بطاقة: العوامل المشتركة', html: 'العوامل المشتركة بين {{12}} و{{18}} هي: {{1}} و{{2}} و{{3}} و{{6}}، وأكبرها {{6}}.', qs: [kd(FG.mk.num(8, 12)), kd(FG.mk.num(15, 25))] }
  ]);
  PG.r3 = L([
    { t: '✖️ بطاقة: ضرب الإشارات', html: 'موجب × موجب = موجب · سالب × سالب = موجب · موجب × سالب = سالب · سالب × موجب = سالب.', qs: [M('{{(-3) × 4}} =', ['{{-12}}', '{{12}}', '{{-7}}'], 0, 'سالب × موجب = سالب.'), M('{{(-2) × (-5)}} =', ['{{10}}', '{{-10}}', '{{-7}}'], 0, 'سالب × سالب = موجب.')] }
  ]);
  PG.r4 = L([
    { t: '🔓 بطاقة: خاصية التوزيع', html: 'العامل الخارجي بيتضرب في كل حد جوه القوس: {{3(س+2) = 3س + 6}} و{{2س(س-4) = 2س^2 - 8س}}. والتحليل هيرجّعنا العكس.', qs: [kd(DM.mk.exp('4(س+5)')), M('{{5(2س-3)}} بعد فك الأقواس =', ['{{10س - 15}}', '{{10س - 3}}', '{{7س - 3}}'], 0, 'نضرب {{5}} في كل حد: {{10س}} و{{-15}}.')] },
    { t: '🔄 شوفي العلاقة', html: 'اضغطي «اقلبي» وشوفي فك الأقواس والتحليل وهما بيتبادلوا:', wd: 'inverse', wa: [['3س+6', '5س-10']] }
  ]);
})();
                                                                                                                                            
