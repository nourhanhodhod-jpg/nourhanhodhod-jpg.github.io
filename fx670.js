/* ✨ fx670.js — فرحة الإجابة الصح وزعقة الإجابة الغلط
   ملف جديد واحد بس: fx670.js — بيتحمّل آخر ملف في index.html (بعد app2.js وقبل </body>).
   مفيش أي تغيير في app.js ولا app2.js ولا foundation.js ولا أي ملف مهارة.
   foundation.js بينادي celebrate() و wrongEffect() — الملف ده بيزوّد عليهم من غير ما يشيل حاجة منهم.
   وكمان بيراقب علامة <p class="fb good|bad"> اللي المهارات بتكتبها بنفسها. */
(function () {
  'use strict';

  const COOL = 700;            // أسرع من كده مش هيتكرر (علشان الضغط السريع)
  const FLASH_MS = 380;        // وميض أحمر أقل من نص ثانية
  const SHAKE_MS = 420;        // رجّة سريعة وترجع مكانها
  const PRAISE = [
    'برافو يا {n} 🌸',
    'إيه الجمال ده يا {n} ✨',
    'صح صح صح يا {n} 🎀',
    'ماشية زي الصاروخ يا {n} 🚀',
    'إنتي فهمتيها صح يا {n} 💗',
    'كده بالظبط يا {n} 🌟',
    'ممتازة يا {n} 🎉',
    'يا سلام عليكي يا {n} 💫'
  ];
  let last = 0, praiseIdx = -1;

  /* ---------- ستايل ---------- */
  if (!document.getElementById('fx670css')) {
    const css = document.createElement('style');
    css.id = 'fx670css';
    css.textContent = `
@keyframes fxPop{0%{transform:scale(1)}28%{transform:scale(1.035)}60%{transform:scale(.995)}100%{transform:scale(1)}}
.fx-pop{animation:fxPop 560ms cubic-bezier(.22,1,.36,1)}
@keyframes fxShake{0%{transform:translateX(0)}12%{transform:translateX(-7px)}28%{transform:translateX(7px)}45%{transform:translateX(-5px)}62%{transform:translateX(5px)}80%{transform:translateX(-2px)}100%{transform:translateX(0)}}
.fx-shake{animation:fxShake ${SHAKE_MS}ms cubic-bezier(.36,.07,.19,.97)}
#fxFlash{position:fixed;inset:0;z-index:99998;pointer-events:none;opacity:0;
  background:radial-gradient(circle at 50% 42%,rgba(255,82,72,.34) 0%,rgba(240,48,58,.5) 52%,rgba(176,22,40,.64) 100%);
  box-shadow:inset 0 0 0 8px rgba(176,22,40,.55),inset 0 0 120px 30px rgba(176,22,40,.32);transition:opacity 80ms linear}
#fxFlash.on{opacity:1}
.fxBit{position:fixed;z-index:99997;pointer-events:none;font-size:14px;line-height:1;will-change:transform,opacity}
@keyframes fxFall{0%{transform:translate3d(0,0,0) rotate(0);opacity:1}100%{transform:translate3d(var(--dx),var(--dy),0) rotate(var(--rot));opacity:0}}
#fxPraise{position:fixed;z-index:99999;left:50%;top:0;transform:translateX(-50%) translateY(8px);pointer-events:none;
  background:#fff;border:2px solid var(--p,#f7a8c8);border-radius:22px;padding:9px 16px;font-weight:800;
  color:var(--deep,#a3175a);font-size:.95rem;box-shadow:0 10px 24px rgba(199,126,156,.28);opacity:0;
  transition:opacity 180ms ease,transform 260ms cubic-bezier(.22,1,.36,1);max-width:88vw;text-align:center}
#fxPraise.on{opacity:1;transform:translateX(-50%) translateY(0)}
`;
    document.head.appendChild(css);
  }

  /* ---------- صوت قصير ---------- */
  let ac = null;
  function chime() {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime;
      [[784, 0], [1046.5, 0.11]].forEach(function (p) {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = 'sine'; o.frequency.value = p[0];
        g.gain.setValueAtTime(0.0001, t + p[1]);
        g.gain.exponentialRampToValueAtTime(0.16, t + p[1] + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + p[1] + 0.34);
        o.connect(g); g.connect(ac.destination);
        o.start(t + p[1]); o.stop(t + p[1] + 0.36);
      });
    } catch (e) { /* مفيش صوت؟ الشكل بيكمل عادي */ }
  }

  /* ---------- قصاصات الورق ---------- */
  function confetti(box) {
    const r = (box && box.getBoundingClientRect) ? box.getBoundingClientRect() : { left: 60, top: 220, width: window.innerWidth - 120 };
    const glyphs = ['🌸', '✨', '💗', '🎀', '⭐', '💖', '🌟'];
    const n = window.innerWidth < 430 ? 26 : 40;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'fxBit';
      s.textContent = glyphs[i % glyphs.length];
      s.style.left = (r.left + Math.random() * Math.max(r.width, 120)) + 'px';
      s.style.top = (r.top + Math.random() * 24 + 8) + 'px';
      s.style.fontSize = (11 + Math.random() * 10).toFixed(1) + 'px';
      s.style.setProperty('--dx', ((Math.random() - 0.5) * 130).toFixed(0) + 'px');
      s.style.setProperty('--dy', (120 + Math.random() * 190).toFixed(0) + 'px');
      s.style.setProperty('--rot', ((Math.random() - 0.5) * 520).toFixed(0) + 'deg');
      s.style.animation = 'fxFall ' + (850 + Math.random() * 450).toFixed(0) + 'ms cubic-bezier(.25,.6,.4,1) forwards';
      document.body.appendChild(s);
      setTimeout(function () { s.remove(); }, 1500);
    }
  }

  /* ---------- سطر المدح الطاير ---------- */
  let praiseEl = null, praiseTimer = 0, praiseBox = null;
  function nm() {
    let v = '';
    try { v = localStorage.getItem('name') || ''; } catch (e) {}
    v = String(v).trim();
    if (!v) return 'بطلة';
    return v.split(/\s+/)[0].slice(0, 14);
  }
  function praiseText() {
    let i = Math.floor(Math.random() * PRAISE.length);
    if (i === praiseIdx) i = (i + 1) % PRAISE.length;
    praiseIdx = i;
    return PRAISE[i].replace('{n}', nm());
  }
  function placePraise() {
    if (!praiseEl || !praiseBox || !praiseBox.getBoundingClientRect) return;
    const r = praiseBox.getBoundingClientRect();
    const h = praiseEl.offsetHeight || 44;
    let top = r.bottom + 10;
    const maxTop = window.innerHeight - h - 14;
    if (top > maxTop) top = maxTop;
    if (top < 10) top = 10;
    let left = r.left + r.width / 2;
    left = Math.max(70, Math.min(window.innerWidth - 70, left));
    praiseEl.style.top = Math.round(top) + 'px';
    praiseEl.style.left = Math.round(left) + 'px';
  }
  function floatPraise(box) {
    if (!praiseEl) { praiseEl = document.createElement('div'); praiseEl.id = 'fxPraise'; praiseEl.dir = 'rtl'; document.body.appendChild(praiseEl); }
    praiseBox = box || null;
    praiseEl.textContent = praiseText();
    placePraise();
    praiseEl.classList.remove('on');
    void praiseEl.offsetWidth;
    praiseEl.classList.add('on');
    clearTimeout(praiseTimer);
    praiseTimer = setTimeout(function () { if (praiseEl) praiseEl.classList.remove('on'); }, 1250);
  }
  window.addEventListener('scroll', function () { if (praiseEl && praiseEl.classList.contains('on')) placePraise(); }, { passive: true });
  window.addEventListener('resize', function () { if (praiseEl && praiseEl.classList.contains('on')) placePraise(); });

  /* ---------- وميض أحمر ---------- */
  let flashEl = null, flashTimer = 0;
  function flash() {
    if (!flashEl) { flashEl = document.createElement('div'); flashEl.id = 'fxFlash'; document.body.appendChild(flashEl); }
    flashEl.classList.add('on');
    clearTimeout(flashTimer);
    flashTimer = setTimeout(function () { if (flashEl) flashEl.classList.remove('on'); }, FLASH_MS);
  }

  /* ---------- الكارت ---------- */
  function cardOf(el) {
    let n = el;
    while (n && n !== document.body) {
      if (n.classList && n.classList.contains('card')) return n;
      n = n.parentNode;
    }
    return (el && el.parentNode) || document.body;
  }
  function restart(el, cls) {
    if (!el || !el.classList) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(function () { el.classList.remove(cls); }, Math.max(SHAKE_MS, 600));
  }
  function visibleCard() {
    const list = document.querySelectorAll('.fq, .card');
    for (let i = list.length - 1; i >= 0; i--) {
      const r = list[i].getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9 && r.bottom > 60) return list[i];
    }
    return list[list.length - 1] || document.body;
  }

  /* ---------- الفرحة ---------- */
  function good(el) {
    const box = (el && el.closest && el.closest('.fq')) || cardOf(el) || visibleCard();
    const target = (box && box.classList && (box.classList.contains('fq') || box.classList.contains('card'))) ? box : visibleCard();
    restart(target, 'fx-pop');
    confetti(target);
    floatPraise(target);
    chime();
    try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {}
  }

  /* ---------- الزعقة ---------- */
  function bad(el) {
    flash();
    const box = (el && el.closest && el.closest('.fq')) || cardOf(el) || visibleCard();
    restart(box, 'fx-shake');
    try { if (navigator.vibrate) navigator.vibrate(45); } catch (e) {}
  }

  function once(kind, el) {
    const now = Date.now();
    if (now - last < COOL) return;
    last = now;
    if (kind === 'good') good(el); else bad(el);
  }

  /* ---------- الأسماء اللي foundation.js بينادي عليها ---------- */
  const origCelebrate = window.celebrate, origWrong = window.wrongEffect;
  window.celebrate = function () {
    if (typeof origCelebrate === 'function') { try { origCelebrate.apply(this, arguments); } catch (e) {} }
    once('good', document.querySelector('.fq') || null);
  };
  window.wrongEffect = function () {
    if (typeof origWrong === 'function') { try { origWrong.apply(this, arguments); } catch (e) {} }
    once('bad', document.querySelector('.fq') || null);
  };

  /* ---------- مراقبة علامة fb (للمهارات اللي بتكتبها بنفسها) ---------- */
  function seen(el) {
    if (!el || !el.classList || !el.classList.contains('fb')) return;
    const isGood = el.classList.contains('good'), isBad = el.classList.contains('bad');
    if (!isGood && !isBad) return;
    if (!(el.textContent || '').trim()) return;     // لسه فاضي، مش إجابة
    once(isGood ? 'good' : 'bad', el);
  }
  const mo = new MutationObserver(function (muts) {
    for (let i = 0; i < muts.length; i++) {
      const m = muts[i];
      if (m.type === 'attributes') { seen(m.target); continue; }
      const added = m.addedNodes || [];
      for (let k = 0; k < added.length; k++) {
        const a = added[k];
        if (a.nodeType === 1 && a.classList && a.classList.contains('fb')) seen(a);
      }
      const t = m.target.nodeType === 1 ? m.target : m.target.parentNode;
      if (t && t.classList && t.classList.contains('fb')) seen(t);
    }
  });
  mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class'] });

  window.FX670 = { good: good, bad: bad, praise: praiseText };
})();
    
