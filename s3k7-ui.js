/* 🌸 أدوات مهارة «تأثير الضرب والقسمة في عدد سالب على اتجاه المتباينة» (s3k7)
   المتباينة بتتخزن كطرفين، كل طرف مقدار من الدرجة الأولى (أ س + ب).
   الحل بيرجّع نوع المتباينة والحد، ومجموعة الحل بترميز واحد، ورسم على خط الأعداد. */
(function () {
  const AR = '٠١٢٣٤٥٦٧٨٩';
  const dig = s => String(s).replace(/[0-9]/g, d => AR[d]);
  const fmt = s => (window.FR && FR.fmt) ? FR.fmt(s) : dig(s);
  const g2 = (a, b) => b ? g2(b, a % b) : a;
  const gcd = (a, b) => Math.abs(g2(Math.abs(a), Math.abs(b))) || 1;
  const shuf = (n, id) => {
    let h = 11; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const a = [...Array(n).keys()];
    for (let t = 0; t < 8; t++) {
      for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); const x = a[i]; a[i] = a[j]; a[j] = x; }
      if (a.some((x, i) => x !== i)) return a;
    }
    return a.reverse();
  };

  /* ---------- قراءة المقادير ---------- */
  const clean = s => String(s)
    .replace(/[٠-٩]/g, d => AR.indexOf(d))
    .replace(/[−–—]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/س/g, 'x')
    .replace(/[≥]/g, '>=').replace(/[≤]/g, '<=').replace(/\s+/g, '');

  function linear(s) {
    let a = 0, b = 0;
    s = s.replace(/([+-]?)(\d*)x\/(-?\d+)/g, (m, sg, cf, dn) => {
      a += (sg === '-' ? -1 : 1) * (cf === '' ? 1 : +cf) / (+dn);
      return '';
    });
    const parts = s.replace(/-/g, '+-').split('+').filter(t => t !== '');
    for (const t of parts) {
      if (t.indexOf('x') >= 0) {
        if (t.indexOf('/') > 0) { const q = t.split('/'); const cq = q[0].replace(/x/g, ''); a += (cq === '' || cq === '+' ? 1 : cq === '-' ? -1 : +cq) / (+q[1]); }
        else { const c = t.replace(/x/g, ''); a += c === '' ? 1 : c === '-' ? -1 : +c; }
      } else b += +t;
    }
    return [a, b];
  }

  /* مقدار من الدرجة الأولى، مع فك قوس واحد زي ٢(س - ٣) أو -(س + ١) */
  function parseExpr(src) {
    let s = clean(src);
    s = s.replace(/([+-]?\d*)\(([^()]*)\)/g, (m, k, inner) => {
      const f = k === '' || k === '+' ? 1 : k === '-' ? -1 : +k;
      const p = linear(clean(inner));
      return '+' + (f * p[0]) + 'x' + (f * p[1] >= 0 ? '+' : '') + (f * p[1]);
    });
    s = s.replace(/^\+/, '');
    return linear(s);
  }

  const OPS = ['>=', '<=', '>', '<'];
  function parseIneq(src) {
    const s = clean(src);
    for (const op of OPS) {
      const i = s.indexOf(op);
      if (i > 0) {
        const L = parseExpr(s.slice(0, i)), R = parseExpr(s.slice(i + op.length));
        if (!L || !R) return null;
        return { L: L, R: R, op: op };
      }
    }
    return null;
  }

  const FLIP = { '>': '<', '<': '>', '>=': '<=', '<=': '>=' };
  const WORD = { '>': 'أكبر من', '<': 'أصغر من', '>=': 'أكبر من أو يساوي', '<=': 'أصغر من أو يساوي' };
  const SYM = { '>': '>', '<': '<', '>=': '≥', '<=': '≤' };

  /* ---------- الحل ---------- */
  function solve(e) {
    const A = e.L[0] - e.R[0], B = e.R[1] - e.L[1];
    if (A === 0) {
      const ok = B === 0 ? true : (e.op === '>' ? 0 > B : e.op === '<' ? 0 < B : e.op === '>=' ? 0 >= B : 0 <= B);
      return { kind: ok ? 'all' : 'none', A: 0, B: B, op: e.op, flipped: false };
    }
    let op = e.op, flipped = false;
    if (A < 0) { op = FLIP[op]; flipped = true; }
    let n = B, d = A;
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d);
    n /= g; d /= g;
    const kind = op === '>' ? 'gt' : op === '<' ? 'lt' : op === '>=' ? 'ge' : 'le';
    return { kind: kind, n: n, d: d, A: A, B: B, op: e.op, out: op, flipped: flipped };
  }

  const num = (n, d) => d === 1 ? String(n) : n + '/' + d;
  const boundTxt = s => num(s.n, s.d);

  /* مجموعة الحل بترميز واحد: فترة، والقيمة غير المشمولة بقوس مفتوح */
  function solStr(s) {
    if (s.kind === 'all') return '{{(−∞، ∞)}}';
    if (s.kind === 'none') return '{{∅}}';
    const k = boundTxt(s);
    if (s.kind === 'lt') return '{{(−∞، ' + k + ')}}';
    if (s.kind === 'le') return '{{(−∞، ' + k + ']}}';
    if (s.kind === 'gt') return '{{(' + k + '، ∞)}}';
    return '{{[' + k + '، ∞)}}';
  }
  function ineqStr(s) {
    if (s.kind === 'all') return '{{س}} أي قيمة حقيقية';
    if (s.kind === 'none') return '{{∅}}';
    const sym = s.kind === 'lt' ? '<' : s.kind === 'gt' ? '>' : s.kind === 'le' ? '≤' : '≥';
    return '{{س ' + sym + ' ' + boundTxt(s) + '}}';
  }
  function bothStr(s) { return solStr(s) + ' يعني ' + ineqStr(s); }

  /* القيمة اللي عليها الدائرة: هل بتتقارن صح */
  function testVal(s, v) {
    if (s.kind === 'all') return true;
    if (s.kind === 'none') return false;
    const b = s.n / s.d;
    if (s.kind === 'lt') return v < b;
    if (s.kind === 'le') return v <= b;
    if (s.kind === 'gt') return v > b;
    return v >= b;
  }
  function holds(e, v) {
    const l = e.L[0] * v + e.L[1], r = e.R[0] * v + e.R[1];
    return e.op === '>' ? l > r : e.op === '<' ? l < r : e.op === '>=' ? l >= r : l <= r;
  }
  const sameSol = (a, b) => a.kind === b.kind && (a.kind === 'all' || a.kind === 'none' || (a.n === b.n && a.d === b.d));

  /* ---------- خط الأعداد ---------- */
  function numLine(s, w) {
    const W = w || 300, H = 62, y = 34, x0 = 34, x1 = W - 34;
    let lo, hi;
    if (s.kind === 'all' || s.kind === 'none') { lo = -2; hi = 2; }
    else { const k = Math.round(s.n / s.d); lo = k - 2; hi = k + 2; }
    const px = v => x0 + (v - lo) / (hi - lo) * (x1 - x0);
    let out = '<svg class="nl6" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="خط أعداد">';
    out += '<line x1="' + x0 + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" class="nl-axis"/>';
    if (s.kind === 'all') {
      out += '<line x1="' + x0 + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" class="nl-shade"/>';
      out += '<path d="M' + x0 + ' ' + y + ' l9 -5 v10 z" class="nl-head"/><path d="M' + x1 + ' ' + y + ' l-9 -5 v10 z" class="nl-head"/>';
    }
    for (let v = lo; v <= hi; v++) {
      const X = px(v);
      out += '<line x1="' + X + '" y1="' + (y - 5) + '" x2="' + X + '" y2="' + (y + 5) + '" class="nl-tick"/>';
      out += '<text x="' + X + '" y="' + (y + 21) + '" class="nl-lab" text-anchor="middle">' + dig(v < 0 ? '-' + Math.abs(v) : v).replace('-', '−') + '</text>';
    }
    if (s.kind !== 'all' && s.kind !== 'none') {
      const b = s.n / s.d, X = px(b);
      const right = s.kind === 'gt' || s.kind === 'ge';
      const closed = s.kind === 'ge' || s.kind === 'le';
      const endX = right ? x1 : x0;
      out += '<line x1="' + X + '" y1="' + y + '" x2="' + endX + '" y2="' + y + '" class="nl-shade"/>';
      out += '<path d="M' + endX + ' ' + y + ' l' + (right ? 9 : -9) + ' -5 v10 z" class="nl-head"/>';
      out += '<circle cx="' + X + '" cy="' + y + '" r="5.5" class="' + (closed ? 'nl-full' : 'nl-open') + '"/>';
      if (s.d !== 1) out += '<text x="' + X + '" y="' + (y - 12) + '" class="nl-lab" text-anchor="middle">' + dig(num(s.n, s.d)) + '</text>';
    }
    return out + '</svg>';
  }

  /* ---------- خطوات الحل ---------- */
  function steps(e) {
    const s = solve(e), out = [];
    const L = pStr(e.L), R = pStr(e.R), sym = SYM[e.op];
    out.push('المتباينة: {{' + L + ' ' + sym + ' ' + R + '}}.');
    if (s.kind === 'all' || s.kind === 'none') {
      out.push('بننقل الحدود: {{' + pStr([s.A, s.B]) + '}} ' + sym + ' {{0}}.');
      out.push(s.kind === 'all' ? 'الطرف الشمال بقى {{0}} واليمين {{' + num(s.B, 1) + '}}، والكلام ده صحيح دايمًا، يبقى أي قيمة لـ {{س}} بتحقق المتباينة.' : 'الطرف الشمال بقى {{0}} واليمين {{' + num(s.B, 1) + '}}، والكلام ده مش صحيح أبدًا، يبقى مفيش حل.');
      return out;
    }
    if (e.L[0] - e.R[0] === 0) return out;
    out.push('بننقل حدود {{س}} في ناحية والأعداد في الناحية التانية: {{' + pStr([s.A, 0]) + '}} ' + sym + ' {{' + num(s.B, 1) + '}}.');
    if (s.flipped) {
      out.push('المعامل بتاع {{س}} سالب ({{' + num(s.A, 1) + '}})، فبنقسم على عدد سالب، وده بيقلب اتجاه العلامة.');
      out.push('العلامة بقت {{' + SYM[s.out] + '}} بدل {{' + SYM[e.op] + '}}.');
    } else if (s.A !== 1) {
      out.push('بنقسم الطرفين على {{' + num(s.A, 1) + '}}، وهو عدد موجب، فالعلامة بتفضل زي ما هي.');
    }
    out.push('يبقى {{' + ineqStr(s).replace(/^\{\{|\}\}$/g, '') + '}}.');
    out.push('مجموعة الحل: ' + solStr(s) + '.');
    return out;
  }

  function pStr(p) {
    const a = p[0], b = p[1];
    let t = '';
    if (a === 0) t = String(b);
    else {
      t = (a === 1 ? 'س' : a === -1 ? '-س' : a + 'س');
      if (b !== 0) t += (b > 0 ? ' + ' + b : ' - ' + Math.abs(b));
    }
    return t;
  }
  const ineqStrOf = (L, op, R) => '{{' + pStr(L) + ' ' + SYM[op] + ' ' + pStr(R) + '}}';


  /* ---------- أدوات القلب: الضرب والقسمة في عدد سالب ---------- */
  /* بيضرب الطرفين في k ويرجّع شكل المتباينة الجديدة وهل العلامة اتقلبت */
  function multBoth(e, k) {
    const L = [e.L[0] * k, e.L[1] * k], R = [e.R[0] * k, e.R[1] * k];
    const op = k < 0 ? FLIP[e.op] : e.op;
    return { L: L, R: R, op: op, flipped: k < 0, txt: '{{' + pStr(L) + ' ' + SYM[op] + ' ' + pStr(R) + '}}' };
  }
  /* الحل الغلط: نفس الحد لكن العلامة ما اتقلبتش */
  function wrongNoFlip(e) {
    const s = solve(e);
    if (s.kind === 'all' || s.kind === 'none') return null;
    const sym = SYM[e.op];
    const kind = sym === '<' ? 'lt' : sym === '>' ? 'gt' : sym === '≤' ? 'le' : 'ge';
    return { kind: kind, n: s.n, d: s.d, flipped: false, out: e.op, wrong: true };
  }
  /* مقارنة عددين: هل الضرب في سالب بيقلب الترتيب */
  function orderTxt(a, b, k) {
    const kk = k || -1;
    const r1 = a < b ? '<' : a > b ? '>' : '=';
    const A = a * kk, B = b * kk;
    const r2 = A < B ? '<' : A > B ? '>' : '=';
    return { before: '{{' + dig(a) + ' ' + r1 + ' ' + dig(b) + '}}', after: '{{' + dig(A) + ' ' + r2 + ' ' + dig(B) + '}}', flipped: r1 !== r2 };
  }
  const WHY = 'لما نضرب في عدد سالب، كل عدد بيروح للناحية التانية من الصفر، فترتيب الأعداد بينقلب: اللي كان أكبر بيبقى أصغر.';

  window.MV7 = {
    AR: AR, dig: dig, fmt: fmt, shuf: shuf, gcd: gcd,
    parseExpr: parseExpr, parseIneq: parseIneq, solve: solve, steps: steps,
    solStr: solStr, ineqStr: ineqStr, bothStr: bothStr, solStrOf: solStr,
    testVal: testVal, holds: holds, sameSol: sameSol, numLine: numLine,
    pStr: pStr, ineqStrOf: ineqStrOf, SYM: SYM, WORD: WORD, FLIP: FLIP, num: num,
    multBoth: multBoth, wrongNoFlip: wrongNoFlip, orderTxt: orderTxt, WHY: WHY
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = window.MV7;
})();
          
