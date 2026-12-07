/* 🌸 أدوات مهارة «حل المعادلات التربيعية بالتحليل» (s3k4)
   محرك التحليل: المعادلة بتتخزن كمعاملات (أ، ب، ج)، والتحليل بيتحسب، والجذور بتطلع من العوامل،
   وكل جذر بيتحقق بالتعويض في المعادلة الأصلية. مفيش قانون عام ولا إكمال مربع. */
(function () {
  const AR = '٠١٢٣٤٥٦٧٨٩', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const dg = n => String(n).replace(/[0-9]/g, d => AR[+d]).replace(/-/g, '−');
  const sup = s => String(s).replace(/\^(\d+)/g, (m, n) => n.split('').map(d => SUP[+d]).join(''));
  const fx = e => sup(String(e).replace(/-/g, '−').replace(/\*/g, '×'));

  const Q = (a, b, c) => ({ a: a, b: b, c: c });
  const gcd2 = (x, y) => y ? gcd2(y, x % y) : Math.abs(x);

  /* معامل قبل س أو س² */
  function coefStr(n, v) {
    if (n === 1) return v;
    return dg(n) + v;
  }
  /* حد على صورة (معامل)(متغير) + ثابت، بإشارة جاهزة للوصل */
  function termStr(n, v, first) {
    const neg = n < 0, mag = Math.abs(n);
    const body = v ? coefStr(mag, v) : dg(mag);
    if (first) return (neg ? '−' : '') + body;
    return (neg ? ' − ' : ' + ') + body;
  }
  /* كتابة المقدار أ س² + ب س + ج */
  function polyStr(a, b, c) {
    let out = '', started = false;
    if (a) { out += termStr(a, 'س^2', true); started = true; }
    if (b) { out += termStr(b, 'س', !started); started = true; }
    if (c || !started) { out += termStr(c, '', !started); }
    return out;
  }
  /* كتابة عامل (ن س + م) */
  function facStr(n, m) {
    if (m === 0) return '(' + coefStr(n, 'س') + ')';
    return '(' + coefStr(n, 'س') + (m < 0 ? ' − ' + dg(-m) : ' + ' + dg(m)) + ')';
  }
  const eq0 = s => s + ' = 0';

  /* ---------- التحليل ---------- */
  function factor(q) {
    let a = q.a, b = q.b, c = q.c;
    if (a < 0) { a = -a; b = -b; c = -c; }
    let g = gcd2(gcd2(a, Math.abs(b)), Math.abs(c));
    if (!g) g = 1;
    const A = a / g, B = b / g, C = c / g;
    if (C === 0) return { g: g, A: A, B: B, C: C, p: A, r: 1, m: 0, n: B };
    for (let p = 1; p <= Math.abs(A); p++) {
      if (A % p) continue;
      const r = A / p;
      for (let mm = 1; mm <= Math.abs(C); mm++) {
        if (C % mm) continue;
        for (const m of [mm, -mm]) {
          const n = C / m;
          if (p * n + r * m === B) return { g: g, A: A, B: B, C: C, p: p, r: r, m: m, n: n };
        }
      }
    }
    return null;
  }
  const canFactor = q => !!factor(Q(q.a, q.b, q.c));

  /* ---------- الجذور ---------- */
  function roots(q) {
    const f = factor(q);
    if (!f) return null;
    const out = [];
    if (f.p !== 0) out.push({ n: -f.m, d: f.p });
    if (f.r !== 0) out.push({ n: -f.n, d: f.r });
    const key = r => r.n / r.d;
    const uniq = [];
    out.forEach(r => { if (!uniq.some(u => u.n / u.d === key(r))) uniq.push(r); });
    uniq.sort((x, y) => x.n / x.d - y.n / y.d);
    return uniq;
  }
  const rStr = r => r.d === 1 ? dg(r.n) : dg(r.n) + '/' + dg(r.d);
  function setStr(rs) { return '{' + rs.map(rStr).join('، ') + '}'; }
  const setMath = rs => '{' + rs.map(r => '{{' + rStr(r) + '}}').join('، ') + '}';
  const rootVals = q => (roots(q) || []).map(r => r.n / r.d);

  /* ---------- التحقق بالتعويض ---------- */
  const val = (q, x) => q.a * x * x + q.b * x + q.c;
  function check(q) {
    const rs = roots(q) || [];
    return rs.map(r => ({ x: r.n / r.d, lhs: val(q, r.n / r.d) }));
  }

  /* ---------- خطوات الحل ---------- */
  function steps(q, from) {
    const out = [], f = factor(q);
    const norm = q.a < 0 ? Q(-q.a, -q.b, -q.c) : q;
    if (from) out.push('نبدأ من المعادلة زي ما هي مكتوبة: {{' + from + '}}. أول خطوة بننقل كل الحدود لطرف واحد، عشان المعادلة تبقى في الصورة القياسية (أ س^2 + ب س + ج = ٠).');
    const std = polyStr(norm.a, norm.b, norm.c) + ' = 0';
    out.push('المعادلة في الصورة القياسية: {{' + std + '}}، يعني أ = {{' + dg(norm.a) + '}}، ب = {{' + dg(norm.b) + '}}، ج = {{' + dg(norm.c) + '}}. وشرط إن أ ≠ ٠ متحقق هنا.');
    if (!f) { out.push('المقدار ده مش بيتحلل بأعداد صحيحة، فمش هنستخدم التحليل في المثال ده.'); return out; }
    if (f.g > 1) out.push('نلاحظ إن فيه عامل مشترك {{' + dg(f.g) + '}} في كل الحدود، فبنخرجه الأول: {{' + dg(f.g) + ' × ' + polyStr(f.A, f.B, f.C) + ' = ٠}}، وبعدها نقسم الطرفين على ' + dg(f.g) + '.');
    if (f.C === 0) {
      out.push('نلاحظ إن مفيش حد ثابت (ج = ٠)، يعني فيه {{س}} مشترك في كل الحدود، فبنخرجه برّه القوس.');
    } else if (f.A === 1) {
      out.push('بندوّر على عددين حاصل ضربهما {{' + dg(f.C) + '}} (الحد الثابت) ومجموعهما {{' + dg(f.B) + '}} (معامل س): هما {{' + dg(f.m) + '}} و{{' + dg(f.n) + '}}، لأن {{' + dg(f.m) + ' × ' + dg(f.n) + ' = ' + dg(f.C) + '}} و{{' + dg(f.m) + ' + ' + dg(f.n) + ' = ' + dg(f.B) + '}}.');
    } else {
      const t1 = (f.p * f.n === 1 ? 'س' : dg(f.p * f.n) + 'س'), t2 = (f.r * f.m === 1 ? 'س' : dg(f.r * f.m) + 'س');
      out.push('بنحلل بالتجميع: بنكتب الحد الأوسط {{' + dg(f.B) + 'س}} على صورة {{' + t1 + ' + ' + t2 + '}}، وبعدها نجمّع أول حدين وآخر حدين وناخد العامل المشترك من كل قوس.');
    }
    const facs = facStr(f.p, f.m) + facStr(f.r, f.n);
    out.push('نكتب المقدار على صورة حاصل ضرب عاملين: {{' + facs + ' = 0}}.');
    out.push('خاصية حاصل الضرب الصفري: لو حاصل ضرب عاملين = ٠، يبقى واحد منهم على الأقل = ٠.');
    const zeros = [];
    if (f.p !== 0) zeros.push(facStr(f.p, f.m) + ' = 0');
    if (f.r !== 0) zeros.push(facStr(f.r, f.n) + ' = 0');
    out.push('يعني: {{' + zeros.join('}} أو {{') + '}}.');
    const rs = roots(q) || [];
    out.push('نحل كل معادلة لوحدها: ' + rs.map(r => 'س = {{' + rStr(r) + '}}').join('، ') + '.');
    out.push('مجموعة الحل: ' + setMath(rs) + '.');
    const ck = check(q);
    out.push('التحقق بالتعويض في المعادلة الأصلية: ' + ck.map(c => '{{' + dg(c.lhs) + ' = ' + dg(0) + '}} ✓').join('، ') + '.');
    return out;
  }

  const MV4 = window.MV4 = {
    Q: Q, factor: factor, canFactor: canFactor, roots: roots, rootVals: rootVals, rStr: rStr, setStr: setStr,
    polyStr: polyStr, facStr: facStr, eq0: eq0, steps: steps, check: check, val: val,
    dg: dg, sup: sup, fx: fx, gcd: gcd2, setMath: setMath
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = MV4;
})();
      
