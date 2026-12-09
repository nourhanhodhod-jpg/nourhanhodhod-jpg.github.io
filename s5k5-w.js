/* 🌸 أدوات مهارة «عناصر المثلث» (s5k5): النشاطين التفاعليين. */
(function () {
  const { dig, fmt } = FR;
  const S = window.S55 = window.S55 || {};
  const LQ = window.LQ = window.LQ || {};
  const G = window.S55G;

  const css = document.createElement('style');
  css.textContent = `.w55{background:#fff;border:2px solid var(--s);border-radius:20px;padding:12px 10px;margin:10px 0;box-shadow:0 4px 14px rgba(199,126,156,.10)}
.w55 .wfig{background:var(--bg);border-radius:16px;padding:2px 0}
.w55 .wt{font-weight:800;color:var(--deep);margin:0 0 4px;text-align:center}
.w55 .wp{font-size:.85rem;color:var(--a);text-align:center;margin:0 0 6px}
.w55 .wo{display:grid;grid-template-columns:1fr;gap:8px;margin-top:8px}
.w55 .wo button{border:1.6px solid var(--s);background:#fff;border-radius:14px;padding:10px 6px;font-weight:800;font-size:.92rem;line-height:1.4;font-family:inherit;color:var(--ink);min-height:46px;cursor:pointer}
.w55 .wo button.ok{border-color:#2e8b57;background:#e7f6ec;color:#1f7a45}
.w55 .wo button.no{border-color:#d64562;background:#ffe6ec;color:#b3304d}
.w55 .wf{margin:10px 0 0;font-weight:700;text-align:center;color:var(--deep);min-height:1.4em}
.w55 .wn{display:block;margin:10px auto 0}`;
  document.head.appendChild(css);

  function pick(box, o) {
    const items = o.items || [], wrap = document.createElement('div'); wrap.className = 'w55'; box.appendChild(wrap);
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

  const NM = { A: 'أ', B: 'ب', C: 'ج' };
  LQ.wd55 = {
    cls1: (box, a) => pick(box, Object.assign({
      title: 'سمّي القطعة المرسومة 🔎',
      items: [
        { fig: G.med({ nm: NM, alt: 'مثلث فيه قطعة من الرأس أ إلى منتصف ب ج' }),
          o: ['متوسط', 'ارتفاع', 'منصف زاوية', 'عمود منصف'], c: 0,
          w: 'القطعة بتوصل الرأس أ بمنتصف الضلع المقابل (ب ج)، يبقى دي متوسط.' },
        { fig: G.alt({ nm: NM, alt: 'مثلث فيه قطعة عمودية من الرأس أ على ب ج' }),
          o: ['متوسط', 'ارتفاع', 'منصف زاوية', 'عمود منصف'], c: 1,
          w: 'القطعة عمودية على الضلع المقابل (فيه علامة الزاوية القائمة)، يبقى دي ارتفاع.' },
        { fig: G.bis({ nm: NM, alt: 'مثلث فيه قطعة تقسم زاوية الرأس لنصين متساويين' }),
          o: ['متوسط', 'ارتفاع', 'منصف زاوية', 'عمود منصف'], c: 2,
          w: 'القطعة قسمت زاوية الرأس أ لزاويتين متساويتين، يبقى دي منصف زاوية.' },
        { fig: G.pbis({ nm: NM, alt: 'مثلث والعمود المنصف للضلع ب ج' }),
          o: ['متوسط', 'ارتفاع', 'منصف زاوية', 'عمود منصف'], c: 3,
          w: 'القطعة عمودية على ب ج وبتمر بمنتصفها، يبقى دي عمود منصف.' }
      ]
    }, a || {})),
    cls2: (box, a) => pick(box, Object.assign({
      title: 'نقطة التقاطع دي اسمها إيه؟ 🎯',
      items: [
        { fig: G.three('med', { nm: NM, alt: 'المتوسطات الثلاثة ونقطة تقاطعها' }),
          o: ['مركز الثقل', 'مركز الارتفاعات', 'مركز الدائرة الداخلية', 'مركز الدائرة الخارجية'], c: 0,
          w: 'المتوسطات الثلاثة تتقاطع في نقطة واحدة اسمها مركز الثقل.' },
        { fig: G.three('alt', { nm: NM, alt: 'الارتفاعات الثلاثة ونقطة تقاطعها' }),
          o: ['مركز الثقل', 'مركز الارتفاعات', 'مركز الدائرة الداخلية', 'مركز الدائرة الخارجية'], c: 1,
          w: 'الارتفاعات الثلاثة تتقاطع في نقطة اسمها مركز الارتفاعات.' },
        { fig: G.three('bis', { nm: NM, alt: 'منصفات الزوايا الثلاثة ونقطة تقاطعها' }),
          o: ['مركز الثقل', 'مركز الارتفاعات', 'مركز الدائرة الداخلية', 'مركز الدائرة الخارجية'], c: 2,
          w: 'منصفات الزوايا الثلاثة تتقاطع في مركز الدائرة الداخلية.' },
        { fig: G.three('pbis', { nm: NM, alt: 'الأعمدة المنصفة الثلاثة ونقطة تقاطعها' }),
          o: ['مركز الثقل', 'مركز الارتفاعات', 'مركز الدائرة الداخلية', 'مركز الدائرة الخارجية'], c: 3,
          w: 'الأعمدة المنصفة للأضلاع تتقاطع في مركز الدائرة الخارجية.' }
      ]
    }, a || {}))
  };
})();
