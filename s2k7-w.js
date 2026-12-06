/* 🌸 أدوات تفاعلية لمهارة المتطابقات الشهيرة (بتعتمد على s2k7-ui.js و s2k7-gen.js):
   ptable (جدول ضرب قوسين خطوة بخطوة) و idtest (متطابقة ولا معادلة؟ جرّبي قيم) و kinds (نشاط التمييز بين المتطابقات). */
(function () {
  const ts = DM.ts, F = VS.F, { parse, ps, pt, ev, classify, explain, NAMES } = IG;
  const COL = ['#2b6cb0', '#c05621', '#2f855a', '#805ad5', '#b83280', '#b7791f'];
  const mkw = sec => { const w = document.createElement('div'); w.className = 'wd'; sec.appendChild(w); return w; };
  const mono = p => pt(p);
  /* جدول ضرب: كل زوج [قوس١, قوس٢] مثل ['س+2','س+2'] */
  function ptable(sec, [pairs]) {
    const w = mkw(sec), st = pairs.map(() => 0);
    const draw = () => {
      w.innerHTML = '<b>🧮 اضربي كل حد في كل حد (اضغطي «الخطوة التالية»)</b>' + pairs.map((pr, pi) => {
        const T1 = (pr[0].match(/[+-]?[^+-]+/g) || []).map(x => pt(parse(x))[0]), T2 = (pr[1].match(/[+-]?[^+-]+/g) || []).map(x => pt(parse(x))[0]), n = T1.length * T2.length, k = st[pi];
        const cells = [], keys = {}; T1.forEach(a => T2.forEach(b => { const m = pt(parse('(' + ts(a) + ')(' + ts(b) + ')'))[0]; cells.push(m); const kk = ts({ c: 1, v: m.v }); if (!(kk in keys)) keys[kk] = Object.keys(keys).length; }));
        const sh = (t, i) => i < k ? `<td style="--c:${COL[keys[ts({ c: 1, v: t.v })] % 6]}" class="ptc">${F(ts(t))}</td>` : '<td class="ptc">؟</td>';
        let i = 0;
        const rows = T1.map(a => `<tr><th>${F(ts(a))}</th>${T2.map(() => sh(cells[i], i++)).join('')}</tr>`).join('');
        const done = k >= n, res = ps(parse('(' + pr[0] + ')(' + pr[1] + ')'));
        return `<div class="cnt"><div class="vg"><b>${F('(' + pr[0] + ')(' + pr[1] + ')')}</b></div><table class="ptt"><tr><th>×</th>${T2.map(b => `<th>${F(ts(b))}</th>`).join('')}</tr>${rows}</table><div class="chain" aria-live="polite">${done ? '✅ نجمع الحدود المتشابهة: ' + F(res) : k ? 'ضربنا ' + F(String(k)) + ' من ' + F(String(n)) : 'اضغطي الخطوة التالية'}</div><div class="vg"><button class="btn sm2" data-px="${pi}" ${done ? 'disabled' : ''}>${done ? 'كده خلصنا ✅' : 'الخطوة التالية ⬇️'}</button><button class="sm" data-pr="${pi}">إعادة</button></div></div>`;
      }).join('');
      w.querySelectorAll('[data-px]').forEach(b => b.onclick = () => { st[+b.dataset.px]++; draw(); });
      w.querySelectorAll('[data-pr]').forEach(b => b.onclick = () => { st[+b.dataset.pr] = 0; draw(); });
    };
    draw();
  }
  /* متطابقة ولا معادلة؟ عناصر: [طرف١, طرف٢] */
  function idtest(sec, [items]) {
    const w = mkw(sec), V = [-2, 0, 1, 3], cur = items.map(() => null);
    const draw = () => {
      w.innerHTML = '<b>🔬 جرّبي قيم مختلفة لـ س وشوفي الطرفين</b>' + items.map((it, i) => {
        const L = parse(it[0]), R = parse(it[1]), v = cur[i], a = v === null ? null : ev(L, { 'س': v }), b = v === null ? null : ev(R, { 'س': v });
        return `<div class="cnt"><div class="vg"><b>${F(it[0] + ' = ' + it[1])}</b></div><div class="vg">${V.map(x => `<button class="sm${v === x ? ' on' : ''}" data-iv="${i}" data-x="${x}">س = ${F(String(x))}</button>`).join('')}</div><div class="chain" aria-live="polite">${v === null ? 'اختاري قيمة' : 'الطرف الأيمن: ' + F(String(a)) + ' · الطرف الأيسر: ' + F(String(b)) + (a === b ? ' ✅ متساويان' : ' ❌ مش متساويان')}</div></div>`;
      }).join('');
      w.querySelectorAll('[data-iv]').forEach(b => b.onclick = () => { cur[+b.dataset.iv] = +b.dataset.x; draw(); });
    };
    draw();
  }
  /* نشاط التمييز: المقدار المفكوك → أي نوع؟ مع شرح البنية */
  function kinds(sec, [exprs]) {
    const w = mkw(sec), ans = exprs.map(() => null), N4 = ['p', 'm', 'd', 'n'];
    const draw = () => {
      w.innerHTML = '<b>🎯 حددي نوع كل مقدار (وبعدها هيظهرلك ليه)</b>' + exprs.map((e, i) => {
        const k = classify(e), a = ans[i];
        return `<div class="cnt"><div class="vg"><b>${F(e)}</b></div><div class="vg">${N4.map(x => `<button class="sm${a === x ? (x === k ? ' ok' : ' no') : ''}" data-kk="${i}" data-k="${x}" ${a ? 'disabled' : ''}>${NAMES[x]}</button>`).join('')}</div><div class="chain" aria-live="polite">${a ? (a === k ? '✅ ' : '❌ الصح: ' + NAMES[k] + '. ') + VS.deep(explain(e)) : ''}</div></div>`;
      }).join('');
      w.querySelectorAll('[data-kk]').forEach(b => b.onclick = () => { ans[+b.dataset.kk] = b.dataset.k; draw(); });
    };
    draw();
  }
  const css = document.createElement('style');
  css.textContent = '.ptt{border-collapse:separate;border-spacing:6px;margin:6px auto}.ptt th{background:#f3eafc;border-radius:10px;padding:2px 10px}.ptc{background:#fff;border:2px solid var(--c,#ccc);color:var(--c,#555);border-radius:10px;padding:2px 10px;text-align:center;font-weight:800}';
  document.head.appendChild(css);
  IG.ptable = ptable; IG.idtest = idtest; IG.kinds = kinds;
})();
          
