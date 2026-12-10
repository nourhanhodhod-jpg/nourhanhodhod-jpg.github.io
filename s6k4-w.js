/* 🌸 مهارة «قيم النسب المثلثية للزوايا الخاصة» (s6k4): النشاطين التفاعليين. */
(function () {
  const { dig, fmt } = FR;
  const LQ = window.LQ = window.LQ || {};
  const K = window.S640K, V = K.V, A = K.A;

  const css = document.createElement('style');
  css.textContent = `.w640{background:#fff;border:2px solid var(--s);border-radius:20px;padding:12px 10px;margin:10px 0;box-shadow:0 4px 14px rgba(199,126,156,.10)}
.w640 .wfig{background:var(--bg);border-radius:16px;padding:2px 0}
.w640 .wt{font-weight:800;color:var(--deep);margin:0 0 4px;text-align:center}
.w640 .wp{font-size:.85rem;color:#A3175A;font-weight:800;text-align:center;margin:0 0 6px}
.w640 .wq{text-align:center;font-family:'Marhey',Tahoma,sans-serif;font-weight:800;font-size:22px;color:var(--deep);padding:12px 6px;line-height:1.6}
.w640 .wo{display:grid;grid-template-columns:1fr;gap:8px;margin-top:8px}
.w640 .wo button{border:1.6px solid var(--s);background:#fff;border-radius:14px;padding:10px 6px;font-weight:800;font-size:1rem;line-height:1.5;font-family:inherit;color:var(--ink);min-height:46px;cursor:pointer}
.w640 .wo button.ok{border-color:#2e8b57;background:#e7f6ec;color:#1f7a45}
.w640 .wo button.no{border-color:#d64562;background:#ffe6ec;color:#b3304d}
.w640 .wf{margin:10px 0 0;font-weight:700;text-align:center;color:var(--deep);min-height:1.4em}
.w640 .wn{display:block;margin:10px auto 0}`;
  document.head.appendChild(css);

  function pick(box, o) {
    const items = o.items || [], wrap = document.createElement('div'); wrap.className = 'w640'; box.appendChild(wrap);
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

  const Q = h => '<div class="wq">' + h + '</div>';

  /* ---------- نشاط ١: إيه قيمة النسبة؟ ---------- */
  const cls1 = (box) => pick(box, {
    title: 'إيه قيمة النسبة؟ 🎯',
    items: [
      { fig: Q('جا ' + A('٣٠')), o: [V.half(), V.r2_2(), V.r3_2(), V.o()], c: 0, w: 'جا ٣٠° = ١/٢ من الجدول.' },
      { fig: Q('جتا ' + A('٤٥')), o: [V.half(), V.r2_2(), V.r3_2(), V.r3()], c: 1, w: 'جتا ٤٥° = √٢/٢.' },
      { fig: Q('ظا ' + A('٦٠')), o: [V.r3_3(), V.o(), V.r3(), V.half()], c: 2, w: 'ظا ٦٠° = √٣.' },
      { fig: Q('جا ' + A('٦٠')), o: [V.half(), V.r3_2(), V.r2_2(), V.o()], c: 1, w: 'جا ٦٠° = √٣/٢.' },
      { fig: Q('ظا ' + A('٣٠')), o: [V.r3(), V.r3_3(), V.o(), V.half()], c: 1, w: 'ظا ٣٠° = √٣/٣.' }
    ]
  });

  /* ---------- نشاط ٢: أي زاوية؟ ---------- */
  const cls2 = (box) => pick(box, {
    title: 'أي زاوية؟ 🎯',
    items: [
      { fig: Q('جتا θ = ' + V.half()), o: [A('٣٠'), A('٤٥'), A('٦٠')], c: 2, w: 'جتا ٦٠° = ١/٢.' },
      { fig: Q('جا θ = ' + V.r3_2()), o: [A('٣٠'), A('٤٥'), A('٦٠')], c: 2, w: 'جا ٦٠° = √٣/٢.' },
      { fig: Q('ظا θ = ' + V.o()), o: [A('٣٠'), A('٤٥'), A('٦٠')], c: 1, w: 'ظا ٤٥° = ١.' },
      { fig: Q('جتا θ = ' + V.r3_2()), o: [A('٣٠'), A('٤٥'), A('٦٠')], c: 0, w: 'جتا ٣٠° = √٣/٢.' },
      { fig: Q('ظا θ = ' + V.r3_3()), o: [A('٣٠'), A('٤٥'), A('٦٠')], c: 0, w: 'ظا ٣٠° = √٣/٣.' }
    ]
  });

  LQ.wd640 = { cls1: cls1, cls2: cls2 };
})();
                                     
