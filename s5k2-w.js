/* 🌸 أدوات مهارة «الزوايا الناتجة عن مستقيمين متوازيين وقاطع» (s5k2): النشاطين التفاعليين. */
(function () {
  const { dig } = FR;
  const S = window.S52 = window.S52 || {};
  const LQ = window.LQ = window.LQ || {};
  const G = window.S52G, deg = G.deg;

  const css = document.createElement('style');
  css.textContent = `.w52{background:#fff;border:2px solid var(--s);border-radius:20px;padding:12px 10px;margin:10px 0;box-shadow:0 4px 14px rgba(199,126,156,.10)}
.w52 .wfig{background:var(--bg);border-radius:16px;padding:2px 0}
.w52 .wt{font-weight:800;color:var(--deep);margin:0 0 4px;text-align:center}
.w52 .wp{font-size:.85rem;color:var(--a);text-align:center;margin:0 0 6px}
.w52 .wo{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
.w52 .wo button{border:1.6px solid var(--s);background:#fff;border-radius:14px;padding:10px 6px;font-weight:800;font-size:.92rem;line-height:1.4;font-family:inherit;color:var(--ink);min-height:46px;cursor:pointer}
.w52 .wo button.ok{border-color:#2e8b57;background:#e7f6ec;color:#1f7a45}
.w52 .wo button.no{border-color:#d64562;background:#ffe6ec;color:#b3304d}
.w52 .wf{margin:10px 0 0;font-weight:700;text-align:center;color:var(--deep);min-height:1.4em}
.w52 .wn{display:block;margin:10px auto 0}`;
  document.head.appendChild(css);

  function pick(box, o) {
    const items = o.items || [], wrap = document.createElement('div'); wrap.className = 'w52'; box.appendChild(wrap);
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

  const OPTS = ['متناظرتين', 'متبادلتين داخليًا', 'متحالفتين داخليًا', 'متبادلتين خارجيًا'];

  LQ.wd52 = {
    kind: (box, a) => pick(box, Object.assign({
      title: 'صنّفي الزوج 🔎',
      items: [
        {
          fig: G.par({ hi: [1, 5], v: { 1: deg(70), 5: deg(70) }, alt: 'زاويتان في نفس الموضع عند المستقيمين' }),
          o: OPTS, c: 0, w: 'الزاويتان في نفس الموضع (فوق شمال عند التقاطعين)، وقياسهم متساوي، يبقى متناظرتين.'
        },
        {
          fig: G.par({ hi: [3, 5], v: { 3: deg(65), 5: deg(65) }, alt: 'زاويتان بين المستقيمين على جهتين مختلفتين من القاطع' }),
          o: OPTS, c: 1, w: 'الزاويتان بين المستقيمين المتوازيين، وكل واحدة على جهة مختلفة من القاطع، يبقى متبادلتين داخليًا.'
        },
        {
          fig: G.par({ hi: [1, 7], alt: 'زاويتان خارج المستقيمين على جهتين مختلفتين من القاطع' }),
          o: OPTS, c: 3, w: 'الزاويتان برّه المستقيمين المتوازيين، وكل واحدة على جهة مختلفة من القاطع، يبقى متبادلتين خارجيًا.'
        },
        {
          fig: G.par({ hi: [3, 6], v: { 3: deg(75), 6: deg(105) }, alt: 'زاويتان بين المستقيمين على نفس جهة القاطع' }),
          o: OPTS, c: 2, w: 'الزاويتان بين المستقيمين وعلى نفس جهة القاطع، ومجموعهم {{٧٥ + ١٠٥ = ١٨٠}}°، يبقى متحالفتين داخليًا.'
        }
      ]
    }, a || {})),
    rel: (box, a) => pick(box, Object.assign({
      title: 'صوّبي على القياس 👀',
      items: [
        {
          fig: G.par({ hi: [1, 5], v: { 1: deg(85), 5: '؟' }, alt: 'زاويتان متناظرتان إحداهما ٨٥ درجة' }),
          o: [deg(85), deg(95), deg(115)], c: 0, w: 'المتناظرتان متساويتان، يبقى قياسها {{٨٥}}° زي التانية.'
        },
        {
          fig: G.par({ hi: [4, 6], v: { 4: deg(120), 6: '؟' }, alt: 'زاويتان متبادلتان داخليًا إحداهما ١٢٠ درجة' }),
          o: [deg(60), deg(120), deg(240)], c: 1, w: 'المتبادلتان داخليًا متساويتان، يبقى {{١٢٠}}°.'
        },
        {
          fig: G.par({ hi: [1, 8], v: { 1: deg(110), 8: '؟' }, alt: 'زاويتان متحالفتان خارجيًا إحداهما ١١٠ درجة' }),
          o: [deg(70), deg(110), deg(90)], c: 0, w: 'المتحالفتان خارجيًا مجموعهم {{١٨٠}}°، يبقى {{١٨٠ − ١١٠ = ٧٠}}°.'
        },
        {
          fig: G.par({ hi: [3, 6], v: { 3: deg(65), 6: '؟' }, alt: 'زاويتان متحالفتان داخليًا إحداهما ٦٥ درجة' }),
          o: [deg(65), deg(115), deg(135)], c: 1, w: 'المتحالفتان داخليًا مجموعهم {{١٨٠}}°، يبقى {{١٨٠ − ٦٥ = ١١٥}}°.'
        }
      ]
    }, a || {}))
  };
})();
            
