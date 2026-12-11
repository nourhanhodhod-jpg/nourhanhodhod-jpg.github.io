/* 👩‍🏫 لوحة المعلمة — teacher670.js
   بتفتح من #teacher، ومسموحة لحساب المعلمة بس (المسموح بيتحدد في قواعد Firestore، مش بالاسم).
   للقراءة فقط: مفيش أي تعديل أو حذف لأي طالبة من هنا. */
(function () {
  'use strict';
  const g = id => document.getElementById(id);
  const AR = n => String(n == null ? 0 : n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const st = document.createElement('style');
  st.textContent = '#tch670{position:fixed;inset:0;z-index:99997;overflow:auto;background:var(--bg,#fdf3f8);background-image:radial-gradient(circle at 18% 8%,#ffe3f0 0,transparent 45%),radial-gradient(circle at 82% 92%,#ffe9f4 0,transparent 45%);padding:14px 12px 28px;direction:rtl}' +
    '#tch670 .tw{max-width:560px;margin:0 auto}' +
    '#tch670 h1{font-size:1.25rem;margin:6px 0 2px;color:var(--deep,#a3175a);text-align:center}' +
    '#tch670 .tsub{text-align:center;font-size:.85rem;font-weight:700;color:#8a5b70;margin:0 0 12px}' +
    '#tch670 .tbar{display:flex;gap:8px;margin:0 0 10px;align-items:center}' +
    '#tch670 input{flex:1;min-width:0;min-height:44px;font:inherit;font-size:.95rem;padding:10px 14px;-webkit-appearance:none;appearance:none;border:2px solid #fff;border-radius:18px;background:#fff;color:#4a2a3a;text-align:right;box-sizing:border-box}' +
    '#tch670 .x{font:inherit;border:0;background:#fff;border-radius:50%;width:40px;height:40px;font-size:1rem;cursor:pointer;flex:0 0 auto}' +
    '#tch670 .tchips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}' +
    '#tch670 .tchip{font:inherit;font-weight:800;font-size:.8rem;background:#fff;color:#9b4a70;border:2px solid #f3c6da;border-radius:18px;padding:5px 12px;cursor:pointer}' +
    '#tch670 .tchip.on{background:var(--btn,#b3567f);color:#fff;border-color:var(--btn,#b3567f)}' +
    '#tch670 .tcard{background:#FFB3D1;border-radius:24px;padding:12px 14px;margin:0 0 10px;box-shadow:0 6px 16px rgba(199,126,156,.22);color:#4a2a3a}' +
    '#tch670 .tcard .ttop{display:flex;justify-content:space-between;align-items:center;gap:8px}' +
    '#tch670 .tcard b{font-size:1.05rem}' +
    '#tch670 .tcard .tcls{font-size:.75rem;font-weight:800;background:#fff;border-radius:14px;padding:3px 10px;color:#9b4a70}' +
    '#tch670 .tcard .trow{display:flex;gap:14px;margin-top:8px;font-size:.85rem;font-weight:800;flex-wrap:wrap}' +
    '#tch670 .tcard .trow span{background:rgba(255,255,255,.6);border-radius:14px;padding:3px 10px}' +
    '#tch670 .tempty{text-align:center;font-weight:800;color:#8a5b70;padding:26px 10px}' +
    '#tch670 .tdeny{max-width:420px;margin:40px auto;background:#FFB3D1;border-radius:24px;padding:18px;text-align:center;color:#4a2a3a;font-weight:800;line-height:1.9}' +
    '#tch670 .tdeny code{display:block;direction:ltr;background:#fff;border-radius:12px;padding:8px;margin-top:8px;font-size:.8rem;word-break:break-all}';
  document.head.appendChild(st);
  let rows = [], cls = 'الكل', q = '';
  function show() {
    const box = g('tch670');
    if (!box) return;
    const body = g('tlist');
    const list = rows.filter(r => (cls === 'الكل' || r.cls === cls) && (!q || String(r.name).indexOf(q) > -1));
    if (!list.length) { body.innerHTML = '<p class="tempty">مفيش طالبة بالاسم ده 💗</p>'; return; }
    body.innerHTML = list.map(r => '<div class="tcard"><div class="ttop"><b>' + esc(r.name) + '</b><span class="tcls">' + esc(r.cls) + '</span></div>' +
      '<div class="trow"><span>🪙 ' + AR(r.coins) + '</span><span>✅ ' + skl(r.skills) + '</span><span>🕒 ' + esc(r.when) + '</span></div></div>').join('');
  }
  function plur(n, one, two, few, many) {
    if (n === 1) return one;
    if (n === 2) return two;
    const d = n % 100;
    return (d >= 3 && d <= 10) ? AR(n) + ' ' + few : AR(n) + ' ' + many;
  }
  function skl(n) {
    if (!n) return '٠ مهارة';
    if (n === 1) return 'مهارة واحدة';
    if (n === 2) return 'مهارتين';
    const d = n % 100;
    return AR(n) + ' ' + ((d >= 3 && d <= 10) ? 'مهارات' : 'مهارة');
  }
  function ago(ts) {
    if (!ts) return 'لسه ما بدأتش';
    const ms = Date.now() - (ts.seconds ? ts.seconds * 1000 : +ts);
    const m = Math.floor(ms / 60000);
    if (m < 1) return 'من شوية';
    if (m < 60) return 'من ' + plur(m, 'دقيقة', 'دقيقتين', 'دقايق', 'دقيقة');
    const h = Math.floor(m / 60); if (h < 24) return 'من ' + plur(h, 'ساعة', 'ساعتين', 'ساعات', 'ساعة');
    const d = Math.floor(h / 24); if (d < 30) return 'من ' + plur(d, 'يوم', 'يومين', 'أيام', 'يوم');
    return 'من ' + plur(Math.floor(d / 30), 'شهر', 'شهرين', 'شهور', 'شهر');
  }
  function countLine(n) {
    if (!n) return 'مفيش طالبات مسجّلة بعد';
    if (n === 1) return 'طالبة واحدة مسجّلة';
    if (n === 2) return 'طالبتين مسجّلتين';
    const d = n % 100;
    return (d >= 3 && d <= 10) ? AR(n) + ' طالبات مسجّلات' : AR(n) + ' طالبة مسجّلة';
  }
  function paint(data) {
    rows = data.map(d => ({ name: d.name || 'بدون اسم', cls: d.cls || '—', coins: d.coins || 0, skills: d.skills || 0, when: ago(d.updated), t: d.updated && d.updated.seconds ? d.updated.seconds : 0 }))
      .sort((a, b) => b.t - a.t);
    const classes = ['الكل'].concat(Array.from(new Set(rows.map(r => r.cls))));
    const box = g('tch670');
    box.innerHTML = '<div class="tw"><h1>👩‍🏫 لوحة المعلمة</h1><p class="tsub">' + countLine(rows.length) + ' · قراءة فقط</p>' +
      '<div class="tbar"><input id="tq" type="search" placeholder="دوّري على اسم طالبة" aria-label="بحث بالاسم"><button class="txb" id="tx" aria-label="إغلاق">✕</button></div>' +
      '<div class="tchips" id="tchips">' + classes.map(c => '<button class="tchip' + (c === cls ? ' on' : '') + '" data-c="' + esc(c) + '">' + esc(c) + '</button>').join('') + '</div>' +
      '<div id="tlist"></div></div>';
    g('tx').onclick = close;
    g('tq').oninput = e => { q = e.target.value.trim(); show(); };
    g('tchips').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; cls = b.dataset.c; paint(data); };
    show();
  }
  function deny(msg, uid, email) {
    const box = g('tch670');
    box.innerHTML = '<div class="tdeny">' + msg +
      (uid ? '<code>uid: ' + esc(uid) + '</code><code>email: ' + esc(email) + '</code>' : '') + '</div>';
  }
  function close() { const b = g('tch670'); if (b) b.remove(); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
  function open() {
    if (g('tch670')) return;
    const box = document.createElement('div'); box.id = 'tch670';
    box.innerHTML = '<div class="tw"><p class="tempty">بنحمّل البيانات… 💗</p></div>';
    document.body.appendChild(box);
    const a = window.firebase && firebase.apps && firebase.apps.length ? firebase.auth() : null;
    const u = a && a.currentUser;
    if (!u) return deny('لازم تدخلي بحسابك الأول، وبعدين تفتحي الصفحة دي.');
    firebase.firestore().collection('users').get()
      .then(s => { const d = []; s.forEach(x => d.push(x.data() || {})); paint(d); })
      .catch(e => {
        if (e && e.code === 'permission-denied') deny('الصفحة دي لحساب المعلمة بس 💗<br>لو الحساب ده حسابك، محتاج تعديل صغير في قواعد Firestore.', u.uid, u.email);
        else deny('مش قادرين نجيب البيانات دلوقتي. جرّبي تحديث الصفحة 💗');
      });
  }
  function route() { if (location.hash === '#teacher') open(); }
  addEventListener('hashchange', route);
  const t = setInterval(() => { if (window.firebase && firebase.apps && firebase.apps.length) { clearInterval(t); setTimeout(route, 800); } }, 400);
  window.__t670 = { open: open, paint: paint, close: close };
})();
                                                                                                                                                     
