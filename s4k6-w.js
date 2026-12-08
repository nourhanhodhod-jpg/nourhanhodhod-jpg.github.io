/* 🌸 أدوات مهارة «قراءة ورسم التمثيلات البيانية» (s4k6)
   ثلاث أدوات: حطّي النقطة في مكانها (نشاط تفاعلي)، اقرأي الرسم، واختيار من متعدد عادي. */
(function () {
  const { dig, fmt } = FR;
  const D6 = window.D6;
  const nl = D6.nl;

  const css = document.createElement('style');
  css.textContent = `.lq13{border:2px dashed var(--p);border-radius:18px;padding:12px;margin:12px 0;background:#fff}
.lq13 p{margin:4px 0 8px}
.lq13 .opts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.lq13 .opt{font:inherit;border:2px solid var(--p);background:#fff;border-radius:14px;padding:8px 14px;cursor:pointer;color:var(--ink);min-height:46px;width:auto;margin:0;flex:1 1 auto;min-width:120px;text-align:center}
.lq13 .opt.ok{background:#dff3e4;border-color:#2e8b57}
.lq13 .opt.no{background:#ffe0e6;border-color:#d64562}
.lq13 .msg{margin-top:8px;font-weight:700;color:var(--deep)}
.lq13 .wk{background:#fff8e6;border-radius:14px;padding:8px 12px;margin-top:8px;font-size:.95rem;line-height:1.9}
.lq13 .tgt{display:inline-block;background:var(--s);border-radius:12px;padding:2px 12px;font-weight:800;color:var(--deep)}`;
  document.head.appendChild(css);

  const box = () => { const b = document.createElement('div'); b.className = 'lq13'; return b; };
  const lock = b => b.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (!x.classList.contains('ok') && !x.classList.contains('no')) x.classList.add('dim'); });
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };

  /* ---------- اختيار من متعدد، ولو في رسم بيتعرض فوق السؤال ---------- */
  function pick(s, a) {
    const b = box();
    if (a.head) b.innerHTML = '<p><b>' + fmt(a.head) + '</b></p>';
    b.insertAdjacentHTML('beforeend', '<p>' + fmt(a.q) + '</p>');
    if (a.g) b.appendChild(a.bars ? D6.barC(a.g) : a.line ? D6.lineC(a.g) : D6.plot(a.g));
    const opts = document.createElement('div'); opts.className = 'opts'; b.appendChild(opts);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const work = document.createElement('div'); work.className = 'wk'; work.hidden = true; b.appendChild(work);
    const ord = shuf(a.o.length, 'lq13_' + a.o.join('_') + a.c);
    ord.forEach(i => {
      const btn = document.createElement('button'); btn.className = 'opt'; btn.type = 'button';
      btn.innerHTML = fmt(a.o[i]);
      btn.onclick = () => {
        const ok = i === a.c;
        btn.classList.add(ok ? 'ok' : 'no');
        if (ok) { lock(b); work.hidden = false; msg.textContent = 'مظبوط 🌸'; work.innerHTML = fmt(a.why || ''); }
        else msg.innerHTML = fmt(a.no || 'لأ، بصّي على الرسم تاني وجرّبي.');
      };
      opts.appendChild(btn);
    });
    s.appendChild(b);
    return b;
  }

  /* ---------- نشاط: حطّي النقطة في مكانها ---------- */
  function place(s, a) {
    const b = box();
    let tries = 0, done = false;
    b.innerHTML = '<p><b>' + fmt(a.head || 'نشاط: حطّي النقطة في مكانها 🎯') + '</b></p>' +
      '<p>حطّي النقطة <span class="tgt">' + D6.pair([a.x, a.y]) + '</span> على الشبكة. دوسي على المكان الصح.</p>';
    const gh = document.createElement('div'); b.appendChild(gh);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const work = document.createElement('div'); work.className = 'wk'; work.hidden = true; b.appendChild(work);
    function render(mark) {
      gh.innerHTML = '';
      gh.appendChild(D6.plot({
        pts: [], xmin: -5, xmax: 5, ymin: -5, ymax: 5, pad: 0, mark: mark,
        alt: 'شبكة إحداثية من سالب خمسة لخمسة على المحورين',
        tap: done ? null : (gx, gy) => {
          tries++;
          if (gx === a.x && gy === a.y) {
            done = true;
            msg.textContent = 'مظبوط يا بطلة 🌸 النقطة في مكانها.';
            work.hidden = false; work.innerHTML = fmt(a.why || '');
            render({ x: gx, y: gy, ok: true });
            return;
          }
          render({ x: gx, y: gy, ok: false });
          if (gx !== a.x && gy !== a.y) msg.innerHTML = 'قربتي 💗 الإحداثي السيني والإحداثي الصادي مش مظبوطين. الإحداثي السيني هو اللي بتتحركي بيه أفقي، والصادي رأسي.';
          else if (gx !== a.x) msg.innerHTML = 'الإحداثي الصادي مظبوط 👍 بس الإحداثي السيني غلط: انتي اخترتي ' + nl(gx) + ' والمطلوب ' + nl(a.x) + '. الإحداثي السيني هو الحركة الأفقي.';
          else msg.innerHTML = 'الإحداثي السيني مظبوط 👍 بس الإحداثي الصادي غلط: انتي اخترتي ' + nl(gy) + ' والمطلوب ' + nl(a.y) + '. الإحداثي الصادي هو الحركة الرأسي.';
        }
      }));
    }
    render(null);
    const rst = document.createElement('button'); rst.className = 'sm'; rst.type = 'button'; rst.textContent = '↩️ امسحي وجرّبي تاني';
    rst.onclick = () => { done = false; tries = 0; msg.textContent = ''; work.hidden = true; render(null); };
    b.appendChild(rst);
    s.appendChild(b);
    return b;
  }

  window.LQ = window.LQ || {};
  window.LQ.wd13 = { pick: pick, place: place };
})();
                                                                                                                                                                                                
