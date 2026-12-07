/* 🌸 مراحل: شوفي الحل / جربي بنفسك / اختبري نفسك / الملخص (العمليات على كثيرات الحدود) */
(function () {
  const { dig, fmt } = FR, PG = S28P.pg, ID = S28P.SKILL_ID, S8 = window.S28, PL = window.PL;
  const css = document.createElement('style');
  css.textContent = `.res3{background:#dff3e4;border:2px solid #2e8b57;border-radius:16px;padding:6px 14px;text-align:center;font-size:1.3rem;font-weight:800;color:#14532d;margin:10px 0}.sc3{font-size:1.4rem;font-weight:800;color:var(--deep)}
.miss{background:#fff8f2;border:2px solid var(--p);border-radius:16px;padding:8px 14px;margin:10px 0}.miss p{margin:4px 0}.warn{background:#fff3d6;border:2px dashed #e0a526;border-radius:16px;padding:6px 16px;margin:10px 0}`;
  document.head.appendChild(css);
  const FX = s => typeof s === 'string' ? s.replace(/\{\{([^}]*)\}\}/g, (m, e) => '{{' + PL.pretty(e) + '}}') : s;

  /* ---------- شوفي الحل ---------- */
  PG.ex = (c, x) => {
    const EX = S8.examples, S = x.P.ex;
    S.cur = S.cur || 0; S.d = S.d || {}; S.h = S.h || {};
    const box = document.createElement('div'); c.appendChild(box);
    const paint = () => {
      const i = S.cur, e = EX[i], n = S.d[i] || 0, fin = k => (S.d[k] || 0) >= EX[k].steps.length;
      box.innerHTML = `<section class="card"><h3>✏️ أمثلة محلولة خطوة بخطوة</h3><p>اختاري مثال واضغطي «الخطوة التالية» لحد ما الحل يكتمل. كل خطوة معاها سبب، وفي الآخر تحذير من الغلطة الشائعة.</p><div class="tabs">${EX.map((_, k) => `<button class="sm${k === i ? ' on' : ''}" data-t="${k}" aria-label="مثال ${dig(k + 1)}">${fin(k) ? '✅' : dig(k + 1)}</button>`).join('')}</div></section>
<section class="card step"><h3>مثال ${dig(i + 1)} من ${dig(EX.length)}</h3><p class="qt">${fmt(FX(e.t))}</p><button class="sm" data-hd>${S.h[i] ? '👁️ إظهار الحل' : '🙈 إخفاء الحل'}</button><ol class="stps" ${S.h[i] ? 'hidden' : ''}>${e.steps.slice(0, n).map(s => `<li>${fmt(FX(s))}</li>`).join('')}</ol>
${n >= e.steps.length && e.warn ? `<div class="warn">⚠️ ${fmt(FX(e.warn))}</div>` : ''}${n >= e.steps.length ? `<div class="res3">✅ الناتج النهائي: ${fmt(FX(e.ans))}</div>${i < EX.length - 1 ? '<button class="btn" data-nx>المثال التالي ⬅️</button>' : '<p>🎉 خلصتي كل الأمثلة! كمّلي للتدريب.</p>'}` : '<button class="btn" data-stp>الخطوة التالية ⬇️</button>'}</section>`;
      box.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { S.cur = +b.dataset.t; x.save(); paint(); });
      box.querySelector('[data-hd]').onclick = () => { S.h[i] = !S.h[i]; x.save(); paint(); };
      const s = box.querySelector('[data-stp]'); if (s) s.onclick = () => { S.d[i] = n + 1; x.save(); paint(); };
      const nx = box.querySelector('[data-nx]'); if (nx) nx.onclick = () => { S.cur = i + 1; x.save(); paint(); window.scrollTo(0, 0); };
    };
    paint();
  };

  /* ---------- جربي بنفسك ---------- */
  const LV = {
    1: ['المستوى الأول: سهل', 'جمع وطرح كثيرات الحدود، وعدد الحدود والدرجة.'],
    2: ['المستوى الثاني: متوسط', 'الضرب والقسمة على وحيدة حد، وضرب قوسين بسيطين.'],
    3: ['المستوى الثالث: متقدم', 'ضرب كثيرتي حدود، واكتشاف الأخطاء، ومسائل مركبة.']
  };
  const prac = lv => (c, x) => {
    const qs = S8.practice.filter(q => q.lv === lv), key = 'l' + lv, A = x.P.ans, N = qs.length;
    const right = () => qs.filter(q => A[q.id] && A[q.id].r).length, answered = () => qs.filter(q => A[q.id]).length;
    if (x.P.pi[key] === undefined) { const f = qs.findIndex(q => !A[q.id]); x.P.pi[key] = f < 0 ? N : f; }
    const box = document.createElement('div'); c.appendChild(box);
    const paint = () => {
      const i = x.P.pi[key], ans = answered();
      box.innerHTML = `<section class="card pink"><h3>🎮 ${LV[lv][0]}</h3><p>${LV[lv][1]} (فيه تلميح 💡 قبل ما تجاوبي)</p><div class="bar"><i style="width:${ans / N * 100}%"></i></div><small>أجبتي على ${dig(ans)} من ${dig(N)} · صح: ${dig(right())}</small></section><div id="qb8"></div>`;
      const qb = box.querySelector('#qb8');
      if (i >= N) {
        const p = Math.round(right() / N * 100);
        qb.innerHTML = `<section class="card pink"><div class="bow">${p >= 80 ? '🏆' : '🌷'}</div><h3>خلصتي المستوى!</h3><p class="sc3">${dig(right())} من ${dig(N)}</p><p>${p >= 80 ? 'ممتاز! إنتي فاهمة العمليات على كثيرات الحدود كويس 💗' : p >= 50 ? 'كويس! راجعي الأسئلة اللي غلطتي فيها وشوفي التفسير.' : 'مفيش مشكلة، ارجعي لصفحات الشرح وجرّبي تاني 💗'}</p><button class="sm" data-rv>راجعي الأسئلة 🔄</button></section>`;
        qb.querySelector('[data-rv]').onclick = () => { x.P.pi[key] = 0; x.save(); paint(); };
        return;
      }
      x.ask(qb, qs[i], { head: 'سؤال ' + dig(i + 1) + ' من ' + dig(N), after: () => { nav(); } });
      nav();
    };
    const nav = () => {
      const i = x.P.pi[key], q = qs[i];
      box.querySelectorAll('.pnav').forEach(e => e.remove());
      const d = document.createElement('div'); d.className = 'inrow pnav';
      d.innerHTML = `${i > 0 ? '<button class="sm" data-pp>➡️ السؤال السابق</button>' : ''}${A[q.id] ? `<button class="btn" data-pn>${i < N - 1 ? 'السؤال التالي ⬅️' : 'شوفي النتيجة 🌟'}</button>` : ''}`;
      box.querySelector('#qb8').appendChild(d);
      const pp = d.querySelector('[data-pp]'), pn = d.querySelector('[data-pn]');
      if (pp) pp.onclick = () => { x.P.pi[key] = i - 1; x.save(); paint(); };
      if (pn) pn.onclick = () => { x.P.pi[key] = i + 1; x.save(); paint(); window.scrollTo(0, 0); };
    };
    paint();
  };
  PG.pr1 = prac(1); PG.pr2 = prac(2); PG.pr3 = prac(3);

  /* ---------- الاختبري نفسك (بدرجات) ---------- */
  const TOP = {
    add: ['جمع كثيرات الحدود', 'l2', 'الجمع لا يغيّر الإشارات، وبنجمع معاملات الحدود المتشابهة بس.'],
    sub: ['طرح كثيرات الحدود', 'l3', 'غيّري إشارة كل حدود القوس المطروح، مش الأول بس.'],
    mm: ['ضرب وحيدة حد في كثيرة حدود', 'l4', 'وزّعي وحيدة الحد على كل حد، واجمعي الأسس عند الضرب.'],
    mp: ['ضرب كثيرتي حدود', 'l5', 'كل حد في كل حد، وبعدين جمّعي المتشابه.'],
    div: ['القسمة على وحيدة حد', 'l6', 'اقسمي كل حد، واطرحي الأسس.'],
    mixed: ['مسائل مركبة', 'l7', 'ابدئي بالضرب أو القسمة، وبعدين الجمع والطرح، وفي الآخر جمّعي المتشابه.'],
    exp: ['قواعد الأسس', 'l4', 'الضرب بيجمع الأسس، والقسمة بتطرحها.'],
    like: ['الحدود المتشابهة', 'l2', 'نفس المتغير ونفس الأس بس.'],
    concept: ['مفهوم كثيرات الحدود', 'l1', 'أسس المتغيرات أعداد صحيحة غير سالبة.']
  };
  const disp = (q, a) => q.type === 'mcq' ? fmt(FX(q.o[a])) : q.type === 'tf' ? (a ? 'صح' : 'غلط') : q.type === 'num' ? dig(String(a)) : fmt(FX(String(a)));
  const corr = q => q.type === 'mcq' ? fmt(FX(q.o[q.c])) : q.type === 'tf' ? (q.c ? 'صح' : 'غلط') : q.type === 'num' ? fmt('{{' + q.a + '}}') : fmt('{{' + q.a + '}}');
  PG.quiz = (c, x) => {
    const Q = S8.quiz, A = x.P.ans, box = document.createElement('div'); c.appendChild(box);
    const TOT = Q.reduce((a, q) => a + q.m, 0);
    let i = Q.findIndex(q => !A[q.id]); if (i < 0) i = Q.length;
    const paint = () => {
      box.innerHTML = ''; if (i >= Q.length) return results(); x.gate(false);
      const done = Q.filter(q => A[q.id]).length;
      box.insertAdjacentHTML('beforeend', `<section class="card pink"><h3>🧠 الاختبار النهائي</h3><p>${dig(Q.length)} أسئلة على كل العمليات، بدرجة كل سؤال مكتوبة. الدرجة النهائية ${dig(TOT)}، والنجاح من ${dig(10)}.</p><div class="bar"><i style="width:${done / Q.length * 100}%"></i></div><small>سؤال ${dig(i + 1)} من ${dig(Q.length)} · الدرجة ${dig(Q[i].m)}</small></section>`);
      const q = Q[i];
      x.ask(box, q, { nohint: true, head: 'الدرجة: ' + dig(q.m), after: (a, r) => { if (r) x.api.coin(ID + q.id); else x.api.wrong(); nx(); } });
    };
    const nx = () => {
      const b = document.createElement('button'); b.className = 'btn'; b.textContent = i < Q.length - 1 ? 'السؤال التالي ⬅️' : 'شوفي نتيجتك 🌟';
      b.onclick = () => { i++; paint(); window.scrollTo(0, 0); }; box.appendChild(b); b.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    const results = () => {
      const marks = Q.filter(q => A[q.id] && A[q.id].r).reduce((a, q) => a + q.m, 0);
      const sc = Q.filter(q => A[q.id] && A[q.id].r).length, wrong = Q.filter(q => !A[q.id].r);
      const pct = Math.round(marks / TOT * 100), pass = marks >= 10, nm = x.api.nm();
      x.api.done(ID, Math.round(marks / TOT * 10), pass); x.gate(true);
      const band = marks === TOT ? 'ممتاز جدًا: درجة كاملة 🌟' : pct >= 80 ? 'ممتاز: إتقان كامل للمهارة 💗' : pct >= 67 ? 'جيد جدًا: عدّيتي الاختبار ✅' : pct >= 50 ? 'مقبول: محتاجة مراجعة النقاط اللي تحت 🌷' : 'محتاجة مراجعة من الأول 💪';
      box.innerHTML = `<section class="card pink"><div class="bow">${pass ? '🏆' : '🌷'}</div><h3>${pass ? 'برافو ' + nm + '! أتقنتي المهارة' : 'مفيش مشكلة ' + nm + ' 💗'}</h3><p class="sc3">${dig(marks)} من ${dig(TOT)} درجة</p><p>✅ إجابات صحيحة: ${dig(sc)} · ❌ إجابات خاطئة: ${dig(wrong.length)} · النسبة: ${dig(pct)}٪</p><p><b>التقييم:</b> ${band}</p><p>${pass ? 'عدّيتي الاختبار (١٠ من ١٥) ✅' : 'محتاجة ١٠ من ١٥ عشان نسجّل المهارة.'}</p></section>`
        + (wrong.length ? '<section class="card"><h3>📚 الأسئلة اللي محتاجة مراجعة</h3>' + wrong.map(q => `<div class="miss"><p><b>${fmt(FX(q.t))}</b></p><p>إجابتك: ${disp(q, A[q.id].a)}</p><p>الإجابة الصحيحة: ${corr(q)}</p><p>${fmt(FX(q.w))}</p><p>💡 سبب الخطأ المحتمل: ${fmt(FX(TOP[q.topic] ? TOP[q.topic][2] : 'راجعي خطوات الحل.'))}</p></div>`).join('') + `<p>ارجعي للدروس دي:</p><div class="tabs">${[...new Set(wrong.map(q => q.topic))].filter(t => TOP[t]).map(t => `<button class="sm" data-g="${TOP[t][1]}">${TOP[t][0]} ⬅️</button>`).join('')}</div></section>` : '<section class="card"><p>مفيش أي نقطة ضعف ظاهرة، شغل ممتاز 🎀</p></section>')
        + '<button class="btn" data-rt>إعادة الاختبار 🔄</button>';
      box.querySelectorAll('[data-g]').forEach(b => b.onclick = () => x.go(b.dataset.g));
      box.querySelector('[data-rt]').onclick = () => { Q.forEach(q => delete A[q.id]); x.save(); i = 0; paint(); window.scrollTo(0, 0); };
    };
    paint();
  };

  /* ---------- الملخص ---------- */
  PG.sum = (c, x) => {
    const ok = x.api.mastered(ID);
    const R = VS.deep([
      ['➕ ١) الجمع', '{{(أ + ب) + (ج + د)}} ← نشيل الأقواس من غير ما نغيّر إشارة، وبعدين <b>نجمع الحدود المتشابهة</b>.<br>مثال: {{(3س + 2) + (5س + 4) = 8س + 6}}.'],
      ['➖ ٢) الطرح', 'نغيّر إشارة <b>كل حدود</b> المقدار المطروح ثم نجمع.<br>مثال: {{(7س + 5) - (3س + 2) = 4س + 3}}.'],
      ['✖️ ٣) الضرب', 'خاصية التوزيع: كل حد في كل حد.<br>وحيدة حد × كثيرة حدود: {{3س(2س + 4) = 6س^2 + 12س}}.<br>كثيرة حدود × كثيرة حدود: {{(س + 2)(س + 3) = س^2 + 5س + 6}}.<br>قاعدة الأسس: عند الضرب <b>نجمع</b> الأسس.'],
      ['➗ ٤) القسمة على وحيدة حد', 'نقسم كل حد على وحيدة الحد، ونقسم المعاملات، و<b>نطرح</b> الأسس.<br>مثال: {{(6س^2 + 9س) ÷ 3س = 2س + 3}} بشرط {{س ≠ 0}}.'],
      ['🎀 ٥) في كل العمليات', 'نبسّط الناتج ونجمع الحدود المتشابهة، ونكتبه بترتيب الأسس تنازليًا.']
    ]);
    const cards = VS.deep([
      ['❌ إشارة الطرح', 'غلط: {{(7س + 5) - (3س + 2) = 4س + 7}}. الصح {{4س + 3}} لأن إشارة ٢ بتتغير كمان.'],
      ['❌ جمع الأسس في الضرب', 'غلط: {{2س^2 × 3س^3 = 6س^6}}. الصح {{6س^5}} لأننا بنجمع الأسس.'],
      ['❌ نسيان ضرب حد', 'غلط: {{3س(2س + 4) = 6س^2}}. الصح {{6س^2 + 12س}}، لازم نضرب في كل حدود القوس.'],
      ['❌ جمع حدود مش متشابهة', 'غلط: {{3س^2 + 2س = 5س^3}}. الصح إنهم يفضلوا {{3س^2 + 2س}} لأن الأسس مختلفة.'],
      ['❌ قسمة حد واحد بس', 'غلط: {{(6س^2 + 9س) ÷ 3س = 2س + 9س}}. الصح {{2س + 3}}، كل حد بيتقسم.'],
      ['❌ طرح الأسس في الضرب', 'غلط: {{س^2 × س^3 = س^1}}. الضرب بيجمع: {{س^5}}.']
    ]);
    c.insertAdjacentHTML('beforeend', `<section class="card pink"><div class="bow">🎀</div><h3>ملخص العمليات على كثيرات الحدود</h3></section>${R.map(r => `<section class="card"><h3>${r[0]}</h3><p>${fmt(r[1])}</p></section>`).join('')}
<section class="warn"><h3>⚠️ احذري هذه الأخطاء (اضغطي على كارت تشوفي الصح)</h3>${cards.map((r, i) => `<button class="sm" data-c="${i}" style="display:block;width:100%;margin:6px 0;text-align:right">${r[0]}</button><div class="miss" data-d="${i}" hidden><p>${fmt(r[1])}</p></div>`).join('')}</section>
<section class="card ${ok ? 'pink' : ''}"><h3>${ok ? '✅ أتقنتي المهارة!' : '🎯 لسه فاضل الاختبار'}</h3><p>${ok ? 'مهارتك اتسجلت، وتقدري تكملي للمهارة اللي بعدها.' : 'عدّي الاختبار النهائي بـ ١٠ من ١٥ عشان نسجّل المهارة ✅'}</p>${ok ? '<button class="btn" data-nx>المهارة التالية ⬅️</button>' : '<button class="btn" data-q>روحي للاختبار 🧠</button>'}<button class="link" data-bk>رجوع لقائمة المهارات</button></section>`);
    c.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const d = c.querySelector('[data-d="' + b.dataset.c + '"]'); d.hidden = !d.hidden; });
    const n = c.querySelector('[data-nx]'), q = c.querySelector('[data-q]');
    if (n) n.onclick = () => x.api.go('next', ID);
    if (q) q.onclick = () => x.go('quiz');
    c.querySelector('[data-bk]').onclick = () => x.api.go('sec', ID);
  };
})();
                                                                                                                                                            
