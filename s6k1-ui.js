/* 🌸 محرك رسم مهارة «المثلث القائم وأضلاعه» (s6k1)
   مثلث قائم بعلامة المربع عند الزاوية القائمة، بزوايا قائمة في مواضع مختلفة،
   والوتر دايمًا أطول ضلع. + كروت بينك موحّدة للملخص. */
(function () {
  const f = n => Math.round(n * 10) / 10;
  const RLE = '\u202B', PDF = '\u202C';
  const rt = t => RLE + t + PDF;

  /* مثلث قياسي: الزاوية القائمة عند A0، ضلع رأسي A0B0 وضلع أفقي A0C0، والوتر B0C0 */
  const A0 = [46, 132], B0 = [46, 34], C0 = [168, 132];

  const rotP = (p, c, deg) => {
    const a = deg * Math.PI / 180, s = Math.sin(a), co = Math.cos(a);
    const x = p[0] - c[0], y = p[1] - c[1];
    return [c[0] + x * co - y * s, c[1] + x * s + y * co];
  };
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
  const len = v => Math.hypot(v[0], v[1]);
  const unit = v => { const l = len(v) || 1; return [v[0] / l, v[1] / l]; };
  const add = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k];

  /* أسماء الرؤوس: right = الرأس اللي فيه الزاوية القائمة */
  const LAB = { A: 'أ', B: 'ب', C: 'ج' };
  const PERM = {
    A: { A: 'a', B: 'b', C: 'c' },
    B: { B: 'a', A: 'b', C: 'c' },
    C: { C: 'a', A: 'b', B: 'c' }
  };

  /* o: {mini, rot, right, sides:{ab,ac,bc}, names, hl:'hyp'|'leg'|'legA'|'legB', alt, showV} */
  function tri(o) {
    o = o || {};
    const mini = !!o.mini;
    const W = mini ? 150 : 210, H = mini ? 150 : 180;
    const right = o.right || 'A';
    const perm = PERM[right] || PERM.A;
    /* ترتيب النقاط حسب الأسماء */
    const bySlot = { a: A0, b: B0, c: C0 };
    const P = {};
    Object.keys(perm).forEach(nm => { P[nm] = bySlot[perm[nm]]; });

    const rot = o.rot || 0;
    const cen = [(A0[0] + B0[0] + C0[0]) / 3, (A0[1] + B0[1] + C0[1]) / 3];
    Object.keys(P).forEach(k => { P[k] = rotP(P[k], cen, rot); });

    /* توسيط داخل الإطار */
    const xs = Object.keys(P).map(k => P[k][0]), ys = Object.keys(P).map(k => P[k][1]);
    const pad = mini ? 26 : 30;
    const bw = Math.max.apply(null, xs) - Math.min.apply(null, xs);
    const bh = Math.max.apply(null, ys) - Math.min.apply(null, ys);
    const sc = Math.min((W - pad * 2) / bw, (H - pad * 2) / bh);
    const ox = (W - bw * sc) / 2 - Math.min.apply(null, xs) * sc;
    const oy = (H - bh * sc) / 2 - Math.min.apply(null, ys) * sc;
    Object.keys(P).forEach(k => { P[k] = [P[k][0] * sc + ox, P[k][1] * sc + oy]; });

    const RC = P[right];
    const others = Object.keys(P).filter(k => k !== right);
    const legEnds = { [others[0]]: P[others[0]], [others[1]]: P[others[1]] };
    const hypA = P[others[0]], hypB = P[others[1]];
    const cenP = [(P.A[0] + P.B[0] + P.C[0]) / 3, (P.A[1] + P.B[1] + P.C[1]) / 3];

    const cls = mini ? 'l610m' : 'l610';
    const b = [];

    /* الأضلاع: الضلعان القائمان والوتر */
    const sideCls = (which) => {
      const hl = o.hl;
      if (!hl) return 'sh';
      if (hl === 'hyp' && which === 'hyp') return 'hl';
      if (hl === 'leg' && which !== 'hyp') return 'hl';
      if (hl === 'legA' && which === 'legA') return 'hl';
      if (hl === 'legB' && which === 'legB') return 'hl';
      return 'sh';
    };
    const seg = (p, q, c) => '<line class="' + c + '" x1="' + f(p[0]) + '" y1="' + f(p[1]) + '" x2="' + f(q[0]) + '" y2="' + f(q[1]) + '" stroke-linecap="round"/>';

    b.push(seg(RC, legEnds[others[0]], sideCls('legA')));
    b.push(seg(RC, legEnds[others[1]], sideCls('legB')));
    b.push(seg(hypA, hypB, sideCls('hyp')));

    /* علامة المربع الصغير عند الزاوية القائمة */
    const u = unit(sub(legEnds[others[0]], RC)), v = unit(sub(legEnds[others[1]], RC));
    const m = mini ? 10 : 14;
    const p1 = add(RC, u, m), p2 = [RC[0] + u[0] * m + v[0] * m, RC[1] + u[1] * m + v[1] * m], p3 = add(RC, v, m);
    if (!o.noMark) b.push('<path class="sq" d="M' + f(p1[0]) + ' ' + f(p1[1]) + ' L' + f(p2[0]) + ' ' + f(p2[1]) + ' L' + f(p3[0]) + ' ' + f(p3[1]) + '"/>');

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
      const d = unit(sub(md, cenP));
      const q2 = add(md, d, mini ? 7 : 15);
      b.push('<text class="' + cls + '" x="' + f(q2[0]) + '" y="' + f(q2[1] + (mini ? 6 : 5)) + '" text-anchor="middle">' + rt(t) + '</text>');
    };
    if (S.ab) put(P.A, P.B, S.ab);
    if (S.ac) put(P.A, P.C, S.ac);
    if (S.bc) put(P.B, P.C, S.bc);

    return '<svg class="s610s' + (mini ? ' mini' : '') + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (o.alt || 'مثلث قائم الزاوية') + '">' + b.join('') + '</svg>';
  }

  const G = {
    tri: tri,
    /* مثلث قائم عند A مع الوتر موضّح */
    hyp: o => tri(Object.assign({ hl: 'hyp' }, o || {})),
    /* مثلث فيه طول الوتر */
    withHyp: o => tri(Object.assign({ hl: 'hyp', sides: (o || {}).sides || {} }, o || {})),
    mini: o => tri(Object.assign({ mini: true }, o || {})),
    /* الأربع اتجاهات للزاوية القائمة */
    kinds: () => [tri({ right: 'A', rot: 0 }), tri({ right: 'B', rot: 90 }), tri({ right: 'C', rot: 180 }), tri({ right: 'A', rot: 270 })]
  };

  /* ---------- كروت الملخص البينك ---------- */
  const BOW = '<svg class="bow610" viewBox="0 0 44 30" aria-hidden="true">' +
    '<g fill="#EE5C93" stroke="#B0355F" stroke-width="1.7" stroke-linejoin="round">' +
    '<path d="M22 15C17.6 7.4 8.6 3.4 4.6 7.8 .6 12.2 5.4 20.6 13.2 19.7 17.6 19.2 20.6 17.4 22 15z"/>' +
    '<path d="M22 15c4.4-7.6 13.4-11.6 17.4-7.2 4 4.4-.8 12.8-8.6 11.9C26.4 19.2 23.4 17.4 22 15z"/>' +
    '</g>' +
    '<circle cx="22" cy="15.3" r="3.5" fill="#C33F6D" stroke="#9E2C52" stroke-width="1.2"/>' +
    '<ellipse cx="16.2" cy="10.4" rx="1.7" ry="1.2" fill="#fff" opacity=".95" transform="rotate(-28 16.2 10.4)"/></svg>';

  const css = document.createElement('style');
  css.textContent = `.s610s{display:block;margin:8px auto;width:100%;max-width:340px;height:auto;overflow:visible}
.s610s.mini{max-width:120px}
.s610s .sh{fill:none;stroke:var(--deep);stroke-width:2.6}
.s610s .hl{fill:none;stroke:#C2417A;stroke-width:4.6}
.s610s .sq{fill:none;stroke:var(--deep);stroke-width:2.2;stroke-linejoin:miter}
.s610s .l610{font-family:'Cairo',Tahoma,sans-serif;font-weight:700;font-size:19px;fill:#3F3F3F}
.s610s .l610m{font-family:'Cairo',Tahoma,sans-serif;font-weight:700;font-size:18px;fill:#2B2B2B}
.s610s .l610m.a{font-weight:800}
.s610s .l610m.h{font-size:11px;font-weight:800}
.s610box{border:2px dashed var(--p);border-radius:18px;padding:10px 6px;margin:10px 0;background:#fff}
.s610h{font-family:'Marhey',Tahoma,sans-serif;font-size:1.05rem;font-weight:700;color:var(--deep);margin:20px 2px 10px}
.s610cards{display:flex;flex-direction:column;gap:12px;min-width:0}
.s610c{position:relative;background:#FFB3D1;border:1px solid rgba(0,0,0,.10);border-radius:18px;padding:14px}
.s610c .row{display:flex;align-items:center;gap:10px;direction:rtl}
.s610c .fig{width:150px;height:150px;flex:0 0 150px}
.s610c .fig svg{display:block;width:100%;height:100%}
.s610c .body{flex:1;min-width:0;overflow:hidden}
.s610c .nm{font-family:'Marhey',Tahoma,sans-serif;font-size:18px;font-weight:800;color:#111;margin:0 0 8px;padding:0 0 6px 32px;border-bottom:1px solid rgba(0,0,0,.16);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s610c .ln{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:5px;font-size:14px;color:#2B2B2B;font-weight:600;margin:0 0 6px;line-height:1.85}
.s610c .ln .v{white-space:normal;overflow-wrap:anywhere}
.s610c .ln:last-child{margin-bottom:0}
.s610c .k{font-size:12px;color:#6E6E6E;font-weight:700;white-space:nowrap}
.s610c .bow610{position:absolute;top:9px;left:11px;width:28px;height:19px}
.sk610 .rule{background:#fff;border:2px dashed var(--a);border-radius:16px;padding:8px 14px;margin:10px 0;font-weight:700;color:#2B2B2B;line-height:1.85}
.sk610 .ex{direction:rtl;unicode-bidi:isolate}`;
  document.head.appendChild(css);

  const line = (k, v) => '<p class="ln">' + (k ? '<span class="k">' + k + '</span><span class="eq">=</span>' : '') +
    '<span class="v">' + FR.fmt('{{' + v + '}}') + '</span></p>';
  const txt = t => '<p class="ln"><span class="v">' + FR.fmt(t) + '</span></p>';
  const card = (ic, name, lines) => '<section class="s610c">' + BOW +
    '<div class="row">' + (ic ? '<div class="fig">' + ic + '</div>' : '') +
    '<div class="body"><div class="nm">' + FR.fmt(name) + '</div>' + lines + '</div></div></section>';

  window.S610G = G;
  window.S610K = { BOW: BOW, card: card, line: line, txt: txt };
})();
  
