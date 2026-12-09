/* 🌸 أدوات مهارة «أنواع الزوايا والعلاقات بينها» (s5k1): النشاطين التفاعليين. */
(function () {
  const { dig } = FR;
  const S = window.S51 = window.S51 || {};
  const LQ = window.LQ = window.LQ || {};
  const G = window.S5G, deg = G.deg;

  const css = document.createElement('style');
  css.textContent = `.w51{background:#fff;border:2px solid var(--s);border-radius:20px;padding:12px 10px;margin:10px 0;box-shadow:0 4px 14px rgba(199,126,156,.10)}
.w51 .wfig{background:var(--bg);border-radius:16px;padding:4px 0}
.w51 .wt{font-weight:800;color:var(--deep);margin:0 0 4px;text-align:center}
.w51 .wp{font-size:.85rem;color:var(--a);text-align:center;margin:0 0 6px}
.w51 .wo{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
.w51 .wo button{border:1.6px solid var(--s);background:#fff;border-radius:14px;padding:10px 6px;font-weight:800;font-size:.95rem;line-height:1.4;font-family:inherit;color:var(--ink);min-height:46px;cursor:pointer}
.w51 .wo button.ok{border-color:#2e8b57;background:#e7f6ec;color:#1f7a45}
.w51 .wo button.no{border-color:#d64562;background:#ffe6ec;color:#b3304d}
.w51 .wf{margin:10px 0 0;font-weight:700;text-align:center;color:var(--deep);min-height:1.4em}
.w51 .wn{display:block;margin:10px auto 0}`;
  document.head.appendChild(css);

  function pick(box, o) {
    const items = o.items || [], wrap = document.createElement('div'); wrap.className = 'w51'; box.appendChild(wrap);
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
      fb.textContent = '';
      next.hidden = true;
      opts.innerHTML = '';
      it.o.forEach((txt, k) => {
        const b = document.createElement('button'); b.type = 'button'; b.textContent = txt;
        b.onclick = () => {
          if (locked) return; locked = true;
          const right = k === it.c;
          b.classList.add(right ? 'ok' : 'no');
          if (!right) { const r = opts.children[it.c]; if (r) r.classList.add('ok'); }
          if (right) score++;
          fb.textContent = (right ? 'صح 🌸 ' : 'خلي بالك 💗 ') + it.w;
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
        again.onclick = () => { i = 0; score = 0; wrap.innerHTML = ''; wrap.appendChild(title); wrap.appendChild(prog); wrap.appendChild(figBox); wrap.appendChild(opts); wrap.appendChild(fb); wrap.appendChild(next); draw(); };
        wrap.appendChild(again);
      }
    };
    draw();
  }

  LQ.wd51 = {
    kind: (box, a) => pick(box, Object.assign({
      title: 'صنّفي الزاوية 🔎',
      items: [
        { fig: G.ang({ deg: 40, label: deg(40), alt: 'زاوية حادة' }), o: ['حادة', 'قائمة', 'منفرجة', 'مستقيمة'], c: 0, w: '{{٤٠}}° أصغر من {{٩٠}}°، يبقى حادة.' },
        { fig: G.ang({ deg: 90, label: deg(90), alt: 'زاوية قائمة' }), o: ['حادة', 'قائمة', 'منفرجة', 'مستقيمة'], c: 1, w: 'فيها مربع صغير عند الرأس وقياسها {{٩٠}}° بالظبط، يبقى قائمة.' },
        { fig: G.ang({ deg: 150, label: deg(150), alt: 'زاوية منفرجة' }), o: ['حادة', 'قائمة', 'منفرجة', 'مستقيمة'], c: 2, w: '{{١٥٠}}° بين {{٩٠}}° و{{١٨٠}}°، يبقى منفرجة.' },
        { fig: G.ang({ deg: 180, label: deg(180), alt: 'زاوية مستقيمة' }), o: ['حادة', 'قائمة', 'منفرجة', 'مستقيمة'], c: 3, w: 'الضلعان على استقامة واحدة والقياس {{١٨٠}}°، يبقى مستقيمة.' }
      ]
    }, a || {})),
    rel: (box, a) => pick(box, Object.assign({
      title: 'صوّبي على الزوج 👀',
      items: [
        { fig: G.adj({ a1: 40, a2: 50, l1: deg(40), l2: deg(50), alt: 'زاويتان متجاورتان' }), o: ['متجاورتان', 'متقابلتان بالرأس', 'متتامتان', 'متكاملتان'], c: 0, w: 'ليهم نفس الرأس وضلع مشترك والمنطقة الداخلية منفصلة، يبقى متجاورتان.' },
        { fig: G.vert({ a: 40, l1: deg(40), l2: deg(40), alt: 'زاويتان متقابلتان بالرأس' }), o: ['متجاورتان', 'متقابلتان بالرأس', 'متتامتان', 'متكاملتان'], c: 1, w: 'ناتجين من تقاطع مستقيمين وقياسهم متساوي، يبقى متقابلتان بالرأس.' },
        { fig: G.compl({ a1: 30, a2: 60, l1: deg(30), l2: deg(60), alt: 'زاويتان مجموعهما ٩٠ درجة' }), o: ['متجاورتان', 'متقابلتان بالرأس', 'متتامتان', 'متكاملتان'], c: 2, w: '{{٣٠ + ٦٠ = ٩٠}}°، يبقى متتامتان.' },
        { fig: G.suppl({ a1: 120, a2: 60, l1: deg(120), l2: deg(60), alt: 'زاويتان مجموعهما ١٨٠ درجة' }), o: ['متجاورتان', 'متقابلتان بالرأس', 'متتامتان', 'متكاملتان'], c: 3, w: '{{١٢٠ + ٦٠ = ١٨٠}}°، يبقى متكاملتان.' }
      ]
    }, a || {}))
  };
})();
      
