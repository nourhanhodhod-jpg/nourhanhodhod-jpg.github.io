/* 🌸 أدوات مهارة المتطابقات الشهيرة (بتعتمد على s2k4-ui.js و s2k1-ui.js و s2k2-ui.js)
   المقدار بين {{ }} زي ما اتعودتي: {{(س+3)^2}} {{(2س-5)(2س+5)}} {{س^2-9}} — الأس ^ بعد الحرف أو القوس.
   جبر صغير جوّاه (IG.parse) بيفك أي مقدار ويحسب الناتج والتحليل والخطوات لوحده، فمفيش خطأ رياضي.
   أنواع أسئلة جديدة: exp3 (فكّي بالمتطابقة: من غير أقواس) و idf (حلّلي: اكتبي العاملين).
   المولّدات (IG.mk / IG.ex) في s2k7-gen.js. */
(function () {
  const ts = DM.ts, joinT = DM.joinT, dg = n => '{{' + n + '}}', ORD = 'سصع';
  const W2 = s => String(s).replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/[×·*]/g, '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/²/g, '^2');
  /* ---------- كثيرات حدود: مفتاح الحد مثل س2ص1 ---------- */
  const vOf = k => { const r = []; k.replace(/([سصع])(\d+)/g, (m, a, b) => r.push([a, +b])); return r; };
  const kOf = v => v.filter(x => x[1] > 0).sort((a, b) => ORD.indexOf(a[0]) - ORD.indexOf(b[0])).map(x => x[0] + x[1]).join('');
  const padd = (p, q, s) => { const r = Object.assign({}, p); for (const k in q) { r[k] = (r[k] || 0) + (s || 1) * q[k]; if (r[k] === 0) delete r[k]; } return r; };
  const pmul = (p, q) => { const r = {}; for (const a in p) for (const b in q) { const m = {}; vOf(a).concat(vOf(b)).forEach(x => m[x[0]] = (m[x[0]] || 0) + x[1]); const k = kOf(Object.entries(m)); r[k] = (r[k] || 0) + p[a] * q[b]; if (r[k] === 0) delete r[k]; } return r; };
  const ppow = (p, n) => { let r = { '': 1 }; for (let i = 0; i < n; i++) r = pmul(r, p); return r; };
  function parse(s) {
    s = W2(s); let i = 0; const pk = () => s[i];
    function expr() { let ng = false; if (pk() === '-') { ng = true; i++; } else if (pk() === '+') i++; let r = term(); if (ng) r = pmul(r, { '': -1 }); while (pk() === '+' || pk() === '-') { const o = s[i++]; r = padd(r, term(), o === '-' ? -1 : 1); } return r; }
    function term() { let r = factor(); while (i < s.length && /[0-9سصع(]/.test(s[i])) r = pmul(r, factor()); return r; }
    function factor() {
      let b;
      if (pk() === '(') { i++; b = expr(); if (pk() !== ')') throw new Error('قوس: ' + s); i++; }
      else if (/[0-9]/.test(pk() || '')) { let n = ''; while (/[0-9.]/.test(pk() || '')) n += s[i++]; b = { '': +n }; }
      else if (/[سصع]/.test(pk() || '')) { b = {}; b[s[i] + 1] = 1; i++; } else throw new Error('رمز غير مفهوم: ' + s);
      if (pk() === '^') { i++; let n = ''; while (/[0-9]/.test(pk() || '')) n += s[i++]; b = ppow(b, +n); }
      return b;
    }
    const r = expr(); if (i < s.length) throw new Error('بقية: ' + s); return r;
  }
  const deg = v => v.reduce((s, x) => s + x[1], 0), ex = (t, ch) => (t.v.find(x => x[0] === ch) || [0, 0])[1];
  const pt = p => Object.keys(p).map(k => ({ c: p[k], v: vOf(k) })).sort((a, b) => { if (deg(a.v) !== deg(b.v)) return deg(b.v) - deg(a.v); for (const ch of ORD) if (ex(a, ch) !== ex(b, ch)) return ex(b, ch) - ex(a, ch); return 0; });
  const ps = p => { const t = pt(p); return t.length ? joinT(t) : '0'; };
  const peq = (p, q) => { const a = Object.keys(p), b = Object.keys(q); return a.length === b.length && a.every(k => p[k] === q[k]); };
  const ev = (p, x) => Object.keys(p).reduce((s, k) => s + p[k] * vOf(k).reduce((m, v) => m * Math.pow(x[v[0]] === undefined ? 1 : x[v[0]], v[1]), 1), 0);
  const sqrtT = t => { const r = Math.sqrt(t.c); return Number.isInteger(r) && t.c > 0 && t.v.every(x => x[1] % 2 === 0) ? { c: r, v: t.v.map(x => [x[0], x[1] / 2]) } : null; };

  /* ---------- المتطابقات ---------- */
  const NAMES = { p: 'مربع مجموع حدين', m: 'مربع الفرق بين حدين', d: 'الفرق بين مربعين', n: 'لا ينطبق عليه أي متطابقة منها' };
  function inst(kind, A, B) {
    const a = pt(parse(A))[0], b = pt(parse(B))[0], As = ts(a), Bs = ts(b); if (a.c <= 0 || b.c <= 0) throw new Error('حدّين موجبين من فضلك');
    const sq = kind === 'd' ? '(' + As + '-' + Bs + ')(' + As + '+' + Bs + ')' : '(' + As + (kind === 'p' ? '+' : '-') + Bs + ')^2', pe = parse(sq), exp = ps(pe);
    const f1 = ps(parse(As + (kind === 'p' ? '+' : '-') + Bs)), f2 = ps(parse(As + '+' + Bs)), fs = kind === 'd' ? [ps(parse(As + '-' + Bs)), f2] : [f1, f1];
    const A2 = ps(ppow(parse(As), 2)), B2 = ps(ppow(parse(Bs), 2)), mid = ps(parse('2(' + As + ')(' + Bs + ')'));
    return { kind, a, b, As, Bs, sq, exp, pe, fs, A2, B2, mid };
  }
  /* تصنيف مقدار مفكوك: p (مربع مجموع) / m (مربع فرق) / d (فرق مربعين) / n */
  function classify(e) {
    const t = pt(parse(e)), r = t.map(sqrtT);
    if (t.length === 2 && r[0] && r[1] && t[0].c > 0 && t[1].c < 0) return 'd'; // فرق مربعين يحتاج الحد التاني سالب وجذره
    if (t.length === 2 && r[0] && t[0].c > 0 && t[1].c < 0) { const q = sqrtT({ c: -t[1].c, v: t[1].v }); if (q) return 'd'; }
    if (t.length === 3 && r[0] && r[2]) { const m = pt(pmul(pmul(parse(ts(r[0])), parse(ts(r[2]))), { '': 2 }))[0]; if (m.c === t[1].c && JSON.stringify(m.v) === JSON.stringify(t[1].v)) return 'p'; if (m.c === -t[1].c && JSON.stringify(m.v) === JSON.stringify(t[1].v)) return 'm'; }
    return 'n';
  }
  function explain(e) {
    const t = pt(parse(e)), k = classify(e), r = t.map(x => sqrtT(Object.assign({}, x, { c: Math.abs(x.c) })));
    const sq = (x, i) => r[i] ? dg(ts(x)) + ' مربع كامل (' + dg(ts(r[i]) + '^2') + ')' : dg(ts(x)) + ' مش مربع كامل';
    if (k === 'd') return 'حدّين بينهم طرح، وكل حد مربع كامل: ' + sq(t[0], 0) + ' و' + sq(Object.assign({}, t[1], { c: Math.abs(t[1].c) }), 1) + '. إذن هو فرق بين مربعين.';
    if (k === 'p' || k === 'm') return '٣ حدود: الحد الأول والأخير مربعان كاملان (' + dg(ts(r[0]) + '^2') + ' و' + dg(ts(r[2]) + '^2') + ')، والحد الأوسط ' + dg(ts(t[1])) + ' = ' + (k === 'p' ? '' : 'سالب ') + dg('2×(' + ts(r[0]) + ')×(' + ts(r[2]) + ')') + '، فهو ' + (k === 'p' ? 'مربع مجموع حدين' : 'مربع الفرق بين حدين') + '.';
    if (t.length === 2) return 'حدّين، لكن ' + (t[1].c > 0 ? 'بينهم جمع (مجموع مربعين مش متطابقة منها).' : (!r[0] ? sq(t[0], 0) : sq(Object.assign({}, t[1], { c: -t[1].c }), 1)) + '، يعني مش فرق بين مربعين كاملين.');
    if (t.length === 3) { const why = !r[0] ? sq(t[0], 0) : !r[2] ? sq(Object.assign({}, t[2], { c: Math.abs(t[2].c) }), 2) : t[2].c < 0 ? 'الحد الأخير سالب (والمربع الكامل بيكون موجب دايمًا)' : 'الحد الأوسط ' + dg(ts(t[1])) + ' مش بيساوي ' + dg('2×(' + ts(r[0]) + ')×(' + ts(r[2]) + ')') + ' (' + dg(ts(pt(pmul(pmul(parse(ts(r[0])), parse(ts(r[2]))), { '': 2 }))[0])) + ')'; return 'ثلاثة حدود، لكن ' + why + '. وجود ٣ حدود مش معناه إنه مربع كامل!'; }
    return 'مفيش متطابقة تنطبق على المقدار ده.';
  }

  /* ---------- الخطوات ---------- */
  const IDN = { p: '(أ + ب)^2 = أ^2 + 2أب + ب^2', m: '(أ - ب)^2 = أ^2 - 2أب + ب^2', d: '(أ - ب)(أ + ب) = أ^2 - ب^2' };
  function stepsExp(I) {
    const s = [], k = I.kind, A = I.As, B = I.Bs;
    s.push('نتعرف على المتطابقة: ' + (k === 'd' ? 'حاصل ضرب نفس الحدين بإشارتين مختلفتين، فهو ' : 'قوس مرفوع للأس ٢، ') + 'يعني ' + NAMES[k] + ': ' + dg(IDN[k]) + '.');
    s.push('نحدد الحدين: أ = ' + dg(A) + ' و ب = ' + dg(B) + '.');
    s.push('نربّع الحد الأول: ' + dg('(' + A + ')^2 = ' + I.A2) + '.');
    if (k === 'd') { s.push('نربّع الحد الثاني: ' + dg('(' + B + ')^2 = ' + I.B2) + '.'); s.push('الحد الأوسط بيختفي (لأن +أب و −أب بيلغوا بعض)، فالناتج أ² − ب²: ' + dg(I.sq + ' = ' + I.exp) + '.'); return s; }
    s.push('الحد الأوسط ضعف حاصل ضرب الحدين' + (k === 'm' ? ' (وبإشارة سالبة)' : '') + ': ' + dg('2×(' + A + ')×(' + B + ') = ' + I.mid) + '.');
    s.push('نربّع الحد الأخير: ' + dg('(' + B + ')^2 = ' + I.B2) + (k === 'm' ? ' (موجب لأن سالب × سالب = موجب).' : '.'));
    s.push('نجمع الأجزاء الثلاثة: ' + dg(I.sq + ' = ' + I.exp) + '.');
    return s;
  }
  function stepsFac(I) {
    const s = [], k = I.kind, A = I.As, B = I.Bs;
    if (k === 'd') {
      s.push('المقدار حدّين بينهم إشارة طرح، فنفحص هل هو فرق بين مربعين.');
      s.push('الحد الأول ' + dg(I.A2) + ' مربع كامل لأن ' + dg(I.A2 + ' = (' + A + ')^2') + '، والحد الثاني ' + dg(I.B2) + ' مربع كامل لأن ' + dg(I.B2 + ' = (' + B + ')^2') + '.');
      s.push('إذن هو فرق بين مربعين: ' + dg('أ^2 - ب^2 = (أ - ب)(أ + ب)') + ' حيث أ = ' + dg(A) + ' و ب = ' + dg(B) + '.');
      s.push('نكتب العاملين بإشارتين مختلفتين: ' + dg(I.sq) + '.');
    } else {
      s.push('المقدار فيه ٣ حدود، فنفحص هل هو مربع كامل.');
      s.push('الحد الأول ' + dg(I.A2) + ' مربع كامل (' + dg('(' + A + ')^2') + ') والحد الأخير ' + dg(I.B2) + ' مربع كامل (' + dg('(' + B + ')^2') + ').');
      s.push('نتأكد من الحد الأوسط: ' + dg('2×(' + A + ')×(' + B + ') = ' + I.mid) + '، وده نفس الحد الأوسط في المقدار.');
      s.push('إشارة الحد الأوسط ' + (k === 'p' ? 'موجبة، فهو مربع مجموع حدين: ' : 'سالبة، فهو مربع الفرق بين حدين: ') + dg(I.sq) + '.');
    }
    s.push('نتحقق بالضرب: ' + dg(I.sq + ' = ' + I.exp) + ' ✓ وده نفس المقدار الأصلي.');
    return s;
  }
  const NM = ['الأول', 'الثاني', 'الثالث'];
  function stepsCombo(parts) {
    const s = [], all = [];
    parts.forEach(([sg, x], i) => { const pe = typeof x === 'string' ? parse(x) : x.pe; const e = typeof x === 'string' ? ps(pe) : x.exp; s.push('الجزء ' + NM[i] + ': ' + (typeof x === 'string' ? dg(x) + ' بيفضل زي ما هو.' : 'نفك ' + dg(x.sq) + ' بمتطابقة ' + NAMES[x.kind] + ': ' + dg(x.sq + ' = ' + e) + '.')); pt(pe).forEach(t => all.push(sg < 0 ? { c: -t.c, v: t.v } : t)); });
    if (parts.some(p => p[0] < 0)) s.push('الجزء المطروح بيتغيّر إشارة كل حدوده (السالب قبل القوس).');
    s.push('نكتب الحدود كلها ورا بعض: ' + dg(joinT(all)) + '.');
    s.push('نجمّع الحدود المتشابهة: ' + dg(ps(all.reduce((p, t) => padd(p, parse(ts(t))), {}))) + '.');
    return s;
  }
  const why = I => stepsExp(I).join(' '), whyF = I => stepsFac(I).join(' ');

  /* ---------- أنواع الأسئلة ---------- */
  FR.TY.exp3 = Object.assign({}, FR.TY.expr, {
    tag: 'فكّي بالمتطابقة',
    build: () => FR.TY.expr.build().replace('placeholder="اكتبي التعبير"', 'placeholder="اكتبي الناتج من غير أقواس"'),
    check: (q, a) => { const w = W2(a); if (/[()]/.test(w)) return { r: false }; try { if (!peq(parse(w), parse(q.e))) return { r: false }; const ks = (w.match(/[+-]?[^+-]+/g) || []).map(x => Object.keys(parse(x))[0]); return { r: new Set(ks).size === ks.length }; } catch (er) { return { r: false }; } }
  });
  FR.TY.idf = Object.assign({}, FR.TY.expr, {
    tag: 'حلّلي بالمتطابقة',
    build: () => FR.TY.expr.build().replace('placeholder="اكتبي التعبير"', 'placeholder="اكتبي التحليل، مثال: (س+٣)^٢"'),
    check: (q, a) => {
      let w = W2(a); const m = []; try {
        while (w) { const x = /^\(([^()]*)\)(\^2)?/.exec(w); if (!x) return { r: false }; const c = ps(parse(x[1])); m.push(c); if (x[2]) m.push(c); w = w.slice(x[0].length); }
        return { r: m.length === q.f.length && m.slice().sort().join('|') === q.f.slice().sort().join('|') && peq(parse(a), parse(q.e)) };
      } catch (er) { return { r: false }; }
    }
  });

  window.IG = { parse, ps, pt, padd, peq, ev, classify, explain, inst, NAMES, W2, dg, why, whyF, stepsExp, stepsFac, stepsCombo };
})();
                     
