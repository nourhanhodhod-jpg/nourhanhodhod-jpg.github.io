/* 🌸 أدوات مهارة «المعادلات التي تحتوي على كسور وأقواس» (s3k2)
   أداتين تفاعليتين: اختيار المضاعف المشترك الأصغر، وترتيب خطوات الحل. */
(function () {
  const AR = '٠١٢٣٤٥٦٧٨٩';
  const dg = n => String(n).replace(/[0-9]/g, d => AR[+d]);

  const css = document.createElement('style');
  css.textContent = `.lqw{border:2px dashed var(--p);border-radius:18px;padding:12px;margin:12px 0;background:#fff}
.lqw .opts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.lqw .opt{font:inherit;border:2px solid var(--p);background:#fff;border-radius:14px;padding:8px 14px;cursor:pointer;color:var(--ink)}
.lqw .opt.ok{background:#dff3e4;border-color:#2e8b57}
.lqw .opt.no{background:#ffe0e6;border-color:#d64562}
.lqw .steps{display:flex;flex-direction:column;gap:8px;margin-top:8px}
.lqw .step{font:inherit;text-align:right;border:2px solid var(--s);background:#fff;border-radius:14px;padding:10px 12px;cursor:pointer;color:var(--ink)}
.lqw .step.done{opacity:.45}
.lqw .msg{margin-top:8px;font-weight:700;color:var(--deep)}
.eqs{direction:ltr;unicode-bidi:isolate-override;display:inline-block;text-align:left}`;
  document.head.appendChild(css);

  function lcm(s, a) {
    const box = document.createElement('div'); box.className = 'lqw';
    const dens = a.dens || [];
    box.innerHTML = '<p>المقامات اللي في المعادلة: ' + dens.map(d => '<bdi class="ex" dir="ltr">' + dg(d) + '</bdi>').join(' و ') + '. اختاري المضاعف المشترك الأصغر:</p>';
    const opts = document.createElement('div'); opts.className = 'opts'; box.appendChild(opts);
    const msg = document.createElement('div'); msg.className = 'msg'; box.appendChild(msg);
    (a.opts || []).forEach(v => {
      const b = document.createElement('button'); b.className = 'opt'; b.type = 'button'; b.textContent = dg(v);
      b.onclick = () => {
        if (v === a.ans) { b.classList.add('ok'); msg.textContent = 'صح 🌸 ' + (a.why || ''); opts.querySelectorAll('.opt').forEach(x => x.disabled = true); }
        else { b.classList.add('no'); msg.textContent = 'مش ده. فكري: أصغر عدد يقبل القسمة على كل المقامات.'; }
      };
      opts.appendChild(b);
    });
    s.appendChild(box);
  }

  function order(s, a) {
    const box = document.createElement('div'); box.className = 'lqw';
    box.innerHTML = '<p>' + (a.title || 'رتّبي خطوات الحل من الأول للآخر:') + '</p>';
    const list = document.createElement('div'); list.className = 'steps'; box.appendChild(list);
    const msg = document.createElement('div'); msg.className = 'msg'; box.appendChild(msg);
    let next = 0;
    const shown = LQ.shuf(a.steps.length, a.title || 'ord');
    shown.forEach(idx => {
      const st = a.steps[idx];
      const b = document.createElement('button'); b.className = 'step'; b.type = 'button'; b.textContent = st;
      b.onclick = () => {
        if (b.classList.contains('done')) return;
        if (idx === next) { b.classList.add('done'); next++; if (next === a.steps.length) msg.textContent = 'ترتيب مظبوط 🌸'; }
        else msg.textContent = 'لأ، الخطوة دي مش جاية دلوقتي. فكري إيه اللي لازم يحصل الأول.';
      };
      list.appendChild(b);
    });
    s.appendChild(box);
  }

  LQ.wd = { lcm: lcm, order: order };
  if (typeof module !== 'undefined' && module.exports) module.exports = LQ.wd;
})();
