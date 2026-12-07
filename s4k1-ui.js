/* 🌸 أدوات مهارة «المستوى الإحداثي» (s4k1)
   محرك الرسم: مستوى إحداثي SVG بمحورين وتدريجات وأرباع ونقاط بتسمياتها.
   وكمان قراءة الزوج المرتب وتحديد الربع والإشارات. */
(function () {
  const AR = '٠١٢٣٤٥٦٧٨٩';
  const dig = s => String(s).replace(/[0-9]/g, d => AR[d]).replace(/-/g, '−');
  const fmt0 = s => (window.FR && FR.fmt) ? FR.fmt(s) : dig(s);
  const fmt = s => fmt0(String(s).replace(/(?<!\{)(\(\s*[−-]?\s*[٠-٩سص]+\s*،\s*[−-]?\s*[٠-٩سص]+\s*\))/g, '{{$1}}'));
  const shuf = (n, id) => {
    let h = 11; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const a = [...Array(n).keys()];
    for (let t = 0; t < 8; t++) {
      for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); const x = a[i]; a[i] = a[j]; a[j] = x; }
      if (a.some((x, i) => x !== i)) return a;
    }
    return a.reverse();
  };

  /* ---------- الربع والإشارات ---------- */
  /* 0 معناها النقطة على أحد المحورين، ومش تابعة لأي ربع */
  function quad(x, y) {
    if (x === 0 && y === 0) return 0;
    if (x === 0 || y === 0) return 0;
    if (x > 0 && y > 0) return 1;
    if (x < 0 && y > 0) return 2;
    if (x < 0 && y < 0) return 3;
    return 4;
  }
  const QNAME = { 1: 'الربع الأول', 2: 'الربع الثاني', 3: 'الربع الثالث', 4: 'الربع الرابع' };
  const QSIGN = { 1: 'موجب، موجب', 2: 'سالب، موجب', 3: 'سالب، سالب', 4: 'موجب، سالب' };
  const onAxis = (x, y) => (x === 0 || y === 0);
  const axisName = (x, y) => x === 0 && y === 0 ? 'نقطة الأصل' : x === 0 ? 'على المحور الصادي' : y === 0 ? 'على المحور السيني' : '';

  /* ---------- الزوج المرتب ---------- */
  const pairStr = (x, y) => '{{(' + dig(x) + '، ' + dig(y) + ')}}';
  const pairTxt = (x, y) => '(' + dig(x) + '، ' + dig(y) + ')';

  /* ---------- المستوى الإحداثي ---------- */
  /* opts: {n: نصف المدى, pts: [{x,y,label,color,dash}], shade: [أرقام أرباع], grid: true, labels: true, size} */
  function plane(opts) {
    const o = opts || {};
    const n = o.n || 5;
    const W = o.size || 320, H = W;
    const pad = 26;
    const lo = -n, hi = n;
    const X = v => pad + (v - lo) / (hi - lo) * (W - 2 * pad);
    const Y = v => H - pad - (v - lo) / (hi - lo) * (H - 2 * pad);
    const mid = X(0);
    let out = '<svg class="pl8" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="مستوى إحداثي">';
    /* تظليل الأرباع المطلوبة */
    if (o.shade && o.shade.length) {
      const R = { 1: [mid, Y(n), X(n), mid], 2: [X(lo), Y(n), mid, mid], 3: [X(lo), mid, mid, Y(lo)], 4: [mid, mid, X(n), Y(lo)] };
      o.shade.forEach(q => {
        const r = R[q]; if (!r) return;
        out += '<rect x="' + Math.min(r[0], r[2]) + '" y="' + Math.min(r[1], r[3]) + '" width="' + Math.abs(r[2] - r[0]) + '" height="' + Math.abs(r[3] - r[1]) + '" class="pl-q q' + q + '"/>';
      });
    }
    /* شبكة خفيفة */
    if (o.grid) {
      for (let v = lo + 1; v < hi; v++) {
        if (v === 0) continue;
        out += '<line x1="' + X(v) + '" y1="' + Y(lo) + '" x2="' + X(v) + '" y2="' + Y(hi) + '" class="pl-grid"/>';
        out += '<line x1="' + X(lo) + '" y1="' + Y(v) + '" x2="' + X(hi) + '" y2="' + Y(v) + '" class="pl-grid"/>';
      }
    }
    /* المحورين */
    out += '<line x1="' + X(lo) + '" y1="' + mid + '" x2="' + X(hi) + '" y2="' + mid + '" class="pl-axis"/>';
    out += '<line x1="' + mid + '" y1="' + Y(lo) + '" x2="' + mid + '" y2="' + Y(hi) + '" class="pl-axis"/>';
    /* رؤوس الأسهم */
    out += '<path d="M' + X(hi) + ' ' + mid + ' l-9 -4.5 v9 z" class="pl-head"/>';
    out += '<path d="M' + mid + ' ' + Y(hi) + ' l-4.5 9 h9 z" class="pl-head"/>';
    /* التدريجات والأرقام */
    for (let v = lo + 1; v < hi; v++) {
      if (v === 0) continue;
      out += '<line x1="' + X(v) + '" y1="' + (mid - 4) + '" x2="' + X(v) + '" y2="' + (mid + 4) + '" class="pl-tick"/>';
      out += '<line x1="' + (mid - 4) + '" y1="' + Y(v) + '" x2="' + (mid + 4) + '" y2="' + Y(v) + '" class="pl-tick"/>';
      if (o.labels !== false) {
        out += '<text x="' + X(v) + '" y="' + (mid + 15) + '" class="pl-lab" text-anchor="middle" direction="ltr">' + dig(v) + '</text>';
        out += '<text x="' + (mid - 9) + '" y="' + (Y(v) + 4) + '" class="pl-lab" text-anchor="end" direction="ltr">' + dig(v) + '</text>';
      }
    }
    out += '<text x="' + (mid - 8) + '" y="' + (mid + 15) + '" class="pl-lab" text-anchor="end" direction="ltr">٠</text>';
    /* أسماء المحورين */
    out += '<text x="' + (X(hi) - 2) + '" y="' + (mid - 9) + '" class="pl-name" text-anchor="end">س</text>';
    out += '<text x="' + (mid + 11) + '" y="' + (Y(hi) + 16) + '" class="pl-name" text-anchor="start">ص</text>';
    /* أسماء الأرباع */
    if (o.quadNames) {
      const QP = { 1: [X(n * 0.55), Y(n * 0.62)], 2: [X(-n * 0.55), Y(n * 0.62)], 3: [X(-n * 0.55), Y(-n * 0.62)], 4: [X(n * 0.55), Y(-n * 0.62)] };
      [1, 2, 3, 4].forEach(q => {
        out += '<text x="' + QP[q][0] + '" y="' + QP[q][1] + '" class="pl-qname" text-anchor="middle">' + QNAME[q] + '</text>';
      });
    }
    /* النقاط */
    (o.pts || []).forEach(p => {
      const cx = X(p.x), cy = Y(p.y);
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" class="pl-pt' + (p.color ? ' ' + p.color : '') + '"/>';
      if (p.label) {
        const dx = p.x >= 0 ? 8 : -8, dy = p.y >= 0 ? -8 : 14;
        out += '<text x="' + (cx + dx) + '" y="' + (cy + dy) + '" class="pl-plab' + (p.color ? ' ' + p.color : '') + '" text-anchor="' + (p.x >= 0 ? 'start' : 'end') + '">' + p.label + '</text>';
      }
    });
    return out + '</svg>';
  }
  const css = () => `.pl8{max-width:100%;height:auto;background:#fff;border-radius:14px;border:1px solid var(--s)}
.pl-grid{stroke:#f4e3ea;stroke-width:1}
.pl-axis{stroke:#b98aa3;stroke-width:2}
.pl-head{fill:#b98aa3}
.pl-tick{stroke:#b98aa3;stroke-width:2}
.pl-lab{font:600 11px Cairo,Tahoma,sans-serif;fill:#6b3b52}
.pl-name{font:800 13px Cairo,Tahoma,sans-serif;fill:#9b4a70}
.pl-qname{font:700 10px Cairo,Tahoma,sans-serif;fill:#b3567f;opacity:.85}
.pl-q.q1{fill:#fdf2f6}.pl-q.q2{fill:#f3f8fd}.pl-q.q3{fill:#fbf6ef}.pl-q.q4{fill:#f4fbf6}
.pl-pt{fill:#c2456f;stroke:#fff;stroke-width:1.5}
.pl-plab{font:700 11px Cairo,Tahoma,sans-serif;fill:#9b4a70}`;

  window.MP8 = {
    AR, dig, fmt, shuf, plane, css, quad, QNAME, QSIGN, onAxis, axisName,
    pairStr, pairTxt
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = window.MP8;
})();
    
