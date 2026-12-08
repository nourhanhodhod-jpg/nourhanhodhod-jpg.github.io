/* 🌸 أدوات مهارة «قراءة ورسم التمثيلات البيانية» (s4k6)
   شبكة إحداثية حقيقية بالـ SVG: تدريج متساوي على المحورين، نقطة الأصل معلّمة،
   تكبير وتحريك بالإصبع، وتسميات بتتبعد عن الرسم وعن بعضها.
   الأرقام اللي جوه الوسوم بتتحقن لاتيني، والظاهرة بتتحول لعربي-هندي بـ dig. */
(function () {
  const { dig } = FR;
  const L = '\u200E';
  const mn = v => dig(String(v).replace('-', '\u2212'));
  const nl = v => L + mn(v);
  const W = 340, H = 320, PL = 26, PR = 10, PT = 34, PB = 24;
  const AX = W - PL - PR, AY = H - PT - PB;
  let N = 0;

  const css = document.createElement('style');
  css.textContent = `.g6{margin:12px 0}
.g6bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:4px}
.g6bar button{font:inherit;font-size:.9rem;font-weight:800;min-width:40px;min-height:38px;padding:0 10px;border:2px solid var(--p);background:#fff;color:var(--deep);border-radius:12px;cursor:pointer}
.g6bar button:active{background:var(--s)}
.g6bar small{flex:1 1 100%;color:var(--mute);font-size:.78rem;text-align:center;line-height:1.4}
svg.g6s{display:block;width:100%;max-width:340px;height:auto;margin:0 auto;touch-action:pan-y;user-select:none;-webkit-user-select:none;background:#fff;border-radius:14px}
svg.g6s .gr{stroke:#efe6f4;stroke-width:1}
svg.g6s .ax{stroke:var(--deep);stroke-width:1.8}
svg.g6s .tk{fill:#7a6a80;font:600 10.5px 'Cairo',Tahoma,sans-serif}
svg.g6s .nm{fill:var(--deep);font:800 12px 'Cairo',Tahoma,sans-serif}
svg.g6s .pl{fill:var(--btn);font:800 11px 'Cairo',Tahoma,sans-serif}
svg.g6s text{paint-order:stroke;stroke:#fff;stroke-width:2.6px;stroke-linejoin:round}
svg.g6s .pt{fill:var(--btn);stroke:#fff;stroke-width:1.6}
svg.g6s .og{fill:var(--deep)}
svg.g6s .ln{stroke:var(--btn);stroke-width:2.2;fill:none;stroke-linejoin:round}
svg.g6s .mk{fill:none;stroke-width:2.6}
.g6tw{overflow-x:auto;margin:10px 0}
.g6tb{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden}
.g6tb th,.g6tb td{border:1px solid var(--s);padding:7px 4px;text-align:center;font-weight:700;font-size:1rem}
.g6tb th{background:var(--s);color:var(--deep);font-weight:800}
.g6cap{font-size:.86rem;font-weight:700;color:var(--deep);text-align:center;margin-top:2px;min-height:1.4em}`;
  document.head.appendChild(css);

  let cur = null;
  const STEP = [1, 2, 5, 10, 20, 50];
  const pick = sp => STEP.find(s => sp / s <= 9) || 100;

  function frame(o) {
    const pts = (o.pts || []).map(p => [+p[0], +p[1]]);
    const xs = pts.map(p => p[0]).concat(o.mark ? [o.mark.x] : [], [0]);
    const ys = pts.map(p => p[1]).concat(o.mark ? [o.mark.y] : [], [0]);
    const pd = o.pad == null ? 1 : o.pad;
    return {
      x0: o.xmin != null ? o.xmin : Math.min.apply(null, xs) - pd,
      x1: o.xmax != null ? o.xmax : Math.max.apply(null, xs) + pd,
      y0: o.ymin != null ? o.ymin : Math.min.apply(null, ys) - pd,
      y1: o.ymax != null ? o.ymax : Math.max.apply(null, ys) + pd
    };
  }

  const OFF = [{ dx: 8, dy: -6, a: 'start' }, { dx: 8, dy: 12, a: 'start' }, { dx: -8, dy: -6, a: 'end' },
    { dx: -8, dy: 12, a: 'end' }, { dx: 0, dy: -11, a: 'middle' }, { dx: 0, dy: 15, a: 'middle' },
    { dx: 13, dy: 3, a: 'start' }, { dx: -13, dy: 3, a: 'end' }];

  function draw(w, o) {
    const s = Math.min(AX / (w.x1 - w.x0), AY / (w.y1 - w.y0));
    const hw = AX / s / 2, hh = AY / s / 2;
    const mx = (w.x0 + w.x1) / 2, my = (w.y0 + w.y1) / 2;
    const vx0 = mx - hw, vx1 = mx + hw, vy0 = my - hh, vy1 = my + hh;
    const GL = PL, GR = PL + AX, GT = PT, GB = PT + AY;
    const X = v => GL + (v - vx0) * s, Y = v => GT + (vy1 - v) * s;
    cur = { vx0: vx0, vy1: vy1, s: s };
    const st = o.step || pick(Math.max(vx1 - vx0, vy1 - vy0));
    const uid = 'g6m' + (++N);
    let h = '<svg class="g6s" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + (o.alt || 'تمثيل بياني على شبكة إحداثية') + '">';
    h += '<defs><marker id="' + uid + '" markerWidth="7" markerHeight="7" refX="5.4" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#8a3f72"/></marker></defs>';
    const tx = [], ty = [];
    for (let i = Math.ceil(vx0 / st); i <= Math.floor(vx1 / st); i++) tx.push(i * st);
    for (let i = Math.ceil(vy0 / st); i <= Math.floor(vy1 / st); i++) ty.push(i * st);
    tx.forEach(t => { h += '<line class="gr" x1="' + X(t) + '" y1="' + GT + '" x2="' + X(t) + '" y2="' + GB + '"/>'; });
    ty.forEach(t => { h += '<line class="gr" x1="' + GL + '" y1="' + Y(t) + '" x2="' + GR + '" y2="' + Y(t) + '"/>'; });
    const boxes = [];
    const push = (x0, y0, x1, y1) => boxes.push({ x0: x0, y0: y0, x1: x1, y1: y1 });
    const hasX = vy0 <= 0 && vy1 >= 0, hasY = vx0 <= 0 && vx1 >= 0;
    const ay = hasX ? Y(0) : GB, axx = hasY ? X(0) : GL;
    if (hasX) h += '<line class="ax" x1="' + GL + '" y1="' + ay + '" x2="' + GR + '" y2="' + ay + '" marker-end="url(#' + uid + ')"/>';
    if (hasY) h += '<line class="ax" x1="' + axx + '" y1="' + GB + '" x2="' + axx + '" y2="' + GT + '" marker-end="url(#' + uid + ')"/>';
    tx.forEach(t => {
      if (!t) return;
      const x = X(t), y = Math.min(ay + 13, H - 5);
      h += '<text class="tk" x="' + x + '" y="' + y + '" text-anchor="middle" direction="ltr">' + nl(t) + '</text>';
      push(x - 9, y - 9, x + 9, y + 2);
    });
    const left = axx - 6 < 22;
    ty.forEach(t => {
      if (!t) return;
      const x = left ? axx + 8 : axx - 8, y = Y(t) + 3.5;
      h += '<text class="tk" x="' + x + '" y="' + y + '" text-anchor="' + (left ? 'start' : 'end') + '" direction="ltr">' + nl(t) + '</text>';
      push(left ? x : x - 18, y - 9, left ? x + 18 : x, y + 2);
    });
    if (hasX && hasY) {
      h += '<circle class="og" cx="' + X(0) + '" cy="' + Y(0) + '" r="2.8"/>';
      h += '<text class="tk" x="' + (X(0) + 6) + '" y="' + Math.min(Y(0) + 13, H - 5) + '" text-anchor="start" direction="ltr">' + nl(0) + '</text>';
    }
    h += '<text class="nm" x="' + (GR - 2) + '" y="' + Math.max(ay - 7, GT + 13) + '" text-anchor="end">س</text>';
    h += '<text class="nm" x="' + Math.max(axx + 8, 32) + '" y="' + (GT - 20) + '" text-anchor="start">ص</text>';
    const pts = (o.pts || []).map(p => [+p[0], +p[1]]);
    if (o.line && pts.length > 1) {
      const q = pts.slice().sort((a, b) => a[0] - b[0]).map(p => X(p[0]) + ',' + Y(p[1])).join(' ');
      h += '<polyline class="ln" points="' + q + '"/>';
    }
    if (o.mark) {
      const mx = X(o.mark.x), my = Y(o.mark.y);
      h += '<circle class="mk" cx="' + mx + '" cy="' + my + '" r="8" stroke="' + (o.mark.ok === false ? '#d64562' : '#2e8b57') + '"/>';
      h += '<circle class="pt" cx="' + mx + '" cy="' + my + '" r="4"/>';
    }
    pts.forEach((p, i) => {
      const cx = X(p[0]), cy = Y(p[1]);
      h += '<circle class="pt" cx="' + cx + '" cy="' + cy + '" r="5"/>';
      const t = o.clab ? '(' + nl(p[0]) + ' ، ' + nl(p[1]) + ')' : (o.lbl && o.lbl[i] != null ? o.lbl[i] : '');
      if (!t) return;
      const wd = t.length * 6.2 + 2;
      let ok = OFF[0];
      for (const c of OFF) {
        const x0 = c.a === 'start' ? cx + c.dx : c.a === 'end' ? cx + c.dx - wd : cx + c.dx - wd / 2;
        const y0 = cy + c.dy - 9, b = { x0: x0, y0: y0, x1: x0 + wd, y1: y0 + 12 };
        if (b.x0 > 2 && b.x1 < W - 2 && b.y0 > 9 && b.y1 < H - 2 && !boxes.some(q => !(b.x1 < q.x0 || b.x0 > q.x1 || b.y1 < q.y0 || b.y0 > q.y1))) { ok = c; push(b.x0, b.y0, b.x1, b.y1); break; }
      }
      h += '<text class="pl" x="' + (cx + ok.dx) + '" y="' + (cy + ok.dy) + '" text-anchor="' + ok.a + '" direction="ltr">' + t + '</text>';
    });
    return h + '</svg>';
  }

  /* رسم بياني إحداثي تفاعلي. o: {pts, lbl, clab, line, step, xmin.., tap(x,y), mark, alt, pad} */
  function plot(o) {
    o = o || {};
    const base = frame(o);
    const spx = base.x1 - base.x0, spy = base.y1 - base.y0;
    let z = 1, cx = (base.x0 + base.x1) / 2, cy = (base.y0 + base.y1) / 2;
    const win = () => ({ x0: cx - spx / 2 / z, x1: cx + spx / 2 / z, y0: cy - spy / 2 / z, y1: cy + spy / 2 / z });
    const wrap = document.createElement('div'); wrap.className = 'g6';
    const bar = document.createElement('div'); bar.className = 'g6b';
    const tip = document.createElement('small'); tip.textContent = o.tap ? '' : 'كبّري أو حرّكي الرسم بإصبعك';
    const mk = (t, f) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.onclick = f; bar.appendChild(b); };
    mk('🔍+', () => { z = Math.min(6, z * 1.7); paint(); });
    mk('🔍−', () => { z = Math.max(1, z / 1.7); paint(); });
    mk('↺', () => { z = 1; cx = (base.x0 + base.x1) / 2; cy = (base.y0 + base.y1) / 2; paint(); });
    if (tip.textContent) bar.appendChild(tip);
    wrap.appendChild(bar);
    const holder = document.createElement('div'); wrap.appendChild(holder);
    function paint() { holder.innerHTML = draw(win(), o); bind(); }
    function bind() {
      const sv = holder.querySelector('svg'); if (!sv) return;
      const s0 = cur.s, vx = cur.vx0, vy = cur.vy1;
      let d = null;
      sv.addEventListener('pointerdown', e => {
        const r = sv.getBoundingClientRect();
        d = { x: e.clientX, y: e.clientY, cx: cx, cy: cy, k: r.width / W, m: 0, r: r };
        try { sv.setPointerCapture(e.pointerId); } catch (err) { }
      });
      sv.addEventListener('pointermove', e => {
        if (!d) return;
        const dx = e.clientX - d.x, dy = e.clientY - d.y;
        if (!d.m && Math.abs(dx) + Math.abs(dy) > 7) d.m = 1;
        if (!d.m) return;
        sv.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      });
      sv.addEventListener('pointerup', e => {
        const c = d; d = null; if (!c) return;
        sv.style.transform = '';
        if (c.m) { cx = c.cx - (e.clientX - c.x) / (s0 * c.k); cy = c.cy + (e.clientY - c.y) / (s0 * c.k); paint(); return; }
        if (!o.tap) return;
        const px = (e.clientX - c.r.left) * (W / c.r.width), py = (e.clientY - c.r.top) * (H / c.r.height);
        o.tap(Math.round(vx + (px - PL) / s0), Math.round(vy - (py - PT) / s0));
      });
      sv.addEventListener('pointercancel', () => { d = null; sv.style.transform = ''; });
    }
    paint();
    return wrap;
  }


  function tbl(t) {
    const head = (t.head || []).map(h => '<th>' + h + '</th>').join('');
    const body = (t.rows || []).map(r => '<tr>' + r.map(c => '<td>' + (typeof c === 'number' ? nl(c) : c) + '</td>').join('') + '</tr>').join('');
    return '<div class="g6tw"><table class="g6tb">' + (head ? '<thead><tr>' + head + '</tr></thead>' : '') + '<tbody>' + body + '</tbody></table></div>';
  }

  const pair = p => '<bdi class="ex" dir="ltr">(' + nl(p[0]) + ' ، ' + nl(p[1]) + ')</bdi>';
  const pairs = list => list.map(pair).join('، ');
  window.D6 = { plot: plot, tbl: tbl, nl: nl, mn: mn, pair: pair, pairs: pairs, W: W };
})();
      
