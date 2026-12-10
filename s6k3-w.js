/* 🌸 أدوات مهارة «الوتر والضلع المقابل والمجاور» (s6k3): النشاطين التفاعليين. */
(function () {
  const { dig, fmt } = FR;
  const LQ = window.LQ = window.LQ || {};
  const G = window.S630G;

  const css = document.createElement('style');
  css.textContent = `.w630{background:#fff;border:2px solid var(--s);border-radius:20px;padding:12px 10px;margin:10px 0;box-shadow:0 4px 14px rgba(199,126,156,.10)}
.w630 .wfig{background:var(--bg);border-radius:16px;padding:2px 0}
.w630 .wt{font-weight:800;color:var(--deep);margin:0 0 4px;text-align:center}
.w630 .wp{font-size:.85rem;color:#A3175A;font-weight:800;text-align:center;margin:0 0 6px}
.w630 .wo{display:grid;grid-template-columns:1fr;gap:8px;margin-top:8px}
.w630 .wo button{border:1.6px solid var(--s);background:#fff;border-radius:14px;padding:10px 6px;font-weight:800;font-size:.92rem;line-height:1.4;font-family:inherit;color:var(--ink);min-height:46px;cursor:pointer}
.w630 .wo button.ok{border-color:#2e8b57;background:#e7f6ec;color:#1f7a45}
.w630 .wo button.no{border-color:#d64562;background:#ffe6ec;color:#b3304d}
.w630 .wf{margin:10px 0 0;font-weight:700;text-align:center;color:var(--deep);min-height:1.4em}
.w630 .wn{display:block;margin:10px auto 0}`;
  document.head.appendChild(css);

  function pick(box, o) {
    const items = o.items || [], wrap = document.createElement('div'); wrap.className = 'w630'; box.appendChild(wrap);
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
      figBox.innerHTML = (it.leg || o.leg || '') + (it.fig || '');
      fb.innerHTML = '';
      next.hidden = true;
      opts.innerHTML = '';
      it.o.forEach((t, k) => {
        const b = document.createElement('button'); b.type = 'button'; b.innerHTML = fmt(t);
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

  const F = (a, b) => '{{' + a + '/' + b + '}}';

  /* ---------- نشاط ١: أي نسبة تستخدم الضلعين الملوّنين؟ ---------- */
  const cls1 = (box) => pick(box, {
    title: 'أي نسبة تستخدم الضلعين الملوّنين؟ 🎯',
    leg: S630K.legend(),
    items: [
      { fig: G.tri({ right: 'A', rot: 0, ang: 'B', pick: ['opp', 'hyp'], alt: 'الزاوية ب مميزة والوتر والمقابل ملوّنين' }), o: ['جا', 'جتا', 'ظا'], c: 0, w: 'المقابل والوتر مع بعض = جا الزاوية.' },
      { fig: G.tri({ right: 'A', rot: 0, ang: 'B', pick: ['adj', 'hyp'], alt: 'الزاوية ب مميزة والوتر والمجاور ملوّنين' }), o: ['جا', 'جتا', 'ظا'], c: 1, w: 'المجاور والوتر = جتا الزاوية.' },
      { fig: G.tri({ right: 'A', rot: 0, ang: 'C', pick: ['opp', 'adj'], alt: 'الزاوية ج مميزة والمقابل والمجاور ملوّنين' }), o: ['جا', 'جتا', 'ظا'], c: 2, w: 'المقابل والمجاور (من غير الوتر) = ظا الزاوية.' },
      { fig: G.tri({ right: 'B', rot: 90, ang: 'A', pick: ['opp', 'hyp'], alt: 'الزاوية أ مميزة والوتر والمقابل ملوّنين' }), o: ['جا', 'جتا', 'ظا'], c: 0, w: 'الوتر والمقابل = جا، مهما كان مكان الزاوية القائمة.' },
      { fig: G.tri({ right: 'C', rot: 180, ang: 'A', pick: ['adj', 'opp'], alt: 'الزاوية أ مميزة والمجاور والمقابل ملوّنين' }), o: ['جا', 'جتا', 'ظا'], c: 2, w: 'المقابل والمجاور = ظا.' }
    ]
  });

  /* ---------- نشاط ٢: احسبي النسبة ---------- */
  const cls2 = (box) => pick(box, {
    title: 'احسبي النسبة من الأطوال 🔢',
    items: [
      { fig: G.tri({ right: 'A', rot: 0, ang: 'B', sides: { ab: '٣ سم', ac: '٤ سم', bc: '٥ سم' }, alt: 'مثلث أضلاعه ٣ و٤ و٥ سم والزاوية ب مميزة' }), o: ['جا ب = ' + F('٣', '٥'), 'جا ب = ' + F('٤', '٥'), 'جا ب = ' + F('٤', '٣')], c: 1, w: 'المقابل للزاوية ب هو أ ج = ٤، والوتر ب ج = ٥، يبقى جا ب = ٤/٥.' },
      { fig: G.tri({ right: 'A', rot: 0, ang: 'B', sides: { ab: '٣ سم', ac: '٤ سم', bc: '٥ سم' }, alt: 'مثلث أضلاعه ٣ و٤ و٥ سم والزاوية ب مميزة' }), o: ['جتا ب = ' + F('٣', '٥'), 'جتا ب = ' + F('٤', '٥'), 'جتا ب = ' + F('٤', '٣')], c: 0, w: 'المجاور للزاوية ب هو أ ب = ٣، والوتر ٥، يبقى جتا ب = ٣/٥.' },
      { fig: G.tri({ right: 'A', rot: 0, ang: 'C', sides: { ab: '٣ سم', ac: '٤ سم', bc: '٥ سم' }, alt: 'مثلث أضلاعه ٣ و٤ و٥ سم والزاوية ج مميزة' }), o: ['ظا ج = ' + F('٣', '٤'), 'ظا ج = ' + F('٤', '٣'), 'ظا ج = ' + F('٣', '٥')], c: 0, w: 'المقابل للزاوية ج هو أ ب = ٣، والمجاور أ ج = ٤، يبقى ظا ج = ٣/٤.' },
      { fig: G.tri({ right: 'B', rot: 90, ang: 'A', sides: { ab: '٥ سم', bc: '١٢ سم', ac: '١٣ سم' }, alt: 'مثلث أضلاعه ٥ و١٢ و١٣ سم والزاوية أ مميزة' }), o: ['جا أ = ' + F('٥', '١٣'), 'جا أ = ' + F('١٢', '١٣'), 'جا أ = ' + F('٥', '١٢')], c: 1, w: 'المقابل للزاوية أ هو ب ج = ١٢، والوتر أ ج = ١٣، يبقى جا أ = ١٢/١٣.' },
      { fig: G.tri({ right: 'C', rot: 180, ang: 'A', sides: { ac: '٦ سم', bc: '٨ سم', ab: '١٠ سم' }, alt: 'مثلث أضلاعه ٦ و٨ و١٠ سم والزاوية أ مميزة' }), o: ['ظا أ = ' + F('٦', '٨') , 'ظا أ = ' + F('٨', '٦'), 'ظا أ = ' + F('٦', '١٠')], c: 1, w: 'المقابل للزاوية أ هو ب ج = ٨، والمجاور أ ج = ٦، يبقى ظا أ = ٨/٦ = ٤/٣.' }
    ]
  });

  LQ.wd630 = { cls1: cls1, cls2: cls2 };
})();
          
