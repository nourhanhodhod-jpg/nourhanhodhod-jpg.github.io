/* 🌸 أدوات مهارة «تحديد إشارات المقادير الجبرية» (s4k7)
   خط أعداد حقيقي بالـ SVG (نقاط انعدام + فترات موجب/سالب) وجدول إشارات بالـ HTML.
   الأرقام بتتحقن لاتيني جوه الوسوم، والظاهرة بتتحول لعربي-هندي بـ dig. */
(function () {
  const { dig, fmt } = FR;
  const L = '\u200E';
  const mn = v => dig(String(v).replace('-', '\u2212'));
  const nl = v => L + mn(v);

  const css = document.createElement('style');
  css.textContent = `.s7{margin:12px 0}
.s7t{font-size:.86rem;font-weight:800;color:var(--deep);text-align:center;line-height:1.6;margin-bottom:4px}
svg.s7s{display:block;width:100%;max-width:340px;height:auto;margin:0 auto;background:#fff;border-radius:14px}
svg.s7s .ax{stroke:var(--deep);stroke-width:2}
svg.s7s .tk{fill:#7a6a80;font:700 11px 'Cairo',Tahoma,sans-serif}
svg.s7s .rt{fill:var(--deep)}
svg.s7s .rtx{fill:var(--deep);font:800 12px 'Cairo',Tahoma,sans-serif}
svg.s7s .sg{font:800 15px 'Cairo',Tahoma,sans-serif}
svg.s7s .pl{font:700 10.5px 'Cairo',Tahoma,sans-serif;fill:#6b5b72}
svg.s7s text{paint-order:stroke;stroke:#fff;stroke-width:2.6px;stroke-linejoin:round}
.s7tb{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden;margin:10px 0;font-size:.95rem}
.s7tb th,.s7tb td{border:1px solid var(--s);padding:7px 4px;text-align:center;font-weight:700}
.s7tb th{background:var(--s);color:var(--deep);font-weight:800;font-size:.86rem}
.s7tb td.f{background:#fff8fb;color:var(--deep);font-weight:800;white-space:nowrap}
.s7tb td.p{background:#e7f6ec;color:#1f7a45}
.s7tb td.n{background:#ffe6ec;color:#b3304d}
.s7tb td.z{background:#f1eef4;color:#5b4b63}
.s7tb tr.pr td{font-weight:800;font-size:1.05rem}
.s7tb tr.pr td.f{background:var(--s)}
.s7w{overflow-x:auto}
.s7ch{display:inline-block;border-radius:10px;padding:1px 9px;font-weight:800;margin:0 3px}
.s7ch.p{background:#e7f6ec;color:#1f7a45}
.s7ch.n{background:#ffe6ec;color:#b3304d}
.s7ch.z{background:#f1eef4;color:#5b4b63}`;
  document.head.appendChild(css);

  const lbl = s => {
    const t = String(s == null ? '' : s);
    const b = /^[\u200e\s]*(.+?)\s*<\s*س\s*<\s*(.+)$/.exec(t);
    if (b) return 'بين ' + b[1].trim() + ' و ' + b[2].trim();
    const sm = /^[\u200e\s]*س\s*<\s*(.+)$/.exec(t);
    if (sm) return 'س أصغر من ' + sm[1].trim();
    const bg = /^[\u200e\s]*س\s*>\s*(.+)$/.exec(t);
    if (bg) return 'س أكبر من ' + bg[1].trim();
    return t;
  };
  const cls = s => s === '+' ? 'p' : s === '-' || s === '\u2212' ? 'n' : 'z';
  const sgn = s => s === '+' ? '+' : s === '-' || s === '\u2212' ? '\u2212' : '\u0660';

  /* ---------- خط الأعداد ---------- */
  /* o: {roots:[...] تصاعدي، signs:['+','-','+'] لكل فترة، hl: رقم الفترة المميزة،
        labels: نصوص الفترات تحت المحور، min,max، tap(i)، alt} */
  function line(o) {
    o = o || {};
    const roots = (o.roots || []).slice().sort((a, b) => a - b);
    const n = roots.length, sg = o.signs || [];
    const lo = o.min != null ? o.min : Math.min.apply(null, roots.concat([0])) - 2;
    const hi = o.max != null ? o.max : Math.max.apply(null, roots.concat([0])) + 2;
    const W = 340, H = o.labels ? 132 : 104, PL = 16, PR = 16;
    const AX = W - PL - PR;
    const X = v => PL + (v - lo) / (hi - lo) * AX;
    const Y = 70, BH = 24;
    const out = [];
    out.push('<svg class="s7s" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + (o.alt || 'خط أعداد بفترات الإشارة') + '">');
    // bands
    for (let i = 0; i <= n; i++) {
      const a = i === 0 ? lo : roots[i - 1], b = i === n ? hi : roots[i];
      const x0 = X(a), x1 = X(b);
      const c = sg[i];
      const fill = c === '+' ? '#e7f6ec' : c === '-' ? '#ffe6ec' : '#f1eef4';
      const stroke = c === '+' ? '#2e8b57' : c === '-' ? '#d64562' : '#9b8aa4';
      const on = o.hl === i;
      out.push('<rect class="bd" data-i="' + i + '" x="' + (x0 + 3) + '" y="' + (Y - BH) + '" width="' + Math.max(6, x1 - x0 - 6) + '" height="' + BH + '" rx="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (on ? 2.4 : 1.2) + '"' + (o.tap ? ' style="cursor:pointer"' : '') + '/>');
      if (c) out.push('<text class="sg" x="' + ((x0 + x1) / 2) + '" y="' + (Y - 6) + '" text-anchor="middle" fill="' + (c === '+' ? '#1f7a45' : '#b3304d') + '">' + sgn(c) + '</text>');
    }
    // axis
    out.push('<line class="ax" x1="' + PL + '" y1="' + Y + '" x2="' + (PL + AX) + '" y2="' + Y + '"/>');
    // roots
    roots.forEach(r => {
      const x = X(r);
      out.push('<circle class="rt" cx="' + x + '" cy="' + Y + '" r="4.4"/>');
      out.push('<circle cx="' + x + '" cy="' + Y + '" r="8" fill="none" stroke="var(--deep)" stroke-width="1.2" opacity=".45"/>');
      out.push('<text class="rtx" x="' + x + '" y="' + (Y + 24) + '" text-anchor="middle" direction="ltr">' + nl(r) + '</text>');
    });
    if (!n) out.push('<text class="rtx" x="' + (PL + AX / 2) + '" y="' + (Y + 24) + '" text-anchor="middle">مفيش جذور</text>');
    // interval labels
    if (o.labels) {
      for (let i = 0; i <= n; i++) {
        const a = i === 0 ? lo : roots[i - 1], b = i === n ? hi : roots[i];
        const mid = (X(a) + X(b)) / 2;
        out.push('<text class="pl" x="' + mid + '" y="' + (H - 8) + '" text-anchor="middle">' + lbl(o.labels[i]) + '</text>');
      }
    }
    out.push('</svg>');
    const wrap = document.createElement('div'); wrap.className = 's7';
    if (o.t) wrap.innerHTML = '<div class="s7t">' + o.t + '</div>';
    wrap.insertAdjacentHTML('beforeend', out.join(''));
    if (o.tap) {
      wrap.querySelectorAll('.bd').forEach(b => b.addEventListener('click', () => o.tap(+b.dataset.i)));
    }
    return wrap;
  }

  /* ---------- جدول الإشارات ---------- */
  /* o: {heads:[نص كل فترة], rows:[{f:'س − ٢', s:['-','-','+']}], prod:['+','-','+'],
        prodLabel:'إشارة المقدار', t:'عنوان', alt} */
  function tbl(o) {
    o = o || {};
    const heads = o.heads || [];
    let h = '<div class="s7w"><table class="s7tb">';
    h += '<thead><tr><th>' + (o.first || 'الفترة') + '</th>' + heads.map(x => '<th>' + lbl(x) + '</th>').join('') + '</tr></thead><tbody>';
    (o.rows || []).forEach(r => {
      h += '<tr><td class="f">' + r.f + '</td>' + (r.s || []).map(s => '<td class="' + cls(s) + '">' + sgn(s) + '</td>').join('') + '</tr>';
    });
    if (o.prod) {
      h += '<tr class="pr"><td class="f">' + (o.prodLabel || 'إشارة المقدار') + '</td>' + o.prod.map(s => '<td class="' + cls(s) + '">' + sgn(s) + '</td>').join('') + '</tr>';
    }
    h += '</tbody></table></div>';
    const wrap = document.createElement('div'); wrap.className = 's7';
    if (o.t) wrap.innerHTML = '<div class="s7t">' + o.t + '</div>';
    wrap.insertAdjacentHTML('beforeend', h);
    return wrap;
  }

  /* شيب صغير للإشارة جوه النص */
  const chip = s => '<span class="s7ch ' + cls(s) + '">' + sgn(s) + '</span>';

  /* تسمية فترة بالعربي مع عزل الأرقام */
  function band(i, roots) {
    const n = roots.length;
    const a = i === 0 ? null : roots[i - 1], b = i === n ? null : roots[i];
    if (a == null && b == null) return 'كل الأعداد';
    if (a == null) return 'س أصغر من ' + nl(b);
    if (b == null) return 'س أكبر من ' + nl(a);
    return 'بين ' + nl(a) + ' و' + nl(b);
  }
  /* نفس الشيء بصيغة قصيرة لرأس الجدول */
  function head(i, roots) {
    const n = roots.length;
    const a = i === 0 ? null : roots[i - 1], b = i === n ? null : roots[i];
    if (a == null) return 'س < ' + nl(b);
    if (b == null) return 'س > ' + nl(a);
    return nl(a) + ' < س < ' + nl(b);
  }

  window.S7 = { line: line, tbl: tbl, chip: chip, band: band, head: head, nl: nl, mn: mn, cls: cls, sgn: sgn };
})();
                                                                                                                        
