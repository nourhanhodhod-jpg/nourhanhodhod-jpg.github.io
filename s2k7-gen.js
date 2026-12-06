/* 🌸 مولّدات أسئلة وأمثلة مهارة المتطابقات الشهيرة (بتعتمد على s2k7-ui.js)
   IG.mk = دوال الأسئلة، IG.ex = دوال الأمثلة المحلولة. الإجابات والتفسير بيتحسبوا لوحدهم من المقدار. */
(function () {
  const ts = DM.ts, joinT = DM.joinT, { parse, ps, padd, classify, explain, NAMES, dg, why, whyF, stepsExp, stepsFac, stepsCombo } = IG;
  /* ---------- مولّدات الأسئلة ---------- */
  const wrongsE = I => {
    const A2 = parse(I.A2), B2 = parse(I.B2), M = parse(I.mid), r = [], add = (k, p) => { const s = ps(p); if (s !== I.exp && !r.some(x => x[1] === s)) r.push([k, s]); };
    if (I.kind === 'd') { add('sumsq', padd(A2, B2)); add('sqm', padd(padd(A2, M, -1), B2)); add('sqp', padd(padd(A2, M), B2)); add('half', padd(A2, B2, -1)); return r.filter(x => x[1] !== I.exp); }
    const sg = I.kind === 'p' ? 1 : -1; add('mid', padd(A2, B2)); add('two', padd(padd(A2, parse('(' + I.As + ')(' + I.Bs + ')'), sg), B2)); add('midsign', padd(padd(A2, M, -sg), B2)); add('lastsign', padd(padd(A2, M, sg), B2, -1)); add('confuse', padd(A2, B2, -1));
    return r;
  };
  const ERRI = ['صح ✅', 'غلط: في الحد الأوسط (نسيته أو نسيت ٢)', 'غلط: في إشارة الحد الأوسط أو الأخير', 'غلط: خلطت بين المتطابقات'];
  const ERRK = { mid: [1, 'نسيت الحد الأوسط ٢أب (الخطأ الشائع: ' + '(أ+ب)^2 = أ^2 + ب^2' + ')'], two: [1, 'نسيت الضرب في ٢ في الحد الأوسط'], midsign: [2, 'إشارة الحد الأوسط غلط'], lastsign: [2, 'الحد الأخير ب² دايمًا موجب'], confuse: [3, 'خلطت مع الفرق بين مربعين'], sumsq: [3, 'نسيت إن الحد الأوسط بيختفي هنا بس (ده لضرب المترافقين) وجمعت المربعين'], sqm: [3, 'خلطت مع مربع الفرق'], sqp: [3, 'خلطت مع مربع المجموع'], half: [3, 'الإشارة بين المربعين لازم تكون طرح (أ² − ب²)'] };
  const T1 = ['فُكّي الأقواس بالمتطابقة: ', 'اكتبي الناتج بعد فك الأقواس: ', 'استخدمي المتطابقة المناسبة لفك: '];
  const mk = {
    exp(I, v) { return { type: 'exp3', t: T1[(v || 0) % 3] + dg(I.sq), e: I.sq, a: I.exp, w: why(I), h: 'حددي المتطابقة (' + NAMES[I.kind] + ') وطبّقيها: أ² ' + (I.kind === 'p' ? '+ ٢أب + ب²' : I.kind === 'm' ? '− ٢أب + ب²' : '− ب²') + '.' }; },
    expE(e, parts, h) { const a = ps(parse(e)); return { type: 'exp3', t: 'فُكّي بالمتطابقة وبسّطي: ' + dg(e), e, a, w: stepsCombo(parts).join(' '), h: h || 'فكي كل جزء بالمتطابقة الأول، وبعدين جمّعي الحدود المتشابهة.' }; },
    fac(I, v) { const fl = I.fs; return { type: 'idf', t: ['حلّلي بالمتطابقة: ', 'اكتبي التحليل (حاصل ضرب العوامل) للمقدار: '][(v || 0) % 2] + dg(I.exp), e: I.exp, a: I.sq, f: fl, w: whyF(I), h: 'افحصي: هل الحدود مربعات كاملة؟ وإيه الحد الأوسط؟ اكتبي التحليل زي ما اتعودتي: ' + (I.kind === 'd' ? '(أ−ب)(أ+ب)' : '(أ±ب)^٢') + '.' }; },
    chooseE(I, v) {
      const w = wrongsE(I); if (w.length < 3) throw new Error('مشتتات قليلة'); const pos = (v || 0) % 4, o = w.slice(0, 3).map(x => x[1]); o.splice(pos, 0, I.exp);
      return { type: 'mcq', t: ['ناتج فك ' + dg(I.sq) + ' هو:', 'اختاري الناتج الصحيح لـ ' + dg(I.sq) + ':'][(v || 0) % 2], o: o.map(dg), c: pos, w: why(I), h: 'طبّقي المتطابقة خطوة بخطوة وقارني.' };
    },
    chooseF(I, v) {
      const k = I.kind, A = I.As, B = I.Bs, o = k === 'd' ? [I.sq, '(' + A + '-' + B + ')^2', '(' + A + '+' + B + ')^2'] : [I.sq, k === 'p' ? '(' + A + '-' + B + ')^2' : '(' + A + '+' + B + ')^2', '(' + A + '-' + B + ')(' + A + '+' + B + ')'], pos = (v || 0) % 4, op = o.slice(1).map(dg); op.splice(pos, 0, dg(o[0]));
      if (k !== 'd') op.splice(3, 0); const txt = op.slice(); let t = 'حلّلي ' + dg(I.exp) + ' باختيار الصورة الصحيحة:';
      return { type: 'mcq', t, o: op, c: pos, w: whyF(I), h: 'افحصي الحدود: مربعات كاملة؟ وإيه الإشارة والحد الأوسط؟' };
    },
    kind(I) { const names = [NAMES.p, NAMES.m, NAMES.d, NAMES.n], c = { p: 0, m: 1, d: 2 }[I.kind]; return { type: 'mcq', t: 'أنهي متطابقة مناسبة لفك ' + dg(I.sq) + '؟', o: names, c, w: 'الشكل ' + dg(I.sq) + ': ' + (I.kind === 'd' ? 'نفس الحدين بإشارتين مختلفتين ← فرق بين مربعين.' : 'قوس مرفوع لـ ٢ وبينهم ' + (I.kind === 'p' ? 'جمع ← مربع مجموع حدين.' : 'طرح ← مربع الفرق بين حدين.')), h: 'بصّي على الإشارة داخل القوس وعلى عدد الأقواس.' }; },
    cls(e) { const k = classify(e), names = [NAMES.p, NAMES.m, NAMES.d, NAMES.n]; return { type: 'mcq', t: 'نوع المقدار ' + dg(e) + ' هو:', o: names, c: { p: 0, m: 1, d: 2, n: 3 }[k], w: explain(e), h: 'افحصي: هل الحدود مربعات كاملة؟ وهل الحد الأوسط ضعف حاصل ضرب جذريهما؟' }; },
    tf(I, kind) {
      const w = wrongsE(I).find(x => x[0] === kind); if (kind && !w) throw new Error('tf ' + kind + I.sq); const s = kind ? w[1] : I.exp;
      return { type: 'tf', t: dg(I.sq + ' = ' + s), c: !kind, w: kind ? 'غلط ❌: ' + ERRK[kind][1] + '. الصح ' + dg(I.exp) + '. ' + why(I) : 'صح ✅: ' + why(I), h: 'طبّقي المتطابقة بنفسك وقارني.' };
    },
    err(I, kind) {
      const w = kind ? wrongsE(I).find(x => x[0] === kind) : null; if (kind && !w) throw new Error('err ' + kind + I.sq); const s = kind ? w[1] : I.exp;
      return { type: 'mcq', t: 'طالبة فكّت ' + dg(I.sq) + ' وكتبت ' + dg(s) + '. الحل ده:', o: ERRI, c: kind ? ERRK[kind][0] : 0, w: (kind ? 'الحل غلط، والمشكلة: ' + ERRK[kind][1] + '. ' : 'الحل صح ✅. ') + 'الناتج الصحيح ' + dg(I.exp) + '. ' + why(I), h: 'فكّي بنفسك وقارني بحل الطالبة.' };
    },
    fill(I, pos) {
      const parts = { p: [I.A2, '+', I.mid, '+', I.B2], m: [I.A2, '-', I.mid, '+', I.B2] }[I.kind]; if (!parts) throw new Error('fill d'); const i = [0, 2, 4][pos || 1], ans = parts[i], stm = parts.slice(); stm[i] = '؟';
      return { type: 'expr', t: 'أكملي الناقص: ' + dg(I.sq + ' = ' + stm.join(' ')), a: ans, w: 'الحد الناقص هو ' + dg(ans) + '. ' + why(I), h: 'أ² و ٢أب و ب²: أي واحد ناقص؟' };
    },
    mid(I) { const sg = I.kind === 'm' ? '-' : ''; return { type: 'expr', t: 'ما الحد الأوسط في ناتج فك ' + dg(I.sq) + '؟ (بإشارته)', a: sg + I.mid, w: 'الحد الأوسط ' + (I.kind === 'm' ? 'سالب: ' : '') + dg('2×(' + I.As + ')×(' + I.Bs + ')') + ' = ' + dg(sg + I.mid) + '. ' + why(I), h: 'ضعف حاصل ضرب الحدين.' }; },
    sub(I) { return { type: 'expr', t: 'أكملي التحليل: ' + dg(I.exp + ' = (' + I.As + ' + ؟)^2'), a: I.Bs, w: 'الحد الأخير ' + dg(I.B2) + ' = ' + dg('(' + I.Bs + ')^2') + '، فالحد الناقص ' + dg(I.Bs) + '. ' + whyF(I), h: 'جذر الحد الأخير.' }; },
    match(t, items, w) { return { type: 'match', t, pairs: items, w: w || 'نطبّق المتطابقة على كل مقدار.', h: 'حددي نوع كل مقدار الأول.' }; }
  };
  const exs = {
    exp(I) { return { t: 'فُكّي بالمتطابقة: ' + dg(I.sq), ans: dg(I.sq + ' = ' + I.exp), warn: I.kind === 'p' ? 'انتبهي: (أ+ب)² مش بتساوي أ²+ب²، لازم الحد الأوسط ٢أب.' : I.kind === 'm' ? 'انتبهي: الحد الأوسط سالب والحد الأخير موجب.' : 'تحقّقي: لما نضرب العاملين الحد الأوسط بيختفي.', steps: stepsExp(I) }; },
    fac(I) { return { t: 'حلّلي بالمتطابقة: ' + dg(I.exp), ans: dg(I.exp + ' = ' + I.sq), warn: I.kind === 'd' ? 'تأكدي إن الحدين مربعان كاملان والإشارة بينهم طرح.' : 'تأكدي إن الحد الأوسط يساوي ٢أب بالظبط قبل ما تقولي إنه مربع كامل.', steps: stepsFac(I) }; },
    combo(parts) { const e = parts.map((p, i) => (i ? (p[0] < 0 ? '-' : '+') : '') + (typeof p[1] === 'string' ? p[1] : p[1].sq)).join(''), a = ps(parse(e)); return { t: 'فُكّي وبسّطي: ' + dg(e), ans: dg(e + ' = ' + a), warn: 'فكي كل جزء بالمتطابقة الأول، وبعدين جمّعي المتشابه.', steps: stepsCombo(parts) }; }
  };
  const comboE = parts => parts.map((p, i) => (i ? (p[0] < 0 ? '-' : '+') : '') + (typeof p[1] === 'string' ? p[1] : p[1].sq)).join('');
  IG.mk = mk; IG.ex = exs; IG.comboE = comboE;
})();
      
