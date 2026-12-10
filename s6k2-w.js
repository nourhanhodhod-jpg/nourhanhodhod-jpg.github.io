/* 🌸 أدوات مهارة «الوتر والضلع المقابل والمجاور» (s6k2): النشاطين التفاعليين. */
(function () {
  const { dig, fmt } = FR;
  const LQ = window.LQ = window.LQ || {};
  const G = window.S620G;

  const css = document.createElement('style');
  css.textContent = `.w620{background:#fff;border:2px solid var(--s);border-radius:20px;padding:12px 10px;margin:10px 0;box-shadow:0 4px 14px rgba(199,126,156,.10)}
.w620 .wfig{background:var(--bg);border-radius:16px;padding:2px 0}
.w620 .wt{font-weight:800;color:var(--deep);margin:0 0 4px;text-align:center}
.w620 .wp{font-size:.85rem;color:#A3175A;font-weight:800;text-align:center;margin:0 0 6px}
.w620 .wo{display:grid;grid-template-columns:1fr;gap:8px;margin-top:8px}
.w620 .wo button{border:1.6px solid var(--s);background:#fff;border-radius:14px;padding:10px 6px;font-weight:800;font-size:.92rem;line-height:1.4;font-family:inherit;color:var(--ink);min-height:46px;cursor:pointer}
.w620 .wo button.ok{border-color:#2e8b57;background:#e7f6ec;color:#1f7a45}
.w620 .wo button.no{border-color:#d64562;background:#ffe6ec;color:#b3304d}
.w620 .wf{margin:10px 0 0;font-weight:700;text-align:center;color:var(--deep);min-height:1.4em}
.w620 .wn{display:block;margin:10px auto 0}`;
  document.head.appendChild(css);

  function pick(box, o) {
    const items = o.items || [], wrap = document.createElement('div'); wrap.className = 'w620'; box.appendChild(wrap);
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
      figBox.innerHTML = (it.leg || '') + (it.fig || '');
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

  const SIDES = ['أ ب', 'أ ج', 'ب ج'];
  const idxOf = h => SIDES.indexOf(h);

  /* ---------- نشاط ١: فين الوتر؟ ---------- */
  const cls1 = (box) => pick(box, {
    title: 'فين الوتر؟ 🔍',
    items: [
      { fig: G.tri({ right: 'A', rot: 0, hl: 'hyp', alt: 'مثلث قائم والوتر ملوّن' }), o: SIDES, c: idxOf('ب ج'), w: 'الوتر هو الضلع المقابل للزاوية القائمة عند أ، وهو ب ج.' },
      { fig: G.tri({ right: 'B', rot: 90, hl: 'hyp', alt: 'مثلث قائم والوتر ملوّن' }), o: SIDES, c: idxOf('أ ج'), w: 'الزاوية القائمة عند ب، فالوتر هو الضلع اللي مش بيمر بب: أ ج.' },
      { fig: G.tri({ right: 'C', rot: 180, hl: 'hyp', alt: 'مثلث قائم والوتر ملوّن' }), o: SIDES, c: idxOf('أ ب'), w: 'الزاوية القائمة عند ج، فالوتر أ ب. الوتر مش بيتأثر بمكان الزاوية في الرسم.' },
      { fig: G.tri({ right: 'A', rot: 270, hl: 'hyp', alt: 'مثلث قائم والوتر ملوّن' }), o: SIDES, c: idxOf('ب ج'), w: 'برضه الزاوية القائمة عند أ، فالوتر ب ج مهما لفّينا المثلث.' }
    ]
  });

  /* ---------- نشاط ٢: الضلع الغامق مقابل ولا مجاور؟ ---------- */
  const cls2 = (box) => pick(box, {
    title: 'الضلع الغامق: مقابل ولا مجاور ولا وتر؟ 🎯',
    leg: S620K.legend(),
    items: [
      { fig: G.tri({ right: 'A', rot: 0, ang: 'B', focus: 'ac', alt: 'الزاوية ب مميزة والضلع أ ج غامق' }), o: ['المقابل', 'المجاور', 'الوتر'], c: 0, w: 'الضلع أ ج بيقع أمام الزاوية ب ومش بيلامس رأسها، فهو المقابل.' },
      { fig: G.tri({ right: 'A', rot: 0, ang: 'B', focus: 'ab', alt: 'الزاوية ب مميزة والضلع أ ب غامق' }), o: ['المقابل', 'المجاور', 'الوتر'], c: 1, w: 'الضلع أ ب بيلامس الزاوية ب ومش الوتر، فهو المجاور.' },
      { fig: G.tri({ right: 'A', rot: 0, ang: 'C', focus: 'ab', alt: 'الزاوية ج مميزة والضلع أ ب غامق' }), o: ['المقابل', 'المجاور', 'الوتر'], c: 0, w: 'أ ب بيقع أمام الزاوية ج، فهو المقابل ليها. نفس الضلع بقى مجاور للزاوية ب!' },
      { fig: G.tri({ right: 'B', rot: 90, ang: 'A', focus: 'ac', alt: 'الزاوية أ مميزة والضلع أ ج غامق' }), o: ['المقابل', 'المجاور', 'الوتر'], c: 2, w: 'أ ج مقابل للزاوية القائمة عند ب، فهو الوتر، ومش مقابل ولا مجاور.' },
      { fig: G.tri({ right: 'C', rot: 180, ang: 'A', focus: 'bc', alt: 'الزاوية أ مميزة والضلع ب ج غامق' }), o: ['المقابل', 'المجاور', 'الوتر'], c: 0, w: 'ب ج بيقع أمام الزاوية أ ومش بيلامسها، فهو المقابل.' }
    ]
  });

  LQ.wd620 = { cls1: cls1, cls2: cls2 };
})();
        
