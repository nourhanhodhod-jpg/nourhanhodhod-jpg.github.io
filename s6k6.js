/* 🌸 صفحة مهارة: الزوايا الموجبة والسالبة (الهيكل + مراحل المهارة)
   كود المهارة بيتحسب من ترتيبها في قسم «مبادئ حساب المثلثات» في skills.js (s6k6).
   الملفات المكمّلة: s6k6-ui.js (المحاور وأسهم الدوران) و s6k6-w.js (الأنشطة)
   و s6k6-b.js و s6k6-b2.js (الشرح) و s6k6-bank.js (الأسئلة) و s6k6-c.js (الأمثلة والتدريب والاختبار والملخص). */
(function () {
  const { dig, fmt, qcard } = FR;
  const TITLE = 'الزوايا الموجبة والسالبة';
  const SEC = (typeof SECTIONS !== 'undefined' && SECTIONS[5] && SECTIONS[5].skills) || [];
  const SKILL_ID = 's6k' + ((SEC.indexOf(TITLE) + 1) || 6);

  const ORDER = [
    ['l1', 1, 'الدرس ١: يعني إيه زاوية موجبة وسالبة؟'],
    ['l2', 1, 'الدرس ٢: الوضع القياسي'],
    ['l3', 1, 'الدرس ٣: عكس عقارب الساعة = موجب'],
    ['l4', 1, 'الدرس ٤: مع عقارب الساعة = سالب'],
    ['l5', 1, 'الدرس ٥: كتابة القياس بالإشارة'],
    ['l6', 1, 'الدرس ٦: أقرأ الرسم وأحدد الإشارة'],
    ['ex', 2, 'أمثلة محلولة'],
    ['a1', 3, 'نشاط ١: موجب ولا سالب؟'],
    ['a2', 3, 'نشاط ٢: اتجاه الدوران من القياس'],
    ['pr1', 4, 'المستوى الأول: إشارة الزاوية'],
    ['pr2', 4, 'المستوى الثاني: الوضع القياسي'],
    ['pr3', 4, 'المستوى الثالث: من الرسم للقياس'],
    ['pr4', 4, 'المستوى الرابع: تفكير ومقارنة'],
    ['quiz', 4, 'الاختبار النهائي'],
    ['sum', 5, 'ملخص المهارة']
  ];
  const STG = ['تذكير', 'افهمي', 'شوفي الحل', 'جربي', 'اختبري نفسك', 'الملخص'];
  const ICO = ['🌱', '💡', '✏️', '🎮', '🧠', '🎀'];

  const S660P = window.S660P = { ORDER, SKILL_ID, pg: {} };
  const PG = S660P.pg;
  const W = { a1: (s, a) => LQ.wd660.cls1(s, a), a2: (s, a) => LQ.wd660.cls2(s, a), rw: s => window.S660K.rotW(s) };

  function fixBidi(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) {
      const p = n.parentNode;
      if (!p || !p.closest || !p.closest('bdi.ex')) continue;
      const t = n.textContent;
      if (!/[\u0660-\u0669]/.test(t)) continue;
      const s2 = t.replace(/\u200E/g, '');
      if (s2 !== t) n.textContent = s2;
    }
  }

  function noWrap(root) {
    root.querySelectorAll('bdi.ex').forEach(el => {
      if (el.dataset.nw) return;
      const rs = el.getClientRects(); let w = 0;
      for (let i = 0; i < rs.length; i++) w += rs[i].width;
      const p = el.parentElement;
      if (!p || !w) return;
      const cs = getComputedStyle(p);
      const avail = p.clientWidth - parseFloat(cs.paddingLeft || 0) - parseFloat(cs.paddingRight || 0);
      el.dataset.nw = '1';
      if (avail > 0 && w <= avail - 2) {
        el.style.whiteSpace = 'nowrap';
        if (el.getBoundingClientRect().width > p.getBoundingClientRect().width + 1) el.style.whiteSpace = '';
      }
    });
  }

  function part(box, x, p, id) {
    const s = document.createElement('section'); s.className = 'card'; box.appendChild(s);
    s.innerHTML = `<h3>${fmt(p.t)}</h3>${p.html ? '<p>' + fmt(p.html) + '</p>' : ''}${p.rule ? `<div class="rule">📌 ${fmt(p.rule)}</div>` : ''}`;
    if (p.fig) { const d = document.createElement('div'); d.className = 's660box'; d.innerHTML = (p.leg || '') + p.fig; s.appendChild(d); }
    if (p.fig2) { const d = document.createElement('div'); d.className = 's660box'; d.innerHTML = p.fig2; s.appendChild(d); }
    if (p.prot) { const d = document.createElement('div'); d.className = 's660box'; s.appendChild(d); window.S660K.protW(d); }
    if (p.cards) { const d = document.createElement('div'); d.className = 's660cards'; d.innerHTML = p.cards; s.appendChild(d); }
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
  S660P.lesson = parts => (c, x) => {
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

  window.SKILL_PAGES = window.SKILL_PAGES || {};
  SKILL_PAGES[SKILL_ID] = function (root, api) {
    root.classList.add('sk650');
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
<div id="s6k6l"></div>
<div class="s1nav"><button class="btn" data-p ${P.page ? '' : 'disabled'}>➡️ السابق</button><button class="btn" data-n ${P.page < n - 1 ? '' : 'hidden'}>التالي ⬅️</button></div>`;
      const c = root.querySelector('#s6k6l');
      try { PG[id](c, ctx); } catch (e) { c.innerHTML = '<section class="card"><p>حصلت مشكلة بسيطة في عرض الصفحة 💗 جرّبي ترجعي للمهارات وتفتحيها تاني.</p></section>'; if (window.console) console.error(e); }
      fixBidi(root);
      noWrap(root);
      if (S660P.obs) S660P.obs.disconnect();
      S660P.obs = new MutationObserver(() => { fixBidi(root); noWrap(root); });
      S660P.obs.observe(root, { childList: true, subtree: true, characterData: true });
      root.querySelector('[data-p]').onclick = () => go(P.page - 1);
      root.querySelector('[data-n]').onclick = () => go(P.page + 1);
      root.querySelectorAll('[data-st]').forEach(b => b.onclick = () => go(ORDER.findIndex(x => x[1] === +b.dataset.st)));
      root.querySelectorAll('[data-x]').forEach(b => b.onclick = () => api.go(b.dataset.x, SKILL_ID));
    }
    draw();
  };
})();
    
