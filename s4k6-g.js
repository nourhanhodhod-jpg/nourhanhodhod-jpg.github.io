/* 🌸 مهارة «قراءة ورسم التمثيلات البيانية» (s4k6): الرسم الخطي والرسم بالأعمدة.
   الرسمين من جدول (فئات وقيم)، والمحور الصادي بيبدأ من الصفر وبتدريج مناسب،
   ودوس على أي عمود أو نقطة بيوضّح قيمته تحت الرسم. */
(function () {
  const { dig } = FR;
  const L = '\u200E';
  const nl = v => L + dig(String(v).replace('-', '\u2212'));
  const W = 340, H = 284, PL = 26, PR = 10, PT = 42, PB = 44;
  const AX = W - PL - PR, AY = H - PT - PB;
  let N = 0;

  const css = document.createElement('style');
  css.textContent = `.g6c{margin:12px 0}
.g6c .g6t{font-size:.84rem;font-weight:700;color:var(--deep);text-align:center;line-height:1.6;margin-bottom:2px}
svg.g6c{display:block;width:100%;max-width:340px;height:auto;margin:0 auto;background:#fff;border-radius:14px}
svg.g6c .gr{stroke:#efe6f4;stroke-width:1}
svg.g6c .ax{stroke:var(--deep);stroke-width:1.8}
svg.g6c .tk{fill:#7a6a80;font:600 10px 'Cairo',Tahoma,sans-serif}
svg.g6c .nm{fill:var(--deep);font:800 12px 'Cairo',Tahoma,sans-serif}
svg.g6c .ct{fill:var(--ink);font:700 10.5px 'Cairo',Tahoma,sans-serif}
svg.g6c .vl{fill:var(--deep);font:800 11px 'Cairo',Tahoma,sans-serif}
svg.g6c .br{fill:var(--p);stroke:var(--deep);stroke-width:1.2;cursor:pointer}
svg.g6c .br.on{fill:var(--btn)}
svg.g6c .pt{fill:var(--btn);stroke:#fff;stroke-width:1.6}
svg.g6c .ln{stroke:var(--btn);stroke-width:2.2;fill:none;stroke-linejoin:round}
svg.g6c text{paint-order:stroke;stroke:#fff;stroke-width:2.4px;stroke-linejoin:round}
.g6c .g6k{font-size:.84rem;font-weight:700;color:var(--deep);text-align:center;margin-top:2px;min-height:1.4em}`;
  document.head.appendChild(css);

  const pickS = mx => { const c = [1, 2, 3, 4, 5, 10, 20]; for (const s of c) if (mx / s <= 5) return s; return 10; };

  function chart(o, bars) {
    const cats = o.cats || [], vals = (o.vals || []).map(Number), n = Math.max(cats.length, 1);
    const mx = Math.max.apply(null, vals.concat([1]));
    const st = o.step || pickS(mx), top = Math.max(st, Math.ceil(mx / st) * st);
    const slot = AX / n, bw = Math.min(46, slot * 0.6);
    const X = i => PL + slot * (i + 0.5), Y = v => PT + AY - (v / top) * AY;
    const uid = 'g6c' + (++N);
    let h = '<svg class="g6c" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + (o.alt || 'تمثيل بياني') + '">';
    h += '<defs><marker id="' + uid + '" markerWidth="7" markerHeight="7" refX="5.4" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#8a3f72"/></marker></defs>';
    for (let v = 0; v <= top; v += st) {
      const y = Y(v);
      h += '<line class="gr" x1="' + PL + '" y1="' + y + '" x2="' + (PL + AX) + '" y2="' + y + '"/>';
      h += '<text class="tk" x="' + (PL - 5) + '" y="' + (y + 3.5) + '" text-anchor="end" direction="ltr">' + nl(v) + '</text>';
    }
    h += '<line class="ax" x1="' + PL + '" y1="' + (PT + AY) + '" x2="' + (PL + AX) + '" y2="' + (PT + AY) + '" marker-end="url(#' + uid + ')"/>';
    h += '<line class="ax" x1="' + PL + '" y1="' + (PT + AY) + '" x2="' + PL + '" y2="' + PT + '" marker-end="url(#' + uid + ')"/>';
    h += '<text class="nm" x="' + PL + '" y="' + (PT - 18) + '" text-anchor="middle">ص</text>';
    h += '<text class="nm" x="' + (PL + AX - 2) + '" y="' + (PT + AY + 34) + '" text-anchor="end">س</text>';
    if (bars) {
      vals.forEach((v, i) => {
        const y = Y(v), hh = Math.max(1, PT + AY - y);
        h += '<rect class="br" data-i="' + i + '" x="' + (X(i) - bw / 2) + '" y="' + y + '" width="' + bw + '" height="' + hh + '" rx="6"/>';
        if (!o.nolbl) h += '<text class="vl" x="' + X(i) + '" y="' + (y - 5) + '" text-anchor="middle" direction="ltr">' + nl(v) + '</text>';
      });
    } else {
      const q = vals.map((v, i) => X(i) + ',' + Y(v)).join(' ');
      if (vals.length > 1) h += '<polyline class="ln" points="' + q + '"/>';
      vals.forEach((v, i) => {
        h += '<circle class="pt" cx="' + X(i) + '" cy="' + Y(v) + '" r="5"/>';
        if (!o.nolbl) h += '<text class="vl" x="' + X(i) + '" y="' + (Y(v) - 9) + '" text-anchor="middle" direction="ltr">' + nl(v) + '</text>';
      });
    }
    cats.forEach((c, i) => {
      h += '<text class="ct" x="' + X(i) + '" y="' + (PT + AY + 16) + '" text-anchor="middle">' + String(c) + '</text>';
    });
    h += '</svg>';
    const wrap = document.createElement('div'); wrap.className = 'g6c';
    if (o.t) wrap.innerHTML = '<div class="g6t">' + o.t + '</div>';
    wrap.insertAdjacentHTML('beforeend', h);
    const k = document.createElement('div'); k.className = 'g6k'; k.textContent = 'دوسي على ' + (bars ? 'عمود' : 'نقطة') + ' تشوفي قيمتها';
    wrap.appendChild(k);
    wrap.querySelectorAll(bars ? '.br' : '.pt').forEach(el => {
      el.addEventListener('click', () => {
        const i = bars ? +el.dataset.i : Array.prototype.indexOf.call(wrap.querySelectorAll('.pt'), el);
        if (bars) wrap.querySelectorAll('.br').forEach(b => b.classList.remove('on'));
        el.classList.add('on');
        k.textContent = String(cats[i]) + ': ' + nl(vals[i]);
      });
    });
    return wrap;
  }

  window.D6 = window.D6 || {};
  window.D6.barC = o => chart(o, true);
  window.D6.lineC = o => chart(o, false);
})();
