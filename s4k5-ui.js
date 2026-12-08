/* 🌸 أدوات مهارة «مفهوم الدالة والمدخلات والمخرجات» (s4k5)
   الجداول والمخطط السهمي. الجداول بتتكتب {{ }} جوه الخلايا، والمخطط بيرسم بالـ SVG
   من غير ما يعدّي على fmt، عشان أرقام الوسوم (viewBox و x و y) ما تتقلبش لعربي. */
(function () {
  const { dig, fmt } = FR;

  const css = document.createElement('style');
  css.textContent = `.t12{width:100%;border-collapse:collapse;margin:10px 0;background:#fff;border-radius:14px;overflow:hidden}
.t12 th,.t12 td{border:1px solid var(--s);padding:8px 6px;text-align:center;font-weight:700}
.t12 th{background:var(--s);color:var(--deep);font-weight:800}
.t12 td{font-size:1.05rem}
.arrwrap{overflow-x:auto;margin:10px 0;text-align:center}
svg.arr{max-width:100%;height:auto}
svg.arr .nd{fill:#fff;stroke:var(--p);stroke-width:2.5}
svg.arr .ndl{fill:var(--ink);font-weight:800;font-size:15px;font-family:'Cairo',Tahoma,sans-serif}
svg.arr .lk{stroke:var(--btn);stroke-width:2;fill:none}
svg.arr .cap{fill:var(--deep);font-weight:800;font-size:13px;font-family:'Cairo',Tahoma,sans-serif}`;
  document.head.appendChild(css);

  /* ---------- جدول ---------- */
  function tbl(t, o) {
    if (!t) return '';
    const head = (t.head || []).map(h => '<th>' + fmt(h) + '</th>').join('');
    const body = (t.rows || []).map(r => '<tr>' + r.map(c => '<td>' + fmt('{{' + c + '}}') + '</td>').join('') + '</tr>').join('');
    return '<div class="arrwrap"><table class="t12"' + (o && o.cap ? ' aria-label="' + o.cap + '"' : '') + '>' +
      (head ? '<thead><tr>' + head + '</tr></thead>' : '') + '<tbody>' + body + '</tbody></table></div>';
  }

  /* ---------- مخطط سهمي ---------- */
  function arrow(a) {
    if (!a) return '';
    const ins = a.in || [], outs = a.out || [], links = a.links || ins.map((_, i) => [i, i]);
    const n = Math.max(ins.length, outs.length, 1);
    const rowH = 46, top = 42, H = top * 2 + (n - 1) * rowH;
    const W = 300, xi = 236, xo = 64, r = 19;
    const yOf = i => top + i * rowH;
    const mid = (len) => (n - len) / 2;               // توسيط عمود أقصر
    let s = '<div class="arrwrap"><svg class="arr" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="مخطط سهمي يربط المدخلات بالمخرجات">';
    s += '<defs><marker id="ar5" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#b3567f"/></marker></defs>';
    s += '<text class="cap" x="' + xi + '" y="16" text-anchor="middle">المدخلات</text>';
    s += '<text class="cap" x="' + xo + '" y="16" text-anchor="middle">المخرجات</text>';
    links.forEach(function (l) {
      const yi = yOf(mid(ins.length) + l[0]), yo = yOf(mid(outs.length) + l[1]);
      const dx = (xi - r) - (xo + r);
      const x1 = xi - r, x2 = xo + r + 2;
      s += '<line class="lk" x1="' + x1 + '" y1="' + yi + '" x2="' + x2 + '" y2="' + yo + '" marker-end="url(#ar5)"/>';
    });
    ins.forEach(function (v, i) {
      const y = yOf(mid(ins.length) + i);
      s += '<circle class="nd" cx="' + xi + '" cy="' + y + '" r="' + r + '"/>';
      s += '<text class="ndl" x="' + xi + '" y="' + (y + 5) + '" text-anchor="middle" direction="ltr">' + dig(v) + '</text>';
    });
    outs.forEach(function (v, i) {
      const y = yOf(mid(outs.length) + i);
      s += '<circle class="nd" cx="' + xo + '" cy="' + y + '" r="' + r + '"/>';
      s += '<text class="ndl" x="' + xo + '" y="' + (y + 5) + '" text-anchor="middle" direction="ltr">' + dig(v) + '</text>';
    });
    return s + '</svg></div>';
  }

  /* الأزواج المرتبة كنص معزول */
  const pairs = list => list.map(p => fmt('{{(' + dig(p[0]) + ' ، ' + dig(p[1]) + ')}}')).join('، ');

  window.D5 = { tbl: tbl, arrow: arrow, pairs: pairs };
})();
        
