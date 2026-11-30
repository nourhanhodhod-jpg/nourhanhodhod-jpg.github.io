/* 🌸 مراحل: شوفي الحل / جربي بنفسك / اختبري نفسك / الملخص (مهارة الحدود المتشابهة) */
(function () {
  const { dig, fmt } = FR, PG = LK.pg, ID = LK.SKILL_ID, S3 = S23;
  const css = document.createElement('style');
  css.textContent = `.res3{background:#dff3e4;border:2px solid #2e8b57;border-radius:16px;padding:6px 14px;text-align:center;font-size:1.3rem;font-weight:800;color:#14532d;margin:10px 0}.sc3{font-size:1.4rem;font-weight:800;color:var(--deep)}
.miss{background:#fff8f2;border:2px solid var(--p);border-radius:16px;padding:8px 14px;margin:10px 0}.miss p{margin:4px 0}.warn{background:#fff3d6;border:2px dashed #e0a526;border-radius:16px;padding:6px 16px;margin:10px 0}`;
  document.head.appendChild(css);
  const ansHtml = a => fmt(a);

  /* ---------- ثالثًا: شوفي الحل ---------- */
  PG.ex = (c, x) => {
    const EX = S3.examples, S = x.P.ex; S.cur = S.cur || 0; S.d = S.d || {}; S.h = S.h || {};
    const box = document.createElement('div'); c.appendChild(box);
    const paint = () => {
      const i = S.cur, e = EX[i], n = S.d[i] || 0, fin = k => (S.d[k] || 0) >= EX[k].steps.length;
      box.innerHTML = `<section class="card"><h3>✏️ أمثلة محلولة خطوة بخطوة</h3><p>اختاري مثال واضغطي «الخطوة التالية» لحد ما الحل يكتمل. كل خطوة معاها سبب.</p><div class="tabs">${EX.map((_, k) => `<button class="sm${k === i ? ' on' : ''}" data-t="${k}" aria-label="مثال ${dig(k + 1)}">${fin(k) ? '✅' : dig(k + 1)}</button>`).join('')}</div></section>
<section class="card step"><h3>مثال ${dig(i + 1)} من ${dig(EX.length)}</h3><p class="qt">${fmt(e.t)}</p><button class="sm" data-hd>${S.h[i] ? '👁️ إظهار الحل' : '🙈 إخفاء الحل'}</button><ol class="stps" ${S.h[i] ? 'hidden' : ''}>${e.steps.slice(0, n).map(s => `<li>${fmt(s)}</li>`).join('')}</ol>
${n >= e.steps.length && e.warn ? `<div class="warn">⚠️ ${fmt(e.warn)}</div>` : ''}${n >= e.steps.length ? `<div class="res3">✅ الناتج النهائي: ${ansHtml(e.ans)}</div>${i < EX.length - 1 ? '<button class="btn" data-nx>المثال التالي ⬅️</button>' : '<p>🎉 خلصتي كل الأمثلة! كمّلي للتدريب.</p>'}` : '<button class="btn" data-stp>الخطوة التالية ⬇️</button>'}</section>`;
      box.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { S.cur = +b.dataset.t; x.save(); paint(); });
      box.querySelector('[data-hd]').onclick = () => { S.h[i] = !S.h[i]; x.save(); paint(); };
      const s = box.querySelector('[data-stp]'); if (s) s.onclick = () => { S.d[i] = n + 1; x.save(); paint(); };
      const nx = box.querySelector('[data-nx]'); if (nx) nx.onclick = () => { S.cur = i + 1; x.save(); paint(); window.scrollTo(0, 0); };
    };
    paint();
  };

  /* ---------- رابعًا: جربي بنفسك ---------- */
  const LV = { 1: ['المستوى الأول: سهل', 'هل حدان متشابهان، واختيار الحدود المتشابهة.'], 2: ['المستوى الثاني: متوسط', 'أسس مختلفة ومتغيرات متعددة وتصنيف حدود المقدار.'], 3: ['المستوى الثالث: متقدم', 'عمليات مركبة ومسائل لفظية وتفكير.'] };
  const prac = lv => (c, x) => {
    const qs = S3.practice.filter(q => q.lv === lv), key = 'l' + lv, A = x.P.ans, N = qs.length;
    const right = () => qs.filter(q => A[q.id] && A[q.id].r).length, answered = () => qs.filter(q => A[q.id]).length;
    if (x.P.pi[key] === undefined) { const f = qs.findIndex(q => !A[q.id]); x.P.pi[key] = f < 0 ? N : f; }
    const box = document.createElement('div'); c.appendChild(box);
    const paint = () => {
      const i = x.P.pi[key], ans = answered();
      box.innerHTML = `<section class="card pink"><h3>🎮 ${LV[lv][0]}</h3><p>${LV[lv][1]} (فيه تلميح 💡 قبل ما تجاوبي)</p><div class="bar"><i style="width:${ans / N * 100}%"></i></div><small>أجبتي على ${dig(ans)} من ${dig(N)} · صح: ${dig(right())}</small></section><div id="qb"></div>`;
      const qb = box.querySelector('#qb');
      if (i >= N) {
        const p = Math.round(right() / N * 100);
        qb.innerHTML = `<section class="card pink"><div class="bow">${p >= 80 ? '🏆' : '🌷'}</div><h3>خلصتي المستوى!</h3><p class="sc3">${dig(right())} من ${dig(N)}</p><p>${p >= 80 ? 'ممتاز! إنتي فاهمة الحدود المتشابهة كويس 💗' : p >= 50 ? 'كويس! راجعي الأسئلة اللي غلطتي فيها وشوفي التفسير.' : 'مفيش مشكلة، ارجعي لصفحات الشرح وجرّبي تاني 💗'}</p><button class="sm" data-rv>راجعي الأسئلة 🔄</button></section>`;
        qb.querySelector('[data-rv]').onclick = () => { x.P.pi[key] = 0; x.save(); paint(); }; return;
      }
      x.ask(qb, qs[i], { head: 'سؤال ' + dig(i + 1) + ' من ' + dig(N), after: () => { nav(); } });
      nav();
    };
    const nav = () => {
      const i = x.P.pi[key], q = qs[i]; box.querySelectorAll('.pnav').forEach(e => e.remove());
      const d = document.createElement('div'); d.className = 'inrow pnav';
      d.innerHTML = `${i > 0 ? '<button class="sm" data-pp>➡️ السؤال السابق</button>' : ''}${A[q.id] ? `<button class="btn" data-pn>${i < N - 1 ? 'السؤال التالي ⬅️' : 'شوفي النتيجة 🌟'}</button>` : ''}`;
      box.querySelector('#qb').appendChild(d);
      const pp = d.querySelector('[data-pp]'), pn = d.querySelector('[data-pn]');
      if (pp) pp.onclick = () => { x.P.pi[key] = i - 1; x.save(); paint(); };
      if (pn) pn.onclick = () => { x.P.pi[key] = i + 1; x.save(); paint(); window.scrollTo(0, 0); };
    };
    paint();
  };
  PG.pr1 = prac(1); PG.pr2 = prac(2); PG.pr3 = prac(3);

  /* ---------- خامسًا: اختبري نفسك ---------- */
  const TOP = { like: ['تحديد الحدود المتشابهة', 'l1', 'الحدان المتشابهان لهما نفس الجزء الحرفي (نفس المتغيرات ونفس الأسس)، ولو اختلف المعامل.'], unlike: ['اختلاف الأس', 'l4', 'اختلاف الأس يخلي الحدين غير متشابهين: س غير س².'], var: ['اختلاف المتغير', 'l4', 'اختلاف المتغير يخلي الحدين غير متشابهين: ٣س و٣ص.'], multi: ['متغيرات متعددة', 'l5', 'لازم كل متغير يتكرر بنفس أسه في الحدين.'], order: ['ترتيب المتغيرات', 'l5', 'ترتيب كتابة المتغيرات ما بيغيّرش التشابه: سص و صس متشابهان.'], const: ['الحدود الثابتة', 'l6', 'كل الحدود الثابتة متشابهة مع بعض، وما تشبهش حدًا فيه متغير.'], grp: ['تصنيف الحدود', 'l7', 'اكتبي الجزء الحرفي لكل حد وجمّعي اللي نفس جزئه الحرفي.'], extract: ['استخراج الحدود المتشابهة', 'l7', 'صنّفي حسب الجزء الحرفي، من غير ما تجمعي.'], all: ['تصنيف شامل', 'l7', 'اكتبي الجزء الحرفي لكل حد ثم جمّعي المتشابه وسيبي الحد المستقل لوحده.'] };
  const lab = (q, j) => q.g[j] ? 'مجموعة ' + VS.F(q.g[j]) : 'مجموعة الثوابت';
  const disp = (q, a) => q.type === 'mcq' ? fmt(q.o[a]) : q.type === 'tf' ? (a ? 'صح' : 'غلط') : q.type === 'pick' ? a.map(i => fmt(q.o[i])).join(' ، ') : q.type === 'grp' ? q.terms.map((t, i) => VS.F(t) + ' ← ' + lab(q, a[i])).join(' ، ') : q.type === 'val' ? dig(String(a)) : dig(a);
  const corr = q => q.type === 'mcq' ? fmt(q.o[q.c]) : q.type === 'tf' ? (q.c ? 'صح' : 'غلط') : q.type === 'pick' ? q.a.map(i => fmt(q.o[i])).join(' ، ') : q.type === 'grp' ? q.terms.map((t, i) => VS.F(t) + ' ← ' + lab(q, q.m[i])).join(' ، ') : q.type === 'like' ? VS.F(q.ex) : q.type === 'val' ? fmt('{{' + q.a + '}}') : VS.F(q.a);
  PG.quiz = (c, x) => {
    const Q = S3.quiz, A = x.P.ans, box = document.createElement('div'); c.appendChild(box);
    let i = Q.findIndex(q => !A[q.id]); if (i < 0) i = Q.length;
    const paint = () => {
      box.innerHTML = ''; if (i >= Q.length) return results(); x.gate(false);
      const done = Q.filter(q => A[q.id]).length;
      box.insertAdjacentHTML('beforeend', `<section class="card pink"><h3>🧠 اختبري نفسك</h3><p>١٠ أسئلة متنوعة من كل أجزاء المهارة، سؤال في كل مرة. الإجابة الصحيحة والتفسير بيظهروا بعد ما تجاوبي.</p><div class="bar"><i style="width:${done / Q.length * 100}%"></i></div><small>سؤال ${dig(i + 1)} من ${dig(Q.length)}</small></section>`);
      const q = Q[i]; x.ask(box, q, { nohint: true, after: (a, r) => { if (r) x.api.coin(ID + q.id); else x.api.wrong(); nx(); } });
    };
    const nx = () => {
      const b = document.createElement('button'); b.className = 'btn'; b.textContent = i < Q.length - 1 ? 'السؤال التالي ⬅️' : 'شوفي نتيجتك 🌟';
      b.onclick = () => { i++; paint(); window.scrollTo(0, 0); }; box.appendChild(b); b.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    const results = () => {
      const sc = Q.filter(q => A[q.id] && A[q.id].r).length, wrong = Q.filter(q => !A[q.id].r), pass = sc >= 7, nm = x.api.nm();
      x.api.done(ID, sc, pass); x.gate(true);
      const msg = sc === 10 ? 'ممتاز جدًا! درجة كاملة 🌟' : sc >= 7 ? 'أداء رائع! إنتي متقنة المهارة 💗' : sc >= 4 ? 'محاولة كويسة! راجعي النقاط الضعيفة وجرّبي تاني، وهتتحسني بسرعة 🌷' : 'مفيش مشكلة خالص، ده معناه إننا محتاجين نراجع الأساس سوا. ارجعي للشرح وجرّبي تاني 💪';
      box.innerHTML = `<section class="card pink"><div class="bow">${pass ? '🏆' : '🌷'}</div><h3>${pass ? 'برافو ' + nm + '! أتقنتي المهارة' : 'مفيش مشكلة ' + nm + ' 💗'}</h3><p class="sc3">${dig(sc)} من ${dig(Q.length)}</p><p>✅ إجابات صحيحة: ${dig(sc)} · ❌ إجابات خاطئة: ${dig(wrong.length)} · النسبة: ${dig(Math.round(sc / Q.length * 100))}٪</p><p>${msg}</p><p>${pass ? 'عدّيتي الاختبار (٧ من ١٠) ✅' : 'محتاجة ٧ من ١٠ عشان نعتبر المهارة متقنة.'}</p></section>`
        + (wrong.length ? '<section class="card"><h3>📚 الأسئلة اللي محتاجة مراجعة</h3>' + wrong.map(q => `<div class="miss"><p><b>${fmt(q.t)}</b></p><p>إجابتك: ${disp(q, A[q.id].a)}</p><p>الإجابة الصحيحة: ${corr(q)}</p><p>${fmt(q.w)}</p><p>💡 سبب الخطأ المحتمل: ${fmt(TOP[q.topic][2])}</p></div>`).join('') + `<p>ارجعي للدروس دي:</p><div class="tabs">${[...new Set(wrong.map(q => q.topic))].map(t => `<button class="sm" data-g="${TOP[t][1]}">${TOP[t][0]} ⬅️</button>`).join('')}</div></section>` : '<section class="card"><p>مفيش أي نقطة ضعف ظاهرة، شغل ممتاز 🎀</p></section>')
        + '<button class="btn" data-rt>إعادة الاختبار 🔄</button>';
      box.querySelectorAll('[data-g]').forEach(b => b.onclick = () => x.go(b.dataset.g));
      box.querySelector('[data-rt]').onclick = () => { Q.forEach(q => delete A[q.id]); x.save(); i = 0; paint(); window.scrollTo(0, 0); };
    };
    paint();
  };

  /* ---------- سادسًا: ملخص المعلومة ---------- */
  PG.sum = (c, x) => {
    const ok = x.api.mastered(ID), R = VS.deep([['👯 الحدود المتشابهة', 'الحدود اللي لها نفس الجزء الحرفي تمامًا (نفس المتغيرات ونفس أسسها). مثال: {{3س}} و{{7س}} متشابهان.'], ['🔠 أهمية الجزء الحرفي', 'هو اللي بيحدد التشابه: بنقارن الحروف وأسسها بس.'], ['🔢 المعامل ما يأثرش', 'المعامل عدد بيضرب في الجزء الحرفي، فاختلافه ما بيغيّرش «نوع» الحد: {{5ص}} و{{-2ص}} متشابهان.'], ['🔺 اختلاف الأس', 'الأس جزء من الجزء الحرفي، فـ {{3س}} و{{3س^2}} غير متشابهين، لكن {{4س^3}} و{{7س^3}} متشابهان.'], ['🔤 اختلاف المتغير', '{{2س}} و{{2ص}} غير متشابهين لأن المتغير مختلف.'], ['🔀 أكتر من متغير', '{{3سص}} و{{5صس}} متشابهان (الترتيب ما يفرقش)، لكن {{2سص^2}} و{{3س^2ص}} غير متشابهين، و{{6سص}} و{{6س}} غير متشابهين.'], ['🔢 الحدود الثابتة', 'كل الحدود الثابتة متشابهة مع بعض: {{5}} و{{-9}}. لكن {{5س}} و{{5}} غير متشابهين.'], ['🔍 خطوات الاكتشاف في مقدار', '١) اكتبي الجزء الحرفي لكل حد. ٢) جمّعي الحدود اللي نفس جزئها الحرفي. ٣) الحد اللي مالوش شبيه مستقل. (من غير جمع أو طرح).']]);
    c.insertAdjacentHTML('beforeend', `<section class="card pink"><div class="bow">🎀</div><h3>ملخص المعلومة: قبل ما تمشي</h3></section>${R.map(r => `<section class="card"><h3>${r[0]}</h3><p>${fmt(r[1])}</p></section>`).join('')}
<section class="warn"><h3>⚠️ أشهر الأخطاء</h3><ul class="pts"><li>الاعتماد على المعامل العددي في الحكم على التشابه.</li><li>تجاهل اختلاف الأس (٣س و٣س² متشابهان! خطأ).</li><li>اعتبار ٣س و٣ص متشابهين لأن المعاملات واحدة.</li><li>الظن إن ترتيب الحروف مهم (سص و صس متشابهان).</li><li>اعتبار الحد الثابت مشابهًا لحد فيه متغير.</li><li>اعتبار الحدود الثابتة غير متشابهة مع بعضها.</li><li>الخلط بين س²ص و سص² (الأسس مختلفة).</li><li>محاولة جمع الحدود قبل التصنيف.</li></ul></section>
<section class="card ${ok ? 'pink' : ''}"><h3>${ok ? '✅ أتقنتي المهارة!' : '🎯 لسه فاضل الاختبار'}</h3><p>${ok ? 'مهارتك اتسجلت، وتقدري تكملي للمهارة اللي بعدها.' : 'عدّي الاختبار النهائي بـ ٧ من ١٠ عشان نسجّل المهارة ✅'}</p>${ok ? '<button class="btn" data-nx>المهارة التالية ⬅️</button>' : '<button class="btn" data-q>روحي للاختبار 🧠</button>'}<button class="link" data-bk>رجوع لقائمة المهارات</button></section>`);
    const n = c.querySelector('[data-nx]'), q = c.querySelector('[data-q]');
    if (n) n.onclick = () => x.api.go('next', ID); if (q) q.onclick = () => x.go('quiz');
    c.querySelector('[data-bk]').onclick = () => x.api.go('sec', ID);
  };
})();
    
