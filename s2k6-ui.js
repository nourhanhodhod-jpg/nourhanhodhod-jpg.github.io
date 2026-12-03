/* 🌸 أدوات مهارة التحليل وإخراج العامل المشترك (بتعتمد على s2k5-ui.js و s2k4-ui.js و s2k2-ui.js و s2k1-ui.js و s1k3-ui.js)
   المقدار بين {{ }} زي ما اتعودتي: {{6س+9}} {{4س^2+8س}} {{-3س-6}} — والتحليل بيتكتب {{3(2س+3)}}.
   مولّدات FG.mk / FG.ex بتحسب العامل المشترك الأكبر والتحليل والتحقق والخطوات لوحدها فمفيش خطأ رياضي.
   أنواع أسئلة جديدة: fac (اكتبي التحليل) و gcf (اكتبي العامل المشترك الأكبر) و fill (أكملي ما بين القوسين). أدوات: fsplit و inverse. */
(function () {
  const parse = TS.parse, same = VS.same, ts = DM.ts, joinT = DM.joinT, dg = n => '{{' + n + '}}', ORD = 'سصع';
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a), divs = n => { const r = []; for (let i = 1; i <= n; i++) if (n % i === 0) r.push(i); return r; };
  const dgt = s => String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[−–]/g, '-').replace(/[×\s]/g, '');
  const toT = p => ({ c: p.coef, v: p.vars.map(x => [x[0], x[1]]) });
  const key = t => t.v.map(x => x[0] + (x[1] > 1 ? '^' + x[1] : '')).join('');
  const mulT = (a, b) => { const m = {}; a.v.concat(b.v).forEach(x => m[x[0]] = (m[x[0]] || 0) + x[1]); return { c: a.c * b.c, v: Object.keys(m).sort((x, y) => ORD.indexOf(x) - ORD.indexOf(y)).map(k => [k, m[k]]) }; };
  const terms = e => SG.terms(e);
  function gcfT(tt) {
    let g = 0; tt.forEach(t => g = gcd(g, t.c)); const v = [];
    ORD.split('').forEach(ch => { const m = Math.min(...tt.map(t => { const x = t.v.find(y => y[0] === ch); return x ? x[1] : 0; })); if (m > 0) v.push([ch, m]); });
    return { c: g, v };
  }
  const divT = (t, f) => ({ c: t.c / f.c, v: t.v.map(x => { const y = f.v.find(z => z[0] === x[0]); return [x[0], x[1] - (y ? y[1] : 0)]; }).filter(x => x[1] > 0) });
  const outer = f => f.v.length ? ts(f) : (f.c === 1 ? '' : f.c === -1 ? '-' : String(f.c));
  const wrap = (f, q) => outer(f) + '(' + joinT(q) + ')';
  const pref = tt => tt[0].c < 0 ? -1 : 1;
  const sgn = (f, s) => ({ c: s * f.c, v: f.v });
  const good = f => f.v.length || Math.abs(f.c) > 1;
  function fz(e, s) { const tt = terms(e), g = gcfT(tt); if (!good(g)) throw new Error('مفيش عامل مشترك: ' + e); const f = sgn(g, s === undefined ? pref(tt) : s), r = wrap(f, tt.map(t => divT(t, f))); if (!same(e, r)) throw new Error('تحليل خطأ: ' + e); return r; }
  const gcfS = e => ts(gcfT(terms(e)));
  const ERR = { small: 'العامل المشترك اللي اخترتيه مش الأكبر (لسه فيه عامل مشترك جوه القوس)', one: 'نسيتي حدًا (لما بنقسم حد على نفسه بيفضل ١)', half: 'ما قسمتيش كل الحدود على العامل المشترك', sign: 'غلط في إشارة حد جوه القوس', noflip: 'لما أخرجنا عامل سالب ما غيّرناش إشارات الحدود جوه القوس' };
  const E = {
    small(e) { const tt = terms(e), g = gcfT(tt); let f; const p = divs(g.c).find(d => d > 1); if (p && (g.c / p > 1 || g.v.length)) f = { c: g.c / p, v: g.v }; else if (g.v.some(x => x[1] > 1)) { f = { c: g.c, v: g.v.map((x, i) => i === g.v.findIndex(y => y[1] > 1) ? [x[0], x[1] - 1] : x) }; } else if (g.v.length > 1) f = { c: g.c, v: g.v.slice(1) }; else throw new Error('E'); f = sgn(f, pref(tt)); return wrap(f, tt.map(t => divT(t, f))); },
    one(e) { const tt = terms(e), f = sgn(gcfT(tt), pref(tt)), q = tt.map(t => divT(t, f)), i = q.findIndex(t => !t.v.length && Math.abs(t.c) === 1); if (i < 0) throw new Error('E'); return wrap(f, q.filter((_, j) => j !== i)); },
    half(e) { const tt = terms(e), f = sgn(gcfT(tt), pref(tt)); if (tt.length < 2 || !good(f)) throw new Error('E'); const q = tt.map((t, i) => i ? t : divT(t, f)); return wrap(f, q); },
    sign(e) { const tt = terms(e), f = sgn(gcfT(tt), pref(tt)), q = tt.map(t => divT(t, f)); if (q.length < 2) throw new Error('E'); q[q.length - 1] = { c: -q[q.length - 1].c, v: q[q.length - 1].v }; return wrap(f, q); },
    noflip(e) { const tt = terms(e); if (pref(tt) > 0) throw new Error('E'); const g = gcfT(tt); return wrap(sgn(g, -1), tt.map(t => divT(t, g))); }
  };
  const wrongs = e => { const o = fz(e), out = []; ['small', 'half', 'sign', 'one', 'noflip'].forEach(k => { try { const s = E[k](e); if ((k === 'small' || !same(s, e)) && s !== o && !out.some(x => x[1] === s)) out.push([k, s]); } catch (er) { } }); return out; };
  const wrg = e => { const w = wrongs(e); if (w.length < 3) throw new Error('مشتتات قليلة: ' + e); return w; };

  /* ---------- الخطوات ---------- */
  function steps(e, s) {
    const tt = terms(e), g = gcfT(tt), f = sgn(g, s === undefined ? pref(tt) : s), q = tt.map(t => divT(t, f)), st = [], cs = tt.map(t => Math.abs(t.c));
    st.push('نحدد حدود المقدار: ' + tt.map(t => dg(ts(t))).join(' و') + '.');
    st.push('نبحث عن أكبر عامل عددي مشترك بين المعاملات ' + cs.map(dg).join(' و') + ': ' + (g.c > 1 ? 'العوامل المشتركة هي ' + divs(g.c).map(dg).join(' و') + '، وأكبرها ' + dg(g.c) + '.' : 'مفيش عامل مشترك غير ' + dg(1) + '.'));
    const vs = ORD.split('').filter(ch => tt.some(t => t.v.some(x => x[0] === ch)));
    vs.forEach(ch => { const ex = tt.map(t => { const x = t.v.find(y => y[0] === ch); return x ? x[1] : 0; }); if (ex.every(x => x > 0)) st.push('المتغير ' + dg(ch) + ' موجود في كل الحدود بأسس ' + ex.map(dg).join(' و') + '، فناخد أصغر أس ' + dg(Math.min(...ex)) + ': ' + dg(ch + (Math.min(...ex) > 1 ? '^' + Math.min(...ex) : '')) + '.'); else st.push('المتغير ' + dg(ch) + ' مش موجود في كل الحدود، فمش بنخرجه.'); });
    if (f.c < 0) st.push('أول حد سالب، فبنخرج عامل مشترك سالب، ونغيّر إشارة كل حد جوه القوس بعد القسمة.');
    st.push('العامل المشترك الأكبر هو ' + dg(ts(f)) + '. بنكتبه برا القوس.');
    st.push('نقسم كل حد على العامل المشترك: ' + tt.map((t, i) => dg(ts(t) + ' ÷ ' + (f.c < 0 ? '(' + ts(f) + ')' : ts(f)) + ' = ' + ts(q[i]))).join('، ') + '.');
    const r = wrap(f, q); st.push('نكتب ما تبقى جوه القوس: ' + dg(e + ' = ' + r) + '.');
    st.push('نتحقق بفك الأقواس: ' + dg(q.map(t => (f.c < 0 ? '(' + outer(f) + ')' : outer(f) || '1') + '×' + (t.c < 0 ? '(' + ts(t) + ')' : ts(t))).join(' + ') + ' = ' + joinT(tt)) + ' ✅ (رجعنا للمقدار الأصلي).');
    return st;
  }
  const why = (e, s) => steps(e, s).join(' ');

  /* ---------- أنواع أسئلة جديدة ---------- */
  const mono = a => { const t = toT(parse(a || '1')); return t; };
  FR.TY.fac = Object.assign({}, FR.TY.expr, {
    tag: 'حلّلي',
    build: () => FR.TY.expr.build().replace('placeholder="اكتبي التعبير"', 'placeholder="اكتبي التحليل، مثال: ٣(س+٢)"'),
    check: (q, a) => {
      const w = dgt(a), m = /^([^()]*)\(([^()]*)\)$/.exec(w); if (!m || !m[1]) return { r: false };
      let f; try { f = mono(m[1] === '-' ? '-1' : m[1]); } catch (er) { return { r: false }; }
      const g = gcfT(terms(q.e)); return { r: Math.abs(f.c) === g.c && key(f) === key(g) && (!q.sg || Math.sign(f.c) === q.sg) && same(w, q.e) };
    }
  });
  FR.TY.gcf = Object.assign({}, FR.TY.expr, {
    tag: 'اكتبي العامل المشترك الأكبر',
    build: () => FR.TY.expr.build().replace('placeholder="اكتبي التعبير"', 'placeholder="مثال: ٣س"'),
    check: (q, a) => { try { const f = mono(dgt(a)), g = gcfT(terms(q.e)); return { r: Math.abs(f.c) === g.c && key(f) === key(g) }; } catch (er) { return { r: false }; } }
  });
  FR.TY.fill = Object.assign({}, FR.TY.expr, {
    tag: 'أكملي ما بين القوسين',
    build: () => FR.TY.expr.build().replace('placeholder="اكتبي التعبير"', 'placeholder="اكتبي اللي جوه القوس"'),
    check: (q, a) => { const w = dgt(a); return { r: !/[()]/.test(w) && same(w, q.a) }; }
  });

  /* ---------- مولّدات الأسئلة ---------- */
  const mk = {
    fac(e, s) { const r = fz(e), sg = s || 0; return { type: 'fac', e, sg, a: r, t: (s < 0 ? 'حلّلي بإخراج عامل مشترك سالب: ' : 'حلّلي بإخراج العامل المشترك الأكبر: ') + '{{' + e + '}}', w: why(e, s || undefined), h: 'ابحثي عن أكبر عدد ومتغير يقسموا كل الحدود، واكتبيهم برا القوس.' }; },
    gcf(e) { return { type: 'gcf', e, a: gcfS(e), t: 'ما العامل المشترك الأكبر بين حدود {{' + e + '}}؟', w: steps(e).slice(0, 4).join(' ') + ' فالعامل المشترك الأكبر ' + dg(gcfS(e)) + '.', h: 'أكبر عدد يقسم كل المعاملات × كل متغير موجود في كل الحدود بأصغر أس.' }; },
    num(a, b) { const g = gcd(a, b); return { type: 'val', t: 'ما أكبر عامل مشترك للعددين {{' + a + '}} و{{' + b + '}}؟', a: g, w: 'عوامل ' + dg(a) + ': ' + divs(a).map(dg).join(' ، ') + '. عوامل ' + dg(b) + ': ' + divs(b).map(dg).join(' ، ') + '. أكبر عامل مشترك ' + dg(g) + '.', h: 'اكتبي عوامل كل عدد وشوفي أكبر عامل مشترك بينهم.' }; },
    choose(e, v) {
      const o = fz(e), w = wrg(e), pos = (v || 0) % 4, op = w.slice(0, 3).map(x => x[1]); op.splice(pos, 0, o);
      return { type: 'mcq', t: ['أي الآتي هو التحليل الصحيح لـ {{' + e + '}} بإخراج العامل المشترك الأكبر؟', 'حلّلي {{' + e + '}} باختيار الصورة الصحيحة:', 'اختاري التحليل الصحيح للمقدار {{' + e + '}}:'][(v || 0) % 3], o: op.map(s => '{{' + s + '}}'), c: pos, w: why(e), h: 'فكي كل اختيار بالتوزيع وشوفي أنهي واحد يرجّع المقدار، وفيه أكبر عامل مشترك.' };
    },
    tf(e, k) { const o = fz(e), s = k ? E[k](e) : o; if (k && (k === 'small' || same(s, e) || s === o)) throw new Error('tf مطابق ' + e); return { type: 'tf', t: '{{' + e + ' = ' + s + '}}', c: !k, w: k ? 'غلط ❌: التحليل الصحيح ' + dg(o) + '. الخطأ هنا: ' + ERR[k] + '. ' + why(e) : 'صح ✅: ' + why(e), h: 'فكي الأقواس وشوفي هل بترجّع المقدار، وهل العامل هو الأكبر.' }; },
    err(e, k) {
      const o = fz(e), s = k ? E[k](e) : o; if (k && ((k !== 'small' && same(s, e)) || s === o)) throw new Error('err مطابق ' + e);
      const c = !k ? 0 : { small: 1, one: 2, sign: 3, noflip: 3, half: 4 }[k];
      return { type: 'mcq', t: 'طالبة حلّلت {{' + e + '}} وكتبت {{' + e + ' = ' + s + '}}. الحل ده:', o: ['صح ✅', 'غلط: العامل المشترك مش الأكبر', 'غلط: نسيت حدًا (أو الرقم ١) جوه القوس', 'غلط: في الإشارات', 'غلط: ما قسمتش كل الحدود على العامل'], c, w: (k ? 'الحل غلط، والمشكلة: ' + ERR[k] + '. ' : 'الحل صح ✅. ') + 'التحليل الصحيح ' + dg(o) + '. ' + why(e), h: 'فكي الأقواس في الحل المكتوب وشوفي هل بيرجّع المقدار، وهل العامل هو الأكبر.' };
    },
    fill(e) {
      const tt = terms(e), f = sgn(gcfT(tt), pref(tt)), q = joinT(tt.map(t => divT(t, f)));
      return { type: 'fill', a: q, t: 'أكملي ما بين القوسين: {{' + e + '}} = {{' + outer(f) + '}} ( ؟ )', w: 'نقسم كل حد على ' + dg(ts(f)) + ': ' + dg(q) + '. فالتحليل ' + dg(fz(e)) + '. ' + why(e), h: 'قسمي كل حد على العامل اللي برا القوس.' };
    },
    match(t, es) { return { type: 'match', t, pairs: es.map(e => ['{{' + e + '}}', '{{' + fz(e) + '}}']), w: es.map(e => dg(fz(e) + ' = ' + e)).join(' ، ') + '.', h: 'حلّلي كل مقدار لوحده أو فكي الاختيارات وقارني.' }; }
  };
  const ex = { fac(e, s) { const r = fz(e, s); return { t: 'حلّلي بإخراج العامل المشترك الأكبر: {{' + e + '}}', ans: dg(e + ' = ' + r), warn: 'لازم نخرج أكبر عامل مشترك، ولا ننسى نتحقق بفك الأقواس.', steps: steps(e, s) }; } };

  /* ---------- أدوات ---------- */
  const COL = ['#2b6cb0', '#c05621', '#2f855a'];
  const mkw = sec => { const w = document.createElement('div'); w.className = 'wd'; sec.appendChild(w); return w; };
  function fsplit(sec, [exprs]) {
    const w = mkw(sec), ph = exprs.map(() => 0);
    const draw = () => {
      w.innerHTML = '<b>🔍 اكتشفي العامل المشترك (اللون الأزرق) واسحبيه برا القوس</b>' + exprs.map((e, i) => {
        const tt = terms(e), f = sgn(gcfT(tt), pref(tt)), q = tt.map(t => divT(t, f)), p = ph[i];
        const body = p === 0 ? tt.map(t => `<span class="gch">${VS.F(ts(t))}</span>`).join(' + ') : p === 1 ? tt.map((t, k) => `<span class="gg"><span class="gch" style="--c:${COL[0]}">${VS.F(outer(f) || '1')}</span> × <span class="gch" style="--c:${COL[1]}">${VS.F(ts(q[k]))}</span></span>`).join(' + ') : `<span class="gch" style="--c:${COL[0]}">${VS.F(outer(f))}</span> ( ${q.map(t => `<span class="gch" style="--c:${COL[1]}">${VS.F(ts(t))}</span>`).join(' + ')} )`;
        return `<div class="cnt"><div class="vg"><b>${VS.F(e)}</b></div><div class="vg">${body}</div><div class="chain" aria-live="polite">${p === 0 ? 'اضغطي «الخطوة التالية»' : p === 1 ? 'كل حد اتكتب على صورة (العامل المشترك) × (الباقي)' : p === 2 ? 'سحبنا العامل المشترك برا القوس: ' + VS.F(fz(e)) : '✅ نتحقق بالفك: ' + VS.F(wrap(f, q) + ' = ' + e)}</div><div class="vg"><button class="btn sm2" data-fx="${i}" ${p >= 3 ? 'disabled' : ''}>${p >= 3 ? 'كده خلصنا ✅' : 'الخطوة التالية ⬇️'}</button><button class="sm" data-fr="${i}">إعادة</button></div></div>`;
      }).join('');
      w.querySelectorAll('[data-fx]').forEach(b => b.onclick = () => { ph[+b.dataset.fx]++; draw(); });
      w.querySelectorAll('[data-fr]').forEach(b => b.onclick = () => { ph[+b.dataset.fr] = 0; draw(); });
    };
    draw();
  }
  function inverse(sec, [exprs]) {
    const w = mkw(sec), d = exprs.map(() => 0);
    const draw = () => {
      w.innerHTML = '<b>🔄 التحليل عكس فك الأقواس: اضغطي «اقلبي» وشوفي</b>' + exprs.map((e, i) => {
        const r = fz(e), a = d[i] ? e : r, b = d[i] ? r : e;
        return `<div class="cnt"><div class="vg"><span class="gch" style="--c:${COL[0]}">${VS.F(a)}</span> ➜ <span class="gch" style="--c:${COL[2]}">${VS.F(b)}</span></div><div class="chain" aria-live="polite">${d[i] ? '🧩 التحليل: نخرج العامل المشترك فنكتب المقدار حاصل ضرب' : '🔓 فك الأقواس: نوزّع العامل على كل حد'}</div><div class="vg"><button class="btn sm2" data-iv="${i}">اقلبي 🔄</button></div></div>`;
      }).join('');
      w.querySelectorAll('[data-iv]').forEach(b => b.onclick = () => { d[+b.dataset.iv] ^= 1; draw(); });
    };
    draw();
  }
  const css = document.createElement('style');
  css.textContent = '.gch{display:inline-block;background:#fff;border:2px solid var(--c,#999);color:var(--c,#555);border-radius:12px;padding:0 10px;font-weight:800;margin:2px}.gg{display:inline-flex;gap:4px;align-items:center;flex-wrap:wrap;border:2px dashed #d8b4cf;border-radius:14px;padding:3px 8px;margin:3px;background:#fff7fa}';
  if (!document.getElementById('gchcss')) { css.id = 'gchcss'; document.head.appendChild(css); }
  window.FG = { mk, ex, fz, gcfS, steps, wrongs, E, fsplit, inverse };
})();
    
