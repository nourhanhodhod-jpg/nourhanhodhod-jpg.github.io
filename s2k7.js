/* 🌸 صفحة مهارة: المتطابقات الشهيرة (الهيكل + مرحلة «افتكري»)
   كود المهارة بيتحسب لوحده من ترتيبها في قسم التعبيرات الجبرية في skills.js (بيدوّر على عنوان «المتطابقات الشهيرة»)، فمش محتاجة تغيّريه (هو s2k7).
   الملفات المكمّلة: s2k7-ui.js (الأدوات) و s2k7-b.js (الشرح) و s2k7-bank.js (الأسئلة) و s2k7-c.js (الأمثلة والتدريب والاختبار والملخص). */
(function () {
  const { dig, fmt, qcard } = FR;
  const TITLE = 'المتطابقات الشهيرة', SKILL_ID = 's2k' + ((typeof SECTIONS !== 'undefined' && SECTIONS[1].skills.indexOf(TITLE) + 1) || 7);
  
  const ORDER = [['r1', 0, 'ضرب حد في مقدار'], ['r2', 0, 'ضرب مقدار في مقدار'], ['r3', 0, 'جمع الحدود المتشابهة'], ['r4', 0, 'إخراج العامل المشترك'], ['r5', 0, 'تربيع الأعداد وضرب الإشارات'],
    ['l1', 1, 'ما المقصود بالمتطابقة؟'], ['l2', 1, 'مربع مجموع حدين'], ['l3', 1, 'مربع الفرق بين حدين'], ['l4', 1, 'الفرق بين مربعين'], ['l5', 1, 'المتطابقات في فك الأقواس'], ['l6', 1, 'المتطابقات في التحليل'], ['l7', 1, 'التمييز بين المتطابقات'],
    ['ex', 2, 'أمثلة محلولة'], ['pr1', 3, 'المستوى الأول: سهل'], ['pr2', 3, 'المستوى الثاني: متوسط'], ['pr3', 3, 'المستوى الثالث: متقدم'], ['quiz', 4, 'الاختبار النهائي'], ['sum', 5, 'ملخص المتطابقات']];
  const STG = ['افتكري', 'افهمي', 'شوفي الحل', 'جربي', 'اختبري نفسك', 'الملخص'], ICO = ['🌱', '💡', '✏️', '🎮', '🧠', '🎀'];
  const IK = window.IK = {}, PG = IK.pg = {}; IK.ORDER = ORDER; IK.SKILL_ID = SKILL_ID;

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

  const W = { ptable: (s, a) => IG.ptable(s, a), idtest: (s, a) => IG.idtest(s, a), kinds: (s, a) => IG.kinds(s, a) };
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
  IK.lesson = parts => { parts = VS.deep(parts); return (c, x) => {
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
  IK.mk = { M, T, kd };
  const L = IK.lesson, Q = TS.mk;

  /* ---------- أولًا: افتكري المعلومة (بطاقات صغيرة) ---------- */
  const mq = (e, v) => kd(DM.mk.exp(e, v));
  PG.r1 = L([
    { t: '✖️ بطاقة: ضرب حد في مقدار', html: 'بنضرب الحد في كل حد جوه القوس (خاصية التوزيع): {{3(س+2) = 3س + 6}} و{{2س(س-5) = 2س^2 - 10س}}.', qs: [mq('4(س+3)'), M('{{س(س+7)}} =', ['{{س^2 + 7س}}', '{{س^2 + 7}}', '{{2س + 7}}'], 0, 'س × س = س² و س × ٧ = ٧س.')] }
  ]);
  PG.r2 = L([
    { t: '✖️ بطاقة: ضرب قوسين', html: 'كل حد في القوس الأول بيتضرب في كل حد في القوس التاني، وبعدين نجمع المتشابه: {{(س+2)(س+3) = س^2 + 3س + 2س + 6 = س^2 + 5س + 6}}.', wd: 'ptable', wa: [[['س+2', 'س+3']]], qs: [M('{{(س+1)(س+4)}} =', ['{{س^2 + 5س + 4}}', '{{س^2 + 4}}', '{{س^2 + 5}}'], 0, 'س×س + س×٤ + ١×س + ١×٤ = س² + ٥س + ٤.')] }
  ]);
  PG.r3 = L([
    { t: '👯 بطاقة: جمع وطرح الحدود المتشابهة', html: 'بنجمع معاملات الحدود اللي نفس جزئها الحرفي: {{3س + 5س = 8س}} و{{4س - 9س = -5س}}.', qs: [M('{{6س - 2س + س}} =', ['{{5س}}', '{{9س}}', '{{3س}}'], 0, '٦ − ٢ + ١ = ٥.'), M('{{س^2 + 3س + 2س}} =', ['{{س^2 + 5س}}', '{{6س^3}}', '{{5س^2}}'], 0, 'س² مش بيتجمّع مع س، بنجمع ٣س + ٢س بس.')] }
  ]);
  PG.r4 = L([
    { t: '🧩 بطاقة: إخراج العامل المشترك', html: 'التحليل عكس فك الأقواس: {{6س + 9 = 3(2س + 3)}} و{{4س^2 + 8س = 4س(س + 2)}}.', qs: [M('{{5س + 10}} بعد إخراج العامل المشترك:', ['{{5(س + 2)}}', '{{5(س + 10)}}', '{{س(5 + 10)}}'], 0, 'العامل المشترك الأكبر ٥، وبنقسم كل حد عليه.'), M('{{12س^2 + 18س}} بإخراج العامل المشترك الأكبر:', ['{{6س(2س + 3)}}', '{{2(6س^2 + 9س)}}', '{{3س(4س + 6)}}'], 0, 'العامل المشترك الأكبر {{6س}}، والباقي {{2س + 3}}.')] }
  ]);
  PG.r5 = L([
    { t: '🔢 بطاقة: تربيع الأعداد وضرب الإشارات', html: 'تربيع العدد معناه ضربه في نفسه: {{7^2 = 49}} و{{(-5)^2 = 25}} (سالب × سالب = موجب). وتربيع الحد: {{(3س)^2 = 9س^2}} و{{(2ص)^2 = 4ص^2}}.', qs: [M('{{(-6)^2}} =', ['{{36}}', '{{-36}}', '{{12}}'], 0, 'سالب × سالب = موجب.'), M('{{(4س)^2}} =', ['{{16س^2}}', '{{4س^2}}', '{{8س}}'], 0, 'بنربّع المعامل ٤ والمتغير: ١٦س².')] }
  ]);
})();
                 
