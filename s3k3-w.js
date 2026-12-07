/* 🌸 أدوات مهارة «قواعد نقل الحدود والتعامل مع الإشارات» (s3k3)
   تلات أدوات تفاعلية: قلبي الإشارة (نقل حد)، رتّبي خطوات الحل، وصيدي الخطأ في حل محلول. */
(function () {
  const AR = '٠١٢٣٤٥٦٧٨٩';
  const dg = n => String(n).replace(/[0-9]/g, d => AR[+d]);
  const eqs = e => '<span class="eqs" dir="ltr">' + dg(String(e).replace(/-/g, '−').replace(/\*/g, '×')) + '</span>';

  const css = document.createElement('style');
  css.textContent = `.lq3{border:2px dashed var(--p);border-radius:18px;padding:12px;margin:12px 0;background:#fff}
.lq3 p{margin:4px 0 8px}
.lq3 .opts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.lq3 .opt{font:inherit;border:2px solid var(--p);background:#fff;border-radius:14px;padding:8px 14px;cursor:pointer;color:var(--ink)}
.lq3 .opt.ok{background:#dff3e4;border-color:#2e8b57}
.lq3 .opt.no{background:#ffe0e6;border-color:#d64562}
.lq3 .steps{display:flex;flex-direction:column;gap:8px;margin-top:8px}
.lq3 .step{font:inherit;text-align:right;border:2px solid var(--s);background:#fff;border-radius:14px;padding:10px 12px;cursor:pointer;color:var(--ink);line-height:1.9}
.lq3 .step.done{opacity:.45}
.lq3 .msg{margin-top:8px;font-weight:700;color:var(--deep)}
.eqs{direction:ltr;unicode-bidi:isolate-override;display:inline-block;text-align:left}`;
  document.head.appendChild(css);

  /* ---------- ١) قلبي الإشارة ---------- */
  function flip(s, a) {
    const box = document.createElement('div'); box.className = 'lq3';
    box.innerHTML = '<p>الحد ' + eqs(a.term) + ' لما ينقل من طرف للطرف التاني، إشارته تبقى إيه؟</p>';
    const opts = document.createElement('div'); opts.className = 'opts'; box.appendChild(opts);
    const msg = document.createElement('div'); msg.className = 'msg'; box.appendChild(msg);
    (a.opts || []).forEach(v => {
      const b = document.createElement('button'); b.className = 'opt'; b.type = 'button'; b.innerHTML = eqs(v);
      b.onclick = () => {
        if (v === a.ans) { b.classList.add('ok'); msg.innerHTML = 'صح 🌸 ' + (a.why || ''); opts.querySelectorAll('.opt').forEach(x => x.disabled = true); }
        else { b.classList.add('no'); msg.textContent = 'لأ، خلي بالك: الحد اللي بينقل بتتغيّر إشارته للعكس.'; }
      };
      opts.appendChild(b);
    });
    s.appendChild(box);
  }

  /* ---------- ٢) رتّبي الخطوات ---------- */
  function order(s, a) {
    const box = document.createElement('div'); box.className = 'lq3';
    box.innerHTML = '<p>' + (a.title || 'رتّبي خطوات الحل من الأول للآخر:') + '</p>';
    const list = document.createElement('div'); list.className = 'steps'; box.appendChild(list);
    const msg = document.createElement('div'); msg.className = 'msg'; box.appendChild(msg);
    let next = 0;
    const shown = LQ.shuf(a.steps.length, a.title || 'ord3');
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

  /* ---------- ٣) صيدي الخطأ ---------- */
  function spot(s, a) {
    const box = document.createElement('div'); box.className = 'lq3';
    box.innerHTML = '<p>بصّي على الحل ده للمعادلة ' + eqs(a.eq) + '، وحددي أول خطوة فيها خطأ:</p>';
    const list = document.createElement('div'); list.className = 'steps'; box.appendChild(list);
    const msg = document.createElement('div'); msg.className = 'msg'; box.appendChild(msg);
    const buttons = [];
    (a.shown || []).forEach((st, i) => {
      const b = document.createElement('button'); b.className = 'step'; b.type = 'button'; b.innerHTML = dg(i + 1) + '. ' + eqs(st);
      b.onclick = () => {
        if (a.idx === -1) { b.classList.add('no'); msg.textContent = 'الخطوة دي سليمة. الحل كله صح، مفيش خطأ هنا 💗'; return; }
        if (i === a.idx) {
          b.classList.add('ok'); msg.innerHTML = 'صح 🌸 دي أول خطوة غلط. ' + (a.why || '');
          buttons.forEach(x => x.disabled = true);
        } else if (i < a.idx) { b.classList.add('done'); msg.textContent = 'الخطوة دي صح، كمّلي بعدها.'; }
        else { b.classList.add('no'); msg.textContent = 'الخطأ بدأ قبل كده. راجعي الخطوات من الأول.'; }
      };
      buttons.push(b); list.appendChild(b);
    });
    const nb = document.createElement('button'); nb.className = 'opt'; nb.type = 'button'; nb.textContent = 'مفيش خطأ، الحل صح';
    nb.onclick = () => {
      if (a.idx === -1) { nb.classList.add('ok'); msg.textContent = 'صح 🌸 كل الخطوات مظبوطة. ' + (a.why || ''); buttons.forEach(x => x.disabled = true); }
      else { nb.classList.add('no'); msg.textContent = 'لأ، فيه خطوة غلط في الحل. دوّري عليها بالترتيب.'; }
    };
    box.appendChild(nb);
    s.appendChild(box);
  }

  LQ.wd3 = { flip: flip, order: order, spot: spot };
  if (typeof module !== 'undefined' && module.exports) module.exports = LQ.wd3;
})();
        
