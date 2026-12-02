/* 🌸 أدوات مهارة فك الأقواس وخاصية التوزيع (بتعتمد على s2k2-ui.js و s2k1-ui.js و s1k3-ui.js و s1k5-ui.js)
   المقدار بين {{ }} زي ما اتعودتي: {{3(س+2)}} {{-2(س-5)}} {{-(2س-5)}} {{3(س+2)+2(س-4)}} — الأس ^ بعد الحرف.
   مولّدات أسئلة وأمثلة بتفك الأقواس لوحدها وبتراجع نفسها (DM.mk / DM.ex) فمفيش خطأ رياضي.
   نوع سؤال جديد: exp2 (اكتبي المقدار بعد فك الأقواس — بيتقبل لو مفيش أقواس والقيمة صح).
   أدوات: dview (وزّعي خطوة بخطوة) و signflip (اضغطي لتغيير الإشارات). */
(function () {
  const { dig, fmt } = FR, F = VS.F, parse = TS.parse, same = VS.same;
  const dg = n => '{{' + n + '}}', ORD = 'سصع';

  /* ---------- جبر صغير: حدود وضرب ---------- */
  const toT = p => ({ c: p.coef, v: p.vars.map(x => [x[0], x[1]]) });
  const mulT = (a, b) => { const m = {}; a.v.concat(b.v).forEach(x => m[x[0]] = (m[x[0]] || 0) + x[1]); return { c: a.c * b.c, v: Object.keys(m).sort((x, y) => ORD.indexOf(x) - ORD.indexOf(y)).map(k => [k, m[k]]) }; };
  const lit = t => t.v.map(x => x[0] + (x[1] > 1 ? '^' + x[1] : '')).join('');
  const ts = t => t.v.length ? (t.c === 1 ? '' : t.c === -1 ? '-' : String(t.c)) + lit(t) : String(t.c);
  const abs = t => ({ c: Math.abs(t.c), v: t.v });
  const neg = t => ({ c: -t.c, v: t.v });
  const join = (arr, sp) => arr.map((s, i) => i === 0 ? s : (s[0] === '-' ? (sp ? ' - ' : '-') + s.slice(1) : (sp ? ' + ' : '+') + s)).join('');
  const joinT = arr => join(arr.map(ts), true);
  const norm = s => String(s).replace(/\s+/g, '').replace(/[−–]/g, '-');
  const splitInner = s => (norm(s).match(/[+-]?[^+-]+/g) || []).map(x => toT(parse(x)));

  /* ---------- تحليل المقدار إلى (عامل خارجي × قوس) ---------- */
  function pieces(e) {
    e = norm(e); const out = []; const re = /([+-]?)([^()+-]*)\(([^()]*)\)/y; let i = 0;
    while (i < e.length) {
      re.lastIndex = i; const m = re.exec(e); if (!m) throw new Error('مقدار غير مفهوم: ' + e);
      const f = toT(parse((m[1] === '-' ? '-' : '') + (m[2] || '1')));
      out.push({ f, plain: m[2] === '', inner: splitInner(m[3]), raw: m[0] }); i = re.lastIndex;
    }
    return out;
  }
  const prod = (f, t) => mulT(f, t);
  const fullTerms = e => pieces(e).flatMap(p => p.inner.map(t => prod(p.f, t)));
  const expand = e => joinT(fullTerms(e));

  /* ---------- أنواع الأخطاء الشائعة (للمشتتات واكتشاف الخطأ) ---------- */
  const E = {
    first: e => joinT(pieces(e).flatMap(p => p.inner.map((t, i) => i === 0 ? prod(p.f, t) : t))),
    sign: e => joinT(pieces(e).flatMap(p => p.inner.map((t, i, a) => { const r = prod(p.f, t); return i === a.length - 1 ? neg(r) : r; }))),
    cons: e => joinT(pieces(e).flatMap(p => p.inner.map(t => t.v.length ? prod(p.f, t) : t))),
    fsign: e => joinT(pieces(e).flatMap(p => p.inner.map((t, i) => i === 0 || p.f.c > 0 ? prod(p.f, t) : prod(abs(p.f), t)))),
    fsign0: e => joinT(pieces(e).flatMap(p => p.inner.map((t, i) => i === 0 ? neg(prod(p.f, t)) : prod(p.f, t)))),
    flipall: e => joinT(pieces(e).flatMap(p => p.inner.map(t => neg(prod(p.f, t))))),
    noneg: e => joinT(pieces(e).flatMap(p => p.inner.map(t => prod(abs(p.f), t))))
  };
  const ERRTXT = { first: 'ما ضربتش العامل الخارجي في كل الحدود جوه القوس', sign: 'غلط في إشارة أحد الحدود', fsign: 'غيّرت إشارة الحد الأول بس',flipall: 'غلط في إشارات كل الحدود', cons: 'نسيت أضرب في الحد الثابت', noneg: 'ما راعتش إشارة العامل السالب' };
  const differs = (e, s) => !same(e, s) || (norm(s) !== norm(expand(e)) && !same(s, expand(e)));
  const wrongs = e => { const ok = expand(e), out = []; ['first', 'cons', 'fsign', 'noneg', 'sign', 'fsign0', 'flipall'].forEach(k => { try { const s = E[k](e); if (!same(s, ok) && !out.some(o => o[1] === s)) out.push([k, s]); } catch (er) { } }); return out; };

  /* ---------- الشرح خطوة بخطوة ---------- */
  const pstr = (f, t, sp) => ts(f) + '×' + ts(t);
  const mulLine = p => {
    const f = p.f;
    if (f.c > 0 && !p.plain) return p.inner.map((t, i) => { const s = (t.c < 0 ? (i === 0 ? '-' : ' - ') : (i === 0 ? '' : ' + ')); return s + ts(f) + '×' + ts(abs(t)); }).join('');
    return p.inner.map((t, i) => (i ? ' + ' : '') + '(' + ts(f) + ')×' + (t.c < 0 ? '(' + ts(t) + ')' : ts(t))).join('');
  };
  const signRule = p => {
    const f = p.f, rs = []; p.inner.forEach(t => { const a = f.c < 0 ? 'سالب' : 'موجب', b = t.c < 0 ? 'سالب' : 'موجب', r = (f.c < 0) !== (t.c < 0) ? 'سالب' : 'موجب'; const s = a + ' × ' + b + ' = ' + r; if (!rs.includes(s)) rs.push(s); });
    return rs.join(' ، ');
  };
  const factorTxt = p => p.plain ? (p.f.c < 0 ? 'علامة السالب (−) قبل القوس' : 'علامة الموجب (+) قبل القوس') : 'العامل الخارجي ' + dg(ts(p.f));
  function stepsOne(p, e) {
    const inner = joinT(p.inner), s = [];
    if (p.plain) {
      if (p.f.c > 0) { s.push('قبل القوس علامة موجب (+)، يعني نشيل القوس ونسيب إشارات الحدود جوه زي ما هي.'); s.push('القوس بيبقى: ' + dg(inner) + '، فبعد إزالته: ' + dg(joinT(p.inner)) + '.'); }
      else { s.push('قبل القوس علامة سالب (−)، ودي معناها ضرب كل حد جوه القوس في ' + dg('-1') + '، يعني نغيّر إشارة كل الحدود (مش الحد الأول بس).'); s.push('نكتب كل حد في ' + dg('-1') + ': ' + dg(mulLine(p)) + '.'); s.push('بعد الضرب: ' + dg(joinT(p.inner.map(t => neg(t)))) + '.'); }
      return s;
    }
    s.push('العامل الخارجي ' + dg(ts(p.f)) + ' والقوس فيه ' + dg(inner) + '.');
    s.push('نوزّع: نضرب العامل الخارجي في كل حد جوه القوس: ' + dg(mulLine(p)) + '.');
    if (p.f.c < 0) s.push('نراعي الإشارات: ' + signRule(p) + '.');
    s.push('بعد الضرب: ' + dg(joinT(p.inner.map(t => prod(p.f, t)))) + '.');
    return s;
  }
  function steps(e) {
    const ps = pieces(e), res = fullTerms(e), s = [];
    if (ps.length === 1) { stepsOne(ps[0], e).forEach(x => s.push(x)); return s; }
    s.push('في المقدار ' + (ps.length === 2 ? 'قوسين' : ps.length + ' أقواس') + '، نفك كل قوس لوحده بالترتيب، وبعدين نكتب النواتج ورا بعض.');
    ps.forEach((p, i) => { s.push('القوس ' + ['الأول', 'الثاني', 'الثالث', 'الرابع'][i] + ': ' + dg((i && p.f.c > 0 ? '+' : '') + p.raw.replace(/^\+/, '')) + ' — ' + stepsOne(p).join(' ')); });
    s.push('نكتب النواتج ورا بعض من غير ما نجمع الحدود المتشابهة (ده في مهارة تانية): ' + dg(joinT(res)) + '.');
    return s;
  }
  const pt = e => { const ps = pieces(e); return ps.length > 1 ? 'تبرز كل قوس لوحده' : ''; };
  const sumw = e => steps(e).join(' ');

  /* ---------- نوع سؤال: اكتبي الناتج بعد فك الأقواس ---------- */
  FR.TY.exp2 = Object.assign({}, FR.TY.expr, {
    tag: 'فكّي الأقواس',
    build: () => FR.TY.expr.build().replace('placeholder="اكتبي التعبير"', 'placeholder="اكتبي الناتج من غير أقواس"'),
    check: (q, a) => ({ r: !/[()]/.test(a) && same(a, q.a) })
  });

  /* ---------- مولّدات الأسئلة ---------- */
  const T1 = ['فُكّي الأقواس: ', 'اكتبي الناتج بعد فك الأقواس: ', 'وزّعي وفكي الأقواس في: '];
  const mk = {
    exp(e, v) {
      const a = expand(e); if (!same(e, a)) throw new Error('فك خطأ: ' + e);
      return { type: 'exp2', t: T1[(v || 0) % 3] + '{{' + e + '}}' + (pieces(e).length > 1 ? ' (من غير ما تجمعي الحدود المتشابهة).' : '.'), a, w: sumw(e), h: 'ضربي العامل الخارجي في كل حد جوه القوس، وانتبهي للإشارات. اكتبي الناتج من غير أقواس.' };
    },
    choose(e, v) {
      const ok = expand(e), w = wrongs(e); if (w.length < 3) throw new Error('مشتتات قليلة: ' + e);
      const opts = w.slice(0, 3).map(x => x[1]), pos = (v || 0) % 4; opts.splice(pos, 0, ok);
      return { type: 'mcq', t: ['أي الآتي هو ناتج فك الأقواس في {{' + e + '}}؟', 'بعد فك الأقواس، {{' + e + '}} تساوي:', 'اختاري الناتج الصحيح لفك {{' + e + '}}:'][(v || 0) % 3], o: opts.map(s => '{{' + s + '}}'), c: pos, w: sumw(e), h: 'ضربي في كل حد جوه القوس بالإشارة، وقارني الناتج بكل اختيار.' };
    },
    tf(e, kind) {
      const ok = expand(e), s = kind ? E[kind](e) : ok, t = !kind; if (!t && same(s, ok)) throw new Error('tf: الخطأ مطابق للصح ' + e + kind);
      return { type: 'tf', t: '{{' + e + ' = ' + s + '}}', c: t, w: t ? 'صح ✅: ' + sumw(e) : 'غلط ❌: الناتج الصحيح ' + dg(ok) + '. الخطأ هنا: ' + ERRTXT[kind] + '. ' + sumw(e), h: 'فكي القوس بنفسك وقارني.' };
    },
    err(e, kind) {
      const ok = expand(e), s = kind ? E[kind](e) : ok; if (kind && same(s, ok)) throw new Error('err: الخطأ مطابق ' + e + kind);
      const c = !kind ? 0 : kind === 'first' ? 1 : (kind === 'cons') ? 3 : 2;
      return { type: 'mcq', t: 'طالبة فكّت {{' + e + '}} وكتبت {{' + s + '}}. الحل ده:', o: ['صح ✅', 'غلط: ما ضربتش العامل في كل الحدود جوه القوس', 'غلط: في إشارة أحد الحدود', 'غلط: نسيت أضرب في الحد الثابت'], c, w: (kind ? 'الحل غلط، والمشكلة: ' + ERRTXT[kind] + '. ' : 'الحل صح ✅. ') + 'الناتج الصحيح ' + dg(ok) + '. ' + sumw(e), h: 'فكي القوس بنفسك الأول وقارني ناتجك بالحل المكتوب.' };
    },
    nTerms(e) {
      const n = fullTerms(e).length;
      return { type: 'val', t: 'كم حدًا في ناتج فك الأقواس {{' + e + '}} (من غير ما تجمعي)؟', a: n, w: 'الناتج ' + dg(expand(e)) + ' وعدد حدوده ' + dg(n) + ' (كل قوس بيدّي عدد حدود زي اللي جواه).', h: 'عدّي حدود كل قوس.' };
    },
    coefAt(e, k) {
      const r = fullTerms(e), t = r[k]; if (!t) throw new Error('coefAt');
      return { type: 'val', t: 'ما معامل الحد ' + ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس'][k] + ' في ناتج فك {{' + e + '}}؟ (بإشارته)', a: t.c, w: 'الناتج ' + dg(expand(e)) + '، والحد ' + dg(ts(t)) + ' معامله ' + dg(t.c) + '.', h: 'فكي الأقواس الأول وبعدين شوفي المعامل (بإشارته).' };
    },
    signOf(e, k) {
      const r = fullTerms(e), t = r[k]; if (!t) throw new Error('signOf');
      return { type: 'mcq', t: 'بعد فك الأقواس في {{' + e + '}}، إشارة الحد ' + ['الأول', 'الثاني', 'الثالث', 'الرابع'][k] + ' تبقى:', o: ['موجبة (+)', 'سالبة (−)'], c: t.c < 0 ? 1 : 0, w: 'الناتج ' + dg(expand(e)) + '، والحد ' + dg(ts(t)) + ' إشارته ' + (t.c < 0 ? 'سالبة' : 'موجبة') + '.', h: 'فكي القوس وشوفي إشارة الحد.' };
    },
    inside(e) {
      const p = pieces(e)[0], inn = p.inner.map(ts);
      return { type: 'pick', t: 'في {{' + e + '}}، اختاري كل الحدود اللي بنضرب فيها العامل الخارجي {{' + ts(p.f) + '}}:', o: inn.map(s => '{{' + s + '}}').concat(['العامل الخارجي نفسه']), a: inn.map((_, i) => i), w: 'بنضرب العامل الخارجي في كل حد جوه القوس: ' + inn.map(s => dg(s)).join(' و') + '، والعامل الخارجي نفسه مش حد جوه القوس.', h: 'العامل الخارجي لازم يوصل لكل حد جوه القوس.' };
    }
  };

  /* ---------- مولّدات الأمثلة المحلولة ---------- */
  const ex = {
    dist(e, title) {
      const a = expand(e); if (!same(e, a)) throw new Error('فك خطأ: ' + e);
      const ps = pieces(e), warn = ps.length > 1 ? 'تلميح: بنفك الأقواس بس، ومش بنجمع الحدود المتشابهة (ده في مهارة تانية).' : (ps[0].plain ? (ps[0].f.c < 0 ? 'انتبهي: السالب قبل القوس بيغيّر إشارة كل الحدود جوه القوس، مش الأول بس.' : 'تلميح: علامة + قبل القوس ما بتغيّرش الإشارات.') : (ps[0].f.c < 0 ? 'انتبهي: العامل السالب بيتضرب في كل حد، وراعي إشارات الضرب.' : 'تلميح: العامل الخارجي بيتضرب في كل حد جوه القوس، حتى الحد الثابت.'));
      return { t: title || 'فُكّي الأقواس: {{' + e + '}}', ans: dg(a), warn, steps: steps(e) };
    }
  };

  const mkw = sec => { const w = document.createElement('div'); w.className = 'wd'; sec.appendChild(w); return w; };
  const COL = ['#2b6cb0', '#2f855a', '#b7791f', '#805ad5', '#c05621', '#c53030'];

  /* ---------- أداة: وزّعي خطوة بخطوة ---------- */
  function dview(sec, [exprs]) {
    const w = mkw(sec), cur = exprs.map(() => 0);
    const draw = () => {
      w.innerHTML = '<b>➡️ وزّعي العامل الخارجي على كل حد (اضغطي «وزّعي» مرة مرة)</b>' + exprs.map((e, ei) => {
        const ps = pieces(e), all = ps.flatMap((p, pi) => p.inner.map((t, ti) => [p, t, pi, ti])), k = cur[ei], done = k >= all.length;
        const shown = all.slice(0, k).map(([p, t]) => prod(p.f, t));
        const num = all.every(([p, t]) => !t.v.length && !p.f.v.length);
        const line = all.slice(0, k).map(([p, t], i) => (i ? ' + ' : '') + '(' + ts(p.f) + ')×(' + ts(t) + ')').join('') || '…';
        const chips = all.map(([p, t, pi, ti], i) => `<span class="dxc${i === k - 1 ? ' on' : i < k ? ' dn' : ''}" style="--c:${COL[pi % COL.length]}">${F(ts(t))}</span>`).join('');
        return `<div class="cnt"><div class="vg"><b class="dxf" style="color:${COL[0]}">${F(e)}</b></div><div class="vg">${ps.map((p, pi) => `<span class="dxg" style="--c:${COL[pi % COL.length]}">${F(ts(p.f))} ⟵ ${p.inner.map((t, ti) => { const i = all.findIndex(x => x[2] === pi && x[3] === ti); return `<span class="dxc${i === k - 1 ? ' on' : i < k ? ' dn' : ''}" style="--c:${COL[pi % COL.length]}">${F(ts(t))}</span>`; }).join(' ')}</span>`).join('')}</div>
<div class="chain" aria-live="polite">${shown.length ? F(line) : 'اضغطي «وزّعي» ونشوف أول ضرب 👇'}${shown.length ? '<br>= ' + F(joinT(shown)) : ''}${done && num ? '<br>' + F('= ' + shown.reduce((s, t) => s + t.c, 0)) : ''}</div>
<div class="vg"><button class="btn sm2" data-dv="${ei}" ${done ? 'disabled' : ''}>${done ? '✅ كده وزّعنا على كل الحدود' : 'وزّعي ⬇️'}</button><button class="sm" data-rs="${ei}">إعادة</button></div></div>`;
      }).join('');
      w.querySelectorAll('[data-dv]').forEach(b => b.onclick = () => { const i = +b.dataset.dv; cur[i]++; draw(); });
      w.querySelectorAll('[data-rs]').forEach(b => b.onclick = () => { cur[+b.dataset.rs] = 0; draw(); });
    };
    draw();
  }

  /* ---------- أداة: غيّري الإشارات (القوس المسبوق بسالب) ---------- */
  function signflip(sec, [exprs]) {
    const w = mkw(sec), st = exprs.map(e => pieces(e)[0].inner.map(() => 0)), res = exprs.map(() => null);
    const draw = () => {
      w.innerHTML = '<b>🔁 اضغطي على كل حد علشان تغيّري إشارته، وبعدها اضغطي تحقّقي</b>' + exprs.map((e, ei) => {
        const p = pieces(e)[0], want = p.f.c < 0, terms = p.inner.map((t, i) => st[ei][i] ? neg(t) : t);
        return `<div class="cnt"><div class="vg"><b>${F(e)}</b></div><div class="vg">${p.inner.map((t, i) => `<button class="sm dxt${st[ei][i] ? ' on' : ''}" data-sf="${ei}" data-ti="${i}" aria-pressed="${!!st[ei][i]}">${F(ts(terms[i]))}</button>`).join('')}</div><div class="chain">= ${F(joinT(terms))}</div>
<div class="vg"><button class="btn sm2" data-ck="${ei}">تحقّقي ✔️</button></div><div class="chain" aria-live="polite">${res[ei] === null ? '' : res[ei] ? '<span class="vok">✅ برافو! الإشارة اتغيّرت للحدود كلها</span>' : '<span class="vno">❌ لسه. السالب قبل القوس بيغيّر إشارة <b>كل</b> حد جوه القوس.</span>'}</div></div>`;
      }).join('');
      w.querySelectorAll('[data-sf]').forEach(b => b.onclick = () => { const e = +b.dataset.sf, i = +b.dataset.ti; st[e][i] = st[e][i] ? 0 : 1; res[e] = null; draw(); });
      w.querySelectorAll('[data-ck]').forEach(b => b.onclick = () => { const e = +b.dataset.ck, p = pieces(exprs[e])[0], want = p.f.c < 0 ? 1 : 0; res[e] = st[e].every(x => x === want); draw(); });
    };
    draw();
  }

  const css = document.createElement('style');
  css.textContent = `.dxc{display:inline-block;background:#fff;border:2px solid var(--c,#999);color:var(--c,#555);border-radius:12px;padding:0 10px;font-weight:800;transition:transform .3s,background .3s}.dxc.dn{background:color-mix(in srgb,var(--c) 15%,#fff)}.dxc.on{transform:scale(1.2);background:color-mix(in srgb,var(--c) 28%,#fff)}.dxg{display:inline-flex;gap:6px;align-items:center;background:#fff7fa;border-radius:14px;padding:4px 10px}.dxt.on{background:#ffe7ef;border-color:var(--deep)}.dxf{font-size:1.3rem}`;
  document.head.appendChild(css);
  window.DM = { mk, ex, expand, pieces, fullTerms, E, wrongs, ts, joinT, steps, dview, signflip };
})();
    
