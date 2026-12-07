/* 🌸 أدوات مهارة «تأثير الضرب والقسمة في عدد سالب على اتجاه المتباينة» (s3k7)
   أربع أدوات: اقلب ولا ما تقلبش، صحّحي الحل الغلط، ترتيب الأعداد بعد الضرب في سالب، ورتّبي خطوات الحل. */
(function () {
  const M = window.MV7, { dig, fmt, shuf, solve } = M;
  const S = t => solve(M.parseIneq(t));
  const css = document.createElement('style');
  css.textContent = `.lq7{border:2px dashed var(--p);border-radius:18px;padding:12px;margin:12px 0;background:#fff}
.lq7 p{margin:4px 0 8px}
.lq7 .opts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.lq7 .opt{font:inherit;border:2px solid var(--p);background:#fff;border-radius:14px;padding:8px 16px;cursor:pointer;color:var(--ink);min-height:46px}
.lq7 .opt.ok{background:#dff3e4;border-color:#2e8b57}
.lq7 .opt.no{background:#ffe0e6;border-color:#d64562}
.lq7 .steps{display:flex;flex-direction:column;gap:8px;margin-top:8px}
.lq7 .step{font:inherit;text-align:right;border:2px solid var(--s);background:#fff;border-radius:14px;padding:10px 12px;cursor:pointer;color:var(--ink);line-height:1.9}
.lq7 .step.done{opacity:.45}
.lq7 .msg{margin-top:8px;font-weight:700;color:var(--deep)}
.lq7 .wk{background:#fff8e6;border-radius:14px;padding:8px 12px;margin-top:8px;font-size:.95rem;line-height:1.9}
.lq7 .bad{background:#fff0f3;border-radius:14px;padding:8px 12px;margin-top:8px;font-size:.95rem;line-height:1.9}`;
  document.head.appendChild(css);

  const box = () => { const b = document.createElement('div'); b.className = 'lq7'; return b; };
  const lockAll = b => b.querySelectorAll('.opt').forEach(x => { x.disabled = true; });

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
      const btn = document.createElement('button'); btn.className = 'opt'; btn.type = 'button'; btn.textContent = pair[0];
      btn.onclick = () => {
        const ok = pair[1] === flips;
        btn.classList.add(ok ? 'ok' : 'no');
        if (ok) {
          lockAll(b); work.hidden = false;
          msg.textContent = 'مظبوط 🌸';
          work.innerHTML = fmt(flips
            ? 'العدد سالب، والقاعدة: الضرب أو القسمة في عدد سالب بتقلب اتجاه العلامة.'
            : 'العدد موجب، والقاعدة: الضرب أو القسمة في عدد موجب مش بتغيّر اتجاه العلامة.') +
            '<br>' + fmt(a.demo || '') +
            '<br>' + fmt('وحل المتباينة {{' + a.ineq + '}} ' + M.solStr(S(a.ineq)) + '.');
        } else {
          msg.innerHTML = fmt('استني، بصّي على إشارة العدد: {{' + k + '}}. سالب ولا موجب؟');
        }
      };
      opts.appendChild(btn);
    });
    s.appendChild(b);
  }

  /* ---------- صحّحي الحل الغلط ---------- */
  function fixwrong(s, a) {
    const b = box();
    const e = M.parseIneq(a.ineq), sol = solve(e), bad = M.wrongNoFlip(e);
    b.innerHTML = '<p>' + fmt('واحدة حلت المتباينة {{' + a.ineq + '}} وطلعت ' + M.ineqStr(bad) + '. إيه الغلط؟') + '</p>';
    const opts = document.createElement('div'); opts.className = 'opts'; b.appendChild(opts);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const work = document.createElement('div'); work.className = 'wk'; work.hidden = true; b.appendChild(work);
    const right = a.reason || 'المعامل سالب، فلما نقسم عليه لازم نقلب العلامة، وهي ما قلبتش.';
    const wrong1 = 'الحل صح كده، مفيش غلط.';
    const wrong2 = 'الغلط في جمع الأعداد، والعلامة صح.';
    const order = shuf(3, 'fx' + a.ineq);
    const items = [right, wrong1, wrong2];
    order.forEach(idx => {
      const btn = document.createElement('button'); btn.className = 'opt'; btn.type = 'button'; btn.textContent = items[idx];
      btn.textContent = items[idx];
      btn.onclick = () => {
        const ok = idx === 0;
        btn.classList.add(ok ? 'ok' : 'no');
        if (ok) {
          lockAll(b); work.hidden = false;
          msg.textContent = 'مظبوط 🌸';
          work.innerHTML = fmt('لما نقسم على عدد سالب لازم نقلب العلامة، فالحل الصح ' + M.ineqStr(sol) + '، ومجموعة الحل ' + M.solStr(sol) + '.');
        } else {
          msg.innerHTML = fmt('لأ، شوفي معامل {{س}}: {{' + M.num(sol.A, 1) + '}}، ده سالب ولا موجب؟');
        }
      };
      opts.appendChild(btn);
    });
    s.appendChild(b);
  }

  /* ---------- ترتيب الأعداد بعد الضرب في سالب ---------- */
  function nlord(s, a) {
    const b = box();
    const o = M.orderTxt(a.x, a.y, -1);
    b.innerHTML = '<p>' + fmt('عندنا ' + o.before + '. لو ضربنا الطرفين في {{-1}}، إيه اللي يحصل للعلامة؟') + '</p>';
    const opts = document.createElement('div'); opts.className = 'opts'; b.appendChild(opts);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const work = document.createElement('div'); work.className = 'wk'; work.hidden = true; b.appendChild(work);
    const optsList = [['بتتقلب', true], ['بتفضل زي ما هي', false]];
    optsList.forEach(pair => {
      const btn = document.createElement('button'); btn.className = 'opt'; btn.type = 'button'; btn.textContent = pair[0];
      btn.onclick = () => {
        const ok = pair[1] === o.flipped;
        btn.classList.add(ok ? 'ok' : 'no');
        if (ok) {
          lockAll(b); work.hidden = false;
          msg.textContent = 'مظبوط 🌸';
          work.innerHTML = fmt('بعد الضرب في {{-1}} بقينا ' + o.after + '. ' + M.WHY);
        } else {
          msg.innerHTML = fmt('جرّبي على خط الأعداد: {{' + dig(a.x) + '}} قبل {{' + dig(a.y) + '}}، وبعد الضرب في سالب الاتنين بيروحوا الناحية التانية من الصفر.');
        }
      };
      opts.appendChild(btn);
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
    const shown = shuf(a.steps.length, a.title || 'ord7');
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

  LQ.wd7 = { flip: flip, fixwrong: fixwrong, nlord: nlord, order: order };
  if (typeof module !== 'undefined' && module.exports) module.exports = LQ.wd7;
})();
                              
