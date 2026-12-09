/* 🌸 أدوات مهارة «التطابق والتشابه» (s5k6): النشاطين التفاعليين. */
(function () {
  const { dig, fmt } = FR;
  const LQ = window.LQ = window.LQ || {};
  const G = window.S56G;

  const css = document.createElement('style');
  css.textContent = `.w56{background:#fff;border:2px solid var(--s);border-radius:20px;padding:12px 10px;margin:10px 0;box-shadow:0 4px 14px rgba(199,126,156,.10)}
.w56 .wfig{background:var(--bg);border-radius:16px;padding:2px 0}
.w56 .wt{font-weight:800;color:var(--deep);margin:0 0 4px;text-align:center}
.w56 .wp{font-size:.85rem;color:var(--a);text-align:center;margin:0 0 6px}
.w56 .wo{display:grid;grid-template-columns:1fr;gap:8px;margin-top:8px}
.w56 .wo button{border:1.6px solid var(--s);background:#fff;border-radius:14px;padding:10px 6px;font-weight:800;font-size:.92rem;line-height:1.4;font-family:inherit;color:var(--ink);min-height:46px;cursor:pointer}
.w56 .wo button.ok{border-color:#2e8b57;background:#e7f6ec;color:#1f7a45}
.w56 .wo button.no{border-color:#d64562;background:#ffe6ec;color:#b3304d}
.w56 .wf{margin:10px 0 0;font-weight:700;text-align:center;color:var(--deep);min-height:1.4em}
.w56 .wn{display:block;margin:10px auto 0}`;
  document.head.appendChild(css);

  function pick(box, o) {
    const items = o.items || [], wrap = document.createElement('div'); wrap.className = 'w56'; box.appendChild(wrap);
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

  const LBL = (a, b) => [
    { t: 'side', k: 'AB', n: 1, lab: a, lab2: b, d: 16 },
    { t: 'side', k: 'BC', n: 2, lab: a, lab2: b, d: 16 },
    { t: 'side', k: 'CA', n: 3, lab: a, lab2: b, d: 22 }
  ];

  LQ.wd56 = {
    cls1: (box, a) => pick(box, Object.assign({
      title: 'متطابقان ولا متشابهان؟ 🔎',
      items: [
        { fig: G.cong({ marks: [
            { t: 'side', k: 'AB', n: 1, lab: '٣', lab2: '٣', d: 18 },
            { t: 'side', k: 'BC', n: 2, lab: '٤', lab2: '٤', d: 18 },
            { t: 'side', k: 'CA', n: 3, lab: '٥', lab2: '٥', d: 22 }] }),
          o: ['متطابقان', 'متشابهان فقط', 'لا متطابقان ولا متشابهان'], c: 0,
          w: 'الأضلاع المتناظرة متساوية (٣ = ٣، ٤ = ٤، ٥ = ٥)، يبقى المثلثان متطابقان بشرط ض ض ض.' },
        { fig: G.sim({}),
          o: ['متطابقان', 'متشابهان فقط', 'لا متطابقان ولا متشابهان'], c: 1,
          w: 'الأضلاع متناسبة (٦ ÷ ٣ = ٢، ٨ ÷ ٤ = ٢، ١٠ ÷ ٥ = ٢) والزوايا المتناظرة متساوية، يبقى متشابهان، والحجم مختلف فمش متطابقين.' },
        { fig: G.crit('rhs', {}),
          o: ['متطابقان', 'متشابهان فقط', 'لا متطابقان ولا متشابهان'], c: 0,
          w: 'مثلثان قائمان تساوى فيهما الوتر وأحد الضلعين القائمين (علامة الزاوية القائمة وعلامتي الوتر موجودين على الاتنين)، يبقى متطابقان.' },
        { fig: G.scrit('aa', {}),
          o: ['متطابقان', 'متشابهان فقط', 'لا متطابقان ولا متشابهان'], c: 1,
          w: 'الزاويتان المتناظرتان متساويتان (نفس علامات الأقواس) والأحجام مختلفة، يبقى متشابهان بشرط ز ز.' }
      ]
    }, a || {})),
    cls2: (box, a) => pick(box, Object.assign({
      title: 'إيه الشرط اللي في الرسمة؟ 🎯',
      items: [
        { fig: G.crit('sss', {}),
          o: ['ضلع – ضلع – ضلع', 'ضلع – زاوية – ضلع', 'زاوية – ضلع – زاوية', 'زاوية – زاوية'], c: 0,
          w: 'العلامات على الأضلاع الثلاثة في المثلثين، ومفيش أي علامة على الزوايا، يبقى الشرط ض ض ض.' },
        { fig: G.crit('sas', {}),
          o: ['ضلع – ضلع – ضلع', 'ضلع – زاوية – ضلع', 'زاوية – ضلع – زاوية', 'زاوية – زاوية'], c: 1,
          w: 'علامتين على ضلعين + علامة على الزاوية المحصورة بينهم، يبقى الشرط ض ز ض.' },
        { fig: G.crit('asa', {}),
          o: ['ضلع – ضلع – ضلع', 'ضلع – زاوية – ضلع', 'زاوية – ضلع – زاوية', 'زاوية – زاوية'], c: 2,
          w: 'علامتين على زاويتين + علامة على الضلع المحصور بينهم، يبقى الشرط ز ض ز.' },
        { fig: G.scrit('aa', {}),
          o: ['ضلع – ضلع – ضلع', 'ضلع – زاوية – ضلع', 'زاوية – ضلع – زاوية', 'زاوية – زاوية'], c: 3,
          w: 'علامتين على زاويتين متساويتين في المثلثين، يبقى شرط التشابه ز ز.' }
      ]
    }, a || {}))
  };
})();
                              
