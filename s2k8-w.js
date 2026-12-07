/* 🌸 أدوات مهارة العمليات على كثيرات الحدود (s2k8):
   dist (وزّعي خطوة بخطوة) و signflip (غيّري إشارات القوس المطروح) و group (لمّي الحدود المتشابهة)،
   ونوع سؤال poly (اكتبي الناتج بأي صورة مكافئة). */
(function () {
  const { dig, fmt } = FR, { dg, ps, pt, parse, same, tstr, termS, plusS } = PL;
  const mkw = sec => { const w = document.createElement('div'); w.className = 'wd'; sec.appendChild(w); return w; };

  /* ---------- وزّعي خطوة بخطوة ---------- */
  function dist(sec, [pairs]) {
    const w = mkw(sec), st = pairs.map(() => 0);
    const draw = () => {
      w.innerHTML = '<b>✖️ اضربي وحيدة الحد في كل حد داخل القوس (اضغطي «الخطوة التالية»)</b>' + pairs.map((pr, pi) => {
        const M = parse(pr[0]), P = parse(pr[1]), ts = pt(P), n = ts.length, k = st[pi];
        const rows = ts.map((t, i) => {
          const prod = PL.pmul(M, parse(termS(t)));
          return `<tr><td class="ptc">${fmt(dg('(' + ps(M) + ')(' + termS(t) + ')'))}</td><td class="ptc">${i < k ? fmt(dg(ps(prod))) : '؟'}</td></tr>`;
        }).join('');
        const done = k >= n, res = ps(PL.pmul(M, P));
        return `<div class="cnt"><div class="vg"><b>${fmt(dg(ps(M) + '(' + ps(P) + ')'))}</b></div><table class="ptt"><tr><th>الضرب</th><th>الناتج</th></tr>${rows}</table>
<div class="chain" aria-live="polite">${done ? '✅ نجمع الحدود: ' + fmt(dg(res)) : k ? 'ضربنا ' + fmt(dig(k)) + ' من ' + fmt(dig(n)) : 'اضغطي الخطوة التالية'}</div>
<div class="vg"><button class="btn sm2" data-px="${pi}" ${done ? 'disabled' : ''}>${done ? 'كده خلصنا ✅' : 'الخطوة التالية ⬇️'}</button><button class="sm" data-pr="${pi}">إعادة</button></div></div>`;
      }).join('');
      w.querySelectorAll('[data-px]').forEach(b => b.onclick = () => { st[+b.dataset.px]++; draw(); });
      w.querySelectorAll('[data-pr]').forEach(b => b.onclick = () => { st[+b.dataset.pr] = 0; draw(); });
    };
    draw();
  }

  /* ---------- غيّري إشارات القوس المطروح ---------- */
  function signflip(sec, [pairs]) {
    const w = mkw(sec), on = pairs.map(() => false);
    const draw = () => {
      w.innerHTML = '<b>🔁 الطرح: اضغطي علشان تغيّري إشارة كل حدود القوس الثاني</b>' + pairs.map((pr, i) => {
        const A = parse(pr[0]), B = parse(pr[1]), ts = pt(B);
        const flipped = ts.map(t => ({ c: -t.c, m: t.m }));
        const res = PL.ps(PL.psub(A, B));
        return `<div class="cnt"><div class="vg"><b>${fmt(dg('(' + ps(A) + ') − (' + ps(B) + ')'))}</b></div>
<div class="vg">${on[i] ? flipped.map((t, j) => `<span class="pick ${t.c < 0 ? 'no' : 'ok'}">${fmt(dg((j ? plusS(t) : termS(t)).trim()))}</span>`).join('') : ts.map((t, j) => `<span class="pick">${fmt(dg((j ? plusS(t) : termS(t)).trim()))}</span>`).join('')}</div>
<div class="chain" aria-live="polite">${on[i] ? 'بعد تغيير الإشارات: ' + fmt(dg(PL.raw(pr[0], pr[1], -1))) + ' ← الناتج ' + fmt(dg(res)) : 'الإشارات لسه زي ما هي جوه القوس'}</div>
<div class="vg"><button class="btn sm2" data-sf="${i}">${on[i] ? 'رجّعي الإشارات ↩️' : 'غيّري الإشارات 🔁'}</button></div></div>`;
      }).join('');
      w.querySelectorAll('[data-sf]').forEach(b => b.onclick = () => { on[+b.dataset.sf] = !on[+b.dataset.sf]; draw(); });
    };
    draw();
  }

  /* ---------- لمّي الحدود المتشابهة ---------- */
  function group(sec, [exprs]) {
    const w = mkw(sec);
    const state = exprs.map(() => null);
    const draw = () => {
      w.innerHTML = '<b>👯 اضغطي على حدين متشابهين علشان يتجمعوا</b>' + exprs.map((e, i) => {
        const ts = state[i] || pt(parse(e));
        return `<div class="cnt"><div class="vg" data-g="${i}">${ts.map((t, j) => `<button class="sm" data-i="${i}" data-j="${j}">${fmt(dg(tstr(t)))}</button>`).join('')}</div>
<div class="chain" aria-live="polite">${state[i] ? 'الناتج: ' + fmt(dg(ps(state[i].reduce((a, t) => PL.padd(a, { [PL.keyOf(t.m)]: t.c }), {})))) : 'لسه فيه حدود متشابهة؟'}</div></div>`;
      }).join('');
      let sel = {};
      w.querySelectorAll('[data-j]').forEach(b => b.onclick = () => {
        const i = +b.dataset.i, j = +b.dataset.j, ts = (state[i] || pt(parse(exprs[i]))).slice();
        if (!sel[i] || sel[i].j === j) { sel[i] = { j }; w.querySelectorAll(`[data-i="${i}"]`).forEach(x => x.classList.remove('on')); b.classList.add('on'); return; }
        const k = sel[i].j, a = ts[k], c = ts[j];
        if (a.k !== c.k) { b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 600); return; }
        const merged = { k: a.k, c: a.c + c.c, m: a.m, deg: a.deg };
        const rest = ts.filter((t, x) => x !== k && x !== j);
        state[i] = rest.concat([merged]); sel[i] = null; draw();
      });
    };
    draw();
  }

  /* ---------- نوع سؤال: اكتبي الناتج (بيتقبل أي صورة مكافئة) ---------- */
  const keys = ['س', 'ص', '+', '−', '^', '(', ')'];
  FR.TY.poly = {
    tag: 'اكتبي الناتج',
    build: () => `<div class="inrow"><input class="ans ex" dir="ltr" inputmode="text" autocomplete="off" placeholder="اكتبي الناتج" aria-label="الناتج"><button class="btn" data-ok type="button">تحقّقي ✔️</button></div><div class="kp">${keys.map(k => `<button class="sm" data-ins="${k}" type="button">${k}</button>`).join('')}<button class="sm" data-del type="button" aria-label="مسح حرف">⌫</button></div><small>مثال: ٦س² + ١٢س — الترتيب مش مهم، والمهم أبسط صورة.</small>`,
    check: (q, a) => ({ r: same(a, q.a) }),
    corr: q => fmt('{{' + q.a + '}}'),
    bind(el, q, go) {
      const i = el.querySelector('.ans'), f = () => { const t = i.value.trim(); t ? go(t) : i.focus(); };
      el.querySelector('[data-ok]').onclick = f;
      i.onkeydown = e => { if (e.key === 'Enter') f(); };
      el.querySelectorAll('[data-ins]').forEach(b => b.onclick = () => {
        const p = i.selectionStart == null ? i.value.length : i.selectionStart;
        i.value = i.value.slice(0, p) + b.dataset.ins + i.value.slice(i.selectionEnd == null ? p : i.selectionEnd);
        i.focus(); try { i.setSelectionRange(p + 1, p + 1); } catch (e) { }
      });
      el.querySelector('[data-del]').onclick = () => { i.value = i.value.slice(0, -1); i.focus(); };
    },
    paint(el, q, a, r) {
      const i = el.querySelector('.ans');
      i.value = dig(a); i.disabled = true; i.classList.add(r ? 'ok' : 'no');
      el.querySelectorAll('.inrow button,.kp button').forEach(b => b.disabled = true);
    }
  };

  PL.wd = { dist, signflip, group };
  const css = document.createElement('style');
  css.textContent = '.ptt{border-collapse:separate;border-spacing:6px;margin:6px auto}.ptt th{background:#f3eafc;border-radius:10px;padding:2px 10px}.ptc{background:#fff;border:2px solid var(--p);border-radius:10px;padding:2px 10px;text-align:center;font-weight:800}.wd .pick.ok{background:#dff3e4;border-color:#2e8b57}.wd .pick.no{background:#fde0e6;border-color:#c0392b}';
  document.head.appendChild(css);
})();
                                                                                                         
