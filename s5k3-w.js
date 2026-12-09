/* 🌸 أدوات مهارة «مجموع زوايا المثلث» (s5k3): النشاطين التفاعليين. */
(function () {
  const { dig } = FR;
  const S = window.S53 = window.S53 || {};
  const LQ = window.LQ = window.LQ || {};
  const G = window.S53G, deg = G.deg;

  const css = document.createElement('style');
  css.textContent = `.w53{background:#fff;border:2px solid var(--s);border-radius:20px;padding:12px 10px;margin:10px 0;box-shadow:0 4px 14px rgba(199,126,156,.10)}
.w53 .wfig{background:var(--bg);border-radius:16px;padding:2px 0}
.w53 .wt{font-weight:800;color:var(--deep);margin:0 0 4px;text-align:center}
.w53 .wp{font-size:.85rem;color:var(--a);text-align:center;margin:0 0 6px}
.w53 .wo{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
.w53 .wo button{border:1.6px solid var(--s);background:#fff;border-radius:14px;padding:10px 6px;font-weight:800;font-size:.92rem;line-height:1.4;font-family:inherit;color:var(--ink);min-height:46px;cursor:pointer}
.w53 .wo button.ok{border-color:#2e8b57;background:#e7f6ec;color:#1f7a45}
.w53 .wo button.no{border-color:#d64562;background:#ffe6ec;color:#b3304d}
.w53 .wf{margin:10px 0 0;font-weight:700;text-align:center;color:var(--deep);min-height:1.4em}
.w53 .wn{display:block;margin:10px auto 0}`;
  document.head.appendChild(css);

  function pick(box, o) {
    const items = o.items || [], wrap = document.createElement('div'); wrap.className = 'w53'; box.appendChild(wrap);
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

  LQ.wd53 = {
    gap: (box, a) => pick(box, Object.assign({
      title: 'كمّلي الزاوية الناقصة 🔎',
      items: [
        {
          fig: G.tri({ v: { A: deg(60), B: deg(70), C: '؟' }, hi: ['C'], alt: 'مثلث زاويتان فيه ٦٠ درجة و٧٠ درجة' }),
          o: [deg(40), deg(50), deg(60), deg(70)], c: 1, w: 'مجموع الزوايا {{١٨٠}}°، يبقى الناقصة {{١٨٠ − ٦٠ − ٧٠ = ٥٠}}°.'
        },
        {
          fig: G.tri({ v: { A: deg(90), B: deg(45), C: '؟' }, hi: ['C'], alt: 'مثلث قائم الزاوية فيه ٩٠ درجة و٤٥ درجة' }),
          o: [deg(45), deg(55), deg(90), deg(135)], c: 0, w: '{{١٨٠ − ٩٠ − ٤٥ = ٤٥}}°، والمثلث ده متساوي الساقين كمان.'
        },
        {
          fig: G.tri({ v: { A: deg(120), B: deg(35), C: '؟' }, hi: ['C'], alt: 'مثلث منفرج الزاوية فيه ١٢٠ درجة و٣٥ درجة' }),
          o: [deg(25), deg(35), deg(45), deg(60)], c: 0, w: '{{١٨٠ − ١٢٠ − ٣٥ = ٢٥}}°، والمثلث ده منفرج عشان فيه زاوية أكبر من ٩٠.'
        },
        {
          fig: G.tri({ v: { A: deg(80), B: deg(80), C: '؟' }, hi: ['C'], alt: 'مثلث متساوي الساقين زاويتا القاعدة ٨٠ درجة' }),
          o: [deg(20), deg(40), deg(80), deg(100)], c: 0, w: '{{١٨٠ − ٨٠ − ٨٠ = ٢٠}}°، ودي زاوية الرأس.'
        }
      ]
    }, a || {})),
    out: (box, a) => pick(box, Object.assign({
      title: 'صوّبي على الزاوية الخارجية 👀',
      items: [
        {
          fig: G.ext({ av: deg(40), bv: deg(60), xv: '؟', alt: 'مثلث زاويتاه البعيدتان ٤٠ و٦٠ درجة والزاوية الخارجية مطلوبة' }),
          o: [deg(80), deg(100), deg(120), deg(140)], c: 1, w: 'الخارجية = مجموع البعيدتين = {{٤٠ + ٦٠ = ١٠٠}}°.'
        },
        {
          fig: G.ext({ av: deg(55), bv: deg(75), xv: '؟', alt: 'مثلث زاويتاه البعيدتان ٥٥ و٧٥ درجة' }),
          o: [deg(110), deg(120), deg(130), deg(150)], c: 2, w: '{{٥٥ + ٧٥ = ١٣٠}}°، وبرضه {{١٨٠ − ٥٠ = ١٣٠}} لأن الداخلية المجاورة ٥٠.'
        },
        {
          fig: G.ext({ av: deg(35), bv: deg(85), xv: '؟', alt: 'مثلث زاويتاه البعيدتان ٣٥ و٨٥ درجة' }),
          o: [deg(100), deg(110), deg(120), deg(130)], c: 2, w: '{{٣٥ + ٨٥ = ١٢٠}}°.'
        },
        {
          fig: G.ext({ av: deg(70), bv: deg(45), xv: '؟', alt: 'مثلث زاويتاه البعيدتان ٧٠ و٤٥ درجة' }),
          o: [deg(105), deg(115), deg(125), deg(135)], c: 1, w: '{{٧٠ + ٤٥ = ١١٥}}°، والداخلية المجاورة بتبقى {{٦٥}}° ومجموعهم {{١٨٠}}.'
        }
      ]
    }, a || {}))
  };
})();
            
