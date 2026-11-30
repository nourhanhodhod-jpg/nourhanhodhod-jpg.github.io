/* 🌸 أدوات مهارة الحدود المتشابهة (بتعتمد على s2k2-ui.js و s2k1-ui.js و s1k3-ui.js و s1k5-ui.js)
   الحد بين {{ }} زي مهارة الحدود الجبرية: {{3س}} {{-2س^2ص}} {{5}} — والأس ^ بعد الحرف مباشرة.
   مولّدات أسئلة وأمثلة بتحسب الإجابة والسبب لوحدها (LM.mk / LM.ex) فمفيش خطأ.
   أنواع أسئلة جديدة: grp (صنّفي الحدود لمجموعات) و like (اكتبي حدًا يشبه الحد ده) — وبتستخدم pick و mcq و tf من اللي قبلها.
   أدوات: colorpair (قارني بالألوان) و fruit (تفاح وبرتقال) و chk (اضغطي على الزوج) و grpview (مجموعات المقدار). */
(function () {
  const { dig, fmt } = FR, F = VS.F, parse = TS.parse, T = TS.T, dg = n => '{{' + n + '}}';
  const AR = '٠١٢٣٤٥٦٧٨٩';

  /* ---------- مفتاح التشابه = الجزء الحرفي مرتبًا (ترتيب المتغيرات ما بيفرقش) ---------- */
  const sv = p => p.vars.slice().sort((a, b) => a[0] < b[0] ? -1 : 1);
  const key = p => sv(p).map(v => v[0] + '^' + v[1]).join('');
  const lit = p => sv(p).map(v => v[0] + (v[1] > 1 ? '^' + v[1] : '')).join('');
  const like = (a, b) => key(a) === key(b);
  const kind = (a, b) => like(a, b) ? 'like' : (!a.vars.length || !b.vars.length) ? 'const' : sv(a).map(v => v[0]).join('') !== sv(b).map(v => v[0]).join('') ? 'var' : 'exp';
  const lt = p => p.vars.length ? dg(lit(p)) : 'مفيش (حد ثابت)';
  const reorder = (a, b) => a.lit !== b.lit && like(a, b) ? ' وترتيب كتابة المتغيرات ما بيفرقش.' : '.';
  const reason = (a, b) => {
    const k = kind(a, b);
    if (k === 'like') return (!a.vars.length ? 'الاتنين حدود ثابتة (مفيش جزء حرفي)، وكل الحدود الثابتة متشابهة.' : 'نفس الجزء الحرفي تمامًا (نفس المتغيرات ونفس الأسس)، واختلاف المعامل ما بيأثرش') + (!a.vars.length ? '' : reorder(a, b));
    if (k === 'const') return 'واحد منهم حد ثابت (مفيهوش متغير) والتاني فيه متغير، فالجزء الحرفي مختلف.';
    if (k === 'var') return 'المتغيرات مختلفة، والجزء الحرفي لازم يتطابق.';
    return 'المتغيرات نفسها لكن الأسس مختلفة، والجزء الحرفي لازم يتطابق بالأسس.';
  };
  const why = (a, b) => 'الجزء الحرفي لـ ' + dg(a.term) + ' هو ' + lt(a) + ' ولـ ' + dg(b.term) + ' هو ' + lt(b) + '. ' + reason(a, b);

  /* ---------- مولّدات الأسئلة ---------- */
  const mk = {
    sim(x, y, v) {
      const a = parse(x), b = parse(y), ok = like(a, b);
      return { type: 'mcq', t: [`هل {{${x}}} و{{${y}}} حدان متشابهان؟`, `حدّدي: الحدان {{${x}}} و{{${y}}} ...`, `{{${x}}} و{{${y}}}: متشابهان ولا لأ؟`][(v || 0) % 3], o: ['نعم، متشابهان', 'لا، غير متشابهين'], c: ok ? 0 : 1, w: why(a, b), h: 'قارني الجزء الحرفي بس (المتغيرات وأسسها) وسيبي المعامل العددي.' };
    },
    tf(x, y) {
      const a = parse(x), b = parse(y);
      return { type: 'tf', t: `الحدان {{${x}}} و{{${y}}} متشابهان.`, c: like(a, b), w: why(a, b), h: 'قارني الجزء الحرفي لكل حد.' };
    },
    why(x, y) {
      const a = parse(x), b = parse(y), k = kind(a, b); if (k === 'like') throw new Error('why: الحدان متشابهان ' + x + ' ' + y);
      return { type: 'mcq', t: `ليه {{${x}}} و{{${y}}} مش متشابهين؟`, o: ['اختلاف المتغير', 'اختلاف الأس', 'اختلاف المعامل العددي', 'واحد ثابت والتاني فيه متغير'], c: { var: 0, exp: 1, const: 3 }[k], w: why(a, b), h: 'اكتبي الجزء الحرفي لكل حد وشوفي إيه اللي بيختلف.' };
    },
    likeTo(t, pool) {
      const a = parse(t), ps = pool.map(parse), ix = ps.map((p, i) => like(a, p) ? i : -1).filter(i => i >= 0); if (!ix.length) throw new Error('likeTo: مفيش حد مشابه لـ ' + t);
      return { type: 'pick', t: `اختاري كل الحدود المتشابهة مع {{${t}}}:`, o: pool.map(s => '{{' + s + '}}'), a: ix, w: 'الجزء الحرفي لـ ' + dg(a.term) + ' هو ' + lt(a) + '. المتشابهة معاه: ' + ix.map(i => dg(ps[i].term)).join(' ، ') + '.', h: 'الحد المتشابه له نفس الجزء الحرفي بالظبط (المعامل ممكن يختلف).' };
    },
    grp(e) {
      const ts = T(e), keys = []; ts.forEach(p => { if (!keys.includes(key(p))) keys.push(key(p)); });
      const g = keys.map(k => { const p = ts.find(x => key(x) === k); return p.vars.length ? lit(p) : ''; });
      const m = ts.map(p => keys.indexOf(key(p)));
      const groups = g.map((l, j) => ts.filter((p, i) => m[i] === j));
      return { type: 'grp', t: `صنّفي حدود {{${e}}} في مجموعات متشابهة (من غير ما تجمعي):`, terms: ts.map(p => p.term), g, m, w: 'الجزء الحرفي لكل حد: ' + ts.map(p => dg(p.term) + ' ← ' + (p.vars.length ? dg(lit(p)) : 'ثابت')).join(' ، ') + '. ' + groups.map((gr, j) => gr.length > 1 ? 'المتشابهة: ' + gr.map(p => dg(p.term)).join(' و') : 'مستقل: ' + dg(gr[0].term)).join(' — ') + '.', h: 'اكتبي الجزء الحرفي لكل حد، والحدود اللي نفس جزئها الحرفي تروح مع بعض.' };
    },
    nGroups(e) {
      const ts = T(e), n = new Set(ts.map(key)).size;
      return { type: 'val', t: `كم مجموعة من الحدود المتشابهة في {{${e}}}؟ (الحد اللي مالوش شبيه بيعتبر مجموعة لوحده)`, a: n, w: 'المجموعات حسب الجزء الحرفي: ' + [...new Set(ts.map(key))].map(k => { const gr = ts.filter(p => key(p) === k); return '(' + gr.map(p => dg(p.term)).join(' ، ') + ')'; }).join(' ') + ' فعددها ' + dg(n) + '.', h: 'صنّفي الحدود حسب الجزء الحرفي وعدّي المجموعات.' };
    },
    nLike(e, t) {
      const ts = T(e), i = ts.findIndex(p => p.term === t), a = ts.filter((p, j) => j !== i && like(p, ts[i]));
      return { type: 'val', t: `كم حدًا في {{${e}}} يشبه الحد {{${t}}} (من غير ما تعدّي {{${t}}} نفسه)؟`, a: a.length, w: 'الجزء الحرفي لـ ' + dg(t) + ' هو ' + lt(ts[i]) + (a.length ? '، والمشابهة له: ' + a.map(p => dg(p.term)).join(' ، ') : '، ومفيش حد تاني يشبهه') + '.', h: 'قارني الجزء الحرفي لكل حد في المقدار بالجزء الحرفي لـ ' + t.replace(/\^2/g, '²').replace(/\^3/g, '³') + '.' };
    },
    which(es) {
      const has = e => { const ts = T(e); return new Set(ts.map(key)).size < ts.length; };
      const ix = es.map((e, i) => has(e) ? i : -1).filter(i => i >= 0); if (ix.length !== 1) throw new Error('which: لازم يبقى مقدار واحد بس فيه حدان متشابهان');
      return { type: 'mcq', t: 'أي المقادير دي فيه حدان متشابهان؟', o: es.map(s => '{{' + s + '}}'), c: ix[0], w: 'نكتب الجزء الحرفي لكل حد، والمقدار الصح هو اللي فيه جزءان حرفيان متطابقان: ' + dg(es[ix[0]]) + '.', h: 'دوّري على حدين نفس الجزء الحرفي في كل مقدار.' };
    },
    like(t) {
      const p = parse(t);
      const exm = (p.coef === 2 ? 5 : 2) + lit(p);
      return { type: 'like', t: `اكتبي حدًا متشابهًا مع {{${t}}} (بمعامل مختلف).`, a: key(p), c0: p.coef, ex: exm, w: 'أي حد جزؤه الحرفي ' + lt(p) + ' مناسب، مثلًا ' + dg((p.coef === 2 ? 5 : 2) + lit(p)) + '.', h: 'خلي نفس الحروف ونفس الأسس، وغيّري العدد قدامها.' };
    }
  };

  /* ---------- مولّدات الأمثلة المحلولة ---------- */
  const ex = {
    sim(x, y) {
      const a = parse(x), b = parse(y), ok = like(a, b), k = kind(a, b);
      const warn = ok ? (a.coef !== b.coef ? 'تلميح: اختلاف المعامل العددي لا يمنع التشابه.' : 'تلميح: التشابه بيعتمد على الجزء الحرفي بس.') : { const: 'خطأ شائع: اعتبار الحد الثابت مشابهًا لحد فيه متغير.', var: 'خطأ شائع: التشابه بين حدين بمتغيرين مختلفين.', exp: 'خطأ شائع: تجاهل الأس أثناء المقارنة.' }[k];
      const st = ['نحدد الجزء الحرفي لكل حد: ' + dg(a.term) + ' جزؤه الحرفي ' + lt(a) + '، و' + dg(b.term) + ' جزؤه الحرفي ' + lt(b) + '.', 'نقارن المتغيرات والأسس في الجزء الحرفي (ونتجاهل المعامل العددي).', ok ? 'متطابقان: ' + reason(a, b) : 'مختلفان: ' + reason(a, b)];
      return { t: `هل {{${x}}} و{{${y}}} حدان متشابهان؟`, ans: ok ? 'نعم، متشابهان ✅' : 'لا، غير متشابهين ❌', warn, steps: st };
    },
    grp(e, title) {
      const q = mk.grp(e), ts = T(e);
      const groups = q.g.map((l, j) => ts.filter((p, i) => q.m[i] === j));
      return { t: title || `استخرجي مجموعات الحدود المتشابهة من {{${e}}}.`, ans: groups.map(gr => (gr.length > 1 ? '(' + gr.map(p => dg(p.term)).join(' و') + ') متشابهة' : dg(gr[0].term) + ' مستقل')).join(' ، '), warn: 'تلميح: لا تجمعي الحدود دلوقتي، الهدف بس التصنيف.', steps: ['نكتب الجزء الحرفي لكل حد: ' + ts.map(p => dg(p.term) + ' ← ' + (p.vars.length ? dg(lit(p)) : 'ثابت')).join(' ، ') + '.', 'نجمّع الحدود اللي نفس جزئها الحرفي: ' + groups.map((gr, j) => 'مجموعة ' + (q.g[j] ? dg(q.g[j]) : 'الثوابت') + ': ' + gr.map(p => dg(p.term)).join(' ، ')).join(' — ') + '.', groups.some(gr => gr.length === 1) ? 'الحدود اللي مالهاش شبيه: ' + groups.filter(gr => gr.length === 1).map(gr => dg(gr[0].term)).join(' ، ') + ' (كل واحد مجموعة لوحده).' : 'كل الحدود لها شبيه.', 'الحدود المتشابهة هي اللي بيتجمعوا بعدين (في مهارة جاية)، دلوقتي نصنّف بس.'] };
    }
  };

  /* ---------- نوع سؤال: صنّفي الحدود في مجموعات ---------- */
  const lab = l => l ? 'مجموعة ' + F(l) : 'مجموعة الثوابت';
  FR.TY.grp = {
    tag: 'صنّفي الحدود',
    build: q => `<div class="grr">${q.terms.map((t, i) => `<div class="vcr"><span class="vt">${F(t)}</span><div class="vg">${q.g.map((l, j) => `<button class="sm" data-gi="${i}" data-gj="${j}" type="button">${lab(l)}</button>`).join('')}</div></div>`).join('')}</div><div class="inrow"><button class="btn" data-ok type="button">تحقّقي ✔️</button></div><small>اضغطي على المجموعة المناسبة لكل حد (المجموعة بتتسمى باسم الجزء الحرفي).</small>`,
    check: (q, a) => ({ r: a.length === q.m.length && q.m.every((x, i) => a[i] === x) }),
    corr: q => q.terms.map((t, i) => F(t) + ' ← ' + lab(q.g[q.m[i]])).join(' ، '),
    bind(el, q, go) {
      const sel = new Array(q.terms.length).fill(-1);
      el.querySelectorAll('[data-gi]').forEach(b => b.onclick = () => { const i = +b.dataset.gi; sel[i] = +b.dataset.gj; el.querySelectorAll(`[data-gi="${i}"]`).forEach(x => x.classList.toggle('on', x === b)); });
      el.querySelector('[data-ok]').onclick = () => { if (sel.every(x => x >= 0)) go(sel.slice()); else { const k = sel.indexOf(-1); el.querySelector(`[data-gi="${k}"]`).focus(); } };
    },
    paint(el, q, a) { q.terms.forEach((t, i) => el.querySelectorAll(`[data-gi="${i}"]`).forEach(b => { const j = +b.dataset.gj; b.disabled = true; b.classList.toggle('on', a[i] === j); if (a[i] === j) b.classList.add(j === q.m[i] ? 'ok' : 'no'); else if (j === q.m[i]) b.classList.add('ok'); })); el.querySelector('.inrow button').disabled = true; }
  };

  /* ---------- نوع سؤال: اكتبي حدًا متشابهًا ---------- */
  const digs = s => String(s).replace(/[٠-٩]/g, d => AR.indexOf(d));
  const mkLike = s => { try { const p = parse(digs(s).replace(/[×·*]/g, '').replace(/[−–]/g, '-')); return p; } catch (e) { return null; } };
  const keys = ['س', 'ص', 'ع', '^', '−'];
  FR.TY.like = {
    tag: 'اكتبي حدًا متشابهًا',
    build: () => `<div class="inrow"><input class="ans ex" dir="ltr" inputmode="text" autocomplete="off" placeholder="اكتبي الحد" aria-label="الحد"><button class="btn" data-ok type="button">تحقّقي ✔️</button></div><div class="kp">${keys.map(k => `<button class="sm" data-ins="${k}" type="button">${k}</button>`).join('')}<button class="sm" data-del type="button" aria-label="مسح حرف">⌫</button></div><small>اكتبي الحد بالعدد والحرف والأس، مثال: ٥س أو ٢س^٢ص.</small>`,
    check: (q, a) => { const p = mkLike(a); return { r: !!p && p.has !== undefined && key(p) === q.a && p.coef !== 0 && p.coef !== q.c0 }; },
    corr: q => F(q.ex),
    bind(el, q, go) {
      const i = el.querySelector('.ans'), f = () => { const t = i.value.trim(); t && mkLike(t) ? go(t) : i.focus(); };
      el.querySelector('[data-ok]').onclick = f; i.onkeydown = e => { if (e.key === 'Enter') f(); };
      el.querySelectorAll('[data-ins]').forEach(b => b.onclick = () => { const p = i.selectionStart == null ? i.value.length : i.selectionStart; i.value = i.value.slice(0, p) + b.dataset.ins + i.value.slice(i.selectionEnd == null ? p : i.selectionEnd); i.focus(); try { i.setSelectionRange(p + 1, p + 1); } catch (e) { } });
      el.querySelector('[data-del]').onclick = () => { i.value = i.value.slice(0, -1); i.focus(); };
    },
    paint(el, q, a, r) { const i = el.querySelector('.ans'); i.value = dig(a); i.disabled = true; i.classList.add(r ? 'ok' : 'no'); el.querySelectorAll('.inrow button,.kp button').forEach(b => b.disabled = true); }
  };

  const mkw = sec => { const w = document.createElement('div'); w.className = 'wd'; sec.appendChild(w); return w; };
  const COL = ['#2b6cb0', '#2f855a', '#b7791f', '#805ad5', '#c05621'];
  const card = (t, i) => { const p = parse(t), cs = p.vars.length ? (p.coef === 1 ? '' : p.coef === -1 ? '−' : F(p.coef)) : F(p.coef); return `<span class="tcard"><span class="tcc" style="color:${COL[i % COL.length]}">${cs}</span>${p.vars.length ? `<span class="tcl">${F(lit(p))}</span>` : ''}</span>`; };

  /* ---------- أداة: قارني بالألوان (المعامل بلون مختلف والجزء الحرفي بلون واحد) ---------- */
  function colorpair(sec, [pairs]) {
    const w = mkw(sec);
    w.innerHTML = `<b>🎨 المعامل بألوان مختلفة، والجزء الحرفي بلون واحد</b>${pairs.map(([x, y]) => { const a = parse(x), b = parse(y); return `<div class="cpr">${card(x, 0)}<span class="cpl">و</span>${card(y, 1)}<span class="${like(a, b) ? 'vok' : 'vno'}">${like(a, b) ? '✅ متشابهان' : '❌ غير متشابهين'}</span></div>`; }).join('')}<p class="chain">لاحظي إن الجزء الحرفي (الحروف بأسّها) هو اللي بيتطابق، والمعامل (الملوّن) بيختلف.</p>`;
  }

  /* ---------- أداة: تفاح وبرتقال ---------- */
  function fruit(sec) {
    const w = mkw(sec); let b = 0;
    const draw = () => {
      const fr = ['🍎', '🍊'], nm = ['تفاحات', 'برتقالات'], al = ['س', 'س'], same = b === 0;
      w.innerHTML = `<b>🍎 هل ينفع نعتبرهم نوع واحد؟</b><p class="chain">٣ تفاحات مع ٥ ...</p><div class="vg">${fr.map((f, i) => `<button class="sm${i === b ? ' on' : ''}" data-f="${i}">٥ ${nm[i]} ${f}</button>`).join('')}</div><p class="chain">${'🍎'.repeat(3)} + ${fr[b].repeat(5)}</p><p class="fb ${same ? 'good' : ''}">${same ? '✅ الاتنين تفاح، نفس النوع.' : '❌ تفاح وبرتقال: نوعين مختلفين.'}</p><p>🔗 نفس الفكرة في الجبر: ${same ? F('3س') + ' و' + F('5س') + ' <b>متشابهان</b> (نفس الجزء الحرفي ' + F('س') + ').' : F('3س') + ' و' + F('5ص') + ' <b>غير متشابهين</b> (جزء حرفي مختلف: ' + F('س') + ' و' + F('ص') + ').'}</p>`;
      w.querySelectorAll('[data-f]').forEach(x => x.onclick = () => { b = +x.dataset.f; draw(); });
    };
    draw();
  }

  /* ---------- أداة: اضغطي على الزوج وشوفي متشابهين ولا لأ ---------- */
  function chk(sec, [pairs]) {
    const w = mkw(sec); let cur = -1;
    const draw = () => {
      const msg = cur < 0 ? 'اضغطي على زوج من الحدود 👆' : (() => { const a = parse(pairs[cur][0]), b = parse(pairs[cur][1]); return `<span class="${like(a, b) ? 'vok' : 'vno'}">${like(a, b) ? '✅ متشابهان' : '❌ غير متشابهين'}</span><br>${why(a, b)}`; })();
      w.innerHTML = `<b>👆 اضغطي على زوج الحدود</b><div class="vg">${pairs.map((p, i) => `<button class="sm${i === cur ? ' on' : ''}" data-ci="${i}" data-pp="1">${F(p[0])} ، ${F(p[1])}</button>`).join('')}</div><div class="chain" aria-live="polite">${msg}</div>`;
      w.querySelectorAll('[data-pp]').forEach(b => b.onclick = () => { cur = +b.dataset.ci; draw(); });
    };
    draw();
  }

  /* ---------- أداة: مجموعات الحدود المتشابهة داخل مقدار ---------- */
  function grpview(sec, [exprs]) {
    const w = mkw(sec), cur = exprs.map(() => -1);
    const draw = () => {
      w.innerHTML = exprs.map((e, ei) => {
        const ts = T(e), keys = [...new Set(ts.map(key))], g = keys[cur[ei]];
        return `<div class="cnt"><b>${F(e)}</b><div class="vg">${ts.map(p => `<span class="tch${g !== undefined && key(p) === g ? ' on' : ''}">${F(p.term)}</span>`).join('')}</div><div class="vg">${keys.map((k, j) => { const p = ts.find(x => key(x) === k); return `<button class="sm${j === cur[ei] ? ' on' : ''}" data-e="${ei}" data-j="${j}">${p.vars.length ? 'الجزء الحرفي ' + F(lit(p)) : 'الثوابت'}</button>`; }).join('')}</div><p class="chain">${g === undefined ? 'اضغطي على جزء حرفي لتظهر الحدود اللي بتشبه بعض' : (() => { const gr = ts.filter(p => key(p) === g); return gr.length > 1 ? '✅ متشابهة: ' + gr.map(p => F(p.term)).join(' ، ') : '⭕ مستقل (مفيش شبيه ليه): ' + F(gr[0].term); })()}</p></div>`;
      }).join('');
      w.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { cur[+b.dataset.e] = +b.dataset.j; draw(); });
    };
    draw();
  }

  const css = document.createElement('style');
  css.textContent = `.tcard{display:inline-flex;align-items:center;gap:1px;background:#fff7fa;border:1.5px solid var(--p);border-radius:12px;padding:4px 10px;font-weight:800;font-size:1.25rem}.tcl{color:var(--deep)}.cpr{display:flex;align-items:center;gap:8px;flex-wrap:wrap;border-bottom:1.5px dashed var(--p);padding:8px 2px}.cpl{color:#888}.tch{border:1.5px solid var(--p);border-radius:10px;padding:3px 9px;font-size:1.15rem}.tch.on{background:#fff3d6;border-color:#e0a526}.grr .vt{min-width:70px}.grr .vg{justify-content:flex-start}.vg .sm.on{background:#fff3d6;border-color:#e0a526}`;
  document.head.appendChild(css);
  window.LM = { mk, ex, like, key, lit, parse, colorpair, fruit, chk, grpview };
})();
                                                  
