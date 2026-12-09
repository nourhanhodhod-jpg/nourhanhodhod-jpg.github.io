/* 🌸 أدوات مهارة «المثلث القائم وأضلاعه» (s6k1): النشاطين التفاعليين. */
(function () {
  const { dig, fmt } = FR;
  const LQ = window.LQ = window.LQ || {};
  const G = window.S610G;

  const css = document.createElement('style');
  css.textContent = `.w610{background:#fff;border:2px solid var(--s);border-radius:20px;padding:12px 10px;margin:10px 0;box-shadow:0 4px 14px rgba(199,126,156,.10)}
.w610 .wfig{background:var(--bg);border-radius:16px;padding:2px 0}
.w610 .wt{font-weight:800;color:var(--deep);margin:0 0 4px;text-align:center}
.w610 .wp{font-size:.85rem;color:#A3175A;font-weight:800;text-align:center;margin:0 0 6px}
.w610 .wo{display:grid;grid-template-columns:1fr;gap:8px;margin-top:8px}
.w610 .wo button{border:1.6px solid var(--s);background:#fff;border-radius:14px;padding:10px 6px;font-weight:800;font-size:.92rem;line-height:1.4;font-family:inherit;color:var(--ink);min-height:46px;cursor:pointer}
.w610 .wo button.ok{border-color:#2e8b57;background:#e7f6ec;color:#1f7a45}
.w610 .wo button.no{border-color:#d64562;background:#ffe6ec;color:#b3304d}
.w610 .wf{margin:10px 0 0;font-weight:700;text-align:center;color:var(--deep);min-height:1.4em}
.w610 .wn{display:block;margin:10px auto 0}`;
  document.head.appendChild(css);

  function pick(box, o) {
    const items = o.items || [], wrap = document.createElement('div'); wrap.className = 'w610'; box.appendChild(wrap);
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
      figBox.innerHTML = it.fig || '';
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

  const L = ['أ', 'ب', 'ج'];

  /* ---------- نشاط ١: فين الزاوية القائمة؟ ---------- */
  const cls1 = (box) => pick(box, {
    title: 'فين الزاوية القائمة؟ 🔍',
    items: [
      { fig: G.tri({ right: 'A', rot: 0, noMark: true, alt: 'مثلث والزاوية القائمة عند أ' }), o: L, c: 0, w: 'الرأس أ هو اللي فيه الزاوية القائمة، وشكل المثلث بيوضّح إن الضلعين اللي عنده متعامدين.' },
      { fig: G.tri({ right: 'B', rot: 90, noMark: true, alt: 'مثلث والزاوية القائمة عند ب' }), o: L, c: 1, w: 'الزاوية القائمة عند B، والضلع المقابل ليها هو الوتر.' },
      { fig: G.tri({ right: 'C', rot: 180, noMark: true, alt: 'مثلث والزاوية القائمة عند ج' }), o: L, c: 2, w: 'الزاوية القائمة عند C، ومكانها في الرسم مش مهم.' },
      { fig: G.tri({ right: 'A', rot: 270, noMark: true, alt: 'مثلث والزاوية القائمة عند أ في وضع مختلف' }), o: L, c: 0, w: 'برضه عند A، حتى لو المثلث اتلف لفوق أو تحت.' }
    ]
  });

  /* ---------- نشاط ٢: الوتر ولا ضلع قائم؟ ---------- */
  const cls2 = (box) => pick(box, {
    title: 'الضلع الملوّن: الوتر ولا ضلع قائم؟ 🎯',
    items: [
      { fig: G.tri({ right: 'A', rot: 0, hl: 'hyp', alt: 'الضلع الملوّن هو الوتر' }), o: ['الوتر', 'ضلع قائم'], c: 0, w: 'الضلع الملوّن مقابل للزاوية القائمة، فهو الوتر، وهو أطول ضلع.' },
      { fig: G.tri({ right: 'B', rot: 90, hl: 'legA', alt: 'الضلع الملوّن ضلع قائم' }), o: ['الوتر', 'ضلع قائم'], c: 1, w: 'الضلع الملوّن بيلتقي مع الضلع التاني عند الزاوية القائمة، فهو ضلع قائم.' },
      { fig: G.tri({ right: 'C', rot: 180, hl: 'hyp', alt: 'الضلع الملوّن هو الوتر' }), o: ['الوتر', 'ضلع قائم'], c: 0, w: 'الوتر دايمًا مقابل الزاوية القائمة، ومهما اتغيّر مكانها.' },
      { fig: G.tri({ right: 'A', rot: 270, hl: 'legB', alt: 'الضلع الملوّن ضلع قائم' }), o: ['الوتر', 'ضلع قائم'], c: 1, w: 'الضلع ده واحد من الضلعين المتعامدين، يعني ضلع قائم.' }
    ]
  });

  LQ.wd610 = { cls1: cls1, cls2: cls2 };
})();
      
