/* 🌸 صفحة مهارة: تحديد إشارات المقادير الجبرية (الهيكل + مراحل المهارة)
   كود المهارة بيتحسب من ترتيبها في قسم العلاقات والتمثيل البياني في skills.js (s4k7).
   الملفات المكمّلة: s4k7-ui.js (خط الأعداد وجدول الإشارات) و s4k7-w.js (الأنشطة)
   و s4k7-b.js و s4k7-b2.js (الشرح) و s4k7-ex.js (الأمثلة)
   و s4k7-bank.js و s4k7-bank2.js (الأسئلة) و s4k7-c.js (التدريب والاختبار والملخص). */
(function () {
  const { dig, fmt, qcard } = FR;
  const S7 = window.S7;
  const TITLE = 'تحديد إشارات المقادير الجبرية';
  const SKILL_ID = 's4k' + ((typeof SECTIONS !== 'undefined' && SECTIONS[3].skills.indexOf(TITLE) + 1) || 7);

  const ORDER = [
    ['r1', 0, 'مراجعة: إشارة العدد'],
    ['r2', 0, 'مراجعة: ضرب وقسمة الإشارات'],
    ['r3', 0, 'مراجعة: التعويض في مقدار'],
    ['r4', 0, 'مراجعة: الترتيب على خط الأعداد'],
    ['l1', 1, 'الدرس ١: يعني إيه إشارة مقدار؟'],
    ['l2', 1, 'الدرس ٢: إشارات الضرب والقسمة'],
    ['l3', 1, 'الدرس ٣: إشارة عامل واحد'],
    ['l4', 1, 'الدرس ٤: حاصل ضرب عاملين'],
    ['l5', 1, 'الدرس ٥: حاصل ضرب ثلاثة عوامل'],
    ['l6', 1, 'الدرس ٦: العوامل المكررة'],
    ['l7', 1, 'الدرس ٧: خطوات الحل بالترتيب'],
    ['a1', 1, 'نشاط ١: دوسي على الفترة الصح'],
    ['a2', 1, 'نشاط ٢: رتّبي الجذور'],
    ['ex', 2, 'أمثلة محلولة'],
    ['pr1', 3, 'المستوى الأول: إشارة عامل واحد'],
    ['pr2', 3, 'المستوى الثاني: حاصل ضرب عاملين'],
    ['pr3', 3, 'المستوى الثالث: جداول الإشارات والفترات'],
    ['pr4', 3, 'المستوى الرابع: العوامل المكررة والإشارات المركبة'],
    ['quiz', 4, 'الاختبار النهائي'],
    ['sum', 5, 'ملخص المهارة']
  ];
  const STG = ['افتكري', 'افهمي', 'شوفي الحل', 'جربي', 'اختبري نفسك', 'الملخص'];
  const ICO = ['🌱', '💡', '✏️', '🎮', '🧠', '🎀'];

  const S47P = window.S47P = { ORDER, SKILL_ID, pg: {} };
  const PG = S47P.pg;
  const W = { pick: (s, a) => LQ.wd7.pick(s, a), tapSign: (s, a) => LQ.wd7.tapSign(s, a), order: (s, a) => LQ.wd7.order(s, a) };

  /* الأرقام جوه الوسوم بتتكسر لو عدّت على fmt، فبنحمي الوسوم ونرجّعها زي ما هي. */
  const safe = h => {
    const T = [];
    const s = String(h).replace(/<[^>]*>/g, t => { T.push(t); return '\u0001' + 'x'.repeat(T.length) + '\u0001'; });
    return fmt(s).replace(/\u0001(x+)\u0001/g, (m, q) => T[q.length - 1]);
  };
  /* الأرقام العربية بتاخد اتجاه RTL جوه العزل، فبنحط LRM قبل كل عدد. */
  function fixBidi(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) {
      const p = n.parentNode;
      if (!p || !p.closest || !p.closest('bdi.ex')) continue;
      const t = n.textContent;
      if (!/[\u0660-\u0669]/.test(t)) continue;
      const s2 = t.replace(/\u200E/g, '').replace(/([-\u2212]?)([\u0660-\u0669]+)/g, '\u200E$1$2');
      if (s2 !== t) n.textContent = s2;
    }
  }

  function part(box, x, p, id) {
    const s = document.createElement('section'); s.className = 'card'; box.appendChild(s);
    s.innerHTML = `<h3>${fmt(p.t)}</h3>${p.html ? '<p>' + fmt(p.html) + '</p>' : ''}${p.rule ? `<div class="rule">📌 ${fmt(p.rule)}</div>` : ''}`;
    if (p.tbl) s.appendChild(S7.tbl(p.tbl));
    if (p.line) s.appendChild(S7.line(p.line));
    if (p.wd) { try { W[p.wd](s, p.wa); } catch (e) { if (window.console) console.error(e); } }
    if (p.steps) {
      const ol = document.createElement('ol'); ol.className = 'stps'; s.appendChild(ol);
      const b = document.createElement('button'); b.className = 'btn sm2'; b.textContent = 'الخطوة التالية ⬇️'; s.appendChild(b);
      const draw = () => { const k = x.P.st[id] || 0; ol.innerHTML = p.steps.slice(0, k).map(t => `<li>${fmt(t)}</li>`).join(''); b.hidden = k >= p.steps.length; };
      b.onclick = () => { x.P.st[id] = (x.P.st[id] || 0) + 1; x.save(); draw(); }; draw();
    }
    (p.qs || []).forEach((q, j) => { x.ask(s, Object.assign({}, q, { id: id + '_' + j })); });
    return s;
  }
  S47P.lesson = parts => (c, x) => {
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
      q = Object.assign({}, q, { t: q.t, w: q.w, h: q.h, o: (q.o || []).map(String) });
      const el = qcard(q, P.ans[q.id], {
        nm: api.nm(), head: o.head, nohint: o.nohint,
        onAnswer: (a, r, why) => { P.ans[q.id] = { a, r, why }; save(); if (r && api.coin) api.coin(SKILL_ID + q.id); if (o.after) o.after(a, r, el); }
      });
      c.appendChild(el); return el;
    };
    const ctx = { P, save, api, go, ask };
    function draw() {
      const row = ORDER[P.page], id = row[0], stg = row[1], title = row[2], n = ORDER.length;
      root.innerHTML = `<div class="crumb"><button class="sm" data-x="home">🏠 الأقسام</button><button class="sm" data-x="sec">⬅️ المهارات</button></div>
<section class="card pink"><div class="bow">🎀</div><h2>${TITLE}</h2></section>
<nav class="stg" aria-label="مراحل المهارة">${STG.map((s, i) => `<button data-st="${i}" class="${i === stg ? 'on' : i < stg ? 'dn' : ''}" ${i === stg ? 'aria-current="step"' : ''}><span>${ICO[i]}</span><small>${s}</small></button>`).join('')}</nav>
<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round((P.page + 1) / n * 100)}"><i style="width:${(P.page + 1) / n * 100}%"></i></div>
<small>الصفحة ${dig(P.page + 1)} من ${dig(n)} · ${title}</small>
<div id="s4k7l"></div>
<div class="s1nav"><button class="btn" data-p ${P.page ? '' : 'disabled'}>➡️ السابق</button><button class="btn" data-n ${P.page < n - 1 ? '' : 'hidden'}>التالي ⬅️</button></div>`;
      const c = root.querySelector('#s4k7l');
      try { PG[id](c, ctx); } catch (e) { c.innerHTML = '<section class="card"><p>حصلت مشكلة بسيطة في عرض الصفحة 💗 جرّبي ترجعي للمهارات وتفتحيها تاني.</p></section>'; if (window.console) console.error(e); }
      fixBidi(root);
      if (S47P.obs) S47P.obs.disconnect();
      S47P.obs = new MutationObserver(() => fixBidi(root));
      S47P.obs.observe(root, { childList: true, subtree: true, characterData: true });
      root.querySelector('[data-p]').onclick = () => go(P.page - 1);
      root.querySelector('[data-n]').onclick = () => go(P.page + 1);
      root.querySelectorAll('[data-st]').forEach(b => b.onclick = () => go(ORDER.findIndex(x => x[1] === +b.dataset.st)));
      root.querySelectorAll('[data-x]').forEach(b => b.onclick = () => api.go(b.dataset.x, SKILL_ID));
    }
    draw();
  };
})();
                       
