/* 🌸 مهارة «الزوايا الموجبة والسالبة» (s6k6): النشاطين التفاعليين. */
(function () {
  const { dig, fmt } = FR;
  const LQ = window.LQ = window.LQ || {};
  const K = window.S660K, D = K.D, DG = K.DG, axFig = K.axFig;

  const css = document.createElement('style');
  css.textContent = `.w660{background:#fff;border:2px solid var(--s);border-radius:20px;padding:12px 10px;margin:10px 0;box-shadow:0 4px 14px rgba(199,126,156,.10)}
.w660 .wfig{background:var(--bg);border-radius:16px;padding:2px 0}
.w660 .wt{font-weight:800;color:var(--deep);margin:0 0 4px;text-align:center}
.w660 .wp{font-size:.85rem;color:#A3175A;font-weight:800;text-align:center;margin:0 0 6px}
.w660 .wq{text-align:center;font-family:'Marhey',Tahoma,sans-serif;font-weight:800;font-size:19px;color:var(--deep);padding:10px 6px;line-height:1.7}
.w660 .wo{display:grid;grid-template-columns:1fr;gap:8px;margin-top:8px}
.w660 .wo button{border:1.6px solid var(--s);background:#fff;border-radius:14px;padding:10px 6px;font-weight:800;font-size:1rem;line-height:1.5;font-family:inherit;color:var(--ink);min-height:46px;cursor:pointer}
.w660 .wo button.ok{border-color:#2e8b57;background:#e7f6ec;color:#1f7a45}
.w660 .wo button.no{border-color:#d64562;background:#ffe6ec;color:#b3304d}
.w660 .wf{margin:10px 0 0;font-weight:700;text-align:center;color:var(--deep);min-height:1.4em}
.w660 .wn{display:block;margin:10px auto 0}`;
  document.head.appendChild(css);

  function pick(box, o) {
    const items = o.items || [], wrap = document.createElement('div'); wrap.className = 'w660'; box.appendChild(wrap);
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
  const FIG = (a, cap) => '<div style="max-width:190px;margin:0 auto">' + axFig(a, { cap1: '', cap2: cap || '' }) + '</div>';

  /* ---------- نشاط ١: موجب ولا سالب؟ ---------- */
  const cls1 = (box) => pick(box, {
    title: 'موجب ولا سالب؟ 🧭',
    items: [
      { fig: FIG(50, 'الضلع بيتحرك عكس عقارب الساعة'), o: ['موجبة', 'سالبة', 'صفر'], c: 0, w: 'الدوران عكس عقارب الساعة، يبقى الزاوية موجبة: ' + DG(50) + '.' },
      { fig: FIG(-70, 'الضلع بيتحرك مع عقارب الساعة'), o: ['موجبة', 'سالبة', 'صفر'], c: 1, w: 'الدوران مع عقارب الساعة، يبقى الزاوية سالبة: ' + DG(-70) + '.' },
      { fig: FIG(130, 'الضلع بيتحرك عكس عقارب الساعة'), o: ['سالبة', 'موجبة', 'صفر'], c: 1, w: 'الاتجاه عكس عقارب الساعة دايماً موجب، مهما كبر القياس: ' + DG(130) + '.' },
      { fig: FIG(-25, 'الضلع بيتحرك مع عقارب الساعة'), o: ['موجبة', 'صفر', 'سالبة'], c: 2, w: 'مع عقارب الساعة يبقى سالبة، حتى لو الرقم صغير: ' + DG(-25) + '.' },
      { fig: Q('زاوية قياسها ' + DG(-160) + '<br>هي موجبة ولا سالبة؟'), o: ['موجبة', 'سالبة', 'مفيش دوران'], c: 1, w: 'الإشارة اللي قدام الرقم هي اللي بتحدد: ' + DG(-160) + ' سالبة، والضلع بيتحرك مع عقارب الساعة.' }
    ]
  });

  /* ---------- نشاط ٢: اتجاه الدوران من القياس ---------- */
  const cls2 = (box) => pick(box, {
    title: 'اتجاه الدوران من القياس 🎯',
    items: [
      { fig: Q('قياس الزاوية ' + DG(90)), o: ['عكس عقارب الساعة', 'مع عقارب الساعة', 'مفيش دوران'], c: 0, w: 'الإشارة موجبة، يبقى الدوران عكس عقارب الساعة.' },
      { fig: Q('قياس الزاوية ' + DG(-45)), o: ['عكس عقارب الساعة', 'مع عقارب الساعة', 'مفيش دوران'], c: 1, w: 'الإشارة سالبة، يبقى الدوران مع عقارب الساعة.' },
      { fig: Q('قياس الزاوية ' + DG(0)), o: ['عكس عقارب الساعة', 'مع عقارب الساعة', 'مفيش دوران'], c: 2, w: 'الصفر يعني الضلع ما اتحركش، مفيش دوران.' },
      { fig: Q('قياس الزاوية ' + DG(-180)), o: ['عكس عقارب الساعة', 'مع عقارب الساعة', 'مفيش دوران'], c: 1, w: 'السالب دايماً مع عقارب الساعة، و١٨٠ درجة نص دورة كاملة في الاتجاه ده.' },
      { fig: Q('قياس الزاوية ' + DG(300)), o: ['مع عقارب الساعة', 'مفيش دوران', 'عكس عقارب الساعة'], c: 2, w: 'الإشارة موجبة، يبقى عكس عقارب الساعة، والرقم كبير بس الاتجاه ما بيتغيرش.' }
    ]
  });

  LQ.wd660 = { cls1: cls1, cls2: cls2 };
})();
                                                                            
