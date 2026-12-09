/* 🌸 أدوات مهارة «أنواع المثلثات وخواصها» (s5k4): النشاطين التفاعليين. */
(function () {
  const { dig, fmt } = FR;
  const S = window.S54 = window.S54 || {};
  const LQ = window.LQ = window.LQ || {};
  const G = window.S54G, deg = G.deg;

  const css = document.createElement('style');
  css.textContent = `.w54{background:#fff;border:2px solid var(--s);border-radius:20px;padding:12px 10px;margin:10px 0;box-shadow:0 4px 14px rgba(199,126,156,.10)}
.w54 .wfig{background:var(--bg);border-radius:16px;padding:2px 0}
.w54 .wt{font-weight:800;color:var(--deep);margin:0 0 4px;text-align:center}
.w54 .wp{font-size:.85rem;color:var(--a);text-align:center;margin:0 0 6px}
.w54 .wo{display:grid;grid-template-columns:1fr;gap:8px;margin-top:8px}
.w54 .wo button{border:1.6px solid var(--s);background:#fff;border-radius:14px;padding:10px 6px;font-weight:800;font-size:.92rem;line-height:1.4;font-family:inherit;color:var(--ink);min-height:46px;cursor:pointer}
.w54 .wo button.ok{border-color:#2e8b57;background:#e7f6ec;color:#1f7a45}
.w54 .wo button.no{border-color:#d64562;background:#ffe6ec;color:#b3304d}
.w54 .wf{margin:10px 0 0;font-weight:700;text-align:center;color:var(--deep);min-height:1.4em}
.w54 .wn{display:block;margin:10px auto 0}`;
  document.head.appendChild(css);

  function pick(box, o) {
    const items = o.items || [], wrap = document.createElement('div'); wrap.className = 'w54'; box.appendChild(wrap);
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

  const eqFig = (s, alt) => G.tri({ A: [170, 33], B: [70, 206], C: [270, 206], sd: { AB: s, BC: s, CA: s }, eq: ['AB', 'BC', 'CA'], alt: alt });
  const isoFig = (a, b, alt) => G.tri({ A: [170, 44], B: [70, 206], C: [270, 206], sd: { AB: a, BC: b, CA: a }, eq: ['AB', 'CA'], alt: alt });

  LQ.wd54 = {
    cls1: (box, a) => pick(box, Object.assign({
      title: 'صنّفي المثلث حسب أطوال أضلاعه 📏',
      items: [
        {
          fig: eqFig('٤ سم', 'مثلث أضلاعه الثلاثة ٤ سم'),
          o: ['متساوي الأضلاع', 'متساوي الساقين', 'مختلف الأضلاع'], c: 0,
          w: 'الأضلاع الثلاثة كلها {{٤}} سم، يبقى متساوي الأضلاع.'
        },
        {
          fig: isoFig('٥ سم', '٨ سم', 'مثلث ضلعان فيه ٥ سم والقاعدة ٨ سم'),
          o: ['متساوي الأضلاع', 'متساوي الساقين', 'مختلف الأضلاع'], c: 1,
          w: 'فيه ضلعان متساويان ({{٥}} سم و{{٥}} سم) والتالت مختلف، يبقى متساوي الساقين.'
        },
        {
          fig: G.tri({ A: [150, 50], B: [40, 206], C: [300, 206], sd: { AB: '٣ سم', BC: '٧ سم', CA: '٥ سم' }, alt: 'مثلث أضلاعه ٣ و٧ و٥ سم' }),
          o: ['متساوي الأضلاع', 'متساوي الساقين', 'مختلف الأضلاع'], c: 2,
          w: 'الأضلاع {{٣}} سم و{{٥}} سم و{{٧}} سم، كلها مختلفة، يبقى مختلف الأضلاع.'
        },
        {
          fig: isoFig('٦ سم', '٩ سم', 'مثلث ضلعان فيه ٦ سم والقاعدة ٩ سم'),
          o: ['متساوي الأضلاع', 'متساوي الساقين', 'مختلف الأضلاع'], c: 1,
          w: 'ضلعان {{٦}} سم والتالت {{٩}} سم، يبقى متساوي الساقين مش متساوي الأضلاع.'
        }
      ]
    }, a || {})),
    cls2: (box, a) => pick(box, Object.assign({
      title: 'صنّفي المثلث حسب قياسات زواياه 📐',
      items: [
        {
          fig: G.fit(70, 60, 50, { v: { A: deg(70), B: deg(60), C: deg(50) }, alt: 'مثلث زواياه ٧٠ و٦٠ و٥٠' }),
          o: ['حاد الزوايا', 'قائم الزاوية', 'منفرج الزاوية'], c: 0,
          w: 'كل الزوايا أصغر من {{٩٠}}° ({{٧٠}} و{{٦٠}} و{{٥٠}})، يبقى حاد الزوايا.'
        },
        {
          fig: G.tri({ A: [60, 60], B: [60, 206], C: [206, 206], rt: 'B', v: { A: deg(45), B: deg(90), C: deg(45) }, alt: 'مثلث قائم الزاوية فيه ٩٠ و٤٥ و٤٥' }),
          o: ['حاد الزوايا', 'قائم الزاوية', 'منفرج الزاوية'], c: 1,
          w: 'فيه زاوية {{٩٠}}° بالظبط، يبقى قائم الزاوية.'
        },
        {
          fig: G.fit(120, 35, 25, { v: { A: deg(120), B: deg(35), C: deg(25) }, hi: ['A'], alt: 'مثلث فيه زاوية ١٢٠ درجة' }),
          o: ['حاد الزوايا', 'قائم الزاوية', 'منفرج الزاوية'], c: 2,
          w: 'فيه زاوية {{١٢٠}}° أكبر من {{٩٠}}° وأصغر من {{١٨٠}}°، يبقى منفرج الزاوية.'
        },
        {
          fig: G.fit(80, 60, 40, { v: { A: deg(80), B: deg(60), C: deg(40) }, alt: 'مثلث زواياه ٨٠ و٦٠ و٤٠' }),
          o: ['حاد الزوايا', 'قائم الزاوية', 'منفرج الزاوية'], c: 0,
          w: 'أكبر زاوية {{٨٠}}° ولسه أصغر من {{٩٠}}°، يبقى حاد الزوايا.'
        }
      ]
    }, a || {}))
  };
})();
                                         
