/* 🌸 محرك رسم مهارة «الوتر والضلع المقابل والمجاور» (s6k3)
   مثلث قائم بعلامة المربع عند الزاوية القائمة، مع تمييز الزاوية الحادة المختارة بقوس،
   وتلوين الضلع المقابل والضلع المجاور بلونين ثابتين في كل الرسومات + مفتاح ألوان. */
(function () {
  const f = n => Math.round(n * 10) / 10;
  const RLE = '\u202B', PDF = '\u202C';
  const rt = t => RLE + t + PDF;

  /* المثلث القياسي: الزاوية القائمة عند A0، ضلع رأسي A0B0 وضلع أفقي A0C0، والوتر B0C0 */
  const A0 = [46, 132], B0 = [46, 34], C0 = [168, 132];

  const rotP = (p, c, deg) => {
    const a = deg * Math.PI / 180, s = Math.sin(a), co = Math.cos(a);
    const x = p[0] - c[0], y = p[1] - c[1];
    return [c[0] + x * co - y * s, c[1] + x * s + y * co];
  };
  const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
  const len = v => Math.hypot(v[0], v[1]);
  const unit = v => { const l = len(v) || 1; return [v[0] / l, v[1] / l]; };
  const add = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k];
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];

  const LAB = { A: 'أ', B: 'ب', C: 'ج' };
  const PERM = {
    A: { A: 'a', B: 'b', C: 'c' },
    B: { B: 'a', A: 'b', C: 'c' },
    C: { C: 'a', A: 'b', B: 'c' }
  };
  /* ألوان ثابتة في كل الرسومات */
  const COL = { hyp: '#7A5AA6', opp: '#C2417A', adj: '#2E7D8F' };

  /* o: {mini, rot, right, ang, hl, focus, sides, alt, showV, noMark} */
  function tri(o) {
    o = o || {};
    const mini = !!o.mini;
    const W = mini ? 150 : 210, H = mini ? 150 : 180;
    const right = o.right || 'A';
    const perm = PERM[right] || PERM.A;
    const bySlot = { a: A0, b: B0, c: C0 };
    const P = {};
    Object.keys(perm).forEach(nm => { P[nm] = bySlot[perm[nm]]; });

    const rot = o.rot || 0;
    const cen0 = [(A0[0] + B0[0] + C0[0]) / 3, (A0[1] + B0[1] + C0[1]) / 3];
    Object.keys(P).forEach(k => { P[k] = rotP(P[k], cen0, rot); });

    /* توسيط داخل الإطار */
    const xs = Object.keys(P).map(k => P[k][0]), ys = Object.keys(P).map(k => P[k][1]);
    const pad = mini ? 34 : 46;
    const bw = Math.max.apply(null, xs) - Math.min.apply(null, xs);
    const bh = Math.max.apply(null, ys) - Math.min.apply(null, ys);
    const sc = Math.min((W - pad * 2) / bw, (H - pad * 2) / bh);
    const ox = (W - bw * sc) / 2 - Math.min.apply(null, xs) * sc;
    const oy = (H - bh * sc) / 2 - Math.min.apply(null, ys) * sc;
    Object.keys(P).forEach(k => { P[k] = [P[k][0] * sc + ox, P[k][1] * sc + oy]; });

    const RC = P[right];
    const acute = o.ang && o.ang !== right ? o.ang : '';
    const cenP = [(P.A[0] + P.B[0] + P.C[0]) / 3, (P.A[1] + P.B[1] + P.C[1]) / 3];
    const cls = mini ? 'l630m' : 'l630';
    const b = [];

    /* دور كل ضلع: وتر / مقابل / مجاور */
    const role = (p, q) => {
      const isHyp = p !== right && q !== right;
      let r;
      if (isHyp) r = 'hyp';
      else if (!acute) r = 'sh';
      else r = (p === acute || q === acute) ? 'adj' : 'opp';
      if (o.only && r !== o.only) return 'sh';
      if (o.pick && o.pick.indexOf(r) < 0) return 'sh';
      return r;
    };
    const seg = (p, q, c) => '<line class="' + c + '" x1="' + f(p[0]) + '" y1="' + f(p[1]) + '" x2="' + f(q[0]) + '" y2="' + f(q[1]) + '" stroke-linecap="round"/>';
    const pairs = [['A', 'B'], ['A', 'C'], ['B', 'C']];
    const foc = o.focus ? o.focus.split('').sort().join('') : '';
    pairs.forEach(pr => {
      const key = pr.slice().sort().join('');
      const c = foc ? (foc === key ? 'foc' : 'sh') : role(pr[0], pr[1]);
      b.push(seg(P[pr[0]], P[pr[1]], c));
    });

    /* علامة المربع الصغير عند الزاوية القائمة */
    const others = Object.keys(P).filter(k => k !== right);
    const u = unit(sub(P[others[0]], RC)), v = unit(sub(P[others[1]], RC));
    const m = mini ? 10 : 14;
    const p1 = add(RC, u, m), p2 = [RC[0] + u[0] * m + v[0] * m, RC[1] + u[1] * m + v[1] * m], p3 = add(RC, v, m);
    if (!o.noMark) b.push('<path class="sq" d="M' + f(p1[0]) + ' ' + f(p1[1]) + ' L' + f(p2[0]) + ' ' + f(p2[1]) + ' L' + f(p3[0]) + ' ' + f(p3[1]) + '"/>');

    /* قوس الزاوية الحادة المختارة */
    if (acute) {
      const V = P[acute];
      const oth = ['A', 'B', 'C'].filter(k => k !== acute);
      const u1 = unit(sub(P[oth[0]], V)), u2 = unit(sub(P[oth[1]], V));
      const r = mini ? 13 : 18;
      const a1 = add(V, u1, r), a2 = add(V, u2, r);
      const cr = u1[0] * u2[1] - u1[1] * u2[0];
      b.push('<path class="arc" d="M' + f(a1[0]) + ' ' + f(a1[1]) + ' A' + r + ' ' + r + ' 0 0 ' + (cr > 0 ? 1 : 0) + ' ' + f(a2[0]) + ' ' + f(a2[1]) + '"/>');
    }

    /* أسماء الرؤوس خارج المثلث */
    if (o.showV !== false) {
      ['A', 'B', 'C'].forEach(k => {
        const d = k === right ? unit([-(u[0] + v[0]), -(u[1] + v[1])]) : unit(sub(P[k], cenP));
        const q = add(P[k], d, k === right ? (mini ? 10 : 16) : (mini ? 7 : 15));
        if (mini && k === 'A') {
          b.push('<text class="' + cls + ' a" x="' + f(q[0]) + '" y="' + f(q[1] + 6) + '" text-anchor="middle">ا</text>');
          b.push('<text class="' + cls + ' h" x="' + f(q[0] - 1) + '" y="' + f(q[1] - 6) + '" text-anchor="middle">ء</text>');
        } else {
          b.push('<text class="' + cls + '" x="' + f(q[0]) + '" y="' + f(q[1] + (mini ? 6 : 5)) + '" text-anchor="middle">' + LAB[k] + '</text>');
        }
      });
    }

    /* أطوال أو أسماء الأضلاع */
    const S = o.sides || {};
    const put = (p, q, t) => {
      const md = mid(p, q);
      const u2 = unit(sub(q, p));
      let n = [u2[1], -u2[0]];
      const toC = sub(cenP, md);
      if (n[0] * toC[0] + n[1] * toC[1] > 0) n = [-n[0], -n[1]];
      const q2 = add(md, n, mini ? 12 : 22);
      b.push('<text class="l630s' + (mini ? ' sm' : '') + '" x="' + f(q2[0]) + '" y="' + f(q2[1] + 4) + '" text-anchor="middle">' + rt(t) + '</text>');
    };
    if (S.ab) put(P.A, P.B, S.ab);
    if (S.ac) put(P.A, P.C, S.ac);
    if (S.bc) put(P.B, P.C, S.bc);

    return '<svg class="s630s' + (mini ? ' mini' : '') + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (o.alt || 'مثلث قائم الزاوية') + '">' + b.join('') + '</svg>';
  }

  const G = {
    tri: tri,
    /* المثلث والوتر موضّح */
    hyp: o => tri(Object.assign({}, o || {})),
    /* الزاوية الحادة المختارة (v) موضّحة بأقواسها */
    ang: (v, o) => tri(Object.assign({ ang: v }, o || {})),
    mini: o => tri(Object.assign({ mini: true }, o || {})),
    /* رسمين للمثلث نفسه: الزاوية ب ثم الزاوية ج */
    pair: o => {
      o = o || {};
      const a = tri(Object.assign({}, o, { right: 'A', rot: 0, ang: 'B', alt: 'المثلث والزاوية ب مميزة' }));
      const c = tri(Object.assign({}, o, { right: 'A', rot: 0, ang: 'C', alt: 'المثلث والزاوية ج مميزة' }));
      return '<div class="s630pair"><div>' + a + '<small>الزاوية ب مميزة</small></div><div>' + c + '<small>الزاوية ج مميزة</small></div></div>';
    },
    COL: COL
  };

  /* ---------- مفتاح الألوان ---------- */
  const legend = (noHyp) => '<div class="s630lg">' +
    (noHyp ? '' : '<span><i style="background:' + COL.hyp + '"></i>الوتر</span>') +
    '<span><i style="background:' + COL.opp + '"></i>الضلع المقابل</span>' +
    '<span><i style="background:' + COL.adj + '"></i>الضلع المجاور</span></div>';

  /* ---------- كروت الملخص البينك ---------- */
  const BOW = '<svg class="bow630" viewBox="0 0 44 30" aria-hidden="true">' +
    '<g fill="#EE5C93" stroke="#B0355F" stroke-width="1.7" stroke-linejoin="round">' +
    '<path d="M22 15C17.6 7.4 8.6 3.4 4.6 7.8 .6 12.2 5.4 20.6 13.2 19.7 17.6 19.2 20.6 17.4 22 15z"/>' +
    '<path d="M22 15c4.4-7.6 13.4-11.6 17.4-7.2 4 4.4-.8 12.8-8.6 11.9C26.4 19.2 23.4 17.4 22 15z"/>' +
    '</g>' +
    '<circle cx="22" cy="15.3" r="3.5" fill="#C33F6D" stroke="#9E2C52" stroke-width="1.2"/>' +
    '<ellipse cx="16.2" cy="10.4" rx="1.7" ry="1.2" fill="#fff" opacity=".95" transform="rotate(-28 16.2 10.4)"/></svg>';

  const css = document.createElement('style');
  css.textContent = `.s630s{display:block;margin:8px auto;width:100%;max-width:340px;height:auto;overflow:visible}
.s630s.mini{max-width:120px}
.s630s .sh{fill:none;stroke:var(--deep);stroke-width:2.4}
.s630s .hyp{fill:none;stroke:${COL.hyp};stroke-width:4.4}
.s630s .opp{fill:none;stroke:${COL.opp};stroke-width:4.4}
.s630s .adj{fill:none;stroke:${COL.adj};stroke-width:4.4}
.s630s .foc{fill:none;stroke:#3F3F3F;stroke-width:5.2}
.s630s .sq{fill:none;stroke:var(--deep);stroke-width:2.2;stroke-linejoin:miter}
.s630s .arc{fill:none;stroke:#E0A11B;stroke-width:3.2;stroke-linecap:round}
.s630s .l630{font-family:'Cairo',Tahoma,sans-serif;font-weight:700;font-size:19px;fill:#3F3F3F}
.s630s .l630m{font-family:'Cairo',Tahoma,sans-serif;font-weight:700;font-size:18px;fill:#2B2B2B}
.s630s .l630m.a{font-weight:800}
.s630s .l630m.h{font-size:11px;font-weight:800}
.s630s .l630s{font-family:'Cairo',Tahoma,sans-serif;font-weight:700;font-size:13px;fill:#3F3F3F;paint-order:stroke fill;stroke:#fff;stroke-width:3.4px;stroke-linejoin:round}
.s630s.mini .l630s{font-size:11px}
.s630lg{display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:center;margin:4px 0 10px;font-size:12.5px;font-weight:800;color:#2B2B2B}
.s630lg span{display:inline-flex;align-items:center;gap:5px}
.s630lg i{display:inline-block;width:16px;height:5px;border-radius:3px}
.s630pair{display:flex;gap:8px;justify-content:center;align-items:flex-start;flex-wrap:wrap}
.s630pair>div{flex:1 1 140px;min-width:130px;text-align:center}
.s630pair small{display:block;font-size:12px;font-weight:800;color:var(--deep);margin-top:-2px}
.s630box{border:2px dashed var(--p);border-radius:18px;padding:10px 6px;margin:10px 0;background:#fff}
.s630h{font-family:'Marhey',Tahoma,sans-serif;font-size:1.05rem;font-weight:700;color:var(--deep);margin:20px 2px 10px}
.s630cards{display:flex;flex-direction:column;gap:12px;min-width:0}
.s630c{position:relative;background:#FFB3D1;border:1px solid rgba(0,0,0,.10);border-radius:18px;padding:14px}
.s630c .row{display:flex;align-items:center;gap:10px;direction:rtl}
.s630c .fig{width:150px;height:150px;flex:0 0 150px}
.s630c .fig svg{display:block;width:100%;height:100%}
.s630c .body{flex:1;min-width:0;overflow:hidden}
.s630c .nm{font-family:'Marhey',Tahoma,sans-serif;font-size:18px;font-weight:800;color:#111;margin:0 0 8px;padding:0 0 6px 32px;border-bottom:1px solid rgba(0,0,0,.16);line-height:1.35}
.s630c .ln{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:5px;font-size:14px;color:#2B2B2B;font-weight:600;margin:0 0 6px;line-height:1.85}
.s630c .ln .v{white-space:normal;overflow-wrap:anywhere}
.s630c .ln:last-child{margin-bottom:0}
.s630c .k{font-size:12px;color:#6E6E6E;font-weight:700;white-space:nowrap}
.s630c .ln.law{justify-content:center;margin:6px 0 2px}
.s630fr{display:inline-flex;flex-direction:column;align-items:center;line-height:1.25;font-weight:800;font-size:15px;color:#111}
.s630fr .t{border-bottom:2px solid #2B2B2B;padding:0 8px 1px}
.s630fr .b{padding:1px 8px 0}
.s630c .bow630{position:absolute;top:9px;left:11px;width:28px;height:19px}
.sk630 .rule{background:#fff;border:2px dashed var(--a);border-radius:16px;padding:8px 14px;margin:10px 0;font-weight:700;color:#2B2B2B;line-height:1.85}
.sk630 .ex{direction:rtl;unicode-bidi:isolate}
.sk630 .s630note{display:inline-block;margin-top:6px;font-size:.82rem;color:#6E6E6E;font-weight:700;line-height:1.7}
.s630sumline{margin:2px 2px 6px;padding:10px 14px;background:#fff;border:2px dashed var(--p);border-radius:16px;font-size:14px;font-weight:800;color:#2B2B2B;text-align:center}
.s630c.cl{background:none;border:0;border-radius:0;padding:0;position:relative;isolation:isolate}
.s630c.cl .clbg{position:absolute;inset:0;width:100%;height:100%;z-index:0;overflow:visible}
.s630c.cl .clbg path{fill:#FFB3D1;stroke:#D1478C;stroke-width:2.5;stroke-linejoin:round}
.s630c.cl .clin{position:relative;z-index:1;padding:27px 30px 26px;text-align:center;min-height:150px;display:flex;flex-direction:column;justify-content:center}
.s630c.cl .eq630{display:flex;align-items:center;justify-content:center;gap:9px;margin:0 0 4px;direction:rtl;flex-wrap:nowrap}
.s630c.cl .eq630 .lhs{font-family:'Marhey',Tahoma,sans-serif;font-size:17px;font-weight:800;color:#111;white-space:nowrap;line-height:1.3}
.s630c.cl .eq630 .s630fr{font-size:13.5px}
.s630c.cl .eq630 .s630fr .t{border-bottom-width:1.5px;padding:0 6px 1px}
.s630c.cl .eq630 .s630fr .b{padding:1px 6px 0}
.s630c .stp{display:flex;align-items:center;gap:8px;margin:0 0 7px;font-size:14px;font-weight:700;color:#2B2B2B;line-height:1.6}
.s630c .stp:last-child{margin-bottom:0}
.s630c .stp .bdg{flex:0 0 22px;width:22px;height:22px;border-radius:50%;background:#D1478C;color:#fff;font-family:'Marhey',Tahoma,sans-serif;font-size:12.5px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;line-height:1;box-shadow:0 1px 0 rgba(0,0,0,.12)}
.s630c .stp .stxt{min-width:0}
.s630c.cl .ln.law{justify-content:center;margin:4px 0 6px}
.s630c.cl .clnote{font-size:12.5px;font-weight:700;color:#3A3A3A;line-height:1.8;margin:6px 0 0}
.s630c.cl .clnote .th630{direction:ltr;unicode-bidi:isolate;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:700;font-size:1.35em;line-height:1}
`;
  document.head.appendChild(css);

  const frac = (top, bot) => '<span class="s630fr"><span class="t">' + top + '</span><span class="b">' + bot + '</span></span>';
  const CLD = 'M 17 17 Q 51.6 -9.0 86.2 17.0 Q 112.8 -13.0 139.4 17.0 Q 176.6 -7.0 213.8 17.0 Q 248.4 -11.0 283.0 17.0 Q 307.0 48.9 283.0 80.8 Q 309.0 106.9 283.0 133.0 Q 251.1 157.0 219.2 133.0 Q 181.9 163.0 144.7 133.0 Q 115.4 157.0 86.2 133.0 Q 51.6 159.0 17.0 133.0 Q -9.0 106.9 17.0 80.8 Q -7.0 48.9 17.0 17.0 Z';
  const law = (name, top, bot, note) => '<section class="s630c cl">' +
    '<svg class="clbg" viewBox="0 0 300 150" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
    '<path d="' + CLD + '" vector-effect="non-scaling-stroke"/></svg>' +
    '<div class="clin"><p class="eq630"><span class="lhs">' + FR.fmt(name) + ' <bdi class="th630">θ</bdi> =</span>' + frac(top, bot) + '</p>' +
    (note ? '<p class="clnote">' + FR.fmt(note) + '</p>' : '') +
    '</div></section>';

  const line = (k, v) => '<p class="ln">' + (k ? '<span class="k">' + k + '</span><span class="eq">=</span>' : '') +
    '<span class="v">' + FR.fmt('{{' + v + '}}') + '</span></p>';
  const txt = t => '<p class="ln"><span class="v">' + FR.fmt(t) + '</span></p>';
  const step = (n, t) => '<p class="stp"><span class="bdg">' + FR.fmt(n) + '</span><span class="stxt">' + FR.fmt(t) + '</span></p>';
  const card = (ic, name, lines) => '<section class="s630c">' + BOW +
    '<div class="row">' + (ic ? '<div class="fig">' + ic + '</div>' : '') +
    '<div class="body"><div class="nm">' + FR.fmt(name) + '</div>' + lines + '</div></div></section>';

  window.S630G = G;
  window.S630K = { BOW: BOW, card: card, line: line, txt: txt, step: step, legend: legend, frac: frac, law: law, COL: COL };
})();
                    
