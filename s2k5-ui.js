/* 🌸 أدوات مهارة تبسيط المقادير الجبرية (بتعتمد على s2k4-ui.js و s2k2-ui.js و s2k1-ui.js و s1k3-ui.js)
   المقدار بين {{ }} زي ما اتعودتي: {{2(3س+4)+س}} {{5س-(2س+3)}} {{3س+2ص+5س}} — الأس ^ بعد الحرف.
   مولّدات SG.mk / SG.ex بتفك الأقواس وتجمّع المتشابهة وتحسب الإجابة والخطوات لوحدها، فمفيش خطأ رياضي.
   نوع سؤال جديد: simp (اكتبي الناتج بأبسط صورة: من غير أقواس ومن غير حدود متشابهة). أدوات: gather و signs. */
(function () {
  const { fmt } = FR, parse = TS.parse, same = VS.same, ts = DM.ts, joinT = DM.joinT, dg = n => '{{' + n + '}}', ORD = 'سصع';
  const norm = s => String(s).replace(/\s+/g, '').replace(/[−–]/g, '-');
  const toT = p => ({ c: p.coef, v: p.vars.map(x => [x[0], x[1]]) });
  const mul = (a, b) => { const m = {}; a.v.concat(b.v).forEach(x => m[x[0]] = (m[x[0]] || 0) + x[1]); return { c: a.c * b.c, v: Object.keys(m).sort((x, y) => ORD.indexOf(x) - ORD.indexOf(y)).map(k => [k, m[k]]) }; };
  const key = t => t.v.map(x => x[0] + (x[1] > 1 ? '^' + x[1] : '')).join('');
  const neg = t => ({ c: -t.c, v: t.v });
  /* تحليل المقدار لقائمة حدود (مع فك الأقواس). mode: خطأ مقصود في فك القوس (للمشتتات) */
  function terms(e, mode) {
    e = norm(e); const out = [], rb = /([+-]?)([^()+-]*)\(([^()]*)\)/y, rp = /[+-]?[^()+-]+/y; let i = 0;
    while (i < e.length) {
      rb.lastIndex = i; let m = rb.exec(e);
      if (m) {
        const f = toT(parse((m[1] === '-' ? '-' : '') + (m[2] || '1')));
        (m[3].match(/[+-]?[^+-]+/g) || []).forEach((x, k) => { const t = toT(parse(x)); out.push(mode === 'first' && k ? t : mode === 'fsign' && k && f.c < 0 ? mul({ c: -f.c, v: f.v }, t) : mul(f, t)); });
        i = rb.lastIndex; continue;
      }
      rp.lastIndex = i; m = rp.exec(e); if (!m) throw new Error('مقدار غير مفهوم: ' + e); out.push(toT(parse(m[0]))); i = rp.lastIndex;
    }
    return out;
  }
  const hasBr = e => /\(/.test(e);
  function groups(tt) {
    const g = [], idx = {}; tt.forEach(t => { const k = key(t); if (idx[k] === undefined) { idx[k] = g.length; g.push({ k, items: [], v: t.v }); } g[idx[k]].items.push(t); });
    g.forEach(x => x.sum = x.items.reduce((s, t) => s + t.c, 0));
    return g.filter(x => x.k !== '').concat(g.filter(x => x.k === ''));
  }
  const fromG = g => { const r = g.filter(x => x.sum !== 0).map(x => ({ c: x.sum, v: x.v })); return r.length ? joinT(r) : '0'; };
  const simp = (e, mode) => fromG(groups(terms(e, mode)));
  const ok = e => { const s = simp(e); if (!same(e, s)) throw new Error('تبسيط خطأ: ' + e); return s; };
  const numStr = (arr) => arr.map((c, i) => i === 0 ? String(c) : c < 0 ? ' - ' + (-c) : ' + ' + c).join('');
  const dispTerm = t => dg(ts(t));

  /* ---------- الأخطاء الشائعة (للمشتتات واكتشاف الخطأ) ---------- */
  const ERRTXT = { unlike: 'جمعت حدودًا مش متشابهة', sign: 'غلط في إشارة أو في جمع المعاملات', first: 'غلط في فك القوس (ما ضربتش في كل الحدود)', fsign: 'غلط في إشارات فك القوس السالب', drop: 'نسيت حدًا من المقدار', arith: 'غلط في جمع أو طرح المعاملات', abs: 'تجاهلت الإشارات السالبة وجمعت المعاملات كلها' };
  const E = {
    unlike(e) { const g = groups(terms(e)); if (g.length < 2) throw new Error('E'); const all = terms(e).reduce((s, t) => s + t.c, 0); return joinT([{ c: all, v: g[0].v }]); },
    abs(e) { const g = groups(terms(e)); if (!g.some(x => x.items.length > 1 && x.items.some(t => t.c < 0))) throw new Error('E'); return fromG(g.map(x => Object.assign({}, x, { sum: x.items.length > 1 ? x.items.reduce((s, t) => s + Math.abs(t.c), 0) : x.sum }))); },
    sign(e) { const g = groups(terms(e)), j = g.findIndex(x => x.items.length > 1 && x.sum !== 0); if (j < 0) throw new Error('E'); return fromG(g.map((x, i) => i === j ? Object.assign({}, x, { sum: -x.sum }) : x)); },
    arith(e) { const g = groups(terms(e)), j = g.findIndex(x => x.items.length > 1); if (j < 0) throw new Error('E'); return fromG(g.map((x, i) => i === j ? Object.assign({}, x, { sum: x.sum + (x.sum > 1 ? -1 : 1) }) : x)); },
    drop(e) { const g = groups(terms(e)), j = g.findIndex(x => x.items.length === 1); if (j < 0 || g.length < 2) throw new Error('E'); return fromG(g.filter((x, i) => i !== j)); },
    first(e) { if (!hasBr(e)) throw new Error('E'); return simp(e, 'first'); },
    fsign(e) { if (!hasBr(e)) throw new Error('E'); return simp(e, 'fsign'); }
  };
  function wrongs(e) { const o = ok(e), out = []; ['first', 'fsign', 'unlike', 'sign', 'abs', 'drop', 'arith'].forEach(k => { try { const s = E[k](e); if (!same(s, o) && !out.some(x => x[1] === s) && !/^0$/.test(s)) out.push([k, s]); } catch (er) { } }); return out; }
  const wrg = e => { const w = wrongs(e); if (w.length < 3) throw new Error('مشتتات قليلة: ' + e); return w; };

  /* ---------- الشرح خطوة بخطوة ---------- */
  function steps(e) {
    const tt = terms(e), g = groups(tt), s = [];
    if (hasBr(e)) s.push('أول خطوة: نفك الأقواس بخاصية التوزيع، ونراعي الإشارات (السالب قبل القوس بيغيّر إشارة كل الحدود جواه): ' + dg(joinT(tt)) + '.');
    else s.push('مفيش أقواس، فأول خطوة إننا نحدد الحدود المتشابهة (اللي لها نفس الجزء الحرفي).');
    const many = g.filter(x => x.items.length > 1), one = g.filter(x => x.items.length === 1);
    s.push('نحدد الحدود المتشابهة' + (hasBr(e) ? ' بعد فك الأقواس' : '') + ': ' + many.map(x => (x.k === '' ? 'الحدود الثابتة ' : 'الحدود اللي جزؤها الحرفي ' + dg(x.k) + ': ') + x.items.map(t => dg(ts(t))).join(' و')).join('، ') + (one.length ? '. أما ' + one.map(x => dg(ts(x.items[0]))).join(' و') + ' فملهومش شبيه، فبيفضلوا زي ما هم.' : '.'));
    many.forEach(x => {
      const cs = x.items.map(t => t.c);
      s.push('نجمع معاملات ' + (x.k === '' ? 'الحدود الثابتة' : 'الحدود ' + dg(x.k)) + ' بإشاراتها: ' + dg(numStr(cs) + ' = ' + x.sum) + (x.sum === 0 ? '، والنتيجة صفر فالحد بيختفي.' : x.k === '' ? '.' : '، ونحتفظ بالجزء الحرفي ' + dg(x.k) + ' زي ما هو: ' + dg(ts({ c: x.sum, v: x.v })) + '.'));
    });
    s.push('نكتب الحدود اللي طلعت بأبسط صورة: ' + dg(fromG(g)) + '.');
    return s;
  }
  const why = e => steps(e).join(' ');

  /* ---------- نوع سؤال: اكتبي الناتج بأبسط صورة ---------- */
  FR.TY.simp = Object.assign({}, FR.TY.expr, {
    tag: 'بسّطي',
    build: () => FR.TY.expr.build().replace('placeholder="اكتبي التعبير"', 'placeholder="اكتبي الناتج بأبسط صورة"'),
    check: (q, a) => { const w = String(a).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[×]/g, ''); let g; try { g = groups(terms(w)); } catch (er) { return { r: false }; } return { r: !/[()]/.test(w) && g.every(x => x.items.length === 1 && (x.items[0].c !== 0 || g.length === 1)) && same(w, q.a) }; }
  });

  /* ---------- مولّدات الأسئلة ---------- */
  const T1 = ['بسّطي المقدار: ', 'اكتبي أبسط صورة للمقدار: ', 'جمّعي الحدود المتشابهة وبسّطي: '];
  const NM = ['الأول', 'الثاني', 'الثالث', 'الرابع'];
  const mk = {
    simp(e, v) { const a = ok(e); return { type: 'simp', t: T1[(v || 0) % 3] + '{{' + e + '}}', a, w: why(e), h: hasBr(e) ? 'فكي الأقواس الأول، وبعدين جمّعي الحدود المتشابهة بإشاراتها.' : 'جمّعي الحدود اللي نفس جزئها الحرفي، واجمعي معاملاتها بإشاراتها.' }; },
    choose(e, v) {
      const o = ok(e), w = wrg(e), pos = (v || 0) % 4, opts = w.slice(0, 3).map(x => x[1]); opts.splice(pos, 0, o);
      return { type: 'mcq', t: ['أبسط صورة للمقدار {{' + e + '}} هي:', 'بعد التبسيط، {{' + e + '}} تساوي:', 'اختاري الناتج الصحيح لتبسيط {{' + e + '}}:'][(v || 0) % 3], o: opts.map(s => '{{' + s + '}}'), c: pos, w: why(e), h: 'بسّطي بنفسك وقارني الناتج بالاختيارات.' };
    },
    tf(e, kind) {
      const o = ok(e), s = kind ? E[kind](e) : o; if (kind && same(s, o)) throw new Error('tf مطابق ' + e);
      return { type: 'tf', t: '{{' + e + ' = ' + s + '}}', c: !kind, w: kind ? 'غلط ❌: الصح ' + dg(o) + '. الخطأ هنا: ' + ERRTXT[kind] + '. ' + why(e) : 'صح ✅: ' + why(e), h: 'بسّطي المقدار بنفسك وقارني.' };
    },
    err(e, kind) {
      const o = ok(e), s = kind ? E[kind](e) : o; if (kind && same(s, o)) throw new Error('err مطابق ' + e);
      const c = !kind ? 0 : kind === 'unlike' ? 1 : kind === 'first' || kind === 'fsign' || kind === 'drop' ? 3 : 2;
      return { type: 'mcq', t: 'طالبة بسّطت {{' + e + '}} وكتبت {{' + s + '}}. الحل ده:', o: ['صح ✅', 'غلط: جمعت حدودًا مش متشابهة', 'غلط: في الإشارات أو في جمع المعاملات', 'غلط: في فك الأقواس أو نسيت حدًا'], c, w: (kind ? 'الحل غلط، والمشكلة: ' + ERRTXT[kind] + '. ' : 'الحل صح ✅. ') + 'الناتج الصحيح ' + dg(o) + '. ' + why(e), h: 'بسّطي المقدار بنفسك الأول وقارني بالحل المكتوب.' };
    },
    like(e, k) {
      const tt = terms(e), t0 = tt[k || 0], rest = tt.filter((_, i) => i !== (k || 0)), a = rest.map((t, i) => key(t) === key(t0) ? i : -1).filter(i => i >= 0); if (!a.length || a.length === rest.length) throw new Error('like ' + e);
      return { type: 'pick', t: 'في {{' + e + '}}، اختاري كل الحدود المتشابهة مع {{' + ts(t0) + '}}:', o: rest.map(t => '{{' + ts(t) + '}}'), a, w: 'الحدود المتشابهة مع ' + dg(ts(t0)) + ' هي اللي جزؤها الحرفي ' + (key(t0) ? dg(key(t0)) : 'من غير حروف (حدود ثابتة)') + ': ' + a.map(i => dg(ts(rest[i]))).join(' و') + '.', h: 'قارني الجزء الحرفي (الحروف وأسسها) من غير المعامل.' };
    },
    nTerms(e) { const n = groups(terms(e)).filter(x => x.sum !== 0).length; return { type: 'val', t: 'كم حدًا في أبسط صورة للمقدار {{' + e + '}}؟', a: n, w: 'أبسط صورة ' + dg(ok(e)) + ' وفيها ' + dg(n) + ' حدود. ' + why(e), h: 'بسّطي الأول وعدّي الحدود.' }; },
    coefOf(e, k) {
      const r = groups(terms(e)).filter(x => x.sum !== 0)[k]; if (!r) throw new Error('coefOf');
      return { type: 'val', t: 'ما معامل الحد ' + NM[k] + ' في أبسط صورة للمقدار {{' + e + '}}؟ (بإشارته)', a: r.sum, w: 'أبسط صورة ' + dg(ok(e)) + '، والحد ' + dg(ts({ c: r.sum, v: r.v })) + ' معامله ' + dg(r.sum) + '. ' + why(e), h: 'بسّطي المقدار الأول.' };
    },
    next(e, v) {
      const br = hasBr(e), pos = (v || 0) % 4, o = br ? ['نفك الأقواس بالتوزيع أولًا', 'نجمع الحدود المتشابهة وبنسيب الأقواس زي ما هي', 'نجمع كل المعاملات مع بعض', 'نضرب الحدود في بعض'] : ['نجمع أو نطرح معاملات الحدود المتشابهة بس', 'نجمع معاملات كل الحدود حتى لو الحروف مختلفة', 'نضرب المعاملات في بعض', 'نمسح الحد الثابت'];
      const op = o.slice(1); op.splice(pos, 0, o[0]);
      return { type: 'mcq', t: 'إيه أول خطوة صح لتبسيط {{' + e + '}}؟', o: op, c: pos, w: (br ? 'لو فيه أقواس، نفكها الأول بالتوزيع وبعدين نجمع المتشابه. ' : 'نجمع أو نطرح معاملات الحدود المتشابهة بس. ') + why(e), h: 'افتكري ترتيب الخطوات.' };
    },
    after(e, v) {
      const tt = terms(e), o = ['نجمّع الحدود المتشابهة ونكتب الناتج بأبسط صورة', 'نرجّع الأقواس تاني', 'نضرب كل الحدود في بعض', 'نمسح الحدود الثابتة'], pos = (v || 0) % 4, op = o.slice(1); op.splice(pos, 0, o[0]);
      return { type: 'mcq', t: 'فكّينا الأقواس في {{' + e + '}} وطلع {{' + joinT(tt) + '}}. إيه الخطوة الصح اللي بعد كده؟', o: op, c: pos, w: 'بعد فك الأقواس نجمّع الحدود المتشابهة بإشاراتها: ' + why(e), h: 'بعد الفك بنجمّع المتشابه.' };
    },
    expand(e, v) {
      const o = joinT(terms(e)), ws = []; ['first', 'fsign'].forEach(m => { const s = joinT(terms(e, m)); if (!same(s, o) && !ws.includes(s)) ws.push(s); });
      const pos = (v || 0) % 3, op = ws.slice(0, 2); if (op.length < 2) throw new Error('expand ' + e); op.splice(pos, 0, o);
      return { type: 'mcq', t: 'ناتج فك الأقواس في {{' + e + '}} (قبل جمع الحدود المتشابهة) هو:', o: op.map(s => '{{' + s + '}}'), c: pos, w: 'نفك كل قوس بالتوزيع بإشاراته ' + dg(o) + ' وبعدين نجمّع المتشابه ' + dg(ok(e)) + '. ' + why(e), h: 'ضربي في كل حد جوه القوس بإشارته.' };
    },
    match(t, es) { return { type: 'match', t, pairs: es.map(e => ['{{' + e + '}}', '{{' + ok(e) + '}}']), w: es.map(e => dg(e + ' = ' + ok(e))).join(' ، ') + '.', h: 'بسّطي كل مقدار لوحده.' }; }
  };
  const ex = { simp(e, title) { const a = ok(e); return { t: title || 'بسّطي المقدار: {{' + e + '}}', ans: dg(a), warn: hasBr(e) ? 'انتبهي: بنفك الأقواس الأول، وبعدين نجمّع الحدود المتشابهة بس.' : 'تلميح: بنجمع الحدود المتشابهة بس، وغير المتشابهة بتفضل زي ما هي.', steps: steps(e) }; } };

  /* ---------- أدوات ---------- */
  const COL = ['#2b6cb0', '#c05621', '#2f855a', '#805ad5', '#b83280'];
  const mkw = sec => { const w = document.createElement('div'); w.className = 'wd'; sec.appendChild(w); return w; };
  function gather(sec, [exprs]) {
    const w = mkw(sec), ph = exprs.map(() => 0);
    const draw = () => {
      w.innerHTML = '<b>🎨 جمّعي الحدود المتشابهة (كل لون = جزء حرفي)</b>' + exprs.map((e, i) => {
        const tt = terms(e), g = groups(tt), gi = t => g.findIndex(x => x.k === key(t)), chip = t => `<span class="gch" style="--c:${COL[gi(t) % COL.length]}">${VS.F(ts(t))}</span>`;
        const p = ph[i];
        const body = p === 0 ? tt.map(chip).join(' ') : p === 1 ? g.map(x => '<span class="gg">' + x.items.map(chip).join(' ') + '</span>').join(' ') : g.map(x => `<span class="gg" style="--c:${COL[g.indexOf(x) % COL.length]}">${x.items.length > 1 ? VS.F(numStr(x.items.map(t => t.c))) + ' = ' + VS.F(String(x.sum)) + ' ← ' : ''}${x.sum === 0 ? '٠' : VS.F(ts({ c: x.sum, v: x.v }))}</span>`).join(' ');
        return `<div class="cnt"><div class="vg"><b>${VS.F(e)}</b></div><div class="vg">${body}</div><div class="chain" aria-live="polite">${p === 3 ? '✅ ' + VS.F(ok(e)) : p === 0 ? (hasBr(e) ? 'بعد فك الأقواس، اضغطي «الخطوة التالية»' : 'اضغطي «الخطوة التالية»') : p === 1 ? 'الحدود المتشابهة اتجمّعت جنب بعض' : 'جمعنا المعاملات بإشاراتها'}</div><div class="vg"><button class="btn sm2" data-gx="${i}" ${p >= 3 ? 'disabled' : ''}>${p >= 3 ? 'كده خلصنا ✅' : 'الخطوة التالية ⬇️'}</button><button class="sm" data-gr="${i}">إعادة</button></div></div>`;
      }).join('');
      w.querySelectorAll('[data-gx]').forEach(b => b.onclick = () => { const i = +b.dataset.gx; ph[i] = ph[i] === 2 ? 3 : ph[i] + 1; draw(); });
      w.querySelectorAll('[data-gr]').forEach(b => b.onclick = () => { ph[+b.dataset.gr] = 0; draw(); });
    };
    draw();
  }
  function signs(sec, [exprs]) {
    const w = mkw(sec), sh = exprs.map(() => false);
    const draw = () => {
      w.innerHTML = '<b>🎯 الإشارة قبل الحد جزء منه (أخضر = معامل موجب، وردي = معامل سالب)</b>' + exprs.map((e, i) => {
        const tt = terms(e), s = tt.reduce((a, t) => a + t.c, 0);
        return `<div class="cnt"><div class="vg"><b>${VS.F(e)}</b></div><div class="vg">${tt.map(t => `<span class="gch" style="--c:${t.c < 0 ? '#c53030' : '#2f855a'}">${VS.F(ts(t))}</span>`).join(' ')}</div><div class="chain" aria-live="polite">${sh[i] ? 'المعاملات: ' + VS.F(tt.map(t => t.c).join(' , ')) + '<br>المجموع: ' + VS.F(numStr(tt.map(t => t.c)) + ' = ' + s) + '<br>✅ ' + VS.F(ok(e)) : 'اضغطي «اجمعي المعاملات»'}</div><div class="vg"><button class="btn sm2" data-sg="${i}" ${sh[i] ? 'disabled' : ''}>اجمعي المعاملات</button></div></div>`;
      }).join('');
      w.querySelectorAll('[data-sg]').forEach(b => b.onclick = () => { sh[+b.dataset.sg] = true; draw(); });
    };
    draw();
  }
  const css = document.createElement('style');
  css.textContent = `.gch{display:inline-block;background:#fff;border:2px solid var(--c,#999);color:var(--c,#555);border-radius:12px;padding:0 10px;font-weight:800;margin:2px}.gg{display:inline-flex;gap:4px;align-items:center;flex-wrap:wrap;border:2px dashed var(--c,#d8b4cf);border-radius:14px;padding:3px 8px;margin:3px;background:#fff7fa}`;
  document.head.appendChild(css);
  window.SG = { mk, ex, terms, groups, simp: ok, wrongs, steps, gather, signs, E };
})();
                                                                                                   
