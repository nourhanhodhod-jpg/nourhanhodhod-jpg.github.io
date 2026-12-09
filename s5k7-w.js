/* 🌸 أدوات مهارة «الأضلاع والزوايا المتناظرة» (s5k7): النشاطين التفاعليين. */
(function () {
  const { dig, fmt } = FR;
  const LQ = window.LQ = window.LQ || {};
  const G = window.S57G;

  const css = document.createElement('style');
  css.textContent = `.w57{background:#fff;border:2px solid var(--s);border-radius:20px;padding:12px 10px;margin:10px 0;box-shadow:0 4px 14px rgba(199,126,156,.10)}
.w57 .wfig{background:var(--bg);border-radius:16px;padding:2px 0}
.w57 .wt{font-weight:800;color:var(--deep);margin:0 0 4px;text-align:center}
.w57 .wp{font-size:.85rem;color:var(--a);text-align:center;margin:0 0 6px}
.w57 .wo{display:grid;grid-template-columns:1fr;gap:8px;margin-top:8px}
.w57 .wo button{border:1.6px solid var(--s);background:#fff;border-radius:14px;padding:10px 6px;font-weight:800;font-size:.92rem;line-height:1.4;font-family:inherit;color:var(--ink);min-height:46px;cursor:pointer}
.w57 .wo button.ok{border-color:#2e8b57;background:#e7f6ec;color:#1f7a45}
.w57 .wo button.no{border-color:#d64562;background:#ffe6ec;color:#b3304d}
.w57 .wf{margin:10px 0 0;font-weight:700;text-align:center;color:var(--deep);min-height:1.4em}
.w57 .wn{display:block;margin:10px auto 0}`;
  document.head.appendChild(css);

  function pick(box, o) {
    const items = o.items || [], wrap = document.createElement('div'); wrap.className = 'w57'; box.appendChild(wrap);
    let i = 0, score = 0, locked = false;
    const title = document.createElement('p'); title.className = 'wt'; title.textContent = o.title;
    const prog = document.createElement('p'); prog.className = 'wp';
    const figBox = document.createElement('div'); figBox.className = 'wfig';
    const opts = document.createElement('div'); opts.className = 'wo';
    const fb = document.createElement('p'); fb.className = 'wf';
    wrap.appendChild(title); wrap.appendChild(prog); wrap.appendChild(figBox); wrap.appendChild(opts); wrap.appendChild(fb);
    const next = document.createElement('button'); next.className = 'btn wn'; next.textContent = 'اللي بعده ⬅️'; next.hidden = true; wrap.appendChild(next);

    function draw() {
      const it = items[i]; locked = false;
      prog.textContent = 'السؤال ' + dig(i + 1) + ' من ' + dig(items.length);
      figBox.innerHTML = it.fig;
      fb.innerHTML = '';
      next.hidden = true;
      opts.innerHTML = '';
      it.o.forEach((t, k) => {
        const b = document.createElement('button'); b.type = 'button'; b.textContent = t;
        b.onclick = () => {
          if (locked) return; locked = true;
          const right = k === it.c;
          b.classList.add(right ? 'ok' : 'no');
          if (!right) { const r = opts.children[it.c]; if (r) r.classList.add('ok'); }
          if (right) score++;
          fb.innerHTML = fmt((right ? 'صح 🌸 ' : 'خلي بالك 💗 ') + it.w);
          next.hidden = false;
          next.textContent = i + 1 < items.length ? 'اللي بعده ⬅️' : 'خلصتي النشاط 🎀';
        };
        opts.appendChild(b);
      });
    }
    next.onclick = () => {
      if (i + 1 < items.length) { i++; draw(); }
      else {
        wrap.innerHTML = '<p class="wt">' + o.title + '</p><p class="wf">خلصتي النشاط! نتيجتك ' + dig(score) + ' من ' + dig(items.length) + ' 🎀</p>';
        const again = document.createElement('button'); again.className = 'btn wn'; again.textContent = 'جرّبي تاني 🔄';
        again.onclick = () => {
          i = 0; score = 0; wrap.innerHTML = '';
          wrap.appendChild(title); wrap.appendChild(prog); wrap.appendChild(figBox); wrap.appendChild(opts); wrap.appendChild(fb); wrap.appendChild(next);
          draw();
        };
        wrap.appendChild(again);
      }
    };
    draw();
  }

  const EQ = (a, b, c) => [
    { t: 'side', k: 'AB', n: 1, lab: a, lab2: a, d: 18 },
    { t: 'side', k: 'BC', n: 2, lab: b, lab2: b, d: 18 },
    { t: 'side', k: 'CA', n: 3, lab: c, lab2: c, d: 22 }
  ];
  const PR = (a, b, c, a2, b2, c2) => [
    { t: 'side', k: 'AB', n: 1, lab: a, lab2: a2, d: 15 },
    { t: 'side', k: 'BC', n: 2, lab: b, lab2: b2, d: 15 },
    { t: 'side', k: 'CA', n: 3, lab: c, lab2: c2, d: 24 }
  ];

  LQ.wd57 = {
    cls1: (box, a) => pick(box, Object.assign({
      title: 'مين يناظر مين؟ 🔎',
      items: [
        { fig: G.cs('CA'),
          o: ['د هـ', 'هـ و', 'د و'], c: 2,
          w: 'الترتيب أ ← د، ج ← و، يبقى الضلع أ ج يناظر الضلع {{د و}}.' },
        { fig: G.cs('AB'),
          o: ['د هـ', 'هـ و', 'د و'], c: 0,
          w: 'أ ← د و ب ← هـ، يبقى أ ب يناظر {{د هـ}}.' },
        { fig: G.cs('BC'),
          o: ['د و', 'هـ و', 'د هـ'], c: 1,
          w: 'ب ← هـ و ج ← و، يبقى ب ج يناظر {{هـ و}}.' },
        { fig: G.corr({}),
          o: ['د', 'هـ', 'و'], c: 1,
          w: 'الزاوية ب تقابل الرأس هـ، يبقى الزاوية المناظرة للزاوية ب هي {{الزاوية هـ}}.' }
      ]
    }, a || {})),
    cls2: (box, a) => pick(box, Object.assign({
      title: 'متساوية ولا متناسبة؟ ⚖️',
      items: [
        { fig: G.cong({ marks: EQ('٣', '٤', '٥') }),
          o: ['متساوية (المثلثان متطابقان)', 'متناسبة (المثلثان متشابهان)', 'لا دي ولا دي'], c: 0,
          w: 'الأضلاع المتناظرة متساوية ({{٣ = ٣}}، {{٤ = ٤}}، {{٥ = ٥}})، يبقى المثلثان {{متطابقان}}.' },
        { fig: G.sim({ marks: PR('٣', '٤', '٥', '٦', '٨', '١٠') }),
          o: ['متساوية (المثلثان متطابقان)', 'متناسبة (المثلثان متشابهان)', 'لا دي ولا دي'], c: 1,
          w: 'الأضلاع متناسبة ({{٦ ÷ ٣ = ٢}}، {{٨ ÷ ٤ = ٢}}، {{١٠ ÷ ٥ = ٢}}) والحجم مختلف، يبقى {{متشابهان}}.' },
        { fig: G.cong({ marks: EQ('٦', '٨', '١٠') }),
          o: ['متناسبة (المثلثان متشابهان)', 'متساوية (المثلثان متطابقان)', 'لا دي ولا دي'], c: 1,
          w: 'كل ضلع يساوي نظيره بالظبط ({{٦ = ٦}}، {{٨ = ٨}}، {{١٠ = ١٠}})، يبقى {{متطابقان}}.' },
        { fig: G.sim({ marks: PR('٢', '٣', '٤', '٦', '٩', '١٢') }),
          o: ['متساوية (المثلثان متطابقان)', 'متناسبة (المثلثان متشابهان)', 'لا دي ولا دي'], c: 1,
          w: 'النسب متساوية ({{٦ ÷ ٢ = ٣}}، {{٩ ÷ ٣ = ٣}}، {{١٢ ÷ ٤ = ٣}})، يبقى الأضلاع {{متناسبة}} والمثلثان متشابهان.' }
      ]
    }, a || {}))
  };
})();
      
