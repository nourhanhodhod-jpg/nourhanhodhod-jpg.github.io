/* 🌸 أدوات مهارة «المحاور والأرباع الأربعة» (s4k3)
   محرك الرسم: مستوى إحداثي SVG بمحورين وتدريجات ونقاط بتسمياتها (ونقطة باهتة للمقارنة).
   وكمان تحديد الربع من إشارتي الإحداثيين، والإشارات من الربع، والنقاط اللي على المحاور. */
(function () {
  const AR = '٠١٢٣٤٥٦٧٨٩';
  const dig = s => String(s).replace(/[0-9]/g, d => AR[d]).replace(/-/g, '−');
  const fmt0 = s => (window.FR && FR.fmt) ? FR.fmt(s) : dig(s);
  const wrapOut = (s, fn) => String(s).split(/(\{\{[\s\S]*?\}\})/).map((p, i) => i % 2 ? p : fn(p)).join('');
  const fmt = s => fmt0(wrapOut(s, t => t.replace(/(?<!\{)(\(\s*[−-]?\s*[٠-٩سص]+\s*،\s*[−-]?\s*[٠-٩سص]+\s*\))/g, '{{$1}}')));
  const shuf = (n, id) => {
    let h = 13; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const a = [...Array(n).keys()];
    for (let t = 0; t < 8; t++) {
      for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); const x = a[i]; a[i] = a[j]; a[j] = x; }
      if (a.some((x, i) => x !== i)) return a;
    }
    return a.reverse();
  };

  /* ---------- الزوج المرتب ---------- */
  const pairStr = (x, y) => '{{(' + dig(x) + '، ' + dig(y) + ')}}';
  const pairTxt = (x, y) => '(' + dig(x) + '، ' + dig(y) + ')';
  const same = (p, q) => p[0] === q[0] && p[1] === q[1];
  const swap = p => [p[1], p[0]];

  /* ---------- المستوى الإحداثي ---------- */
  /* opts: {n, pts: [{x,y,label,ghost,color}], grid, labels, size, shade} */
  function plane(opts) {
    const o = opts || {};
    const n = o.n || 5;
    const step = o.step || 1;
    const W = o.size || 320, H = W;
    const pad = 26;
    const lo = -n, hi = n;
    const X = v => pad + (v - lo) / (hi - lo) * (W - 2 * pad);
    const Y = v => H - pad - (v - lo) / (hi - lo) * (H - 2 * pad);
    const mid = X(0);
    let out = '<svg class="pl10" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="مستوى إحداثي">';
    if (o.shade && o.shade.length) {
      const R = { 1: [mid, Y(n), X(n), mid], 2: [X(lo), Y(n), mid, mid], 3: [X(lo), mid, mid, Y(lo)], 4: [mid, mid, X(n), Y(lo)] };
      o.shade.forEach(q => {
        const r = R[q]; if (!r) return;
        out += '<rect x="' + Math.min(r[0], r[2]) + '" y="' + Math.min(r[1], r[3]) + '" width="' + Math.abs(r[2] - r[0]) + '" height="' + Math.abs(r[3] - r[1]) + '" class="pl10-q q' + q + '"/>';
      });
    }
    if (o.grid) {
      for (let v = lo + 1; v < hi; v++) {
        if (v === 0) continue;
        out += '<line x1="' + X(v) + '" y1="' + Y(lo) + '" x2="' + X(v) + '" y2="' + Y(hi) + '" class="pl10-grid"/>';
        out += '<line x1="' + X(lo) + '" y1="' + Y(v) + '" x2="' + X(hi) + '" y2="' + Y(v) + '" class="pl10-grid"/>';
      }
    }
    out += '<line x1="' + X(lo) + '" y1="' + mid + '" x2="' + X(hi) + '" y2="' + mid + '" class="pl10-axis"/>';
    out += '<line x1="' + mid + '" y1="' + Y(lo) + '" x2="' + mid + '" y2="' + Y(hi) + '" class="pl10-axis"/>';
    out += '<path d="M' + X(hi) + ' ' + mid + ' l-9 -4.5 v9 z" class="pl10-head"/>';
    out += '<path d="M' + mid + ' ' + Y(hi) + ' l-4.5 9 h9 z" class="pl10-head"/>';
    for (let v = lo + 1; v < hi; v++) {
      if (v === 0) continue;
      out += '<line x1="' + X(v) + '" y1="' + (mid - 4) + '" x2="' + X(v) + '" y2="' + (mid + 4) + '" class="pl10-tick"/>';
      out += '<line x1="' + (mid - 4) + '" y1="' + Y(v) + '" x2="' + (mid + 4) + '" y2="' + Y(v) + '" class="pl10-tick"/>';
      if (o.labels !== false && v % step === 0) {
        out += '<text x="' + X(v) + '" y="' + (mid + 15) + '" class="pl10-lab" text-anchor="middle" direction="ltr">' + dig(v) + '</text>';
        out += '<text x="' + (mid - 9) + '" y="' + (Y(v) + 4) + '" class="pl10-lab" text-anchor="end" direction="ltr">' + dig(v) + '</text>';
      }
    }
    out += '<text x="' + (mid - 8) + '" y="' + (mid + 15) + '" class="pl10-lab" text-anchor="end" direction="ltr">٠</text>';
    out += '<text x="' + (X(hi) - 2) + '" y="' + (mid - 9) + '" class="pl10-name" text-anchor="end">س</text>';
    out += '<text x="' + (mid + 11) + '" y="' + (Y(hi) + 16) + '" class="pl10-name" text-anchor="start">ص</text>';
    if (o.quadNames) {
      const QP = { 1: [X(n * 0.55), Y(n * 0.62)], 2: [X(-n * 0.55), Y(n * 0.62)], 3: [X(-n * 0.55), Y(-n * 0.62)], 4: [X(n * 0.55), Y(-n * 0.62)] };
      [1, 2, 3, 4].forEach(q => {
        out += '<text x="' + QP[q][0] + '" y="' + QP[q][1] + '" class="pl10-qname" text-anchor="middle">' + QNAME[q] + '</text>';
      });
    }
    (o.pts || []).forEach(p => {
      const cx = X(p.x), cy = Y(p.y);
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" class="pl10-pt' + (p.ghost ? ' pl10-ghost' : '') + '"/>';
      if (p.label) {
        const dx = p.x >= 0 ? 8 : -8, dy = p.y >= 0 ? -8 : 14;
        out += '<text x="' + (cx + dx) + '" y="' + (cy + dy) + '" class="pl10-plab" text-anchor="' + (p.x >= 0 ? 'start' : 'end') + '">' + p.label + '</text>';
      }
    });
    return out + '</svg>';
  }
  const css = () => `.pl10{max-width:100%;height:auto;background:#fff;border-radius:14px;border:1px solid var(--s)}
.pl10-grid{stroke:#f4e3ea;stroke-width:1}
.pl10-axis{stroke:#b98aa3;stroke-width:2}
.pl10-head{fill:#b98aa3}
.pl10-tick{stroke:#b98aa3;stroke-width:2}
.pl10-lab{font:600 11px Cairo,Tahoma,sans-serif;fill:#6b3b52}
.pl10-name{font:800 13px Cairo,Tahoma,sans-serif;fill:#9b4a70}
.pl10-pt{fill:#c2456f;stroke:#fff;stroke-width:1.5}
.pl10-ghost{fill:#fff;stroke:#c2456f;stroke-width:2;stroke-dasharray:3 3}
.pl10-plab{font:700 11px Cairo,Tahoma,sans-serif;fill:#9b4a70}
.pl10-q.q1{fill:#fdf2f6}.pl10-q.q2{fill:#f3f8fd}.pl10-q.q3{fill:#fbf6ef}.pl10-q.q4{fill:#f4fbf6}
.pl10-qname{font:700 10px Cairo,Tahoma,sans-serif;fill:#b3567f;opacity:.85}
.lq10{display:grid;gap:8px;margin:10px 0}
.lq10 .one{max-width:320px;margin:0 auto}
.lq10 .row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.lq10 .wk{background:#eaf2fb;border-radius:12px;padding:8px 12px;font-weight:700}
.lq10 .msg{font-weight:800;color:var(--deep);min-height:1.4em}`;

  /* ---------- الأرباع والإشارات ---------- */
  function quad(x, y) {
    if (x === 0 || y === 0) return 0;
    if (x > 0 && y > 0) return 1;
    if (x < 0 && y > 0) return 2;
    if (x < 0 && y < 0) return 3;
    return 4;
  }
  const QNAME = { 1: 'الربع الأول', 2: 'الربع الثاني', 3: 'الربع الثالث', 4: 'الربع الرابع' };
  const QSIGN = { 1: 'موجب، موجب', 2: 'سالب، موجب', 3: 'سالب، سالب', 4: 'موجب، سالب' };
  const onAxis = (x, y) => (x === 0 || y === 0);
  const axisName = (x, y) => (x === 0 && y === 0) ? 'نقطة الأصل' : (x === 0 ? 'على المحور الصادي' : 'على المحور السيني');
  /* حركة من نقطة الأصل: يمين/شمال أفقي، فوق/تحت رأسي */
  const move = (right, up) => [right, up];

  /* ---------- حل المجهول من تساوي إحداثيين ---------- */
  /* a·س + b = t  →  س = (t - b) / a ، ولازم تكون صحيحة */
  function lin(a, b, t) {
    const x = (t - b) / a;
    if (!Number.isInteger(x)) return null;
    const st = [];
    st.push(a === 1 && b === 0 ? 'بنطابق الإحداثي المناظر: ' + '{{س = ' + dig(t) + '}}'
      : 'بنطابق الإحداثي المناظر: ' + '{{' + exprTxt(a, b) + ' = ' + dig(t) + '}}');
    if (b !== 0) {
      st.push('ننقل ' + '{{' + dig(b) + '}}' + ' للطرف التاني بإشارة مخالفة: ' + '{{' + exprTxt(a, 0) + ' = ' + dig(t - b) + '}}');
    }
    if (a !== 1) st.push('نقسم الطرفين على ' + '{{' + dig(a) + '}}' + ': ' + '{{س = ' + dig(x) + '}}');
    st.push('التحقق بالتعويض: ' + '{{' + subTxt(a, b, x) + '}}' + ' ✓');
    return { x: x, steps: st };
  }
  /* ٢س + ١  أو  ٢س − ٣  أو  س  أو  س + ٤ */
  function exprTxt(a, b) {
    let out = (a === 1 ? 'س' : dig(a) + 'س');
    if (b > 0) out += ' + ' + dig(b);
    else if (b < 0) out += ' − ' + dig(-b);
    return out;
  }
  /* سلسلة التحقق بالتعويض: ٢ × ٤ + ١ = ٩ */
  function subTxt(a, b, x) {
    let s = (a === 1 ? '' : dig(a) + ' × ') + dig(x);
    if (b > 0) s += ' + ' + dig(b);
    else if (b < 0) s += ' − ' + dig(-b);
    return s + ' = ' + dig(a * x + b);
  }

  window.MP10 = {
    AR, dig, fmt, shuf, plane, css, pairStr, pairTxt, same, swap, lin, exprTxt, subTxt,
    quad, QNAME, QSIGN, onAxis, axisName, move
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = window.MP10;
})();
  
