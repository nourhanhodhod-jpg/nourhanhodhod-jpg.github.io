/* 🌸 أدوات مهارة «مفهوم الدالة والمدخلات والمخرجات» (s4k5)
   أربع أدوات: احسبي المخرج، اكتشفي القاعدة، دالة ولا لأ، واقرأي المخطط السهمي. */
(function () {
  const { dig, fmt } = FR;
  const D5 = window.D5;
  const shuf = (n, id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let t = 0; t < 8; t++) { for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (a.some((x, i) => x !== i)) return a; } return a.reverse(); };

  const css = document.createElement('style');
  css.textContent = `.lq12{border:2px dashed var(--p);border-radius:18px;padding:12px;margin:12px 0;background:#fff}
.lq12 p{margin:4px 0 8px}
.lq12 .opts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.lq12 .opt{font:inherit;border:2px solid var(--p);background:#fff;border-radius:14px;padding:8px 14px;cursor:pointer;color:var(--ink);min-height:46px;width:auto;margin:0;flex:1 1 auto;min-width:120px;text-align:center}
.lq12 .opt.ok{background:#dff3e4;border-color:#2e8b57}
.lq12 .opt.no{background:#ffe0e6;border-color:#d64562}
.lq12 .msg{margin-top:8px;font-weight:700;color:var(--deep)}
.lq12 .wk{background:#fff8e6;border-radius:14px;padding:8px 12px;margin-top:8px;font-size:.95rem;line-height:1.9}`;
  document.head.appendChild(css);

  const box = () => { const b = document.createElement('div'); b.className = 'lq12'; return b; };
  const lock = b => b.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (!x.classList.contains('ok') && !x.classList.contains('no')) x.classList.add('dim'); });

  function pick(s, a) {
    const b = box();
    if (a.head) b.innerHTML = '<p><b>' + fmt(a.head) + '</b></p>';
    b.innerHTML += '<p>' + fmt(a.q) + '</p>';
    if (a.tbl) b.insertAdjacentHTML('beforeend', D5.tbl(a.tbl));
    if (a.arrow) b.insertAdjacentHTML('beforeend', D5.arrow(a.arrow));
    const opts = document.createElement('div'); opts.className = 'opts'; b.appendChild(opts);
    const msg = document.createElement('div'); msg.className = 'msg'; b.appendChild(msg);
    const work = document.createElement('div'); work.className = 'wk'; work.hidden = true; b.appendChild(work);
    const ord = shuf(a.o.length, 'lq12_' + a.o.join('_'));
    ord.forEach(i => {
      const btn = document.createElement('button'); btn.className = 'opt'; btn.type = 'button';
      btn.innerHTML = fmt(a.o[i]);
      btn.onclick = () => {
        const ok = i === a.c;
        btn.classList.add(ok ? 'ok' : 'no');
        if (ok) { lock(b); work.hidden = false; msg.textContent = 'مظبوط 🌸'; work.innerHTML = fmt(a.why || ''); }
        else { msg.innerHTML = fmt(a.no || 'لأ، جرّبي تاني.'); }
      };
      opts.appendChild(btn);
    });
    s.appendChild(b);
  }

  const out = (s, a) => pick(s, a);
  const rule = (s, a) => pick(s, a);
  const fn = (s, a) => pick(s, a);
  const arw = (s, a) => pick(s, a);

  window.LQ = window.LQ || {};
  window.LQ.wd12 = { out: out, rule: rule, fn: fn, arw: arw };
})();
    
