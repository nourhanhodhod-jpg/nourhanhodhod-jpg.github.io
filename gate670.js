/* 🔐 بوابة التسجيل — أول وأهم حاجة الطالبة بتشوفها.
   ملف جديد واحد بس: gate670.js — بيتحمّل آخر ملف في index.html (بعد app2.js وقبل </body>).
   مفيش أي تغيير في account.js ولا app.js ولا app2.js ولا foundation.js. */
(function () {
  'use strict';

  /* ====== الإعدادات: السطرين دول بس اللي بيتغيّروا ====== */
  const AUTO_ENTER = false;        // true = الجهاز المسجّل يدخل على طول. false = البوابة تظهر دايماً (كلام نور)
  const ASK_CLASS_ON_LOGIN = false; // true = خانة الفصل تظهر كمان في وضع «عندي حساب»
  /* ===================================================== */

  const g = id => document.getElementById(id);
  const WAIT_MS = 14000;

  /* ---------- ستايل البوابة ---------- */
  const css = document.createElement('style');
  css.textContent = `
html.gated,html.gated body{overflow:hidden!important;height:100%!important}
html.gated #app,html.gated #splash,html.gated #home,html.gated #lessons,html.gated #found,html.gated #hub,html.gated header{visibility:hidden!important}
#gate670{position:fixed;inset:0;z-index:99999;background:var(--bg,#fdf3f8);display:flex;align-items:center;justify-content:center;padding:14px;overflow:auto;
  background-image:radial-gradient(circle at 18% 12%,#ffe3f0 0,transparent 45%),radial-gradient(circle at 82% 88%,#ffe9f4 0,transparent 45%)}
#gate670 .gin{width:100%;max-width:420px;display:flex;flex-direction:column;align-items:center;gap:6px;margin:auto}
#gate670 .gmas{width:104px;height:120px;flex:0 0 auto}
#gate670 .gmas svg{width:100%;height:100%;display:block}
#gate670 .gtitle{font-weight:800;color:var(--deep,#a3175a);font-size:.95rem;text-align:center;margin:0}
#gate670 .gslot{width:100%}
#gate670 .gslot #nameCard{width:100%;margin:0;box-shadow:0 10px 26px rgba(199,126,156,.18)}
#gate670 .gslot #nameCard h2{font-size:1.15rem;margin:4px 0}
#gate670 .gslot #nameCard p{font-size:.92rem;margin:6px 0}
#gate670 .gslot #nameCard .bow{font-size:1.6rem}
#gate670 .gslot #nameCard .bow{display:block}
#gate670 .gwait{color:var(--deep,#a3175a);font-weight:800;font-size:.95rem;text-align:center;margin:14px 0 0}
#gate670 .gerr{text-align:center;background:#fff;border:2px solid var(--p,#f7a8c8);border-radius:20px;padding:18px 14px;margin-top:10px}
#gate670 .gerr p{margin:0 0 12px;font-weight:700;color:var(--ink,#4a2a52);line-height:1.8;font-size:.95rem}
#gate670 .gerr .btn{width:100%}
#gate670 .gwait[hidden],#gate670 .gerr[hidden]{display:none!important}
#gate670.logmode #clsIn{display:none!important}
#gate670 .gslot #nameCard>.btn{width:100%}`;
  document.head.appendChild(css);

  /* ---------- بناء البوابة ---------- */
  const gate = document.createElement('div');
  gate.id = 'gate670';
  const masSvg = (window.APP && typeof APP.mascot === 'function') ? APP.mascot('') : '';
  gate.innerHTML = '<div class="gin">' +
    (masSvg ? '<div class="gmas">' + masSvg + '</div>' : '') +
    '<p class="gtitle">أهلاً بيكي في موقعي التعليمي 🎀</p>' +
    '<div class="gslot" id="gslot"></div>' +
    '<p class="gwait" id="gwait">لحظة واحدة بس، بنجهّز حاجتك 💗</p>' +
    '<div class="gerr" id="gerr" hidden><p>مش عارفين نوصل للسيرفر دلوقتي. اتأكدي إن النت شغال، وبعدين جرّبي تاني 💗</p>' +
    '<button class="btn" id="gretry" type="button">جرّبي تاني 🔄</button></div>' +
    '</div>';
  document.body.appendChild(gate);
  document.documentElement.classList.add('gated');

  /* تذكرة الدخول: بتتكتب بعد تسجيل أو دخول ناجح، وبتعيش مع الصفحة (reload) مش مع الزيارة الجديدة */
  const uidAtLoad = (function () { try { return localStorage.getItem('uid') || ''; } catch (e) { return ''; } })();
  function setPass(u) { try { sessionStorage.setItem('gatepass', u); } catch (e) {} }
  function passOk() {
    try { const p = sessionStorage.getItem('gatepass'); return !!p && p === (localStorage.getItem('uid') || ''); } catch (e) { return false; }
  }

  /* ---------- الكارت بتاع نور يفضل جوه البوابة ---------- */
  const slot = g('gslot');
  const card = () => g('nameCard');
  function hold() { const c = card(); if (c && c.parentNode !== slot) slot.appendChild(c); }
  hold();
  const mo = new MutationObserver(hold);
  mo.observe(document.body, { childList: true, subtree: true });

  /* ---------- وضع الدخول: الفصل مخفي ---------- */
  function syncMode() {
    const log = g('mLog') && g('mLog').classList.contains('on');
    gate.classList.toggle('logmode', !!log && !ASK_CLASS_ON_LOGIN);
    const c = card(), p = c && c.querySelector('p');
    if (p) p.textContent = log && !ASK_CLASS_ON_LOGIN
      ? 'اكتبي اسمك ورقمك السري علشان نبدأ!'
      : 'اكتبي اسمك وفصلك ورقمك السري علشان نبدأ!';
  }
  const mo2 = new MutationObserver(syncMode);
  const watchMode = setInterval(() => {
    const a = g('mNew'), b = g('mLog');
    if (a && b) { mo2.observe(a, { attributes: true, attributeFilter: ['class'] }); mo2.observe(b, { attributes: true, attributeFilter: ['class'] }); clearInterval(watchMode); syncMode(); }
  }, 200);

  /* ---------- رسالة الغلط في وضع الدخول من غير كلمة الفصل ---------- */
  const fixWarn = () => {
    const w = g('nameWarn');
    if (!w || !gate.classList.contains('logmode')) return;
    const t = w.textContent;
    if (t && t.indexOf('الفصل') > -1) w.textContent = t.replace('الاسم أو الفصل أو الرقم السري', 'الاسم أو الرقم السري');
  };
  const moW = new MutationObserver(fixWarn);
  const watchWarn = setInterval(() => {
    const w = g('nameWarn');
    if (w) { moW.observe(w, { childList: true, characterData: true, subtree: true }); clearInterval(watchWarn); }
  }, 200);

  /* ---------- إظهار الشكل النهائي ---------- */
  function showForm() {
    if (!g('gwait') || !g('gerr')) return;
    g('gwait').hidden = true; g('gerr').hidden = true;
    const c = card(); if (c) { c.hidden = false; c.style.display = ''; }
    syncMode();
  }
  function showError() {
    if (!g('gwait') || !g('gerr')) return;
    g('gwait').hidden = true; g('gerr').hidden = false;
  }
  function open() {
    mo.disconnect(); clearInterval(watchMode); mo2.disconnect();
    document.documentElement.classList.remove('gated');
    const home = g('home'); const c = card();
    if (home && c) home.appendChild(c);
    gate.remove();
  }

  /* ---------- استنى Firebase ---------- */
  let fb = null, waited = 0;
  const tick = setInterval(() => {
    waited += 250;
    try { if (window.firebase && firebase.app) { firebase.app(); fb = window.firebase; } } catch (e) { fb = null; }
    if (fb) { clearInterval(tick); ready(); }
    else if (waited >= WAIT_MS) { clearInterval(tick); showError(); }
  }, 250);

  function ready() {
    let auth = null;
    try { auth = fb.auth(); } catch (e) { showError(); return; }
    if (!auth || !auth.onAuthStateChanged) { showError(); return; }
    let settled = false;
    auth.onAuthStateChanged(u => {
      if (u) {
        try { localStorage.setItem('uid', u.uid); } catch (e) {}
        if (AUTO_ENTER || !uidAtLoad || submitting) { setPass(u.uid); settled = true; open(); return; }
      }
      if (settled) return; settled = true;
      showForm();
    });
    setTimeout(() => { if (!settled) { settled = true; showForm(); } }, 6000);
  }

  g('gretry').onclick = () => location.reload();

  let submitting = false;
  let gateClosed = false;

  function norm(s) {
    return String(s).toLowerCase()
      .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
      .replace(/[\u064B-\u065F\u0670\u0640\s]/g, '')
      .replace(/[\u0623\u0625\u0622]/g, '\u0627')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647');
  }

  async function classesFor(name) {
    const db = fb.firestore();
    const snap = await db.collection('names').where('n', '==', norm(name)).get();
    const out = [];
    snap.forEach(d => { const v = d.data() || {}; if (v.c && out.indexOf(v.c) < 0) out.push(v.c); });
    return out;
  }

  function saveNames() {
    try {
      const nm = g('nameIn') ? g('nameIn').value.trim() : '';
      const raw = g('clsIn') ? g('clsIn').value.trim() : '';
      const cl = raw.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\s+/g, '').replace(/[\\\-]/g, '/');
      if (!fb || !nm || !/^\d{1,2}\/\d{1,2}$/.test(cl)) return;
      fb.firestore().collection('names').doc(norm(nm) + '--' + cl.replace(/\//g, '-'))
        .set({ n: norm(nm), c: cl }, { merge: true }).catch(function () {});
    } catch (e) {}
  }

  function closeGate() {
    if (gateClosed) return;
    gateClosed = true;
    try { saveNames(); } catch (e) {}
    open();
  }

  async function loginByName() {
    const name = (g('nameIn') || {}).value ? g('nameIn').value.trim() : '';
    const btn = card() && card().querySelector('.btn');
    const warn = g('nameWarn');
    if (btn) btn.disabled = true;
    if (warn) warn.textContent = '';
    let list;
    try {
      list = await classesFor(name);
    } catch (e) {
      if (btn) btn.disabled = false;
      if (warn) warn.textContent = e && e.code === 'permission-denied'
        ? 'مش قادرين نوصل لبيانات الحسابات دلوقتي. كلّمي مسّ نور 💗'
        : 'النت ضعيف.. جرّبي تاني 💗';
      return;
    }
    if (!list.length) {
      const clsBox0 = g('clsIn');
      const typed0 = clsBox0 ? clsBox0.value.trim() : '';
      if (!typed0) {
        if (btn) btn.disabled = false;
        if (clsBox0) { clsBox0.style.display = ''; try { clsBox0.focus(); } catch (e) {} }
        if (warn) warn.textContent = 'مفيش حساب بالاسم ده لوحده. اكتبي فصلك كمان وجرّبي تاني 💗';
        return;
      }
      if (btn) btn.disabled = false;
      if (warn) warn.textContent = '';
      submitting = true;
      if (typeof window.saveName === 'function') window.saveName();
      return;
    }
    const clsBox = g('clsIn');
    if (clsBox) clsBox.value = list[0];
    if (btn) btn.disabled = false;
    submitting = true;
    if (typeof window.saveName === 'function') window.saveName();
  }

  function onSubmit() {
    submitting = true;
    const inLog = g('mLog') && g('mLog').classList.contains('on');
    const name = (g('nameIn') || {}).value ? g('nameIn').value.trim() : '';
    const pw = (g('pwIn') || {}).value || '';
    const clsBox = g('clsIn');
    const typed = clsBox ? clsBox.value.trim() : '';
    /* وضع الدخول: البوابة هي اللي بتدخل، مش كارت الحساب، علشان مانشوفش رسالة الفصل الحمرا */
    if (inLog && !ASK_CLASS_ON_LOGIN && !typed) {
      const w = g('nameWarn');
      if (name && pw.length >= 6) loginByName();
      else if (w) w.textContent = !name ? 'اكتبي اسمك الأول علشان نبدأ 💗' : 'الرقم السري لازم يكون 6 رموز على الأقل 💗';
      return;
    }
    if (typeof window.saveName === 'function') window.saveName();
  }

  gate.addEventListener('click', function (e) {
    const b = e.target && e.target.closest ? e.target.closest('#nameCard .btn') : null;
    if (!b) return;
    onSubmit();
    e.stopPropagation(); /* يمنع تشغيل saveName تاني من onclick الكارت */
  }, true);
  gate.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    const t = e.target;
    if (t && (t.id === 'nameIn' || t.id === 'pwIn')) onSubmit();
  }, true);

  if (passOk()) closeGate();
  let retriedLogin = false;
  const enterWatch = setInterval(function () {
    if (gateClosed) { clearInterval(enterWatch); return; }
    const w = g('nameWarn');
    const wtxt = w ? w.textContent : '';
    if (submitting && !retriedLogin && /فيه حساب بنفس الاسم/.test(wtxt)) {
      retriedLogin = true;
      if (w) w.textContent = '';
      const log = g('mLog');
      if (log && !log.classList.contains('on')) log.click();
      setTimeout(function () { if (typeof window.saveName === 'function') window.saveName(); }, 60);
      return;
    }
    if (submitting && localStorage.getItem('uid') && !wtxt.trim()) {
      setPass(localStorage.getItem('uid')); closeGate(); clearInterval(enterWatch);
    }
  }, 350);
})();
     
