/* 🌸 صفحة مهارة: فك الأقواس وخاصية التوزيع (الهيكل + مرحلة «افتكري»)
   كود المهارة بيتحسب لوحده من ترتيبها في قسم التعبيرات الجبرية في skills.js (بيدوّر على عنوان «فك الأقواس وخاصية التوزيع»)، فمش محتاجة تغيّريه (هو s2k4).
   الملفات المكمّلة: s2k4-ui.js (الأدوات) و s2k4-b.js (الشرح) و s2k4-bank.js (الأسئلة) و s2k4-c.js (الأمثلة والتدريب والاختبار والملخص). */
(function () {
  const { dig, fmt, qcard } = FR;
  const TITLE = 'فك الأقواس وخاصية التوزيع', SKILL_ID = 's2k' + ((typeof SECTIONS !== 'undefined' && SECTIONS[1].skills.indexOf(TITLE) + 1) || 4);
  
  const ORDER = [['r1', 0, 'مراجعة الحد والمعامل والثابت'], ['r2', 0, 'قواعد ضرب الإشارات'], ['r3', 0, 'التوزيع في الأعداد'],
    ['l1', 1, 'ما معنى فك الأقواس؟'], ['l2', 1, 'خاصية التوزيع'], ['l3', 1, 'عامل خارجي سالب'], ['l4', 1, 'قوس مسبوق بعلامة +'], ['l5', 1, 'قوس مسبوق بعلامة −'], ['l6', 1, 'أكثر من قوس'],
    ['ex', 2, 'أمثلة محلولة'], ['pr1', 3, 'المستوى الأول: سهل'], ['pr2', 3, 'المستوى الثاني: متوسط'], ['pr3', 3, 'المستوى الثالث: متقدم'], ['quiz', 4, 'الاختبار النهائي'], ['sum', 5, 'ملخص المعلومة']];
  const STG = ['افتكري', 'افهمي', 'شوفي الحل', 'جربي', 'اختبري نفسك', 'الملخص'], ICO = ['🌱', '💡', '✏️', '🎮', '🧠', '🎀'];
  const DK = window.DK = {}, PG = DK.pg = {}; DK.ORDER = ORDER; DK.SKILL_ID = SKILL_ID;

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

  const W = { dview: (s, a) => DM.dview(s, a), signflip: (s, a) => DM.signflip(s, a), anat: (s, a) => TS.anat(s, a) };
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
  DK.lesson = parts => { parts = VS.deep(parts); return (c, x) => {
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
  DK.mk = { M, T, kd };
  const L = DK.lesson, Q = TS.mk;

  /* ---------- أولًا: افتكري المعلومة (بطاقات صغيرة) ---------- */
  PG.r1 = L([
    { t: '🧱 بطاقة: الحد والمعامل والثابت', html: 'الحد الجبري جزء من المقدار تفصله علامة <b>+</b> أو <b>−</b>. في {{3س - 5ص + 7}} ٣ حدود: {{3س}} و{{-5ص}} و{{7}}. <b>المعامل</b> هو العدد المضروب في المتغير (بإشارته): معامل {{3س}} هو {{3}} ومعامل {{-5ص}} هو {{-5}}. و<b>الحد الثابت</b> هو عدد من غير متغير: {{7}}.', qs: [kd(TS.mk.count('4س - 7ص + 1')), kd(TS.mk.coef('-6ص'))] },
    { t: '👯 بطاقة: الحدود المتشابهة', html: 'الحدود المتشابهة هي اللي لها نفس الجزء الحرفي، زي {{3س}} و{{5س}}. في الدرس ده بنفك الأقواس بس، ومش بنجمع الحدود المتشابهة (ده في مهارة تانية).', qs: [M('أي الحدود الآتية يشبه {{2س}}؟', ['{{7س}}', '{{2ص}}', '{{2}}'], 0, 'نفس الجزء الحرفي {{س}}.')] }
  ]);
  PG.r2 = L([
    { t: '✖️ بطاقة: جدول ضرب الإشارات', html: 'موجب × موجب = <b>موجب</b> · سالب × سالب = <b>موجب</b> · موجب × سالب = <b>سالب</b> · سالب × موجب = <b>سالب</b>. يعني: الإشارتان المتشابهتان ← موجب، والمختلفتان ← سالب.', qs: [M('{{(-3) × (-4)}} =', ['{{12}}', '{{-12}}', '{{-7}}'], 0, 'سالب × سالب = موجب.'), M('{{(-5) × 2}} =', ['{{-10}}', '{{10}}', '{{-3}}'], 0, 'سالب × موجب = سالب.'), M('{{3 × (-6)}} =', ['{{-18}}', '{{18}}', '{{-3}}'], 0, 'موجب × سالب = سالب.')] }
  ]);
  PG.r3 = L([
    { t: '🧮 بطاقة: التوزيع في الأعداد', html: 'نحسب {{3(4+2)}} بطريقتين: <b>الأولى</b> نحسب جوه القوس الأول: {{3 × 6 = 18}}. <b>التانية</b> نوزّع: {{3×4 + 3×2 = 12 + 6 = 18}}. الطريقتان بيدّوا نفس الناتج، ودي هي خاصية التوزيع، وهنطبقها على المتغيرات.', qs: [M('{{5(3+2)}} بالتوزيع =', ['{{5×3 + 5×2}}', '{{5×3 + 2}}', '{{5 + 3×2}}'], 0, 'العامل {{5}} بيتضرب في كل من {{3}} و{{2}}.')] },
    { t: '🎨 شوفي التوزيع بالرسم', html: 'اضغطي «وزّعي» وشوفي العامل الخارجي بيتضرب في كل حد جوه القوس:', wd: 'dview', wa: [['3(س+2)', '2(س-5)']], qs: [M('عدد الحدود اللي بيتضرب فيها العامل في {{3(س+2)}}:', ['{{2}} (كل حدود القوس)', '{{1}} (الأول بس)'], 0, 'بيتضرب في كل حد.')] }
  ]);
})();
                         
