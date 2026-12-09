/* 🌸 محرك رسم مهارة «أساسيات الدائرة» (s5k10)
   دائرة بعناصرها: المركز، نصف القطر، القطر، الوتر، القوس.
   + كروت بينك موحّدة (نفس ستايل ملخص s5k8) تستخدمها كل ملفات المهارة. */
(function () {
  const f = n => Math.round(n * 10) / 10;
  const RLE = '\u202B', PDF = '\u202C';
  const rt = t => RLE + t + PDF;
  const rad = d => d * Math.PI / 180;
  const P = (cx, cy, r, d) => [cx + r * Math.cos(rad(d)), cy + r * Math.sin(rad(d))];

  const wrap = (alt, body, w, h) => '<svg class="s510s" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + alt + '">' + body + '</svg>';
  const seg = (p, q, cls) => '<line class="' + (cls || 'sh') + '" x1="' + f(p[0]) + '" y1="' + f(p[1]) + '" x2="' + f(q[0]) + '" y2="' + f(q[1]) + '"/>';
  const dota = (p, r) => '<circle class="dt" cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(r) + '"/>';

  /* o: {mini, cl, radius, rl, rd, diameter, dl, chord, wl, arc, al, alt}
     center !== false يرسم نقطة المركز. */
  function fig(o) {
    o = o || {};
    const mini = !!o.mini;
    const w = mini ? 120 : 200, h = mini ? 120 : 170;
    const cx = w / 2, cy = mini ? 60 : 85, r = mini ? 33 : 56;
    const k = r / 56;
    const cls = mini ? 'slb510' : 'lb510';
    const L = (x, y, t) => '<text class="' + cls + '" x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle">' + rt(t) + '</text>';
    const b = ['<circle class="sh" cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '"/>'];

    if (o.center !== false) b.push(dota([cx, cy], mini ? 2.6 : 3.2));
    if (o.cl) b.push(L(cx, cy + (mini ? 20 : 27) * k, o.cl));

    if (o.radius) {
      const d = o.rd == null ? -42 : o.rd;
      const p = P(cx, cy, r, d);
      b.push(seg([cx, cy], p, 'rd'));
      if (o.rl) b.push(L(cx + (p[0] - cx) * 0.62 - 9 * k, cy + (p[1] - cy) * 0.62 - 10 * k, o.rl));
    }

    if (o.diameter) {
      b.push(seg([cx - r, cy], [cx + r, cy], 'sh'));
      if (o.dl) b.push(L(cx + r * 0.52, cy - (mini ? 11 : 8) * k, o.dl));
    }

    if (o.chord) {
      const a1 = o.ca1 == null ? 20 : o.ca1, a2 = o.ca2 == null ? 160 : o.ca2;
      const a = P(cx, cy, r, a1), z = P(cx, cy, r, a2);
      b.push(seg(a, z, 'sh'));
      b.push(dota(a, mini ? 2 : 2.6));
      b.push(dota(z, mini ? 2 : 2.6));
      if (o.wl) b.push(L(cx, cy + r * 0.58, o.wl));
    }

    if (o.arc) {
      const a1 = o.a1 == null ? 190 : o.a1, a2 = o.a2 == null ? 268 : o.a2;
      const a = P(cx, cy, r, a1), z = P(cx, cy, r, a2);
      b.push('<path class="arc" d="M' + f(a[0]) + ' ' + f(a[1]) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(z[0]) + ' ' + f(z[1]) + '"/>');
      b.push(dota(a, mini ? 2 : 2.6));
      b.push(dota(z, mini ? 2 : 2.6));
      const m = P(cx, cy, r + (mini ? 14 : 19), (a1 + a2) / 2);
      if (o.al) b.push(L(m[0], m[1] + 5 * k, o.al));
    }

    return wrap(o.alt || 'دائرة', b.join(''), w, h);
  }

  const G = {
    fig: fig,
    center: o => fig(Object.assign({ cl: 'م' }, o || {})),
    radius: o => { const a = Object.assign({ radius: 1 }, o || {}); if (!a.mini && a.rl == null) a.rl = 'نق'; return fig(a); },
    diameter: o => { const a = Object.assign({ diameter: 1 }, o || {}); if (!a.mini && a.dl == null) a.dl = 'ق'; return fig(a); },
    chord: o => { const a = Object.assign({ chord: 1 }, o || {}); if (!a.mini && a.wl == null) a.wl = 'و'; return fig(a); },
    arc: o => { const a = Object.assign({ arc: 1 }, o || {}); if (!a.mini && a.al == null) a.al = 'قوس'; return fig(a); },
    both: o => { const a = Object.assign({ radius: 1, diameter: 1 }, o || {}); if (!a.mini) { if (a.rl == null) a.rl = 'نق'; if (a.dl == null) a.dl = 'ق'; } return fig(a); }
  };

  /* ---------- الكروت البينك (نفس ستايل ملخص s5k8) ---------- */
  const BOW = '<svg class="bow510" viewBox="0 0 44 30" aria-hidden="true">' +
    '<g fill="#EE5C93" stroke="#B0355F" stroke-width="1.7" stroke-linejoin="round">' +
    '<path d="M22 15C17.6 7.4 8.6 3.4 4.6 7.8 .6 12.2 5.4 20.6 13.2 19.7 17.6 19.2 20.6 17.4 22 15z"/>' +
    '<path d="M22 15c4.4-7.6 13.4-11.6 17.4-7.2 4 4.4-.8 12.8-8.6 11.9C26.4 19.2 23.4 17.4 22 15z"/>' +
    '</g>' +
    '<circle cx="22" cy="15.3" r="3.5" fill="#C33F6D" stroke="#9E2C52" stroke-width="1.2"/>' +
    '<ellipse cx="16.2" cy="10.4" rx="1.7" ry="1.2" fill="#fff" opacity=".95" transform="rotate(-28 16.2 10.4)"/></svg>';

  const css = document.createElement('style');
  css.textContent = `.s510s{display:block;margin:8px auto;width:100%;max-width:330px;height:auto}
.s510s .sh{fill:none;stroke:var(--deep);stroke-width:2.4;stroke-linejoin:round}
.s510s .rd{stroke:#8e2f5b;stroke-width:2;stroke-linecap:round}
.s510s .arc{fill:none;stroke:#C2417A;stroke-width:4.4;stroke-linecap:round}
.s510s .dt{fill:#8e2f5b}
.s510s .lb510{font-weight:800;font-size:19px;font-family:inherit;fill:var(--deep);paint-order:stroke fill;stroke:#fff;stroke-width:3.5;stroke-linejoin:round}
.s510s .slb510{font-family:'Cairo',Tahoma,sans-serif;font-weight:700;font-size:15px;fill:#3F3F3F;stroke:none}
.s510box{border:2px dashed var(--p);border-radius:18px;padding:10px 6px;margin:10px 0;background:#fff}
.s510h{font-family:'Marhey',Tahoma,sans-serif;font-size:1.05rem;font-weight:700;color:var(--deep);margin:20px 2px 10px}
.s510cards{display:flex;flex-direction:column;gap:12px;min-width:0}
.s510c{position:relative;background:#FFB3D1;border:1px solid rgba(0,0,0,.10);border-radius:18px;padding:14px}
.s510c .row{display:flex;align-items:center;gap:10px;direction:rtl}
.s510c .fig{width:92px;height:92px;flex:0 0 92px}
.s510c .fig svg{display:block;width:100%;height:100%}
.s510c .body{flex:1;min-width:0;overflow:hidden}
.s510c .nm{font-family:'Marhey',Tahoma,sans-serif;font-size:18px;font-weight:800;color:#111;margin:0 0 8px;padding:0 0 6px 32px;border-bottom:1px solid rgba(0,0,0,.16);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s510c.rec .nm{font-size:16.5px}
.s510c .ln{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:5px;font-size:14px;color:#2B2B2B;font-weight:600;margin:0 0 6px;line-height:1.85}
.s510c .ln .v{white-space:normal;overflow-wrap:anywhere}
.s510c .ln:last-child{margin-bottom:0}
.s510c .k{font-size:12px;color:#6E6E6E;font-weight:700;white-space:nowrap}
.s510c .bow510{position:absolute;top:9px;left:11px;width:28px;height:19px}
.sk510 .ex{direction:rtl;unicode-bidi:isolate}`;
  document.head.appendChild(css);

  /* card(html الرسمة أو '' , الاسم, أسطر جاهزة, كلاس) */
  const line = (k, v) => '<p class="ln">' + (k ? '<span class="k">' + k + '</span><span class="eq">=</span>' : '') +
    '<span class="v">' + FR.fmt('{{' + v + '}}') + '</span></p>';
  const txt = t => '<p class="ln"><span class="v">' + FR.fmt(t) + '</span></p>';
  const card = (ic, name, lines, cls) => '<section class="s510c' + (cls ? ' ' + cls : '') + '">' + BOW +
    '<div class="row">' + (ic ? '<div class="fig">' + ic + '</div>' : '') +
    '<div class="body"><div class="nm">' + FR.fmt(name) + '</div>' + lines + '</div></div></section>';

  window.S510G = G;
  window.S510K = { BOW: BOW, card: card, line: line, txt: txt };
})();
      
