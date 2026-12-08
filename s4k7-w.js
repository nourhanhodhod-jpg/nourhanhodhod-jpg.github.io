/* 🌸 أدوات مهارة «تحديد إشارات المقادير الجبرية» (s4k7)
   اختيار من متعدد، نشاط دوس على الفترة الصح على خط الأعداد، ونشاط ترتيب الجذور. */
(function () {
  const { dig, fmt } = FR;
  const S7 = window.S7;

  const css = document.createElement('style');
  css.textContent = `.w7{border:2px dashed var(--p);border-radius:18px;padding:12px;margin:12px 0;background:#fff}
.w7 p{margin:4px 0 8px}
.w7 .opts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.w7 .opt{font:inherit;border:2px solid var(--p);background:#fff;border-radius:14px;padding:8px 14px;cursor:pointer;color:var(--ink);min-height:46px;width:auto;margin:0;flex:1 1 auto;min-width:120px;text-align:center}
.w7 .opt.ok{background:#dff3e4;border-color:#2e8b57}
.w7 .opt.no{background:#ffe0e6;border-color:#d64562}
.w7 .opt.sel{background:var(--s);border-color:var(--deep);color:var(--deep);font-weight:800}
.w7 .opt[disabled]{opacity:.65}
.w7 .msg{margin-top:8px;font-weight:700;color:var(--deep);line-height:1.8}
.w7 .wk{background:#fff8e6;border-radius:14px;padding:8px 12px;margin-top:8px;font-size:.95rem;line-height:1.9}
.w7 .cnt{font-size:.86rem;font-weight:800;color:var(--deep);margin-top:6px}`;
  document.head.appendChild(css);

  const box = () => { const b = document.createElement('div'); b.className = 'w7'; return b; };
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };

  /* ---------- اختيار من متعدد ---------- */
  function pick(s, a) {
    const b = box();
    if (a.head) b.innerHTML = '<p><b>' + fmt(a.head) + '</b></p>';
    b.insertAdjacentHTML('beforeend', '<p>' + fmt(a.q) + '</p>');
    if (a.line) b.appendChild(S7.line(a.line));
    if (a.tbl) b.appendChild(S7.tbl(a.tbl));
    const opts = document.createElement('div'); opts.className = 'opts'; b.appendChild(opts);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const work = document.createElement('div'); work.className = 'wk'; work.hidden = true; b.appendChild(work);
    shuf(a.o.length, 'w7_' + a.o.join('_') + a.c).forEach(i => {
      const btn = document.createElement('button'); btn.className = 'opt'; btn.type = 'button';
      btn.innerHTML = fmt(a.o[i]);
      btn.onclick = () => {
        const ok = i === a.c;
        btn.classList.add(ok ? 'ok' : 'no');
        if (ok) {
          b.querySelectorAll('.opt').forEach(x => { x.disabled = true; });
          work.hidden = false; msg.textContent = 'مظبوط 🌸'; work.innerHTML = fmt(a.why || '');
        } else msg.innerHTML = fmt(a.no || 'لأ، جرّبي تاني 💗');
      };
      opts.appendChild(btn);
    });
    s.appendChild(b); return b;
  }

  /* ---------- نشاط: دوس على الفترة اللي المقدار فيها بالإشارة المطلوبة ---------- */
  /* a: {head, q, roots, signs, ok:[فهارس صح], why, alt} */
  function tapSign(s, a) {
    const b = box();
    let done = false, tries = 0;
    b.innerHTML = '<p><b>' + fmt(a.head || 'نشاط: دوسي على الفترة الصح 🎯') + '</b></p><p>' + fmt(a.q) + '</p>';
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const work = document.createElement('div'); work.className = 'wk'; work.hidden = true; b.appendChild(work);
    const holder = document.createElement('div'); b.appendChild(holder);
    function render(hl) {
      holder.innerHTML = '';
      holder.appendChild(S7.line({
        roots: a.roots, signs: null, hl: hl, labels: a.roots.map((r, i) => S7.head(i, a.roots)).concat([S7.head(a.roots.length, a.roots)]),
        alt: a.alt || 'خط أعداد مقسوم بجذور المقدار',
        tap: done ? null : i => {
          tries++;
          if (a.ok.indexOf(i) > -1) {
            done = true; msg.textContent = 'مظبوط يا بطلة 🌸';
            work.hidden = false; work.innerHTML = fmt(a.why || '');
            render(i);
            holder.querySelectorAll('.bd').forEach(r => { if (a.ok.indexOf(+r.dataset.i) > -1) { r.setAttribute('fill', '#dff3e4'); r.setAttribute('stroke', '#2e8b57'); } });
            return;
          }
          render(i);
          msg.innerHTML = tries > 1 ? fmt(a.no || 'مش دي الفترة الصح 💗 جرّبي الفترة اللي جنبها.') : 'لأ، جرّبي فترة تانية 💗';
        }
      }));
    }
    render(null);
    const rst = document.createElement('button'); rst.className = 'sm'; rst.type = 'button'; rst.textContent = '↩️ جرّبي تاني';
    rst.onclick = () => { done = false; tries = 0; msg.textContent = ''; work.hidden = true; render(null); };
    b.appendChild(rst);
    s.appendChild(b); return b;
  }

  /* ---------- نشاط: رتّبي الجذور من الأصغر للأكبر ---------- */
  /* a: {head, q, roots:[٢، -٣، ١] بترتيب عشوائي، why} */
  function order(s, a) {
    const b = box();
    const sorted = a.roots.slice().sort((x, y) => x - y);
    let step = 0;
    b.innerHTML = '<p><b>' + fmt(a.head || 'نشاط: رتّبي الجذور 🎯') + '</b></p><p>' + fmt(a.q) + '</p>';
    const opts = document.createElement('div'); opts.className = 'opts'; b.appendChild(opts);
    const cnt = document.createElement('div'); cnt.className = 'cnt'; b.appendChild(cnt);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const work = document.createElement('div'); work.className = 'wk'; work.hidden = true; b.appendChild(work);
    const paint = () => {
      opts.innerHTML = '';
      a.roots.forEach(v => {
        const btn = document.createElement('button'); btn.className = 'opt' + (sorted.slice(0, step).indexOf(v) > -1 ? ' ok' : ''); btn.type = 'button';
        btn.innerHTML = S7.nl(v);
        btn.disabled = sorted.slice(0, step).indexOf(v) > -1;
        btn.onclick = () => {
          if (v === sorted[step]) {
            step++;
            if (step === sorted.length) { msg.textContent = 'تمام 🌸 الجذور مرتبة من الأصغر للأكبر.'; work.hidden = false; work.innerHTML = fmt(a.why || ''); }
            paint();
          } else {
            msg.innerHTML = 'مش ده اللي بعده 💗 اللي بعده أصغر رقم لسه ما اخترتيهوش.';
          }
        };
        opts.appendChild(btn);
      });
      cnt.textContent = 'اخترتي ' + dig(step) + ' من ' + dig(sorted.length);
    };
    paint();
    s.appendChild(b); return b;
  }

  window.LQ = window.LQ || {};
  window.LQ.wd7 = { pick: pick, tapSign: tapSign, order: order };
})();
    
