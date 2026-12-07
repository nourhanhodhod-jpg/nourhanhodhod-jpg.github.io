/* 🌸 أدوات مهارة «الأزواج المرتبة» (s4k2)
   أربع أدوات: السيني ولا الصادي، أي زوج يساوي الزوج ده، إيجاد المجهول من تساوي زوجين، والزوج والمكان على المستوى. */
(function () {
  const M = window.MP9, { dig, fmt, shuf, plane, pairStr, lin, exprTxt } = M;
  const css = document.createElement('style');
  css.textContent = M.css() + `.lq9{border:2px dashed var(--p);border-radius:18px;padding:12px;margin:12px 0;background:#fff}
.lq9 p{margin:4px 0 8px}
.lq9 .opts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.lq9 .opt{font:inherit;border:2px solid var(--p);background:#fff;border-radius:14px;padding:8px 14px;cursor:pointer;color:var(--ink);min-height:46px}
.lq9 .opt.ok{background:#dff3e4;border-color:#2e8b57}
.lq9 .opt.no{background:#ffe0e6;border-color:#d64562}
.lq9 .msg{margin-top:8px;font-weight:700;color:var(--deep)}
.lq9 .wk{background:#fff8e6;border-radius:14px;padding:8px 12px;margin-top:8px;font-size:.95rem;line-height:1.9}
.lq9 .figs9{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
.lq9 .figs9 figure{margin:0;text-align:center;border:2px solid var(--s);border-radius:14px;padding:6px 2px;background:#fff}
.lq9 .figs9 .lbl{display:block;font-weight:700;color:var(--deep);font-size:.85rem;margin-bottom:2px}
.lq9 .figs9 figure.pick{cursor:pointer}
.lq9 .figs9 figure.ok{border-color:#2e8b57;background:#eefaf1}
.lq9 .figs9 figure.no{border-color:#d64562;background:#fff0f3}
.lq9 .one{max-width:320px;margin:8px auto}
.lq9 .inrow{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px}
.lq9 .inrow input{font:inherit;font-size:1.1rem;font-weight:800;width:90px;text-align:center;border:2px solid var(--p);border-radius:12px;padding:6px;min-height:46px}
.lq9 .inrow input.ok{background:#dff3e4;border-color:#2e8b57}
.lq9 .inrow input.no{background:#fde0e6;border-color:#c0392b}`;
  document.head.appendChild(css);

  const box = () => { const b = document.createElement('div'); b.className = 'lq9'; return b; };
  const lockAll = b => b.querySelectorAll('.opt, input, [data-ok]').forEach(x => { x.disabled = true; });
  const num = s => String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d-]/g, '');

  /* ١) العنصر الأول سيني والتاني صادي */
  function xory(s, a) {
    const b = box();
    b.innerHTML = '<p>' + fmt('الزوج ' + pairStr(a.x, a.y) + ' — دوسي على الإحداثي ' + (a.ask === 'y' ? 'الصادي' : 'السيني') + '.') + '</p>' +
      '<div class="one">' + plane({ n: 5, grid: true, pts: [{ x: a.x, y: a.y, label: 'أ' }] }) + '</div>';
    const opts = document.createElement('div'); opts.className = 'opts'; b.appendChild(opts);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const work = document.createElement('div'); work.className = 'wk'; work.hidden = true; b.appendChild(work);
    const want = a.ask === 'y' ? a.y : a.x;
    const vals = [a.x, a.y].filter((v, i, arr) => arr.indexOf(v) === i);
    vals.forEach(v => {
      const btn = document.createElement('button'); btn.className = 'opt'; btn.type = 'button';
      btn.innerHTML = '<bdi class="ex" dir="ltr">' + dig(v) + '</bdi>';
      btn.onclick = () => {
        const ok = v === want;
        btn.classList.add(ok ? 'ok' : 'no');
        if (ok) {
          lockAll(b); work.hidden = false;
          msg.textContent = 'مظبوط 🌸';
          work.innerHTML = fmt('الإحداثي ' + (a.ask === 'y' ? 'الصادي' : 'السيني') + ' هو ' + (a.ask === 'y' ? 'العنصر التاني' : 'العنصر الأول') + ' في الزوج، يعني ' + '{{' + dig(want) + '}}' + '.');
        } else {
          msg.innerHTML = fmt('لأ، خدي بالك: العنصر الأول سيني والتاني صادي، والزوج ' + pairStr(a.x, a.y) + '.');
        }
      };
      opts.appendChild(btn);
    });
    s.appendChild(b);
  }

  /* ٢) أي زوج يساوي الزوج المعطى */
  function equalpick(s, a) {
    const b = box();
    b.innerHTML = '<p>' + fmt('أي زوج من دول يساوي ' + pairStr(a.x, a.y) + '؟') + '</p>';
    const opts = document.createElement('div'); opts.className = 'opts'; b.appendChild(opts);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const work = document.createElement('div'); work.className = 'wk'; work.hidden = true; b.appendChild(work);
    const right = '(' + dig(a.x) + '، ' + dig(a.y) + ')';
    const cand = [right, '(' + dig(a.y) + '، ' + dig(a.x) + ')', '(' + dig(a.x) + '، ' + dig(a.y + 1) + ')', '(' + dig(a.x + 1) + '، ' + dig(a.y) + ')'];
    const uniq = []; cand.forEach(c => { if (uniq.indexOf(c) < 0) uniq.push(c); });
    for (let i = 1; uniq.length < 4; i++) { const c = '(' + dig(a.x - i) + '، ' + dig(a.y) + ')'; if (uniq.indexOf(c) < 0) uniq.push(c); }
    const ord = shuf(uniq.length, 'eqw' + a.x + '_' + a.y);
    ord.forEach(idx => {
      const btn = document.createElement('button'); btn.className = 'opt'; btn.type = 'button';
      btn.innerHTML = '<bdi class="ex" dir="ltr">' + uniq[idx] + '</bdi>';
      btn.onclick = () => {
        const ok = idx === 0;
        btn.classList.add(ok ? 'ok' : 'no');
        if (ok) {
          lockAll(b); work.hidden = false;
          msg.textContent = 'مظبوط 🌸';
          work.innerHTML = fmt('الزوج ' + '{{' + uniq[0] + '}}' + ' ليه نفس العنصر الأول ونفس العنصر التاني، فبيساوي ' + pairStr(a.x, a.y) + ' بالظبط.');
        } else {
          msg.innerHTML = fmt('لأ، بصّي على العنصرين مع بعض: لازم الاتنين يتطابقوا، ومكان كل واحد زي ما هو.');
        }
      };
      opts.appendChild(btn);
    });
    s.appendChild(b);
  }

  /* ٣) إيجاد المجهول من تساوي زوجين */
  function findunk(s, a) {
    const b = box();
    const r = lin(a.a, a.b, a.t);
    const y0 = 4;
    b.innerHTML = '<p>' + fmt('لو ' + '{{(' + exprTxt(a.a, a.b) + '، ' + dig(y0) + ') = (' + dig(a.t) + '، ' + dig(y0) + ')}}' + '، يبقى ' + '{{س}}' + ' كام؟') + '</p>';
    const row = document.createElement('div'); row.className = 'inrow'; b.appendChild(row);
    const inp = document.createElement('input'); inp.type = 'text'; inp.inputMode = 'numeric'; inp.setAttribute('aria-label', 'قيمة س'); row.appendChild(inp);
    const btn = document.createElement('button'); btn.className = 'btn'; btn.type = 'button'; btn.textContent = 'تحقّقي ✔️'; row.appendChild(btn);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const work = document.createElement('div'); work.className = 'wk'; work.hidden = true; b.appendChild(work);
    const go = () => {
      if (!num(inp.value)) { inp.focus(); return; }
      const v = +num(inp.value);
      const ok = v === r.x;
      inp.classList.add(ok ? 'ok' : 'no');
      inp.disabled = true; btn.disabled = true;
      if (ok) {
        msg.textContent = 'مظبوط 🌸';
        work.hidden = false;
        work.innerHTML = r.steps.map(t => '<div>' + fmt(t) + '</div>').join('');
      } else {
        msg.innerHTML = fmt('لأ يا نور، الإحداثي السيني في الزوجين لازم يتساوى. ' + r.steps[0]);
        work.hidden = false;
        work.innerHTML = r.steps.map(t => '<div>' + fmt(t) + '</div>').join('');
      }
    };
    btn.onclick = go;
    inp.onkeydown = e => { if (e.key === 'Enter') go(); };
    s.appendChild(b);
  }

  /* ٤) الزوج والمكان على المستوى */
  function pairplane(s, a) {
    const b = box();
    b.innerHTML = '<p>' + fmt('أي رسم فيه النقطة ' + pairStr(a.x, a.y) + ' في مكانها الصح؟') + '</p>';
    const alt = (a.x === 0 || a.y === 0)
      ? [[a.x, a.y], [a.x + 1, a.y], [a.x, a.y + 1], [a.y, a.x === 0 ? a.y + 2 : a.x]]
      : [[a.x, a.y], [a.y, a.x], [-a.x, a.y], [a.x, -a.y]];
    const seen = {}, uniq = [];
    alt.forEach(p => { const k = p[0] + ',' + p[1]; if (!seen[k]) { seen[k] = 1; uniq.push(p); } });
    for (let i = 1; uniq.length < 4; i++) { const p = [a.x + i + 1, a.y]; const k = p[0] + ',' + p[1]; if (!seen[k]) { seen[k] = 1; uniq.push(p); } }
    const grid = document.createElement('div'); grid.className = 'figs9'; b.appendChild(grid);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    uniq.forEach((p, i) => {
      const f = document.createElement('figure'); f.className = 'pick';
      f.innerHTML = '<span class="lbl">الرسم ' + ['أ', 'ب', 'ج', 'د'][i] + '</span>' + plane({ n: 5, grid: true, pts: [{ x: p[0], y: p[1], label: 'أ' }] });
      f.onclick = () => {
        const ok = i === 0;
        f.classList.add(ok ? 'ok' : 'no');
        if (ok) {
          lockAll(b); msg.textContent = 'مظبوط 🌸 ' + dig(a.x) + ' أفقي و' + dig(a.y) + ' رأسي.';
          grid.querySelectorAll('figure').forEach(x => { if (x !== f) x.style.opacity = '.5'; });
        } else {
          msg.innerHTML = fmt('لأ، الرسم ده للنقطة ' + pairStr(p[0], p[1]) + '، مش ' + pairStr(a.x, a.y) + '.');
        }
      };
      grid.appendChild(f);
    });
    s.appendChild(b);
  }

  window.LQ = window.LQ || {};
  window.LQ.wd9 = { xory: xory, equalpick: equalpick, findunk: findunk, pairplane: pairplane };
})();
    
