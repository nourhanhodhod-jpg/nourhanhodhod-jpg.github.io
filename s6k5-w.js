/* 🌸 مهارة «قياس الزوايا بالدرجات» (s6k5): النشاطين التفاعليين. */
(function () {
  const { dig, fmt } = FR;
  const LQ = window.LQ = window.LQ || {};
  const K = window.S650K, D = K.D, angFig = K.angFig;

  const css = document.createElement('style');
  css.textContent = `.w650{background:#fff;border:2px solid var(--s);border-radius:20px;padding:12px 10px;margin:10px 0;box-shadow:0 4px 14px rgba(199,126,156,.10)}
.w650 .wfig{background:var(--bg);border-radius:16px;padding:2px 0}
.w650 .wt{font-weight:800;color:var(--deep);margin:0 0 4px;text-align:center}
.w650 .wp{font-size:.85rem;color:#A3175A;font-weight:800;text-align:center;margin:0 0 6px}
.w650 .wq{text-align:center;font-family:'Marhey',Tahoma,sans-serif;font-weight:800;font-size:19px;color:var(--deep);padding:10px 6px;line-height:1.7}
.w650 .wo{display:grid;grid-template-columns:1fr;gap:8px;margin-top:8px}
.w650 .wo button{border:1.6px solid var(--s);background:#fff;border-radius:14px;padding:10px 6px;font-weight:800;font-size:1rem;line-height:1.5;font-family:inherit;color:var(--ink);min-height:46px;cursor:pointer}
.w650 .wo button.ok{border-color:#2e8b57;background:#e7f6ec;color:#1f7a45}
.w650 .wo button.no{border-color:#d64562;background:#ffe6ec;color:#b3304d}
.w650 .wf{margin:10px 0 0;font-weight:700;text-align:center;color:var(--deep);min-height:1.4em}
.w650 .wn{display:block;margin:10px auto 0}`;
  document.head.appendChild(css);

  function pick(box, o) {
    const items = o.items || [], wrap = document.createElement('div'); wrap.className = 'w650'; box.appendChild(wrap);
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

  const Q = h => '<div class="wq">' + h + '</div>';
  const FIG = (d, lab) => '<div style="max-width:170px;margin:0 auto">' + angFig(d, lab) + '</div>';

  /* ---------- نشاط ١: صنّفي الزاوية ---------- */
  const cls1 = (box) => pick(box, {
    title: 'صنّفي الزاوية 📐',
    items: [
      { fig: FIG(50, '٥٠ درجة'), o: ['حادة', 'قائمة', 'منفرجة'], c: 0, w: '٥٠ درجة أكبر من ٠ درجة وأقل من ٩٠ درجة، يبقى حادة.' },
      { fig: FIG(90, '٩٠ درجة'), o: ['حادة', 'قائمة', 'منفرجة'], c: 1, w: '٩٠ درجة بالظبط = زاوية قائمة.' },
      { fig: FIG(130, '١٣٠ درجة'), o: ['قائمة', 'منفرجة', 'مستقيمة'], c: 1, w: '١٣٠ درجة بين ٩٠ درجة و١٨٠ درجة، يبقى منفرجة.' },
      { fig: FIG(180, '١٨٠ درجة'), o: ['مستقيمة', 'منعكسة', 'كاملة'], c: 0, w: 'الضلعان على خط واحد = ١٨٠ درجة، زاوية مستقيمة.' },
      { fig: FIG(235, '٢٣٥ درجة'), o: ['منفرجة', 'مستقيمة', 'منعكسة'], c: 2, w: '٢٣٥ درجة أكبر من ١٨٠ درجة وأقل من ٣٦٠ درجة، يبقى منعكسة.' }
    ]
  });

  /* ---------- نشاط ٢: كمّلي الزاوية ---------- */
  const cls2 = (box) => pick(box, {
    title: 'كمّلي الزاوية 🎯',
    items: [
      { fig: Q('زاويتان على خط مستقيم، واحدة ٧٠ درجة<br>التانية = ؟'), o: [D('٩٠'), D('١١٠'), D('١٤٠')], c: 1, w: '١٨٠ درجة − ٧٠ درجة = ١١٠ درجة.' },
      { fig: Q('حول نقطة: ١٢٠ درجة و٨٠ درجة و٩٠ درجة<br>الرابعة = ؟'), o: [D('٦٠'), D('٧٠'), D('٩٠')], c: 1, w: '١٢٠+٨٠+٩٠ = ٢٩٠، و٣٦٠ − ٢٩٠ = ٧٠ درجة.' },
      { fig: Q('زاويتان متتامتان، واحدة ٣٥ درجة<br>التانية = ؟'), o: [D('٤٥'), D('٥٥'), D('١٤٥')], c: 1, w: '٩٠ درجة − ٣٥ درجة = ٥٥ درجة.' },
      { fig: Q('زاويتان متكاملتان، واحدة ١١٠ درجة<br>التانية = ؟'), o: [D('٦٠'), D('٧٠'), D('٩٠')], c: 1, w: '١٨٠ درجة − ١١٠ درجة = ٧٠ درجة.' },
      { fig: Q('زاويتان متتامتان، واحدة ٢٥ درجة<br>التانية = ؟'), o: [D('٥٥'), D('٦٥'), D('٧٥')], c: 1, w: '٩٠ درجة − ٢٥ درجة = ٦٥ درجة.' }
    ]
  });

  LQ.wd650 = { cls1: cls1, cls2: cls2 };
})();
          
