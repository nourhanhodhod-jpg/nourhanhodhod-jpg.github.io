/* 🌸 أدوات مهارة «حل المتباينات» (s3k6)
   أربع أدوات: اختاري العلامة، اقلب ولا ما تقلبش، اختاري الرسم على خط الأعداد، ورتّبي خطوات الحل. */
(function () {
  const M = window.MV6, { dig, fmt, shuf, numLine, solve } = M;
  const S = t => solve(M.parseIneq(t));
  const css = document.createElement('style');
  css.textContent = `.lq6{border:2px dashed var(--p);border-radius:18px;padding:12px;margin:12px 0;background:#fff}
.lq6 p{margin:4px 0 8px}
.lq6 .opts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.lq6 .opt{font:inherit;border:2px solid var(--p);background:#fff;border-radius:14px;padding:8px 16px;cursor:pointer;color:var(--ink);min-height:46px}
.lq6 .opt.ok{background:#dff3e4;border-color:#2e8b57}
.lq6 .opt.no{background:#ffe0e6;border-color:#d64562}
.lq6 .steps{display:flex;flex-direction:column;gap:8px;margin-top:8px}
.lq6 .step{font:inherit;text-align:right;border:2px solid var(--s);background:#fff;border-radius:14px;padding:10px 12px;cursor:pointer;color:var(--ink);line-height:1.9}
.lq6 .step.done{opacity:.45}
.lq6 .msg{margin-top:8px;font-weight:700;color:var(--deep)}
.lq6 .wk{background:#fff8e6;border-radius:14px;padding:8px 12px;margin-top:8px;font-size:.95rem;line-height:1.9}
.lq6 .figs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
.lq6 .figs figure{margin:0;text-align:center;border:2px solid var(--s);border-radius:14px;padding:6px 4px;background:#fff}
.lq6 .figs figcaption{font-weight:700;color:var(--deep);font-size:.9rem}
.lq6 .figs figure.pick{cursor:pointer}
.lq6 .figs figure.ok{border-color:#2e8b57;background:#eefaf1}
.lq6 .figs figure.no{border-color:#d64562;background:#fff0f3}
.nl6{max-width:100%;height:auto}
.nl-axis{stroke:#b98aa3;stroke-width:2}
.nl-shade{stroke:#c2456f;stroke-width:5;stroke-linecap:round}
.nl-head{fill:#c2456f}
.nl-tick{stroke:#b98aa3;stroke-width:2}
.nl-lab{font:600 12px Cairo,Tahoma,sans-serif;fill:#6b3b52}
.nl-full{fill:#c2456f;stroke:#c2456f;stroke-width:2}
.nl-open{fill:#fff;stroke:#c2456f;stroke-width:2.5}`;
  document.head.appendChild(css);

  const box = () => { const b = document.createElement('div'); b.className = 'lq6'; return b; };
  const lockAll = (b) => b.querySelectorAll('.opt').forEach(x => { x.disabled = true; });

  /* ---------- اختاري العلامة الصح ---------- */
  function sign(s, a) {
    const b = box();
    const x = a.x, y = a.y, right = x > y ? '>' : '<';
    b.innerHTML = '<p>' + fmt('اختاري العلامة اللي تخلي الجملة صح: {{' + x + '}} ... {{' + y + '}}') + '</p>';
    const opts = document.createElement('div'); opts.className = 'opts'; b.appendChild(opts);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    [['>', 'أكبر من'], ['<', 'أصغر من']].forEach(pair => {
      const sym = pair[0], word = pair[1];
      const btn = document.createElement('button'); btn.className = 'opt'; btn.type = 'button';
      btn.innerHTML = fmt('{{' + sym + '}}') + ' <small>' + word + '</small>';
      btn.onclick = () => {
        const ok = sym === right;
        btn.classList.add(ok ? 'ok' : 'no');
        msg.innerHTML = ok
          ? fmt('مظبوط 🌸 {{' + x + ' ' + sym + ' ' + y + '}}، والفتحة ناحية العدد الأكبر.')
          : fmt('لأ، شوفي: {{' + x + ' ' + right + ' ' + y + '}}، والفتحة بتتفتح ناحية العدد الأكبر.');
        if (ok) lockAll(b);
      };
      opts.appendChild(btn);
    });
    s.appendChild(b);
  }

  /* ---------- اقلب ولا ما تقلبش ---------- */
  function flip(s, a) {
    const b = box();
    const k = a.k;
    const flips = k < 0;
    const act = (a.mode === 'div' ? 'بنقسم الطرفين على ' : 'بنضرب الطرفين في ') + '{{' + k + '}}';
    b.innerHTML = '<p>' + fmt('المتباينة {{' + a.ineq + '}}. لو ' + act + '، اتجاه العلامة بيعمل إيه؟') + '</p>';
    const opts = document.createElement('div'); opts.className = 'opts'; b.appendChild(opts);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const work = document.createElement('div'); work.className = 'wk'; work.hidden = true; b.appendChild(work);
    [['العلامة بتفضل زي ما هي', false], ['العلامة بتتقلب', true]].forEach(pair => {
      const label = pair[0], val = pair[1];
      const btn = document.createElement('button'); btn.className = 'opt'; btn.type = 'button'; btn.textContent = label;
      btn.onclick = () => {
        const ok = val === flips;
        btn.classList.add(ok ? 'ok' : 'no');
        if (ok) {
          lockAll(b); work.hidden = false;
          msg.textContent = 'مظبوط 🌸';
          work.innerHTML = fmt(flips
            ? 'العدد سالب، والقاعدة: الضرب أو القسمة في عدد سالب بتقلب اتجاه العلامة.'
            : 'العدد موجب، والقاعدة: الضرب أو القسمة في عدد موجب مش بتغيّر اتجاه العلامة.') +
            '<br>' + fmt(a.demo || '') + '<br>' +
            fmt('وحل المتباينة {{' + a.ineq + '}} ' + M.solStr(S(a.ineq)) + '.');
        } else {
          msg.innerHTML = fmt('استني، بصّي على إشارة العدد: {{' + k + '}}.');
        }
      };
      opts.appendChild(btn);
    });
    s.appendChild(b);
  }

  /* ---------- اختاري الرسم على خط الأعداد ---------- */
  function nlpick(s, a) {
    const b = box();
    const sol = S(a.ineq);
    b.innerHTML = '<p>' + fmt('أي رسم بيوضح حل المتباينة {{' + a.ineq + '}}؟') + '</p>';
    const grid = document.createElement('div'); grid.className = 'figs'; b.appendChild(grid);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const FL = { lt: 'gt', gt: 'lt', le: 'ge', ge: 'le' }, INC = { lt: 'le', le: 'lt', gt: 'ge', ge: 'gt' };
    const sols = [sol, Object.assign({}, sol, { kind: FL[sol.kind] }), Object.assign({}, sol, { kind: INC[sol.kind] }), Object.assign({}, sol, { n: sol.n + sol.d * 3, d: sol.d })];
    const order = shuf(4, 'nl6' + a.ineq);
    const labels = ['أ', 'ب', 'ج', 'د'];
    order.forEach((idx, pos) => {
      const f = document.createElement('figure'); f.className = 'pick';
      f.innerHTML = numLine(sols[idx]) + '<figcaption>الرسم ' + labels[pos] + '</figcaption>';
      f.onclick = () => {
        const ok = idx === 0;
        f.classList.add(ok ? 'ok' : 'no');
        if (ok) {
          lockAll(b);
          msg.innerHTML = fmt('مظبوط 🌸 مجموعة الحل ' + M.solStr(sol) + '، فالدائرة ' +
            (sol.kind === 'ge' || sol.kind === 'le' ? 'مغلقة' : 'مفتوحة') + ' عند {{' + M.num(sol.n, sol.d) + '}}' +
            ' والسهم ناحية ' + (sol.kind === 'gt' || sol.kind === 'ge' ? 'اليمين' : 'اليسار') + '.');
        } else {
          msg.innerHTML = fmt('لأ، ركّزي على حاجتين: الدائرة مفتوحة ولا مغلقة، والسهم بيروح فين.');
        }
      };
      grid.appendChild(f);
    });
    s.appendChild(b);
  }

  /* ---------- رتّبي خطوات الحل ---------- */
  function order(s, a) {
    const b = box();
    b.innerHTML = '<p>' + fmt(a.title || 'رتّبي خطوات حل المتباينة من الأول للآخر:') + '</p>';
    const list = document.createElement('div'); list.className = 'steps'; b.appendChild(list);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    let next = 0;
    const shown = shuf(a.steps.length, a.title || 'ord6');
    shown.forEach(idx => {
      const btn = document.createElement('button'); btn.className = 'step'; btn.type = 'button'; btn.innerHTML = fmt(a.steps[idx]);
      btn.onclick = () => {
        if (btn.classList.contains('done')) return;
        if (idx === next) { btn.classList.add('done'); next++; if (next === a.steps.length) msg.textContent = 'ترتيب مظبوط 🌸'; }
        else msg.textContent = 'لأ، الخطوة دي مش جاية دلوقتي. فكري إيه اللي لازم يحصل الأول.';
      };
      list.appendChild(btn);
    });
    s.appendChild(b);
  }

  LQ.wd6 = { sign: sign, flip: flip, nlpick: nlpick, order: order };
  if (typeof module !== 'undefined' && module.exports) module.exports = LQ.wd6;
})();
  
