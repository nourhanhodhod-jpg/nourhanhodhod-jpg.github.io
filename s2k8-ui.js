/* 🌸 أدوات مهارة «العمليات على كثيرات الحدود» (s2k8)
   جبر كثيرات الحدود جوّاه: parse/ps/padd/psub/pmul/pdiv + خطوات الحل + مولّدات الأسئلة والأمثلة.
   كل الإجابات والخطوات بتتحسب من المقدار نفسه، فمفيش خطأ رياضي.
   الكتابة بين {{ }} زي باقي المهارات: {{3س(2س+4)}} {{(س+2)(س+3)}} {{(6س^2+9س)÷3س}} */
(function () {
  const ORD = 'سصع', AR = '٠١٢٣٤٥٦٧٨٩', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const norm = s => String(s).replace(/[٠-٩]/g, d => AR.indexOf(d)).replace(/\s+/g, '')
    .replace(/[−–]/g, '-').replace(/[×·*]/g, '*').replace(/÷/g, '/')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => '^' + SUP.indexOf(c));
  const dg = n => '{{' + n + '}}';

  /* ---------- كثيرات الحدود: {مفتاح الحد: معامل} ---------- */
  const keyOf = m => ORD.split('').filter(c => m[c]).map(c => c + m[c]).join('');
  const mkMono = () => ({ س: 0, ص: 0, ع: 0 });
  const splitKey = k => { const m = mkMono(); k.replace(/([سصع])(\d+)/g, (x, a, b) => { m[a] = +b; }); return m; };
  function padd(p, q, sg) { const r = Object.assign({}, p); for (const k in q) { r[k] = (r[k] || 0) + (sg || 1) * q[k]; if (!r[k]) delete r[k]; } return r; }
  const psub = (p, q) => padd(p, q, -1);
  function pmul(p, q) {
    const r = {};
    for (const a in p) for (const b in q) {
      const m = splitKey(a), n = splitKey(b);
      ORD.split('').forEach(c => { m[c] += n[c]; });
      const k = keyOf(m);
      r[k] = (r[k] || 0) + p[a] * q[b];
      if (!r[k]) delete r[k];
    }
    return r;
  }
  function ppow(p, n) { let r = { '': 1 }; for (let i = 0; i < n; i++) r = pmul(r, p); return r; }
  function pdiv(p, q) {
    const ks = Object.keys(q);
    if (ks.length !== 1) throw new Error('المقسوم عليه لازم يكون وحيدة حد');
    const k = ks[0], d = splitKey(k), c = q[k];
    if (!c) throw new Error('القسمة على صفر');
    const r = {};
    for (const a in p) {
      const m = splitKey(a), out = mkMono();
      for (const ch of ORD) { const e = m[ch] - d[ch]; if (e < 0) throw new Error('الناتج مش كثير حدود'); out[ch] = e; }
      const kk = keyOf(out);
      r[kk] = p[a] / c;
      if (!r[kk]) delete r[kk];
    }
    return r;
  }
  function parse(str) {
    const s = norm(str); let i = 0;
    const pk = () => s[i];
    function expr() {
      let sg = 1;
      if (pk() === '-') { sg = -1; i++; } else if (pk() === '+') i++;
      let r = term();
      if (sg < 0) r = pmul(r, { '': -1 });
      while (pk() === '+' || pk() === '-') { const o = s[i++]; r = padd(r, term(), o === '-' ? -1 : 1); }
      return r;
    }
    function term() {
      let r = factor();
      while (i < s.length) {
        const c = pk();
        if (c === '*' || c === '/') { i++; const q = factor(); r = c === '*' ? pmul(r, q) : pdiv(r, q); }
        else if (/[0-9(]/.test(c) || ORD.indexOf(c) >= 0) r = pmul(r, factor());
        else break;
      }
      return r;
    }
    function factor() {
      const c = pk(); let b;
      if (c === '(') { i++; b = expr(); if (pk() !== ')') throw new Error('قوس مفتوح'); i++; }
      else if (c === '-') { i++; return pmul(factor(), { '': -1 }); }
      else if (/[0-9]/.test(c || '')) { let n = ''; while (/[0-9]/.test(pk() || '')) n += s[i++]; b = { '': +n }; }
      else if (ORD.indexOf(c || '') >= 0) { b = {}; b[c + '1'] = 1; i++; }
      else throw new Error('رمز غير مفهوم: ' + c);
      if (pk() === '^') { i++; let n = ''; while (/[0-9]/.test(pk() || '')) n += s[i++]; b = ppow(b, +n || 1); }
      return b;
    }
    const r = expr();
    if (i < s.length) throw new Error('زيادة في المقدار: ' + s.slice(i));
    return r;
  }

  /* ---------- العرض ---------- */
  const sup = n => String(n).split('').map(d => SUP[+d]).join('');
  const degOf = k => { const m = splitKey(k); return m.س + m.ص + m.ع; };
  const pt = p => Object.keys(p).map(k => ({ k, c: p[k], m: splitKey(k), deg: degOf(k) }))
    .sort((a, b) => b.deg - a.deg || b.m.س - a.m.س || b.m.ص - a.m.ص || b.m.ع - a.m.ع);
  const tstr = t => {
    const vars = ORD.split('').filter(c => t.m[c]).map(c => c + (t.m[c] > 1 ? sup(t.m[c]) : '')).join('');
    const c = Math.abs(t.c);
    if (!vars) return String(c);
    return (c === 1 ? '' : String(c)) + vars;
  };
  function ps(p) {
    const ts = pt(p);
    if (!ts.length) return '0';
    return ts.map((t, i) => (i === 0 ? (t.c < 0 ? '−' : '') + tstr(t) : (t.c < 0 ? ' − ' : ' + ') + tstr(t))).join('');
  }
  const pretty = x => String(x).replace(/\^(\d+)/g, (m, d) => sup(+d));
  const pdeg = p => { const ts = pt(p); return ts.length ? ts[0].deg : 0; };
  const pn = p => pt(p).length;
  const peq = (a, b) => { const x = Object.keys(a), y = Object.keys(b); return x.length === y.length && x.every(k => a[k] === b[k]); };
  const same = (a, b) => { try { return peq(parse(a), parse(b)); } catch (e) { return false; } };

  /* ---------- خطوات الحل ---------- */
  const termS = t => (t.c < 0 ? '−' : '') + tstr({ c: Math.abs(t.c), m: t.m });
  const plusS = t => (t.c < 0 ? ' − ' : ' + ') + tstr({ c: Math.abs(t.c), m: t.m });
  const joinP = list => list.map((s, i) => (i ? ' + ' : '') + s).join('').replace(/\+ −/g, '− ');
  const raw = (A, B, sg) => {
    const ta = pt(parse(A)), tb = pt(parse(B));
    return ta.map((t, i) => (i ? plusS(t) : termS(t))).join('') + tb.map(t => plusS({ c: (sg || 1) * t.c, m: t.m })).join('');
  };
  const groupsOf = list => {
    const g = {};
    list.forEach(t => { (g[t.k] = g[t.k] || []).push(t); });
    return Object.keys(g).filter(k => g[k].length > 1).map(k => '(' + g[k].map((t, i) => (i ? plusS(t) : termS(t))).join('') + ')');
  };
  function stAdd(A, B, sg) {
    sg = sg || 1;
    const r = sg < 0 ? psub(parse(A), parse(B)) : padd(parse(A), parse(B));
    const all = pt(parse(A)).concat(pt(parse(B)).map(t => ({ k: t.k, c: sg * t.c, m: t.m, deg: t.deg })));
    const gs = groupsOf(all);
    const s = [];
    s.push(sg < 0
      ? 'نغيّر إشارة كل حد في القوس المطروح، فتصبح: ' + dg(raw(A, B, -1)) + '.'
      : 'إشارة الجمع لا تغيّر إشارات الحدود، فنزيل الأقواس: ' + dg(raw(A, B, 1)) + '.');
    s.push(gs.length ? 'نجمع الحدود المتشابهة: ' + dg(joinP(gs)) + '.' : 'لا توجد حدود متشابهة نجمعها، فالناتج كما هو.');
    s.push('الناتج في أبسط صورة: ' + dg(ps(r)) + '.');
    return s;
  }
  function stMM(M, P) {
    const m = parse(M), p = parse(P), ts = pt(p), ms = ps(m);
    const wrap = t => '(' + termS(t) + ')';
    const s = [];
    s.push('نوزّع ' + dg(ms) + ' على كل حد داخل القوس: ' + dg(ts.map((t, i) => (i ? ' + ' : '') + '(' + ms + ')' + wrap(t)).join('')) + '.');
    s.push('نضرب المعاملات ونضرب المتغيرات بجمع الأسس: ' + ts.map(t => dg('(' + ms + ') × ' + wrap(t) + ' = ' + ps(pmul(m, parse(termS(t)))))).join(' ، ') + '.');
    s.push('الناتج: ' + dg(ps(pmul(m, p))) + '.');
    return s;
  }
  function stMP(A, B) {
    const a = parse(A), b = parse(B), ta = pt(a), tb = pt(b);
    const dist = ta.map((x, i) => (i ? (x.c < 0 ? ' − ' : ' + ') : (x.c < 0 ? '−' : '')) + tstr({ c: Math.abs(x.c), m: x.m }) + '(' + ps(b) + ')').join('');
    const all = [];
    ta.forEach(x => tb.forEach(y => { const m = mkMono(); ORD.split('').forEach(c => { m[c] = x.m[c] + y.m[c]; }); all.push({ k: keyOf(m), c: x.c * y.c, m, deg: degOf(keyOf(m)) }); }));
    const pre = all.map((t, i) => (i ? plusS(t) : termS(t))).join('');
    const r = pmul(a, b), gs = groupsOf(all);
    const s = [];
    s.push('نوزّع كل حد في القوس الأول على كل حدود القوس الثاني: ' + dg(dist) + '.');
    s.push('حاصل الضرب قبل التبسيط: ' + dg(pre) + '.');
    if (gs.length) s.push('نجمع الحدود المتشابهة: ' + dg(joinP(gs)) + '.');
    s.push('الناتج: ' + dg(ps(r)) + '.');
    return s;
  }
  function stDiv(P, M) {
    const p = parse(P), m = parse(M), ts = pt(p), d = pt(m)[0];
    if (ts.some(t => ORD.split('').some(c => t.m[c] < d.m[c]))) throw new Error('القسمة لا تعطي كثير حدود');
    const s = [];
    s.push('نقسم كل حد على ' + dg(ps(m)) + ' على حدة: ' + dg(ts.map((t, i) => (i ? (t.c < 0 ? ' − ' : ' + ') : (t.c < 0 ? '−' : '')) + tstr({ c: Math.abs(t.c), m: t.m }) + ' ÷ ' + ps(m)).join('')) + '.');
    s.push('نقسم المعاملات ونطرح أسس المتغيرات: ' + ts.map(t => dg(tstr(t) + ' ÷ ' + ps(m) + ' = ' + ps(pdiv(parse(tstr(t)), m)))).join(' ، ') + '.');
    s.push('الناتج: ' + dg(ps(pdiv(p, m))) + '، بشرط ' + dg(ORD.split('').filter(c => d.m[c]).map(c => c + ' ≠ 0').join(' و ')) + '.');
    return s;
  }
  const st = { add: stAdd, sub: (A, B) => stAdd(A, B, -1), mm: stMM, mp: stMP, div: stDiv };

  /* ---------- مشتتات (أخطاء شائعة) ---------- */
  function pert(p) {
    const ts = pt(p), out = [];
    const add = q => { if (!peq(q, p) && !out.some(x => peq(x, q))) out.push(q); };
    const from = list => list.reduce((a, t) => padd(a, { [keyOf(t.m)]: t.c }), {});
    if (ts.length) {
      add(from(ts.map((t, i) => i === 0 ? { c: -t.c, m: t.m } : t)));
      add(from(ts.map((t, i) => i === ts.length - 1 ? { c: t.c + 2, m: t.m } : t)));
      if (ts.length > 1) add(from(ts.slice(0, -1)));
      add(padd(p, { [keyOf(ts[0].m)]: ts[0].c * 2 }));
      add(padd(p, { [keyOf(ts[ts.length - 1].m)]: ts[ts.length - 1].c - 4 }));
    }
    return out.map(ps).slice(0, 3);
  }
  const shuf = (arr, seed) => { let h = 7; for (const ch of String(seed)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- مولّدات الأسئلة ---------- */
  const HINT = {
    add: 'اجمعي الحدود المتشابهة بس: نفس المتغير ونفس الأس.',
    sub: 'غيّري إشارة كل حد في القوس المطروح قبل الجمع.',
    mm: 'وزّعي وحيدة الحد على كل حد في القوس.',
    mp: 'اضربي كل حد في الأول في كل حد في الثاني، وبعدين جمّعي المتشابه.',
    div: 'اقسمي كل حد على وحيدة الحد، واطرحي الأسس.'
  };
  const calc = (A, B, op) => op === 'mm' ? pmul(parse(A), parse(B)) : op === 'mp' ? pmul(parse(A), parse(B))
    : op === 'sub' ? psub(parse(A), parse(B)) : padd(parse(A), parse(B));
  const exprOf = (A, B, op) => { const a = pretty(A), b = pretty(B); return op === 'mm' ? dg(a + '(' + b + ')') : op === 'mp' ? dg('(' + a + ')(' + b + ')')
    : op === 'div' ? dg('(' + a + ') ÷ ' + b)
      : dg('(' + a + ') ' + (op === 'sub' ? '−' : '+') + ' (' + b + ')'); };
  const mk = {
    add(A, B, v) { return { type: 'poly', t: ['اجمعي: ', 'أوجدي الناتج في أبسط صورة: ', 'بسّطي بالجمع: '][(v || 0) % 3] + exprOf(A, B, 'add'), a: ps(calc(A, B, 'add')), w: stAdd(A, B, 1).join(' '), h: HINT.add }; },
    sub(A, B, v) { return { type: 'poly', t: ['اطرحي: ', 'أوجدي الناتج في أبسط صورة: ', 'بسّطي بالطرح: '][(v || 0) % 3] + exprOf(A, B, 'sub'), a: ps(calc(A, B, 'sub')), w: stAdd(A, B, -1).join(' '), h: HINT.sub }; },
    mm(M, P, v) { return { type: 'poly', t: ['اضربي: ', 'أوجدي الناتج: ', 'بسّطي: '][(v || 0) % 3] + exprOf(M, P, 'mm'), a: ps(calc(M, P, 'mm')), w: stMM(M, P).join(' '), h: HINT.mm }; },
    mp(A, B, v) { return { type: 'poly', t: ['اضربي: ', 'أوجدي الناتج في أبسط صورة: ', 'بسّطي: '][(v || 0) % 3] + exprOf(A, B, 'mp'), a: ps(calc(A, B, 'mp')), w: stMP(A, B).join(' '), h: HINT.mp }; },
    div(P, M, v) { return { type: 'poly', t: ['اقسمي: ', 'أوجدي الناتج: ', 'بسّطي بالقسمة: '][(v || 0) % 3] + exprOf(P, M, 'div'), a: ps(pdiv(parse(P), parse(M))), w: stDiv(P, M).join(' '), h: HINT.div }; },
    choose(A, B, op, v) {
      const good = ps(calc(A, B, op));
      const w = op === 'mm' ? stMM(A, B) : op === 'mp' ? stMP(A, B) : stAdd(A, B, op === 'sub' ? -1 : 1);
      const opts = shuf([good].concat(pert(calc(A, B, op))), A + B + op + (v || 0)).slice(0, 4);
      const c = opts.indexOf(good);
      return { type: 'mcq', t: ['اختاري الناتج الصحيح لـ ', 'ناتج تبسيط '][(v || 0) % 2] + exprOf(A, B, op) + ':', o: opts.map(dg), c, w: w.join(' '), h: HINT[op] || HINT.add };
    },
    tf(A, B, op, kind) {
      const right = calc(A, B, op), w = op === 'mm' ? stMM(A, B) : op === 'mp' ? stMP(A, B) : stAdd(A, B, op === 'sub' ? -1 : 1);
      const claim = kind ? pert(right)[0] : ps(right);
      return { type: 'tf', t: exprOf(A, B, op).replace(/^\{\{|\}\}$/g, '').replace(/^/, '{{') + ' = ' + claim + '}}', c: !kind, w: (kind ? 'غلط ❌: الناتج الصح ' + dg(ps(right)) + '. ' : 'صح ✅: ') + w.join(' '), h: 'احسبي بنفسك وقارني.' };
    },
    fill(A, B, op, pos) {
      const r = calc(A, B, op), ts = pt(r), i = Math.min(pos == null ? 1 : pos, ts.length - 1);
      const shown = ts.map((t, j) => (j === i ? '؟' : tstr({ c: t.c, m: t.m }))).join(' + ').replace(/\+ -/g, '− ');
      const w = op === 'mm' ? stMM(A, B) : op === 'mp' ? stMP(A, B) : stAdd(A, B, op === 'sub' ? -1 : 1);
      return { type: 'poly', t: 'أكملي الحد الناقص: ' + exprOf(A, B, op).replace(/\}\}$/, ' = ' + shown + '}}'), a: tstr(ts[i]), w: 'الحد الناقص هو ' + dg(tstr(ts[i])) + '. ' + w.join(' '), h: 'احسبي الناتج كامل، وبعدين شوفي الحد الناقص.' };
    },
    err(A, B, op) {
      const good = calc(A, B, op), steps = (st[op] || st.add)(A, B), bad = pert(good)[0];
      let lines, at, why;
      if (op === 'sub') {
        const un = ps(padd(parse(A), parse(B)));
        lines = [steps[0], 'نجمع الحدود المتشابهة: ' + dg(un) + '.', 'الناتج: ' + dg(un) + '.'];
        at = 1; why = 'الإشارات في القوس الثاني ما اتغيرتش. الصح إننا نغيّر إشارة كل حد فيه، فيطلع ' + dg(ps(good)) + '.';
      } else if (op === 'div') {
        const dv = pt(parse(A)), first = pdiv({ [keyOf(dv[0].m)]: dv[0].c }, parse(B));
        const rest = dv.slice(1).reduce((a, t) => padd(a, { [keyOf(t.m)]: t.c }), {});
        const wrongP = ps(padd(first, rest));
        lines = [steps[0], 'نقسم الحد الأول بس: ' + dg(wrongP) + '.', 'الناتج: ' + dg(wrongP) + '.'];
        at = 1; why = 'قسمنا الحد الأول بس ونسينا باقي الحدود. الصح إن كل حد يتقسم على ' + dg(ps(parse(B))) + '، فيطلع ' + dg(ps(good)) + '.';
      } else if (op === 'mm') {
        const dropped = ps(pt(good).slice(0, -1).reduce((a, t) => padd(a, { [keyOf(t.m)]: t.c }), {}));
        lines = [steps[0], 'نضرب ونبسّط: ' + dg(dropped) + '.', 'الناتج: ' + dg(dropped) + '.'];
        at = 1; why = 'ضربنا في أول حدود القوس بس ونسينا الحد الأخير. الناتج الصح ' + dg(ps(good)) + '.';
      } else {
        lines = [steps[0], steps[1], 'الناتج: ' + dg(bad) + '.'];
        at = 2; why = 'الناتج النهائي غلط. الصح ' + dg(ps(good)) + '.';
      }
      return {
        type: 'mcq', t: 'طالبة حلّت ' + exprOf(A, B, op) + '. في أي خطوة الخطأ؟',
        o: lines.map((l, i) => 'خطوة ' + ['الأولى', 'الثانية', 'الثالثة'][i] + ': ' + l), c: at,
        w: 'الخطوة ' + ['الأولى', 'الثانية', 'الثالثة'][at] + ' فيها الخطأ. ' + why + ' ' + steps.join(' '),
        h: 'راجعي كل خطوة لوحدها: هل الإشارات صح؟ هل كل الحدود اتضربت؟'
      };
    },
    deg(e, v) { const p = parse(e); return { type: 'num', t: ['ما درجة كثيرة الحدود ', 'درجة المقدار '][(v || 0) % 2] + dg(e) + '؟', a: pdeg(p), w: 'درجة الحد = مجموع أسس متغيراته، ودرجة كثيرة الحدود = أكبر درجة بين حدودها: ' + pt(p).map(t => dg(tstr(t)) + ' درجته ' + dg(t.deg)).join(' ، ') + '.', h: 'شوفي أعلى أس في الحدود.' }; },
    cnt(e, v) { const p = parse(e), ts = pt(p); return { type: 'num', t: ['كم عدد حدود ', 'عدد الحدود في '][(v || 0) % 2] + dg(e) + '؟', a: ts.length, w: 'الحدود: ' + ts.map(t => dg(tstr(t))).join(' ، ') + '، فعددها ' + dg(ts.length) + '.', h: 'الحدود بيفصل بينها + أو −.' }; },
    mix(e, w, v) { return { type: 'poly', t: ['بسّطي: ', 'أوجدي الناتج في أبسط صورة: '][(v || 0) % 2] + dg(pretty(e)), a: ps(parse(e)), w: w, h: 'ابدئي بالضرب أو القسمة، وبعدين اجمعي واطرحي، وفي الآخر جمّعي الحدود المتشابهة.' }; },
    valid(e) { return { type: 'tf', t: 'المقدار ' + dg(e) + ' كثير حدود.', c: true, w: 'أسس المتغيرات فيه أعداد صحيحة غير سالبة، فهو كثير حدود' + (pn(parse(e)) > 1 ? '، وفيه ' + dg(pn(parse(e))) + ' حدود.' : '، وهو حد جبري واحد.'), h: 'الشروط: مفيش متغير في المقام، ومفيش جذر للمتغير، والأس عدد صحيح غير سالب.' }; }
  };

  /* ---------- مولّدات الأمثلة ---------- */
  const ex = {
    add(A, B) { return { t: 'اجمعي ' + exprOf(A, B, 'add'), ans: dg('(' + pretty(A) + ') + (' + pretty(B) + ') = ' + ps(calc(A, B, 'add'))), steps: stAdd(A, B, 1), warn: 'لو الحدود مش متشابهة متجمعهاش: ' + dg('3س + 2س^2') + ' مش حدين متشابهين.' }; },
    sub(A, B) { return { t: 'اطرحي ' + exprOf(A, B, 'sub'), ans: dg('(' + pretty(A) + ') − (' + pretty(B) + ') = ' + ps(calc(A, B, 'sub'))), steps: stAdd(A, B, -1), warn: 'غيّري إشارة كل حدود القوس الثاني، مش الأول بس.' }; },
    mm(M, P) { return { t: 'اضربي ' + exprOf(M, P, 'mm'), ans: dg(pretty(M) + '(' + pretty(P) + ') = ' + ps(calc(M, P, 'mm'))), steps: stMM(M, P), warn: 'عدد حدود الناتج = عدد حدود القوس. لو ناقص حد يبقى فيه حد ما اتضربش.' }; },
    mp(A, B) { return { t: 'اضربي ' + exprOf(A, B, 'mp'), ans: dg('(' + pretty(A) + ')(' + pretty(B) + ') = ' + ps(calc(A, B, 'mp'))), steps: stMP(A, B), warn: 'اضربي كل حد في كل حد، وبعدين جمّعي المتشابه.' }; },
    mix(e, steps, warn) { return { t: 'بسّطي ' + dg(pretty(e)), ans: dg(pretty(e) + ' = ' + ps(parse(e))), steps: steps, warn: warn || 'ابدئي بالضرب، وبعدين اطرحي، وبعدين جمّعي المتشابه.' }; },
    div(P, M) { return { t: 'اقسمي ' + exprOf(P, M, 'div'), ans: dg('(' + pretty(P) + ') ÷ ' + pretty(M) + ' = ' + ps(pdiv(parse(P), parse(M)))), steps: stDiv(P, M), warn: 'اقسمي كل حد، واطرحي الأسس، وخلي بالك إن ' + M.replace(/[0-9]/g, '') + ' ≠ ٠.' }; }
  };

  const PL = { ORD, pretty, termS, plusS, raw, groupsOf, norm, parse, ps, pt, padd, psub, pmul, pdiv, ppow, peq, same, pdeg, pn, tstr, dg, st, mk, ex, pert, shuf, keyOf, sup };
  if (typeof window !== 'undefined') window.PL = PL;
  if (typeof module !== 'undefined' && module.exports) module.exports = PL;
})();
                             
