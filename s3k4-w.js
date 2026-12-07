/* 🌸 أدوات مهارة «حل المعادلات التربيعية بالتحليل» (s3k4)
   أداتين: اختاري التحليل الصحيح، ورتّبي خطوات الحل. */
(function () {
  const AR = '٠١٢٣٤٥٦٧٨٩', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const dg = n => String(n).replace(/[0-9]/g, d => AR[+d]).replace(/-/g, '−');
  const eqs = e => '<span class="eqs" dir="ltr">' + dg(String(e).replace(/\^(\d+)/g, (m, n) => n.split('').map(d => SUP[+d]).join('')).replace(/-/g, '−').replace(/\*/g, '×')) + '</span>';

  const css = document.createElement('style');
  css.textContent = `.lq4{border:2px dashed var(--p);border-radius:18px;padding:12px;margin:12px 0;background:#fff}
.lq4 p{margin:4px 0 8px}
.lq4 .opts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.lq4 .opt{font:inherit;border:2px solid var(--p);background:#fff;border-radius:14px;padding:8px 14px;cursor:pointer;color:var(--ink)}
.lq4 .opt.ok{background:#dff3e4;border-color:#2e8b57}
.lq4 .opt.no{background:#ffe0e6;border-color:#d64562}
.lq4 .steps{display:flex;flex-direction:column;gap:8px;margin-top:8px}
.lq4 .step{font:inherit;text-align:right;border:2px solid var(--s);background:#fff;border-radius:14px;padding:10px 12px;cursor:pointer;color:var(--ink);line-height:1.9}
.lq4 .step.done{opacity:.45}
.lq4 .msg{margin-top:8px;font-weight:700;color:var(--deep)}
.eqs{direction:ltr;unicode-bidi:isolate-override;display:inline-block;text-align:left}`;
  document.head.appendChild(css);

  /* ---------- اختاري التحليل ---------- */
  function pick(s, a) {
    const box = document.createElement('div'); box.className = 'lq4';
    box.innerHTML = '<p>إيه التحليل الصحيح للمقدار ' + eqs(a.poly) + '؟</p>';
    const opts = document.createElement('div'); opts.className = 'opts'; box.appendChild(opts);
    const msg = document.createElement('div'); msg.className = 'msg'; box.appendChild(msg);
    (a.opts || []).forEach(v => {
      const b = document.createElement('button'); b.className = 'opt'; b.type = 'button'; b.innerHTML = eqs(v);
      b.onclick = () => {
        if (v === a.ans) { b.classList.add('ok'); msg.textContent = 'صح 🌸 ' + (a.why || ''); opts.querySelectorAll('.opt').forEach(x => x.disabled = true); }
        else { b.classList.add('no'); msg.textContent = 'لأ، فكّي القوسين تاني وشوفي حاصل الضرب والمجموع.'; }
      };
      opts.appendChild(b);
    });
    s.appendChild(box);
  }

  /* ---------- رتّبي الخطوات ---------- */
  function order(s, a) {
    const box = document.createElement('div'); box.className = 'lq4';
    box.innerHTML = '<p>' + (a.title || 'رتّبي خطوات الحل من الأول للآخر:') + '</p>';
    const list = document.createElement('div'); list.className = 'steps'; box.appendChild(list);
    const msg = document.createElement('div'); msg.className = 'msg'; box.appendChild(msg);
    let next = 0;
    const shown = LQ.shuf(a.steps.length, a.title || 'ord4');
    shown.forEach(idx => {
      const b = document.createElement('button'); b.className = 'step'; b.type = 'button'; b.innerHTML = a.steps[idx];
      b.onclick = () => {
        if (b.classList.contains('done')) return;
        if (idx === next) { b.classList.add('done'); next++; if (next === a.steps.length) msg.textContent = 'ترتيب مظبوط 🌸'; }
        else msg.textContent = 'لأ، الخطوة دي مش جاية دلوقتي. فكري إيه اللي لازم يحصل الأول.';
      };
      list.appendChild(b);
    });
    s.appendChild(box);
  }

  LQ.wd4 = { pick: pick, order: order };
  if (typeof module !== 'undefined' && module.exports) module.exports = LQ.wd4;
})();
