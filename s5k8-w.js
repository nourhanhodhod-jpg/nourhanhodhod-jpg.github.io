/* 🌸 أدوات مهارة «المحيط والمساحة» (s5k8): النشاطين التفاعليين. */
(function () {
  const { dig, fmt } = FR;
  const LQ = window.LQ = window.LQ || {};
  const G = window.S58G;

  const css = document.createElement('style');
  css.textContent = `.w58{background:#fff;border:2px solid var(--s);border-radius:20px;padding:12px 10px;margin:10px 0;box-shadow:0 4px 14px rgba(199,126,156,.10)}
.w58 .wfig{background:var(--bg);border-radius:16px;padding:2px 0}
.w58 .wt{font-weight:800;color:var(--deep);margin:0 0 4px;text-align:center}
.w58 .wp{font-size:.85rem;color:var(--a);text-align:center;margin:0 0 6px}
.w58 .wo{display:grid;grid-template-columns:1fr;gap:8px;margin-top:8px}
.w58 .wo button{border:1.6px solid var(--s);background:#fff;border-radius:14px;padding:10px 6px;font-weight:800;font-size:.92rem;line-height:1.4;font-family:inherit;color:var(--ink);min-height:46px;cursor:pointer}
.w58 .wo button.ok{border-color:#2e8b57;background:#e7f6ec;color:#1f7a45}
.w58 .wo button.no{border-color:#d64562;background:#ffe6ec;color:#b3304d}
.w58 .wf{margin:10px 0 0;font-weight:700;text-align:center;color:var(--deep);min-height:1.4em}
.w58 .wn{display:block;margin:10px auto 0}`;
  document.head.appendChild(css);

  function pick(box, o) {
    const items = o.items || [], wrap = document.createElement('div'); wrap.className = 'w58'; box.appendChild(wrap);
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

  LQ.wd58 = {
    cls1: (box, a) => pick(box, Object.assign({
      title: 'إيه القانون؟ 📐',
      items: [
        { fig: G.square({ s: 'ض' }),
          o: ['المساحة = ض × ض', 'المساحة = ٢ × ض', 'المساحة = ٤ × ض', 'المساحة = <span class="fr"><span class="fn">١</span><span class="fd">٢</span></span> × ض × ض'], c: 0,
          w: 'مساحة المربع = {{طول الضلع × طول الضلع}}. أما {{٤ × ض}} فهو المحيط.' },
        { fig: G.rect({}),
          o: ['المحيط = الطول + العرض', 'المحيط = ٢ × (الطول + العرض)', 'المحيط = الطول × العرض', 'المحيط = ٢ × الطول × العرض'], c: 1,
          w: 'المحيط بيلف حوالين الشكل، فالطول والعرض بيتكرروا مرتين: {{٢ × (الطول + العرض)}}.' },
        { fig: G.triangle({}),
          o: ['المساحة = القاعدة × الارتفاع', 'المساحة = ٢ × القاعدة × الارتفاع', 'المساحة = <span class="fr"><span class="fn">١</span><span class="fd">٢</span></span> × القاعدة × الارتفاع', 'المساحة = مجموع الأضلاع'], c: 2,
          w: 'مساحة المثلث = {{1/2 × القاعدة × الارتفاع}}، ونص القاعدة × الارتفاع هي اللي بتكمل المستطيل.' },
        { fig: G.circ({}),
          o: ['المحيط = π × نق', 'المحيط = ٢ × π × نق', 'المحيط = π × نق²', 'المحيط = ٢ × نق'], c: 1,
          w: 'محيط الدائرة = {{٢ × π × نق}}، و{{π × نق²}} دي المساحة.' },
        { fig: G.rhom({}),
          o: ['المساحة = ق١ × ق٢', 'المساحة = <span class="fr"><span class="fn">١</span><span class="fd">٢</span></span> × (ق١ + ق٢)', 'المساحة = <span class="fr"><span class="fn">١</span><span class="fd">٢</span></span> × ق١ × ق٢', 'المساحة = ٢ × ق١ × ق٢'], c: 2,
          w: 'مساحة المعين = {{1/2 × حاصل ضرب طولي القطرين}}.' }
      ]
    }, a || {})),
    cls2: (box, a) => pick(box, Object.assign({
      title: 'محيط ولا مساحة؟ ⚖️',
      items: [
        { fig: G.square({ s: 'ض' }),
          o: ['محيط', 'مساحة'], c: 0,
          w: '{{٤ × طول الضلع}} بيلف حوالين الشكل، يبقى ده {{محيط}}.' },
        { fig: G.rect({}),
          o: ['محيط', 'مساحة'], c: 1,
          w: '{{الطول × العرض}} بيملا السطح اللي جوه، يبقى ده {{مساحة}}.' },
        { fig: G.circ({}),
          o: ['محيط', 'مساحة'], c: 1,
          w: '{{π × نق²}} بتقيس السطح اللي جوه الدايرة، يبقى {{مساحة}}، ووحدتها {{سم²}}.' },
        { fig: G.triangle({}),
          o: ['محيط', 'مساحة'], c: 0,
          w: '{{مجموع أطوال الأضلاع الثلاثة}} هو اللي بيلف حوالين المثلث، يبقى {{محيط}}.' }
      ]
    }, a || {}))
  };
})();
 
