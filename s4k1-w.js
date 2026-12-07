/* 🌸 أدوات مهارة «المستوى الإحداثي» (s4k1)
   أربع أدوات: الربع بتاع النقطة، اقراي إحداثيات نقطة، اختاري الرسم الصح للزوج المرتب، واكتشفي تبديل الإحداثيين. */
(function () {
  const M = window.MP8, { dig, fmt, shuf, plane, quad, QNAME } = M;
  const css = document.createElement('style');
  css.textContent = M.css() + `.lq8{border:2px dashed var(--p);border-radius:18px;padding:12px;margin:12px 0;background:#fff}
.lq8 p{margin:4px 0 8px}
.lq8 .opts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.lq8 .opt{font:inherit;border:2px solid var(--p);background:#fff;border-radius:14px;padding:8px 14px;cursor:pointer;color:var(--ink);min-height:46px}
.lq8 .opt.ok{background:#dff3e4;border-color:#2e8b57}
.lq8 .opt.no{background:#ffe0e6;border-color:#d64562}
.lq8 .msg{margin-top:8px;font-weight:700;color:var(--deep)}
.lq8 .wk{background:#fff8e6;border-radius:14px;padding:8px 12px;margin-top:8px;font-size:.95rem;line-height:1.9}
.lq8 .figs8{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
.lq8 .figs8 figure{margin:0;text-align:center;border:2px solid var(--s);border-radius:14px;padding:6px 2px;background:#fff}
.lq8 .figs8 .lbl{display:block;font-weight:700;color:var(--deep);font-size:.85rem;margin-bottom:2px}
.lq8 .figs8 figure.pick{cursor:pointer}
.lq8 .figs8 figure.ok{border-color:#2e8b57;background:#eefaf1}
.lq8 .figs8 figure.no{border-color:#d64562;background:#fff0f3}
.lq8 .one{max-width:320px;margin:8px auto}`;
  document.head.appendChild(css);

  const box = () => { const b = document.createElement('div'); b.className = 'lq8'; return b; };
  const lockAll = b => b.querySelectorAll('.opt').forEach(x => { x.disabled = true; });

  /* ---------- الربع بتاع النقطة ---------- */
  function quadpick(s, a) {
    const b = box();
    const q = quad(a.x, a.y);
    b.innerHTML = '<p>' + fmt('النقطة ' + M.pairStr(a.x, a.y) + ' في أي ربع؟') + '</p>' +
      '<div class="one">' + plane({ n: 5, grid: true, pts: [{ x: a.x, y: a.y, label: 'أ' }] }) + '</div>';
    const opts = document.createElement('div'); opts.className = 'opts'; b.appendChild(opts);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const work = document.createElement('div'); work.className = 'wk'; work.hidden = true; b.appendChild(work);
    const labels = [[1, QNAME[1]], [2, QNAME[2]], [3, QNAME[3]], [4, QNAME[4]], [0, 'على أحد المحورين']];
    labels.forEach(pair => {
      const btn = document.createElement('button'); btn.className = 'opt'; btn.type = 'button'; btn.textContent = pair[1];
      btn.onclick = () => {
        const ok = pair[0] === q;
        btn.classList.add(ok ? 'ok' : 'no');
        if (ok) {
          lockAll(b); work.hidden = false;
          msg.textContent = 'مظبوط 🌸';
          work.innerHTML = fmt(q === 0
            ? 'النقطة ' + M.pairStr(a.x, a.y) + ' على ' + (a.x === 0 ? 'المحور الصادي' : 'المحور السيني') + '، والنقاط دي مش تابعة لأي ربع.'
            : 'النقطة ' + M.pairStr(a.x, a.y) + ' في ' + QNAME[q] + '، وإشاراتها ' + M.QSIGN[q] + '.');
        } else {
          msg.innerHTML = fmt('بصّي على إشارة كل إحداثي: ' + M.pairStr(a.x, a.y) + '. موجب ولا سالب؟');
        }
      };
      opts.appendChild(btn);
    });
    s.appendChild(b);
  }

  /* ---------- اقراي إحداثيات نقطة ---------- */
  function readpt(s, a) {
    const b = box();
    const right = '(' + dig(a.x) + '، ' + dig(a.y) + ')';
    const optsTxt = [right,
      '(' + dig(a.y) + '، ' + dig(a.x) + ')',
      '(' + dig(-a.x) + '، ' + dig(a.y) + ')',
      '(' + dig(a.x) + '، ' + dig(-a.y) + ')'];
    b.innerHTML = '<p>' + fmt('إحداثيات النقطة أ إيه؟') + '</p>' +
      '<div class="one">' + plane({ n: 5, grid: true, pts: [{ x: a.x, y: a.y, label: 'أ' }] }) + '</div>';
    const opts = document.createElement('div'); opts.className = 'opts'; b.appendChild(opts);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const ord = shuf(4, 'rd' + a.x + '_' + a.y);
    ord.forEach(idx => {
      const btn = document.createElement('button'); btn.className = 'opt'; btn.type = 'button'; btn.innerHTML = '<bdi class="ex" dir="ltr">' + optsTxt[idx] + '</bdi>';
      btn.onclick = () => {
        const ok = idx === 0;
        btn.classList.add(ok ? 'ok' : 'no');
        if (ok) { lockAll(b); msg.textContent = 'مظبوط 🌸 الإحداثي السيني الأول وبعده الصادي.'; }
        else msg.innerHTML = fmt('لأ، الأول بنقرا على المحور السيني، وبعده على المحور الصادي.');
      };
      opts.appendChild(btn);
    });
    s.appendChild(b);
  }

  /* ---------- اختاري الرسم الصح للزوج المرتب ---------- */
  function plotpick(s, a) {
    const b = box();
    b.innerHTML = '<p>' + fmt('أي رسم فيه النقطة ' + M.pairStr(a.x, a.y) + ' في مكانها الصح؟') + '</p>';
    const grid = document.createElement('div'); grid.className = 'figs8'; b.appendChild(grid);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const figs = [
      plane({ n: 5, grid: true, pts: [{ x: a.x, y: a.y, label: 'أ' }] }),
      plane({ n: 5, grid: true, pts: [{ x: a.y, y: a.x, label: 'أ' }] }),
      plane({ n: 5, grid: true, pts: [{ x: -a.x, y: a.y, label: 'أ' }] }),
      plane({ n: 5, grid: true, pts: [{ x: a.x, y: -a.y, label: 'أ' }] })
    ];
    const ord = shuf(4, 'pl' + a.x + '_' + a.y);
    ord.forEach((idx, pos) => {
      const f = document.createElement('figure'); f.className = 'pick';
      f.innerHTML = '<span class="lbl">الرسم ' + ['أ', 'ب', 'ج', 'د'][pos] + '</span>' + figs[idx];
      f.onclick = () => {
        const ok = idx === 0;
        f.classList.add(ok ? 'ok' : 'no');
        if (ok) {
          lockAll(b);
          msg.innerHTML = fmt('مظبوط 🌸 بنتحرك ' + dig(a.x) + ' على المحور السيني، وبعدها ' + dig(a.y) + ' على المحور الصادي.');
        } else msg.innerHTML = fmt('لأ، خدي بالك: الإحداثي السيني بيتحرك أفقي، والصادي رأسي.');
      };
      grid.appendChild(f);
    });
    s.appendChild(b);
  }

  /* ---------- اكتشفي تبديل الإحداثيين ---------- */
  function swapfind(s, a) {
    const b = box();
    b.innerHTML = '<p>' + fmt('مطلوب نرسم النقطة ' + M.pairStr(a.x, a.y) + '، لكن الرسم اللي تحت مرسوم غلط. إيه الغلط؟') + '</p>' +
      '<div class="one">' + plane({ n: 5, grid: true, pts: [{ x: a.y, y: a.x, label: 'أ' }] }) + '</div>';
    const opts = document.createElement('div'); opts.className = 'opts'; b.appendChild(opts);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const work = document.createElement('div'); work.className = 'wk'; work.hidden = true; b.appendChild(work);
    const items = [
      'الإحداثيان اتبدلوا، فالرسم ده للنقطة ' + '(' + dig(a.y) + '، ' + dig(a.x) + ')',
      'الإحداثي الصادي بس هو الغلط',
      'الرسم صح كده',
      'المحور السيني والصادي مرسومين بالمقلوب'
    ];
    const ord = shuf(4, 'sw' + a.x + '_' + a.y);
    ord.forEach(idx => {
      const btn = document.createElement('button'); btn.className = 'opt'; btn.type = 'button'; btn.innerHTML = fmt(items[idx]);
      btn.onclick = () => {
        const ok = idx === 0;
        btn.classList.add(ok ? 'ok' : 'no');
        if (ok) {
          lockAll(b); work.hidden = false;
          msg.textContent = 'مظبوط 🌸';
          work.innerHTML = fmt('الإحداثي الأول هو السيني، والتاني هو الصادي، ولازم يفضلوا بالترتيب ده. الصح إننا نتحرك ' + dig(a.x) + ' أفقي و' + dig(a.y) + ' رأسي.');
        } else msg.innerHTML = fmt('بصّي على الرسم: النقطة مرسومة عند ' + '(' + dig(a.y) + '، ' + dig(a.x) + ')');
      };
      opts.appendChild(btn);
    });
    s.appendChild(b);
  }

  LQ.wd8 = { quadpick: quadpick, readpt: readpt, plotpick: plotpick, swapfind: swapfind };
  if (typeof module !== 'undefined' && module.exports) module.exports = LQ.wd8;
})();
      
