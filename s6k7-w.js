/* 🌸 مهارة «التحويل بين الدرجات والراديان» (s6k7): النشاطين التفاعليين. */
(function () {
  const { dig, fmt } = FR;
  const LQ = window.LQ = window.LQ || {};
  const K = window.S670K, DG = K.DG, D = K.D, RD = K.RD;

  const css = document.createElement('style');
  css.textContent = `.w670{background:#fff;border:2px solid var(--s);border-radius:20px;padding:12px 10px;margin:10px 0;box-shadow:0 4px 14px rgba(199,126,156,.10)}
.w670 .wt{font-weight:800;color:var(--deep);margin:0 0 4px;text-align:center}
.w670 .wp{font-size:.85rem;color:#A3175A;font-weight:800;text-align:center;margin:0 0 6px}
.w670 .wq{text-align:center;font-family:'Marhey',Tahoma,sans-serif;font-weight:800;font-size:19px;color:var(--deep);padding:10px 6px;line-height:1.7}
.w670 .wq .fr{font-size:16px}
.w670 .wo{display:grid;grid-template-columns:1fr;gap:8px;margin-top:8px}
.w670 .wo button{border:1.6px solid var(--s);background:#fff;border-radius:14px;padding:10px 6px;font-weight:800;font-size:1rem;line-height:1.5;font-family:inherit;color:var(--ink);min-height:46px;cursor:pointer}
.w670 .wo button .fr{font-size:15px}
.w670 .wo button.ok{border-color:#2e8b57;background:#e7f6ec;color:#1f7a45}
.w670 .wo button.no{border-color:#d64562;background:#ffe6ec;color:#b3304d}
.w670 .wf{margin:10px 0 0;font-weight:700;text-align:center;color:var(--deep);min-height:1.4em;font-size:.95rem}
.w670 .wn{display:block;margin:10px auto 0}`;
  document.head.appendChild(css);

  function pick(box, o) {
    const items = o.items || [], wrap = document.createElement('div'); wrap.className = 'w670'; box.appendChild(wrap);
    let i = 0, score = 0, locked = false;
    const title = document.createElement('p'); title.className = 'wt'; title.textContent = o.title;
    const prog = document.createElement('p'); prog.className = 'wp';
    const qb = document.createElement('div'); qb.className = 'wq';
    const opts = document.createElement('div'); opts.className = 'wo';
    const fb = document.createElement('p'); fb.className = 'wf';
    wrap.appendChild(title); wrap.appendChild(prog); wrap.appendChild(qb); wrap.appendChild(opts); wrap.appendChild(fb);
    const next = document.createElement('button'); next.className = 'btn wn'; next.textContent = 'اللي بعده ⬅️'; next.hidden = true; wrap.appendChild(next);

    function draw() {
      const it = items[i]; locked = false;
      prog.textContent = 'السؤال ' + dig(i + 1) + ' من ' + dig(items.length);
      qb.innerHTML = it.q;
      fb.innerHTML = ''; next.hidden = true; opts.innerHTML = '';
      it.o.forEach((t, k) => {
        const b = document.createElement('button'); b.type = 'button'; b.innerHTML = t;
        b.onclick = () => {
          if (locked) return; locked = true;
          const right = k === it.c;
          b.classList.add(right ? 'ok' : 'no');
          if (!right) { const r = opts.children[it.c]; if (r) r.classList.add('ok'); }
          if (right) score++;
          fb.innerHTML = (right ? 'صح 🌸 ' : 'خلي بالك 💗 ') + it.w;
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
          wrap.appendChild(title); wrap.appendChild(prog); wrap.appendChild(qb); wrap.appendChild(opts); wrap.appendChild(fb); wrap.appendChild(next);
          draw();
        };
        wrap.appendChild(again);
      }
    };
    draw();
  }

  const cls1 = (box) => pick(box, {
    title: 'حوّلي بنفسك 🧭',
    items: [
      { q: DG(30) + ' بالراديان =', o: [RD('π', '٦'), RD('π', '٣'), RD('π', '٤')], c: 0, w: '٣٠ × π/١٨٠ = π/٦.' },
      { q: DG(45) + ' بالراديان =', o: [RD('π', '٦'), RD('π', '٤'), RD('π', '٢')], c: 1, w: '٤٥ × π/١٨٠ = π/٤ بعد الاختصار على ٤٥.' },
      { q: DG(90) + ' بالراديان =', o: [RD('π', '٢'), RD('π', '٣'), RD('٢π', '٣')], c: 0, w: '٩٠ × π/١٨٠ = π/٢.' },
      { q: RD('π', '٣') + ' بالدرجات =', o: [DG(30), DG(60), DG(90)], c: 1, w: 'π/٣ × ١٨٠/π = ١٨٠ ÷ ٣ = ٦٠ درجة.' },
      { q: RD('٣π', '٢') + ' بالدرجات =', o: [DG(270), DG(180), DG(90)], c: 0, w: '٣ × ١٨٠ ÷ ٢ = ٢٧٠ درجة.' },
      { q: DG(360) + ' بالراديان =', o: [RD('π', '١'), RD('٢π', '١'), RD('٣π', '٢')], c: 1, w: '٣٦٠ × π/١٨٠ = ٢π.' }
    ]
  });

  const cls2 = (box) => pick(box, {
    title: 'اكتشفي التحويل الغلط 🔍',
    items: [
      { q: 'أنهي تحويل صح لـ ' + DG(60) + '؟', o: [RD('π', '٣'), RD('٣', 'π'), RD('π', '٦')], c: 0, w: '٦٠ × π/١٨٠ = π/٣. الاختيار التاني قانون مقلوب، والتالت بتاع ٣٠°.' },
      { q: 'أنهي تحويل غلط لـ ' + DG(45) + '؟', o: [RD('π', '٤'), RD('٤', 'π'), RD('π', '٤')], c: 1, w: '٤/π مقلوب: القانون بيضرب في π/١٨٠ مش ١٨٠/π.' },
      { q: 'أنهي تحويل صح لـ ' + RD('٢π', '٣') + '؟', o: [DG(120), DG(60), DG(240)], c: 0, w: '٢ × ١٨٠ ÷ ٣ = ١٢٠ درجة.' },
      { q: 'تحويل ' + DG(120) + ' اتكتب ' + RD('١٢٠', '١٨٠') + '. الغلط إيه؟', o: ['نسينا نضرب في π', 'القانون صح', 'المقام غلط'], c: 0, w: 'الصح ١٢٠ × π/١٨٠ = ٢π/٣، فـ π اتنسى في البسط.' },
      { q: 'تحويل ' + RD('π', '٦') + ' اتكتب ' + DG(6) + '. الغلط إيه؟', o: ['اتقسم على ٦ بدل ما يضرب في ٣٠', 'القانون صح', 'π اتنسى'], c: 0, w: 'π/٦ × ١٨٠/π = ٣٠ درجة، مش ٦.' },
      { q: 'أنهي كسر مش في أبسط صورة؟', o: [RD('٢π', '٤'), RD('π', '٢'), RD('٣π', '٤')], c: 0, w: '٢π/٤ = π/٢، لازم يتختصر على ٢.' }
    ]
  });

  LQ.wd670 = { cls1: cls1, cls2: cls2 };
})();
                                                                                                                            
