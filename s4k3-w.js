/* 🌸 أدوات مهارة «المحاور والأرباع الأربعة» (s4k3)
   أربع أدوات: الربع بتاع النقطة، إشارات الربع، النقطة على المحور ولا في ربع، والحركة من نقطة الأصل. */
(function () {
  const M = window.MP10, { dig, fmt, shuf, plane, pairStr, quad, QNAME, QSIGN } = M;
  const css = document.createElement('style');
  css.textContent = M.css() + `.lq10{border:2px dashed var(--p);border-radius:18px;padding:12px;margin:12px 0;background:#fff}
.lq10 p{margin:4px 0 8px}
.lq10 .opts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.lq10 .opt{font:inherit;border:2px solid var(--p);background:#fff;border-radius:14px;padding:8px 14px;cursor:pointer;color:var(--ink);min-height:46px;width:auto;margin:0;flex:1 1 auto;min-width:110px}
.lq10 .opt.ok{background:#dff3e4;border-color:#2e8b57}
.lq10 .opt.no{background:#ffe0e6;border-color:#d64562}
.lq10 .msg{margin-top:8px;font-weight:700;color:var(--deep)}
.lq10 .wk{background:#fff8e6;border-radius:14px;padding:8px 12px;margin-top:8px;font-size:.95rem;line-height:1.9}
.lq10 .one{max-width:320px;margin:8px auto}
.lq10 .figs10{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
.lq10 .figs10 figure{margin:0;text-align:center;border:2px solid var(--s);border-radius:14px;padding:6px 2px;background:#fff}
.lq10 .figs10 .lbl{display:block;font-weight:700;color:var(--deep);font-size:.85rem;margin-bottom:2px}`;
  document.head.appendChild(css);

  const box = () => { const b = document.createElement('div'); b.className = 'lq10'; return b; };
  const lockAll = b => b.querySelectorAll('.opt').forEach(x => { x.disabled = true; });
  const pairOpt = t => '<bdi class="ex" dir="ltr">' + t + '</bdi>';

  /* ١) الربع بتاع النقطة */
  function quadpick(s, a) {
    const b = box();
    const q = quad(a.x, a.y);
    b.innerHTML = '<p>' + fmt('النقطة ' + pairStr(a.x, a.y) + ' تقع في أي ربع؟') + '</p>' +
      '<div class="one">' + plane({ n: a.n || 5, step: a.step || 1, grid: true, pts: [{ x: a.x, y: a.y, label: 'أ' }] }) + '</div>';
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
            ? 'النقطة ' + pairStr(a.x, a.y) + ' على ' + (a.x === 0 && a.y === 0 ? 'نقطة الأصل' : a.x === 0 ? 'المحور الصادي' : 'المحور السيني') + '، والنقاط دي مش تابعة لأي ربع.'
            : 'إشاراتها ' + QSIGN[q] + '، يبقى ' + QNAME[q] + '.');
        } else {
          msg.innerHTML = fmt('لأ، بصّي على إشارة كل إحداثي: ' + pairStr(a.x, a.y) + '. موجب ولا سالب؟');
        }
      };
      opts.appendChild(btn);
    });
    s.appendChild(b);
  }

  /* ٢) إشارات الربع */
  function signpick(s, a) {
    const b = box();
    const q = a.q;
    b.innerHTML = '<p>' + fmt('إشارات الإحداثيين في ' + QNAME[q] + ' إيه؟') + '</p>' +
      '<div class="one">' + plane({ n: 5, grid: true, shade: [q], quadNames: true }) + '</div>';
    const opts = document.createElement('div'); opts.className = 'opts'; b.appendChild(opts);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const work = document.createElement('div'); work.className = 'wk'; work.hidden = true; b.appendChild(work);
    const labels = [[1, QSIGN[1]], [2, QSIGN[2]], [3, QSIGN[3]], [4, QSIGN[4]]];
    labels.forEach(pair => {
      const btn = document.createElement('button'); btn.className = 'opt'; btn.type = 'button';
      btn.innerHTML = '<bdi class="ex" dir="ltr">(' + pair[1].replace('، ', '، ') + ')</bdi>';
      btn.onclick = () => {
        const ok = pair[0] === q;
        btn.classList.add(ok ? 'ok' : 'no');
        if (ok) {
          lockAll(b); work.hidden = false;
          msg.textContent = 'مظبوط 🌸';
          work.innerHTML = fmt('الربع ' + QNAME[q] + ' إشاراته ' + QSIGN[q] + '، ومكانه ' + (q === 1 ? 'فوق ناحية اليمين' : q === 2 ? 'فوق ناحية الشمال' : q === 3 ? 'تحت ناحية الشمال' : 'تحت ناحية اليمين') + '.');
        } else {
          msg.innerHTML = fmt('لأ، خدي بالك: ' + QNAME[q] + ' إشاراته ' + QSIGN[q] + '.');
        }
      };
      opts.appendChild(btn);
    });
    s.appendChild(b);
  }

  /* ٣) على المحور ولا في ربع */
  function onaxis(s, a) {
    const b = box();
    const where = (a.x === 0 && a.y === 0) ? 2 : a.x === 0 ? 1 : a.y === 0 ? 0 : 3;
    b.innerHTML = '<p>' + fmt('النقطة ' + pairStr(a.x, a.y) + ' مكانها فين بالظبط؟') + '</p>' +
      '<div class="one">' + plane({ n: 5, grid: true, pts: [{ x: a.x, y: a.y, label: 'أ' }] }) + '</div>';
    const opts = document.createElement('div'); opts.className = 'opts'; b.appendChild(opts);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const work = document.createElement('div'); work.className = 'wk'; work.hidden = true; b.appendChild(work);
    const labels = [[0, 'على المحور السيني'], [1, 'على المحور الصادي'], [2, 'نقطة الأصل'], [3, 'في أحد الأرباع']];
    labels.forEach(pair => {
      const btn = document.createElement('button'); btn.className = 'opt'; btn.type = 'button'; btn.textContent = pair[1];
      btn.onclick = () => {
        const ok = pair[0] === where;
        btn.classList.add(ok ? 'ok' : 'no');
        if (ok) {
          lockAll(b); work.hidden = false;
          msg.textContent = 'مظبوط 🌸';
          work.innerHTML = fmt(where === 3
            ? 'النقطة ' + pairStr(a.x, a.y) + ' إحداثييها مش صفر، فهي جوه ربع.'
            : where === 2
              ? 'الإحداثيان صفر، يبقى النقطة هي نقطة الأصل ' + pairStr(0, 0) + '.'
              : 'الإحداثي ' + (where === 1 ? 'السيني' : 'الصادي') + ' صفر، يبقى النقطة على المحور ' + (where === 1 ? 'الصادي' : 'السيني') + '، ومش تابعة لأي ربع.');
        } else {
          msg.innerHTML = fmt('لأ، شوفي الإحداثي اللي بيساوي صفر في ' + pairStr(a.x, a.y) + '.');
        }
      };
      opts.appendChild(btn);
    });
    s.appendChild(b);
  }

  /* ٤) الحركة من نقطة الأصل */
  function movepick(s, a) {
    const b = box();
    const x = a.right, y = a.up;
    const txt = (x === 0 ? '' : ' ' + dig(Math.abs(x)) + ' ' + (x > 0 ? 'وحدات إلى اليمين' : 'وحدات إلى اليسار')) +
      (y === 0 ? '' : (x === 0 ? ' ' : ' و') + dig(Math.abs(y)) + ' ' + (y > 0 ? 'وحدات إلى أعلى' : 'وحدات إلى أسفل'));
    b.innerHTML = '<p>' + fmt('إذا تحركت نقطة من نقطة الأصل' + txt + '، فما إحداثياها؟') + '</p>';
    const right = '(' + dig(x) + '، ' + dig(y) + ')';
    const cand = [right, '(' + dig(-x) + '، ' + dig(y) + ')', '(' + dig(x) + '، ' + dig(-y) + ')', '(' + dig(y) + '، ' + dig(x) + ')'];
    const uniq = []; cand.forEach(c => { if (uniq.indexOf(c) < 0) uniq.push(c); });
    for (let i = 1; uniq.length < 4; i++) { const c = '(' + dig(x + i) + '، ' + dig(y) + ')'; if (uniq.indexOf(c) < 0) uniq.push(c); }
    const ord = shuf(uniq.length, 'mv' + x + '_' + y);
    const opts = document.createElement('div'); opts.className = 'opts'; b.appendChild(opts);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const work = document.createElement('div'); work.className = 'wk'; work.hidden = true; b.appendChild(work);
    ord.forEach(idx => {
      const btn = document.createElement('button'); btn.className = 'opt'; btn.type = 'button'; btn.innerHTML = pairOpt(uniq[idx]);
      btn.onclick = () => {
        const ok = idx === 0;
        btn.classList.add(ok ? 'ok' : 'no');
        if (ok) {
          lockAll(b); work.hidden = false;
          msg.textContent = 'مظبوط 🌸';
          work.innerHTML = fmt('الحركة أفقية بتحدد الإحداثي السيني، والرأسية بتحدد الصادي. يبقى الزوج ' + pairStr(x, y) + '.');
        } else {
          msg.innerHTML = fmt('لأ، الأول بنحدد السيني من الحركة الأفقية، وبعده الصادي من الحركة الرأسية.');
        }
      };
      opts.appendChild(btn);
    });
    const fig = document.createElement('div'); fig.className = 'one';
    fig.innerHTML = plane({ n: 5, grid: true, pts: [{ x: x, y: y, label: 'أ' }] });
    b.appendChild(fig);
    s.appendChild(b);
  }

  window.LQ = window.LQ || {};
  window.LQ.wd10 = { quadpick: quadpick, signpick: signpick, onaxis: onaxis, movepick: movepick };
})();
                              
