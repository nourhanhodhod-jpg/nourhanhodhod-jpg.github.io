/* 🌸 محرك مهارة «مفهوم جذور المعادلة» (s3k5)
   كل طرف في المعادلة كثير حدود من الدرجة التانية [أ س^2 + ب س + ج]، والقيمة بتتخزن ككسر [بسط، مقام].
   من نفس البيانات بنطلع: التعويض، حساب الطرفين، الحكم (جذر ولا لأ)، الجذور، مجموعة الحل، وخطوات التحقق.
   الكتابة بين {{ }} زي باقي المهارات، والأرقام بتتحول عربي-هندي وقت العرض. */
(function () {
  const AR = '٠١٢٣٤٥٦٧٨٩';
  const { fr, fadd, fsub, fmul, fdiv, feq, fstr, shuf } = LQ;
  const dg = n => String(n).replace(/[0-9]/g, d => AR[+d]).replace(/-/g, '−');

  /* ---------- كثيرات الحدود ---------- */
  const P = (a2, a1, a0) => ({ a2: a2 || 0, a1: a1 || 0, a0: a0 || 0 });
  const E = (L, R) => ({ L: P(L[0], L[1], L[2]), R: P(R[0], R[1], R[2]) });

  function pStr(p) {
    const out = [];
    const add = (c, core) => {
      if (!c) return;
      const abs = Math.abs(c), pre = abs === 1 && core ? '' : String(abs);
      const body = pre + core;
      if (!out.length) out.push((c < 0 ? '-' : '') + body);
      else out.push((c < 0 ? ' - ' : ' + ') + body);
    };
    add(p.a2, 'س^2'); add(p.a1, 'س'); add(p.a0, '');
    return out.length ? out.join('') : '0';
  }
  const eqStr = e => pStr(e.L) + ' = ' + pStr(e.R);

  const valStr = f => fstr(f);
  const fzero = f => f[0] === 0;
  const fsgn = f => f[0] < 0 ? -1 : 1;
  const fcmp = (a, b) => a[0] * b[1] - b[0] * a[1];

  function pEval(p, v) {
    let s = fr(0);
    if (p.a2) s = fadd(s, fmul(fr(p.a2), fmul(v, v)));
    if (p.a1) s = fadd(s, fmul(fr(p.a1), v));
    if (p.a0) s = fadd(s, fr(p.a0));
    return s;
  }
  const diff = e => P(e.L.a2 - e.R.a2, e.L.a1 - e.R.a1, e.L.a0 - e.R.a0);

  /* ---------- التحليل بأعداد صحيحة ---------- */
  const g2 = (a, b) => b ? g2(b, a % b) : Math.abs(a);
  const divs = n => {
    n = Math.abs(n); const out = [];
    for (let i = 1; i <= n; i++) if (n % i === 0) out.push(i);
    return out.length ? out : [1];
  };
  function factor(p) {
    let A = p.a2, B = p.a1, C = p.a0;
    if (!A) return null;
    if (A < 0) { A = -A; B = -B; C = -C; }
    const g = g2(g2(A, Math.abs(B)), Math.abs(C)) || 1;
    const a = A / g, b = B / g, c = C / g;
    for (const p1 of divs(a)) {
      const r1 = a / p1;
      for (const m1 of (c === 0 ? [0] : divs(c))) {
        for (const s1 of [1, -1]) {
          const m = m1 * s1;
          if (!m && c !== 0) continue;
          if (m * 1 === 0 && c !== 0) continue;
          const n = c === 0 ? 0 : c / m;
          if (c !== 0 && m * n !== c) continue;
          if (p1 * n + r1 * m !== b) continue;
          if (c === 0) {
            // العامل المشترك س: (س)(p1 س + b)
            if (p1 === a && m === 0 && 0 === c) return { g: g, p: 1, m: 0, r: p1, n: b };
          }
          return { g: g, p: p1, m: m, r: r1, n: n };
        }
      }
    }
    if (c === 0) return { g: g, p: 1, m: 0, r: a, n: b };
    return null;
  }
  function facStr(f) {
    const one = (c, k) => {
      const core = (Math.abs(c) === 1 ? '' : String(Math.abs(c))) + 'س';
      if (!k) return '(' + (c < 0 ? '-' : '') + core + ')';
      return '(' + (c < 0 ? '-' : '') + core + (k < 0 ? ' - ' + (-k) : ' + ' + k) + ')';
    };
    return one(f.p, f.m) + one(f.r, f.n);
  }

  /* ---------- الجذور ومجموعة الحل ---------- */
  function rootsOf(e) {
    const d = diff(e);
    if (!d.a2) {
      if (!d.a1) return { kind: d.a0 ? 'none' : 'all', list: [] };
      return { kind: 'one', list: [fdiv(fr(-d.a0), fr(d.a1))] };
    }
    const f = factor(d);
    if (!f) return { kind: 'none', list: [] };
    const r1 = fdiv(fr(-f.m), fr(f.p)), r2 = fdiv(fr(-f.n), fr(f.r));
    const list = feq(r1, r2) ? [r1] : [r1, r2];
    list.sort(fcmp);
    return { kind: list.length === 1 ? 'one' : 'two', list: list };
  }
  const isRoot = (e, v) => feq(pEval(e.L, v), pEval(e.R, v));
  function setPlain(list) {
    if (!list.length) return '{{∅}}';
    return '{' + list.map(x => '{{' + fstr(x) + '}}').join('، ') + '}';
  }
  const setMath = setPlain;
  const countStr = r => r.kind === 'none' ? 'مفيش جذر حقيقي' : r.kind === 'one' ? 'جذر واحد' : r.kind === 'all' ? 'كل الأعداد' : 'جذرين';

  /* ---------- كتابة التعويض ---------- */
  function substStr(p, v) {
    const vs = fstr(v), out = [];
    const add = (c, pow) => {
      if (!c) return;
      const abs = Math.abs(c);
      let core;
      if (pow === 2) core = '(' + vs + ')^2';
      else if (pow === 1) core = abs === 1 ? vs : '(' + vs + ')';
      else core = '';
      const body = (pow && abs === 1 ? '' : String(abs)) + core;
      if (!out.length) out.push((c < 0 ? '-' : '') + body);
      else out.push((c < 0 ? ' - ' : ' + ') + body);
    };
    add(p.a2, 2); add(p.a1, 1); add(p.a0, 0);
    return out.length ? out.join('') : '0';
  }

  /* ---------- خطوات التحقق ---------- */
  function checkSteps(e, v) {
    const l = pEval(e.L, v), r = pEval(e.R, v), ok = feq(l, r);
    const out = [];
    out.push('القيمة المطلوب التحقق منها: س = {{' + valStr(v) + '}}، والمعادلة: {{' + eqStr(e) + '}}.');
    out.push('نعوّض بالقيمة في الطرف الأيسر مكان س: {{' + substStr(e.L, v) + '}} = {{' + valStr(l) + '}}.');
    out.push('الطرف الأيمن عند نفس القيمة: {{' + substStr(e.R, v) + '}} = {{' + valStr(r) + '}}.');
    out.push('نقارن الطرفين: {{' + valStr(l) + '}} ' + (ok ? '=' : '≠') + ' {{' + valStr(r) + '}}.');
    out.push(ok ? 'الطرفين متساويين، يبقى س = {{' + valStr(v) + '}} جذر للمعادلة.' : 'الطرفين مش متساويين، يبقى س = {{' + valStr(v) + '}} مش جذر للمعادلة.');
    return out;
  }

  /* ---------- خطوات إيجاد مجموعة الحل ---------- */
  function solveSteps(e) {
    const d = diff(e), r = rootsOf(e), out = [];
    if (!d.a2) {
      if (!d.a1) { out.push(d.a0 ? 'المعادلة بتوصل لـ {{' + pStr(d) + '}} وده مش صحيح أبدًا، فمجموعة الحل ' + setMath([]) + '.' : 'المعادلة صحيحة لأي قيمة لـ س.'); return out; }
      out.push('ننقل الحدود: {{' + pStr(d) + ' = 0}}.');
      out.push('نحل المعادلة: س = {{' + valStr(r.list[0]) + '}}.');
    } else {
      out.push('ننقل كل الحدود لطرف واحد: {{' + pStr(d) + ' = 0}}.');
      const f = factor(d);
      if (!f) { out.push('المقدار مش بيتحلل بأعداد صحيحة، ومفيش قيمة حقيقية تحقق المساواة، فمجموعة الحل ' + setMath([]) + '.'); return out; }
      if (f.g > 1) out.push('نخرج العامل المشترك {{' + dg(f.g) + '}}: {{' + f.g + '(' + pStr(P(d.a2 / f.g, d.a1 / f.g, d.a0 / f.g)) + ') = 0}}.');
      out.push('نحلل: {{' + pStr(d) + ' = ' + facStr(f) + '}}.');
      out.push('خاصية حاصل الضرب الصفري: كل عامل لازم يساوي صفر.');
      const rs = rootsOf(e).list;
      out.push('الجذور: ' + rs.map(x => 'س = {{' + valStr(x) + '}}').join('، ') + '.');
    }
    out.push('مجموعة الحل: ' + setMath(r.list) + '.');
    return out;
  }

  const MV5 = window.MV5 = {
    P: P, E: E, pStr: pStr, eqStr: eqStr, valStr: valStr, fstr: fstr, fr: fr, dg: dg,
    pEval: pEval, diff: diff, factor: factor, facStr: facStr,
    rootsOf: rootsOf, isRoot: isRoot, setPlain: setPlain, setMath: setMath, countStr: countStr,
    substStr: substStr, checkSteps: checkSteps, solveSteps: solveSteps,
    feq: feq, fcmp: fcmp, fzero: fzero, fsgn: fsgn, shuf: shuf, fdiv: fdiv, fadd: fadd, fsub: fsub, fmul: fmul
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = MV5;
})();
                                          
