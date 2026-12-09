/* 🌸 أدوات مهارة «أساسيات الدائرة» (s5k10): النشاطين التفاعليين. */
(function () {
  const { dig, fmt } = FR;
  const LQ = window.LQ = window.LQ || {};
  const G = window.S510G;

  const css = document.createElement('style');
  css.textContent = `.w510{background:#fff;border:2px solid var(--s);border-radius:20px;padding:12px 10px;margin:10px 0;box-shadow:0 4px 14px rgba(199,126,156,.10)}
.w510 .wfig{background:var(--bg);border-radius:16px;padding:2px 0}
.w510 .wt{font-weight:800;color:var(--deep);margin:0 0 4px;text-align:center}
.w510 .wp{font-size:.85rem;color:#A3175A;font-weight:800;text-align:center;margin:0 0 6px}
.w510 .wo{display:grid;grid-template-columns:1fr;gap:8px;margin-top:8px}
.w510 .wo button{border:1.6px solid var(--s);background:#fff;border-radius:14px;padding:10px 6px;font-weight:800;font-size:.92rem;line-height:1.4;font-family:inherit;color:var(--ink);min-height:46px;cursor:pointer}
.w510 .wo button.ok{border-color:#2e8b57;background:#e7f6ec;color:#1f7a45}
.w510 .wo button.no{border-color:#d64562;background:#ffe6ec;color:#b3304d}
.w510 .wf{margin:10px 0 0;font-weight:700;text-align:center;color:var(--deep);min-height:1.4em}
.w510 .wn{display:block;margin:10px auto 0}`;
  document.head.appendChild(css);

  function pick(box, o) {
    const items = o.items || [], wrap = document.createElement('div'); wrap.className = 'w510'; box.appendChild(wrap);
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

  LQ.wd510 = {
    cls1: (box, a) => pick(box, Object.assign({
      title: 'فين العنصر؟ 🔵',
      items: [
        { fig: G.radius({ rl: 'نق' }),
          o: ['القطر', 'نصف القطر', 'الوتر', 'القوس'], c: 1,
          w: 'القطعة من المركز لمحيط الدائرة هي {{نصف القطر}}.' },
        { fig: G.diameter({ dl: 'ق' }),
          o: ['الوتر', 'نصف القطر', 'القطر', 'القوس'], c: 2,
          w: 'القطعة اللي بتمر بالمركز وطرفيها على المحيط هي {{القطر}}.' },
        { fig: G.chord({ wl: 'و' }),
          o: ['القطر', 'الوتر', 'نصف القطر', 'القوس'], c: 1,
          w: 'أي قطعة بين نقطتين على المحيط هي {{وتر}}، ولو ممرتش بالمركز تفضل وتر مش قطر.' },
        { fig: G.arc({ al: 'قوس' }),
          o: ['القوس', 'الوتر', 'القطر', 'نصف القطر'], c: 0,
          w: 'الجزء المنحني من المحيط بين نقطتين هو {{القوس}}.' },
        { fig: G.center({}),
          o: ['القوس', 'الوتر', 'المركز', 'القطر'], c: 2,
          w: 'النقطة اللي في المنتصف وكل النقاط على بُعد متساوٍ منها هي {{المركز}}.' }
      ]
    }, a || {})),
    cls2: (box, a) => pick(box, Object.assign({
      title: 'القطر ولا نصف القطر؟ ⚖️',
      items: [
        { fig: '',
          o: ['{{١٤}} سم', '{{٣٫٥}} سم', '{{٤٩}} سم'], c: 0,
          w: 'دائرة نصف قطرها {{٧}} سم يبقى قطرها {{٢ × ٧ = ١٤}} سم.' },
        { fig: '',
          o: ['{{٢٠}} سم', '{{٥}} سم', '{{١٠}} سم'], c: 1,
          w: 'دائرة قطرها {{١٠}} سم يبقى نصف قطرها {{١٠ ÷ ٢ = ٥}} سم.' },
        { fig: '',
          o: ['{{٢٤}} سم', '{{٦}} سم', '{{١٢}} سم'], c: 2,
          w: 'دائرة نصف قطرها {{٦}} سم يبقى قطرها {{١٢}} سم.' },
        { fig: '',
          o: ['{{٣٦}} سم', '{{٩}} سم', '{{١٨}} سم'], c: 1,
          w: 'دائرة قطرها {{١٨}} سم يبقى نصف قطرها {{٩}} سم.' }
      ]
    }, a || {}))
  };
})();
