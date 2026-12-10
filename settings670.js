/* ⚙️ إعدادات الحساب: تغيير الاسم والرقم السري. ملف جديد: settings670.js (بعد gate670.js) */
(function () {
  'use strict';
  const g = id => document.getElementById(id);
  const norm = s => String(s).toLowerCase().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\u064B-\u065F\u0670\u0640\s]/g, '').replace(/[\u0623\u0625\u0622]/g, '\u0627').replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647');
  const key = (n, c) => norm(n) + '--' + String(c).replace(/\//g, '-');
  const st = document.createElement('style');
  st.textContent = '.acctrow{margin:16px 0 4px}.acctb{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;box-sizing:border-box;font:inherit;font-weight:800;font-size:1rem;background:#fff;color:#4a2a3a;border:2px solid #fff;border-radius:22px;padding:12px 18px;cursor:pointer;box-shadow:0 4px 12px rgba(199,126,156,.18);text-align:right}.acctb .ch{color:var(--btn,#b3567f);font-size:1.2rem;line-height:1}' +
    '#acct670{position:fixed;inset:0;z-index:99998;background:rgba(74,42,58,.45);display:flex;align-items:flex-end;justify-content:center;padding:12px}' +
    '#acct670 .ap{width:100%;max-width:420px;max-height:92vh;overflow:auto;background:#FFB3D1;border-radius:28px;padding:18px 16px calc(28px + env(safe-area-inset-bottom,0px));box-shadow:0 12px 30px rgba(199,126,156,.35);color:#4a2a3a}' +
    '#acct670 h2{margin:0 0 10px;font-size:1.2rem;display:flex;justify-content:space-between;align-items:center}' +
    '#acct670 h3{margin:14px 0 6px;font-size:1rem}' +
    '#acct670 .x{font:inherit;border:0;background:#fff;border-radius:50%;width:36px;height:36px;font-size:1rem;cursor:pointer}' +
    '#acct670 input{width:100%;box-sizing:border-box;font:inherit;font-size:1rem;padding:11px 14px;border:2px solid #fff;border-radius:18px;text-align:center;background:#fff;color:#4a2a3a;margin-top:8px}' +
    '#acct670 .sv{width:100%;font:inherit;font-weight:800;font-size:1rem;background:var(--btn,#b3567f);color:#fff;border:0;border-radius:22px;padding:12px;margin-top:10px;cursor:pointer}#acct670 .sv:disabled{opacity:.6}' +
    '#acct670 .am{min-height:1.4em;margin:8px 0 0;font-weight:800;text-align:center;font-size:.92rem}';
  document.head.appendChild(st);
  const AUTH = () => { try { return firebase.auth(); } catch (e) { return null; } };
  const say = (t, ok, id) => { const m = g(id); if (!m) return; m.textContent = t; m.style.color = ok ? '#175a40' : '#a3175a'; clearTimeout(say['t' + id]); say['t' + id] = setTimeout(() => { if (g(id)) m.textContent = ''; }, 3500); };
  const ERR = { 'auth/wrong-password': 'الرقم السري الحالي مش مظبوط 💗', 'auth/invalid-credential': 'الرقم السري الحالي مش مظبوط 💗', 'auth/weak-password': 'الرقم السري الجديد لازم يكون 6 رموز على الأقل 💗', 'auth/too-many-requests': 'محاولات كتير، استني شوية وجرّبي تاني 💗', 'auth/network-request-failed': 'النت ضعيف.. جرّبي تاني 💗' };
  function closeP() { const p = g('acct670'); if (p) p.remove(); }
  function openP() {
    if (g('acct670')) return;
    const nm = (function () { try { return localStorage.getItem('name') || ''; } catch (e) { return ''; } })();
    const p = document.createElement('div'); p.id = 'acct670';
    p.innerHTML = '<div class="ap" role="dialog" aria-label="إعدادات الحساب"><h2>⚙️ إعدادات الحساب<button class="x" id="ax670" aria-label="إغلاق">✕</button></h2>' +
      '<h3>اسمك</h3><input id="an670" maxlength="20" autocomplete="off" aria-label="الاسم الجديد"><button class="sv" id="asn670">حفظ الاسم ✨</button><p class="am" id="amn670" role="status"></p>' +
      '<h3>الرقم السري</h3><input id="ac670" type="password" maxlength="30" autocomplete="off" placeholder="رقمك السري الحالي" aria-label="الرقم السري الحالي"><input id="ap670" type="password" maxlength="30" autocomplete="off" placeholder="الرقم السري الجديد (6 رموز على الأقل)" aria-label="الرقم السري الجديد"><button class="sv" id="asp670">غيّري الرقم السري 🔑</button><p class="am" id="amp670" role="status"></p></div>';
    document.body.appendChild(p);
    g('an670').value = nm;
    g('ax670').onclick = closeP;
    p.addEventListener('click', e => { if (e.target === p) closeP(); });
    g('asn670').onclick = saveNm; g('asp670').onclick = savePw;
  }
  async function saveNm() {
    const b = g('asn670'), a = AUTH(), u = a && a.currentUser;
    const nn = g('an670').value.trim(), cls = (localStorage.getItem('cls') || ''), old = (localStorage.getItem('name') || '');
    if (!u) return say('لازم تكوني داخلة بحسابك الأول 💗',0,'amn670');
    if (!nn) return say('اكتبي اسمك الأول 💗',0,'amn670');
    if (nn === old) return say('ده نفس اسمك الحالي 💗',0,'amn670');
    b.disabled = true;
    try {
      const db = firebase.firestore(), nk = key(nn, cls), ok = key(old, cls);
      if (nk !== ok) {
        const ex = await db.collection('names').doc(nk).get();
        if (ex.exists && ex.data().e && ex.data().e !== u.email) { b.disabled = false; return say('الاسم ده مستخدم في فصلك، جرّبي اسم تاني 💗',0,'amn670'); }
        await db.collection('names').doc(nk).set({ n: norm(nn), c: cls, e: u.email }, { merge: true });
        try { await db.collection('names').doc(ok).delete(); } catch (e) {}
      }
      await db.collection('users').doc(u.uid).set({ name: nn }, { merge: true });
      localStorage.setItem('name', nn);
      if (window.APP && APP.cur === 'home') APP.go('home', null, { instant: true, noPush: true });
      say('اتحفظ اسمك الجديد 🎀', true, 'amn670');
    } catch (e) { say(e && e.code === 'permission-denied' ? 'مش قادرين نحفظ دلوقتي. كلّمي مسّ نور 💗' : 'حصلت مشكلة بسيطة، جرّبي تاني 💗',0,'amn670'); }
    b.disabled = false;
  }
  async function savePw() {
    const b = g('asp670'), a = AUTH(), u = a && a.currentUser, cur = g('ac670').value, np = g('ap670').value;
    if (!u) return say('لازم تكوني داخلة بحسابك الأول 💗',0,'amp670');
    if (!cur) return say('اكتبي رقمك السري الحالي الأول 💗',0,'amp670');
    if (np.length < 6) return say(ERR['auth/weak-password'],0,'amp670');
    b.disabled = true;
    try {
      await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email, cur));
      await u.updatePassword(np);
      g('ac670').value = ''; g('ap670').value = '';
      say('اتغيّر رقمك السري 🔑', true, 'amp670');
    } catch (e) { say(ERR[e && e.code] || 'حصلت مشكلة بسيطة، جرّبي تاني 💗',0,'amp670'); }
    b.disabled = false;
  }
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-act="acct"]')) openP(); });
  /* نخزّن إيميل الحساب الحقيقي في names علشان الدخول بالاسم يفضل شغّال بعد تغيير الاسم */
  let tries = 0;
  const t = setInterval(() => {
    const a = (window.firebase && firebase.apps && firebase.apps.length) ? AUTH() : null;
    if (a && a.currentUser) {
      clearInterval(t);
      const u = a.currentUser, n = localStorage.getItem('name'), c = localStorage.getItem('cls');
      if (n && c && u.email) setTimeout(() => { try { firebase.firestore().collection('names').doc(key(n, c)).set({ n: norm(n), c: c, e: u.email }, { merge: true }).catch(() => {}); } catch (e) {} }, 3000);
    } else if (++tries > 40) clearInterval(t);
  }, 500);
})();
                                                                   
