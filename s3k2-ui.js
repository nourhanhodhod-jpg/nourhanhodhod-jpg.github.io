/* 🌸 أدوات مهارة «المعادلات التي تحتوي على كسور وأقواس» (s3k2)
   جبر المعادلات الخطية جوّاه: كل طرف بيتخزن كمجموع حدود، كل حد قيمته (أ س + ب) / ج.
   الحد ممكن يتعرض بشكل قوس زي ٢(س + ٣)/٥ عن طريق B(2,1,3,5).
   كل الحلول والخطوات والتحقق بتتحسب من نفس البيانات، فمفيش إجابة مكتوبة بإيد.
   الكتابة بين {{ }} زي باقي المهارات: {{(س + ٢)/٣ = ٤}} */
(function () {
  const AR = '٠١٢٣٤٥٦٧٨٩';
  const dg = n => String(n).replace(/[0-9]/g, d => AR[+d]);

  /* ---------- كسور دقيقة [بسط، مقام] ---------- */
  const g2 = (a, b) => b ? g2(b, a % b) : Math.abs(a);
  function fr(n, d) { d = d === undefined ? 1 : d; if (!d) throw new Error('قسمة على صفر'); if (d < 0) { n = -n; d = -d; } const g = g2(n, d) || 1; return [n / g, d / g]; }
  const fadd = (p, q) => fr(p[0] * q[1] + q[0] * p[1], p[1] * q[1]);
  const fsub = (p, q) => fr(p[0] * q[1] - q[0] * p[1], p[1] * q[1]);
  const fmul = (p, q) => fr(p[0] * q[0], p[1] * q[1]);
  const fdiv = (p, q) => fr(p[0] * q[1], p[1] * q[0]);
  const feq = (p, q) => p[0] * q[1] === q[0] * p[1];
  const fstr = p => p[1] === 1 ? String(p[0]) : (p[0] + '/' + p[1]);
  const lcm2 = (a, b) => Math.abs(a * b) / (g2(a, b) || 1);

  /* ---------- الحد ---------- */
  // T(أ، ب، ج): (أ س + ب)/ج   |   B(ك، أ، ب، ج): ك(أ س + ب)/ج
  const T = (a, b, c) => ({ a: a || 0, b: b || 0, c: c || 1 });
  const B = (k, a, b, c) => ({ a: k * a, b: k * b, c: c || 1, k: k, ai: a, bi: b });
  const S = (...ts) => ts;
  const EQ = (L, R) => ({ L, R });
  const negT = t => t.k !== undefined ? { a: -t.a, b: -t.b, c: t.c, k: -t.k, ai: t.ai, bi: t.bi } : { a: -t.a, b: -t.b, c: t.c };
  const sign = t => (t.a !== 0 ? (t.a < 0 ? -1 : 1) : (t.b < 0 ? -1 : 1));

  // يعرض الحد في صورته الموجبة (أو المقلوبة لو flip)
  function body(t) {
    let core;
    if (t.k !== undefined) {
      const inner = (t.ai === 1 ? 'س' : t.ai === -1 ? '−س' : t.ai + 'س') + (t.bi ? (t.bi < 0 ? ' − ' + (-t.bi) : ' + ' + t.bi) : '');
      core = (t.k === 1 ? '' : t.k === -1 ? '−' : t.k) + '(' + inner + ')';
    } else {
      const p = [];
      if (t.a) p.push(t.a === 1 ? 'س' : t.a === -1 ? '−س' : t.a + 'س');
      if (t.b) p.push(p.length ? (t.b < 0 ? ' − ' + (-t.b) : ' + ' + t.b) : (t.b < 0 ? '−' + (-t.b) : String(t.b)));
      core = p.join('');
    }
    if (t.c > 1) core = (t.k === undefined && (core.indexOf(' + ') >= 0 || core.indexOf(' − ') >= 0)) ? '(' + core + ')/' + t.c : core + '/' + t.c;
    return core;
  }
  function sideStr(side) {
    return side.map((t, i) => {
      const b = body(t);
      if (i === 0) return b;
      return b.charAt(0) === '−' ? ' − ' + b.slice(1) : ' + ' + b;
    }).join('');
  }
  const eqStr = eq => sideStr(eq.L) + ' = ' + sideStr(eq.R);

  /* ---------- القيمة الخطية أ س + ب ---------- */
  const linT = t => ({ a: fdiv(fr(t.a), fr(t.c)), b: fdiv(fr(t.b), fr(t.c)) });
  const lin = side => side.reduce((s, t) => { const q = linT(t); return { a: fadd(s.a, q.a), b: fadd(s.b, q.b) }; }, { a: fr(0), b: fr(0) });
  const fInt = p => p[1] === 1 ? p[0] : p[0] / p[1];
  function linStr(L) {
    const p = [];
    if (L.a[0]) { const v = fInt(L.a); p.push(v === 1 ? 'س' : v === -1 ? '−س' : fstr(L.a) + 'س'); }
    if (L.b[0]) {
      const v = Math.abs(fInt(L.b)), s = fstr(fr(v, 1));
      p.push(p.length ? (L.b[0] < 0 ? ' − ' + s : ' + ' + s) : (L.b[0] < 0 ? '−' + s : s));
    }
    return p.length ? p.join('') : '٠';
  }

  /* ---------- الحل والتحقق ---------- */
  const lcmDen = eq => [...eq.L, ...eq.R].reduce((k, t) => lcm2(k, t.c), 1);
  function solve(eq) {
    const L = lin(eq.L), R = lin(eq.R), A = fsub(L.a, R.a), Bv = fsub(R.b, L.b);
    if (A[0] === 0) throw new Error('مفيش حل وحيد');
    return fdiv(Bv, A);
  }
  function evalSide(side, x) {
    return side.reduce((s, t) => fadd(s, fdiv(fadd(fmul(fr(t.a), x), fr(t.b)), fr(t.c))), fr(0));
  }
  function check(eq) {
    const x = solve(eq), lhs = evalSide(eq.L, x), rhs = evalSide(eq.R, x);
    return { x, lhs, rhs, ok: feq(lhs, rhs) };
  }

  /* ---------- تحويلات ---------- */
  const mulSide = (side, k) => side.map(t => {
    const m = k / t.c;
    if (!Number.isInteger(m)) throw new Error('الضرب مش مظبوط');
    return t.k !== undefined ? B(t.k * m, t.ai, t.bi, 1) : T(t.a * m, t.b * m, 1);
  });
  const unBr = side => side.map(t => T(t.a, t.b, t.c));
  const flatSide = side => { const L = lin(side); return [T(fInt(L.a), fInt(L.b), 1)]; };

  /* ---------- خطوات الحل ---------- */
  function steps(eq) {
    const out = [], dens = [];
    [...eq.L, ...eq.R].forEach(t => { if (t.c > 1 && dens.indexOf(t.c) < 0) dens.push(t.c); });
    const k = lcmDen(eq), x = solve(eq);

    if (dens.length) {
      out.push('أول حاجة نشوف المقامات: ' + dens.map(d => '{{' + d + '}}').join(' و ') + '.');
      out.push('المضاعف المشترك الأصغر للمقامات هو {{' + k + '}}، فنضرب طرفي المعادلة كلها في {{' + k + '}} عشان الكسور تروح. الضرب لازم يكون على الطرفين، وعلى كل حد جوّاهم.');
    } else {
      out.push('مفيش مقامات في المعادلة، فنبدأ على طول بفك الأقواس.');
    }

    let cur = dens.length ? EQ(mulSide(eq.L, k), mulSide(eq.R, k)) : eq;
    if (dens.length) out.push('بعد الضرب، المعادلة بقت: {{' + eqStr(cur) + '}}.');

    if ([...cur.L, ...cur.R].some(t => t.k !== undefined)) {
      cur = EQ(unBr(cur.L), unBr(cur.R));
      out.push('نفك الأقواس: نضرب اللي برا القوس في كل حد جوّه (ولو قبله سالب بنقلب إشارات الكل): {{' + eqStr(cur) + '}}.');
    }

    const flat = EQ(flatSide(cur.L), flatSide(cur.R));
    if (eqStr(flat) !== eqStr(cur)) out.push('نجمع الحدود المتشابهة في كل طرف: {{' + eqStr(flat) + '}}.');
    cur = flat;

    const L = lin(cur.L), R = lin(cur.R), Aco = fsub(L.a, R.a), Bco = fsub(R.b, L.b);
    const Aint = Aco[1] === 1, Bint = Bco[1] === 1;
    if (R.a[0] !== 0 && Aint && Bint) {
      cur = EQ([T(Aco[0], 0, 1)], [T(0, Bco[0], 1)]);
      out.push('ننقل حدود المجهول في طرف والثوابت في الطرف التاني، وكل حد بينقل بيتغيّر لونه (إشارته): {{' + eqStr(cur) + '}}.');
    } else if (L.b[0] !== 0 && Bint) {
      cur = EQ([T(L.a[0], 0, 1)], [T(0, Bco[0], 1)]);
      out.push('ننقل الثابت للطرف التاني بإشارة معاكسة: {{' + eqStr(cur) + '}}.');
    }

    const A = lin(cur.L).a, Bv = lin(cur.R).b;
    if (A[0] !== 1) out.push('نقسم الطرفين على معامل المجهول {{' + fstr(A) + '}}، فيطلع {{س = ' + fstr(fdiv(Bv, A)) + '}}.');
    else out.push('معامل المجهول واحد، فالحل جاهز: {{س = ' + fstr(Bv) + '}}.');

    const ck = check(eq);
    out.push('نتحقق بالتعويض في المعادلة الأصلية: الطرف الأيمن = {{' + fstr(ck.lhs) + '}} والطرف الأيسر = {{' + fstr(ck.rhs) + '}}، والاتنين متساويين ✓ يبقى الحل صح.');
    return out;
  }

  /* ---------- نص آلي للمقارنة ---------- */
  const machine = eq => {
    const one = t => '(' + t.a + '*x' + (t.b >= 0 ? '+' + t.b : t.b) + ')/' + t.c;
    return eq.L.map(one).join('+') + '=' + eq.R.map(one).join('+');
  };

  const shuf = (n, id) => {
    let h = 7; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const a = [...Array(n).keys()];
    for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((v, i) => v !== i)) return a; }
    return a.reverse();
  };

  const W = typeof window !== 'undefined' ? window : globalThis;
  // تحويل {{...}} لعنصر LTR معزول عشان المعادلة تتعرض من الشمال لليمين صح
  const fx = s => typeof s === 'string' ? s.replace(/\{\{(.+?)\}\}/g, (m, e) => '<span class="eqs" dir="ltr">' + e + '</span>') : s;
  const LQ = W.LQ = {
    T, B, S, EQ, sideStr, eqStr, lin, linStr, lcmDen, solve, steps, check, evalSide, machine,
    fr, fadd, fsub, fmul, fdiv, fstr, feq, dg, shuf, sign, body, fx,
    same(s, x) {
      const t = String(s).replace(/[٠-٩]/g, d => AR.indexOf(d)).replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/^س=?/, '').replace(/^x=?/i, '');
      if (!t) return false;
      const m = t.match(/^(-?\d+)(?:\/(\d+))?$/);
      return m ? feq(fr(+m[1], m[2] ? +m[2] : 1), x) : false;
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LQ;
})();
    
