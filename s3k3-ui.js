/* 🌸 أدوات مهارة «قواعد نقل الحدود والتعامل مع الإشارات» (s3k3)
   بتبني على محرك LQ: نفس تمثيل الحدود، وبتضيف خطوات النقل خطوة خطوة + أدوات الإشارات + نماذج الأخطاء.
   كل خطوة نقل بتتحسب، وكل معادلة وسيطة لازم يكون لها نفس حل المعادلة الأصلية. */
(function () {
  const { T, B, EQ, eqStr, lin, solve, check, evalSide, fstr, fr, fadd, fsub, feq, dg, shuf, fx } = LQ;
  const AR = '٠١٢٣٤٥٦٧٨٩';
  const negT = t => t.k !== undefined ? { a: -t.a, b: -t.b, c: t.c, k: -t.k, ai: t.ai, bi: t.bi } : T(-t.a, -t.b, t.c);
  const isX = t => t.a !== 0;
  const isC = t => t.a === 0 && t.b !== 0;

  /* ---------- تقسيم الطرف لعدد وثابت ---------- */
  const splitSide = side => {
    const out = [];
    side.forEach(t => {
      const c = t.c || 1;
      if (t.a) out.push(T(t.a, 0, c));
      if (t.b) out.push(T(0, t.b, c));
    });
    return out.length ? out : [T(0, 0, 1)];
  };
  const sideS = side => { const live = side.filter(t => t.a !== 0 || t.b !== 0); return live.length ? LQ.sideStr(live).replace(/-/g, '−') : '٠'; };
  const eqS = eq => sideS(eq.L) + ' = ' + sideS(eq.R);

  /* خطوات الحل بتركيز على النقل */
  function steps(eq) {
    const out = [];
    out.push('نبدأ من المعادلة: {{' + eqS(eq) + '}}.');

    // ١) نفصل كل طرف لحدوده ونرتّب: حدود المجهول الأول وبعدها الثوابت
    let cur = EQ(splitSide(eq.L), splitSide(eq.R));

    // ٢) نجمع المتشابه في كل طرف
    const comb = EQ(
      [T(LQ.lin(cur.L).a[0] / LQ.lin(cur.L).a[1], LQ.lin(cur.L).b[0] / LQ.lin(cur.L).b[1], 1)],
      [T(LQ.lin(cur.R).a[0] / LQ.lin(cur.R).a[1], LQ.lin(cur.R).b[0] / LQ.lin(cur.R).b[1], 1)]
    );
    if (eqS(comb) !== eqS(cur)) {
      out.push('نجمع الحدود المتشابهة في كل طرف الأول (بنجمع المعاملات مع بعض مع مراعاة إشاراتها): {{' + eqS(comb) + '}}.');
      cur = comb;
    }

    // ٣) ننقل حدود المجهول من الطرف الأيمن للشمال
    let guard = 0;
    while (cur.R.some(isX) && guard++ < 6) {
      const i = cur.R.findIndex(isX), t = cur.R[i], nt = negT(t);
      const before = sideS([t]), after = sideS([nt]);
      cur = EQ(cur.L.concat([nt]), cur.R.filter((_, j) => j !== i));
      out.push('ننقل الحد {{' + before + '}} من الطرف الأيمن للطرف الأيسر، وبتتغيّر إشارته لأنه بيعمل العملية العكسية على الطرفين، فيبقى {{' + after + '}}: {{' + eqS(cur) + '}}.');
    }

    // ٤) ننقل الثوابت من الطرف الأيسر لليمين
    guard = 0;
    while (cur.L.some(isC) && guard++ < 6) {
      const i = cur.L.findIndex(isC), t = cur.L[i], nt = negT(t);
      const before = sideS([t]), after = sideS([nt]);
      cur = EQ(cur.L.filter((_, j) => j !== i), cur.R.concat([nt]));
      out.push('وننقل الثابت {{' + before + '}} من الطرف الأيسر لليمين، وبتتغيّر إشارته كمان: {{' + after + '}}، فتصير: {{' + eqS(cur) + '}}.');
    }

    // ٥) نجمع المتشابه تاني
    const f2 = EQ(
      [T(LQ.lin(cur.L).a[0] / LQ.lin(cur.L).a[1], LQ.lin(cur.L).b[0] / LQ.lin(cur.L).b[1], 1)],
      [T(LQ.lin(cur.R).a[0] / LQ.lin(cur.R).a[1], LQ.lin(cur.R).b[0] / LQ.lin(cur.R).b[1], 1)]
    );
    if (eqS(f2) !== eqS(cur)) {
      out.push('نجمع الحدود المتشابهة بعد النقل: {{' + eqS(f2) + '}}.');
      cur = f2;
    }

    // ٦) نقسم على المعامل
    const A = LQ.lin(cur.L).a, x = solve(eq);
    if (A[0] !== 1) out.push('نقسم الطرفين على معامل المجهول {{' + fstr(A) + '}}: {{س = ' + fstr(x) + '}}.');
    else out.push('معامل المجهول واحد، فالحل: {{س = ' + fstr(x) + '}}.');

    // ٧) التحقق
    const ck = check(eq);
    out.push('نتحقق بالتعويض في المعادلة الأصلية: {{' + fstr(ck.lhs) + ' = ' + fstr(ck.rhs) + '}} ✓ فالحل صح.');
    return out;
  }

  const sideStrOf = t => sideS([t]);

  /* ---------- الإشارات ---------- */
  const flip = v => (v < 0 ? 'موجب' : 'سالب');
  const signOf = v => (v < 0 ? '−' : '+');
  const movedSign = t => {
    const v = t.a !== 0 ? t.a : t.b;
    return { before: (v < 0 ? '−' : '+') + Math.abs(v), after: (v < 0 ? '+' : '−') + Math.abs(v), flip: true };
  };

  const MV = window.MV = {
    steps, negT, isX, isC, flip, signOf, movedSign, sideStrOf,
    // معادلة من طرفين
    E: (L, R) => EQ(L, R),
    eqStr, solve, check, fstr, dg, shuf, fx,
    xOf: eq => solve(eq)
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = MV;
})();
        
