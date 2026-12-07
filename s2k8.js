/* 🌸 صفحة مهارة: العمليات على كثيرات الحدود (الهيكل + مراحل المهارة)
   كود المهارة بيتحسب من ترتيبها في قسم التعبيرات الجبرية في skills.js (s2k8).
   الملفات المكمّلة: s2k8-ui.js (الجبر والأسئلة) و s2k8-w.js (الأدوات) و s2k8-bank.js (البنك)
   و s2k8-b.js (الدروس) و s2k8-c.js (الأمثلة والتدريب والاختبار والملخص). */
(function () {
  const { dig, fmt, qcard } = FR;
  const fx = s => typeof s === 'string' ? s.replace(/\{\{([^}]*)\}\}/g, (m, e) => '{{' + PL.pretty(e) + '}}') : s;
  const TITLE = 'العمليات على كثيرات الحدود';
  const SKILL_ID = 's2k' + ((typeof SECTIONS !== 'undefined' && SECTIONS[1].skills.indexOf(TITLE) + 1) || 8);

  const ORDER = [
    ['r1', 0, 'مراجعة: الحد وكثير الحدود'],
    ['r2', 0, 'مراجعة: الحدود المتشابهة والجمع والطرح'],
    ['r3', 0, 'مراجعة: فك الأقواس'],
    ['r4', 0, 'مراجعة: ضرب الحدود'],
    ['r5', 0, 'مراجعة: التبسيط'],
    ['l1', 1, 'الدرس ١: مفهوم كثيرات الحدود'],
    ['l2', 1, 'الدرس ٢: جمع كثيرات الحدود'],
    ['l3', 1, 'الدرس ٣: طرح كثيرات الحدود'],
    ['l4', 1, 'الدرس ٤: ضرب وحيدة حد في كثيرة حدود'],
    ['l5', 1, 'الدرس ٥: ضرب كثيرتي حدود'],
    ['l6', 1, 'الدرس ٦: القسمة على وحيدة حد'],
    ['l7', 1, 'الدرس ٧: مسائل شاملة'],
    ['ex', 2, 'أمثلة محلولة'],
    ['pr1', 3, 'المستوى الأول: سهل'],
    ['pr2', 3, 'المستوى الثاني: متوسط'],
    ['pr3', 3, 'المستوى الثالث: متقدم'],
    ['quiz', 4, 'الاختبار النهائي'],
    ['sum', 5, 'ملخص المهارة']
  ];
  const STG = ['افتكري', 'افهمي', 'شوفي الحل', 'جربي', 'اختبري نفسك', 'الملخص'];
  const ICO = ['🌱', '💡', '✏️', '🎮', '🧠', '🎀'];

  const S28P = window.S28P = { ORDER, SKILL_ID, pg: {} };
  const PG = S28P.pg;

  /* ---------- محرك الدروس: أجزاء بتظهر واحدة واحدة ---------- */
  const W = { ptable: (s, a) => IG.ptable(s, a), dist: (s, a) => PL.wd.dist(s, a), signflip: (s, a) => PL.wd.signflip(s, a), group: (s, a) => PL.wd.group(s, a) };
  function part(box, x, p, id) {
    const s = document.createElement('section'); s.className = 'card'; box.appendChild(s);
    s.innerHTML = `<h3>${fmt(fx(p.t))}</h3>${p.html ? '<p>' + fmt(fx(p.html)) + '</p>' : ''}${p.rule ? `<div class="rule">📌 ${fmt(fx(p.rule))}</div>` : ''}`;
    if (p.wd) { try { W[p.wd](s, p.wa); } catch (e) { if (window.console) console.error(e); } }
    if (p.steps) {
      const ol = document.createElement('ol'); ol.className = 'stps'; s.appendChild(ol);
      const b = document.createElement('button'); b.className = 'btn sm2'; b.textContent = 'الخطوة التالية ⬇️'; s.appendChild(b);
      const draw = () => { const k = x.P.st[id] || 0; ol.innerHTML = p.steps.slice(0, k).map(t => `<li>${fmt(fx(t))}</li>`).join(''); b.hidden = k >= p.steps.length; };
      b.onclick = () => { x.P.st[id] = (x.P.st[id] || 0) + 1; x.save(); draw(); }; draw();
    }
    (p.qs || []).forEach((q, j) => x.ask(s, Object.assign({}, q, { id: id + '_' + j })));
    return s;
  }
  S28P.lesson = parts => {
    parts = VS.deep(parts);
    return (c, x) => {
      const key = ORDER[x.P.page][0], box = document.createElement('div'); c.appendChild(box);
      let k = x.P.rv[key] || 1;
      const nb = document.createElement('button'); nb.className = 'btn'; nb.style.display = 'block'; nb.style.margin = '0 auto';
      const end = () => {
        nb.remove();
        if (k < parts.length) { nb.textContent = 'كمّلي ⬇️ (' + dig(k) + ' من ' + dig(parts.length) + ')'; c.appendChild(nb); }
        else { const d = document.createElement('p'); d.className = 'sc'; d.style.textAlign = 'center'; d.textContent = '🎀 خلصتي الجزء ده! كمّلي للصفحة اللي بعدها'; c.appendChild(d); }
      };
      for (let i = 0; i < k; i++) part(box, x, parts[i], key + i);
      nb.onclick = () => { const s = part(box, x, parts[k], key + k); k++; x.P.rv[key] = k; x.save(); end(); if (s.scrollIntoView) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
      end();
    };
  };
  /* مساعدات الأسئلة الصغيرة */
  const K = 'نشاط صغير', kd = q => Object.assign(q, { kind: K });
  S28P.mk = { M: (t, o, c, w, h) => kd({ type: 'mcq', t, o, c, w, h }), T: (t, c, w, h) => kd({ type: 'tf', t, c, w, h }), kd };

  /* ---------- صفحة المهارة ---------- */
  window.SKILL_PAGES = window.SKILL_PAGES || {};
  SKILL_PAGES[SKILL_ID] = function (root, api) {
    const P = api.get(SKILL_ID + '_prog') || {};
    P.page = P.page || 0; P.mx = P.mx || 0;
    ['ans', 'ex', 'pi', 'rv', 'st'].forEach(k => P[k] = P[k] || {});
    const save = () => api.set(SKILL_ID + '_prog', P);
    const go = i => { if (typeof i === 'string') i = ORDER.findIndex(x => x[0] === i); P.page = Math.max(0, Math.min(ORDER.length - 1, i)); P.mx = Math.max(P.mx, P.page); save(); draw(); window.scrollTo(0, 0); };
    const ask = (c, q, o) => {
      o = o || {};
      q = Object.assign({}, q, { t: fx(q.t), w: fx(q.w), h: fx(q.h), o: (q.o || []).map(fx) });
      const el = qcard(q, P.ans[q.id], { nm: api.nm(), head: o.head, nohint: o.nohint, onAnswer: (a, r, why) => { P.ans[q.id] = { a, r, why }; save(); if (o.after) o.after(a, r, el); } });
      c.appendChild(el); return el;
    };
    const ctx = { P, save, api, go, ask, gate: ok => { const b = root.querySelector('[data-n]'); if (b) b.disabled = !ok; } };
    function draw() {
      const [id, stg, title] = ORDER[P.page], n = ORDER.length;
      root.innerHTML = `<div class="crumb"><button class="sm" data-x="home">🏠 الأقسام</button><button class="sm" data-x="sec">⬅️ المهارات</button></div>
<section class="card pink"><div class="bow">🧮</div><h2>${TITLE}</h2></section>
<nav class="stg" aria-label="مراحل المهارة">${STG.map((s, i) => `<button data-st="${i}" class="${i === stg ? 'on' : i < stg ? 'dn' : ''}" ${i === stg ? 'aria-current="step"' : ''}><span>${ICO[i]}</span><small>${s}</small></button>`).join('')}</nav>
<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round((P.page + 1) / n * 100)}"><i style="width:${(P.page + 1) / n * 100}%"></i></div>
<small>الصفحة ${dig(P.page + 1)} من ${dig(n)} · ${title}</small>
<div id="s2l8"></div>
<div class="s1nav"><button class="btn" data-p ${P.page ? '' : 'disabled'}>➡️ السابق</button><button class="btn" data-n ${P.page < n - 1 ? '' : 'hidden'}>التالي ⬅️</button></div>`;
      const c = root.querySelector('#s2l8');
      try { PG[id](c, ctx); } catch (e) { c.innerHTML = '<section class="card"><p>حصلت مشكلة بسيطة في عرض الصفحة 💗 جرّبي ترجعي للمهارات وتفتحيها تاني.</p></section>'; if (window.console) console.error(e); }
      root.querySelector('[data-p]').onclick = () => go(P.page - 1);
      root.querySelector('[data-n]').onclick = () => go(P.page + 1);
      root.querySelectorAll('[data-st]').forEach(b => b.onclick = () => go(ORDER.findIndex(x => x[1] === +b.dataset.st)));
      root.querySelectorAll('[data-x]').forEach(b => b.onclick = () => api.go(b.dataset.x, SKILL_ID));
    }
    draw();
  };
})();
      
