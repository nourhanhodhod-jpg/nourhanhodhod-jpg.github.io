/* 🌸 أدوات مهارة «مفهوم جذور المعادلة» (s3k5)
   أداتين: هل القيمة دي جذر؟ (مع كشف التعويض)، ورتّبي خطوات التحقق. */
(function () {
  const { eqStr, valStr, pEval, fstr, feq, checkSteps, fr, dg } = MV5;
  const AR = '٠١٢٣٤٥٦٧٨٩', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const eqs = e => '<span class="eqs" dir="ltr">' + String(e).replace(/[0-9]/g, d => AR[+d]).replace(/-/g, '−')
    .replace(/\^(\d+)/g, (m, n) => n.split('').map(d => SUP[+d]).join(''))
    .replace(/\*/g, '×') + '</span>';
  const mix = t => String(t)
    .replace(/\}\}(\s*(?:=|≠|\+|-|×|÷)\s*)\{\{/g, '$1')
    .replace(/\{\{([\s\S]*?)\}\}/g, (m, g) => eqs(g))
    .replace(/\{\{|\}\}/g, '');

  const css = document.createElement('style');
  css.textContent = `.lq5{border:2px dashed var(--p);border-radius:18px;padding:12px;margin:12px 0;background:#fff}
.lq5 p{margin:4px 0 8px}
.lq5 .opts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.lq5 .opt{font:inherit;border:2px solid var(--p);background:#fff;border-radius:14px;padding:8px 16px;cursor:pointer;color:var(--ink);min-height:46px}
.lq5 .opt.ok{background:#dff3e4;border-color:#2e8b57}
.lq5 .opt.no{background:#ffe0e6;border-color:#d64562}
.lq5 .steps{display:flex;flex-direction:column;gap:8px;margin-top:8px}
.lq5 .step{font:inherit;text-align:right;border:2px solid var(--s);background:#fff;border-radius:14px;padding:10px 12px;cursor:pointer;color:var(--ink);line-height:1.9}
.lq5 .step.done{opacity:.45}
.lq5 .msg{margin-top:8px;font-weight:700;color:var(--deep)}
.lq5 .wk{background:#fff8e6;border-radius:14px;padding:8px 12px;margin-top:8px;font-size:.95rem;line-height:1.9}
.eqs{direction:ltr;unicode-bidi:isolate-override;display:inline-block;text-align:left}`;
  document.head.appendChild(css);

  /* ---------- هل القيمة جذر؟ ---------- */
  function verdict(s, a) {
    const e = a.eq, v = a.v, ok = feq(pEval(e.L, v), pEval(e.R, v));
    const box = document.createElement('div'); box.className = 'lq5';
    box.innerHTML = '<p>هل ' + eqs('س = ' + valStr(v)) + ' جذر للمعادلة ' + eqs(eqStr(e)) + '؟</p>';
    const opts = document.createElement('div'); opts.className = 'opts'; box.appendChild(opts);
    const msg = document.createElement('div'); msg.className = 'msg'; box.appendChild(msg);
    const work = document.createElement('div'); work.className = 'wk'; work.hidden = true; box.appendChild(work);
    [['جذر ✓', true], ['مش جذر ✗', false]].forEach(([label, val]) => {
      const b = document.createElement('button'); b.className = 'opt'; b.type = 'button'; b.textContent = label;
      b.onclick = () => {
        const right = val === ok;
        b.classList.add(right ? 'ok' : 'no');
        if (right) { msg.innerHTML = 'مظبوط 🌸 ' + mix(a.why || a.w || ''); } else { msg.textContent = 'استني، عوّضي الأول في الطرفين وقارني.'; }
        if (right) {
          opts.querySelectorAll('.opt').forEach(x => x.disabled = true);
          work.hidden = false;
          work.innerHTML = checkSteps(e, v).slice(1).map(t => '• ' + mix(t)).join('<br>');
        }
      };
      opts.appendChild(b);
    });
    s.appendChild(box);
  }

  /* ---------- رتّبي خطوات التحقق ---------- */
  function order(s, a) {
    const box = document.createElement('div'); box.className = 'lq5';
    box.innerHTML = '<p>' + (a.title || 'رتّبي خطوات التحقق من الجذر من الأول للآخر:') + '</p>';
    const list = document.createElement('div'); list.className = 'steps'; box.appendChild(list);
    const msg = document.createElement('div'); msg.className = 'msg'; box.appendChild(msg);
    let next = 0;
    const shown = LQ.shuf(a.steps.length, a.title || 'ord5');
    shown.forEach(idx => {
      const b = document.createElement('button'); b.className = 'step'; b.type = 'button'; b.innerHTML = mix(a.steps[idx]);
      b.onclick = () => {
        if (b.classList.contains('done')) return;
        if (idx === next) { b.classList.add('done'); next++; if (next === a.steps.length) msg.textContent = 'ترتيب مظبوط 🌸'; }
        else msg.textContent = 'لأ، الخطوة دي مش جاية دلوقتي. فكري إيه اللي لازم يحصل الأول.';
      };
      list.appendChild(b);
    });
    s.appendChild(box);
  }

  LQ.wd5 = { verdict: verdict, order: order };
  if (typeof module !== 'undefined' && module.exports) module.exports = LQ.wd5;
})();
