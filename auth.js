/* ELORA AUTH: client-side accounts (localStorage + PBKDF2 hashing).
   Great for a static site/demo. For real security move signUp/signIn to a
   backend (Firebase, Supabase, etc.); the page code can stay the same. */
const EloraAuth = (() => {
  const KU = 'elora_users', KS = 'elora_session', KL = 'elora_lock', enc = new TextEncoder();
  const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b)));
  const un = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
  async function hash(pw, salt) {
    const k = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
    return b64(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256' }, k, 256));
  }
  const current = () => { try { return JSON.parse(sessionStorage.getItem(KS) || localStorage.getItem(KS)) } catch { return null } };
  const start = (u, remember) => (remember ? localStorage : sessionStorage).setItem(KS, JSON.stringify({ name: u.name, email: u.email }));
  const logout = () => { sessionStorage.removeItem(KS); localStorage.removeItem(KS); };

  async function signUp(name, email, pw) {
    email = email.trim().toLowerCase(); const us = read(KU, {});
    if (us[email]) throw Error('An account with this email already exists.');
    const salt = crypto.getRandomValues(new Uint8Array(16));
    us[email] = { name: name.trim(), email, salt: b64(salt), hash: await hash(pw, salt), created: Date.now() };
    localStorage.setItem(KU, JSON.stringify(us)); start(us[email], true);
  }
  async function signIn(email, pw, remember) {
    email = email.trim().toLowerCase(); const lock = read(KL, { n: 0, until: 0 });
    if (Date.now() < lock.until) throw Error(`Too many attempts. Try again in ${Math.ceil((lock.until - Date.now()) / 1000)}s.`);
    const u = read(KU, {})[email];
    if (!(u && await hash(pw, un(u.salt)) === u.hash)) {
      if (++lock.n >= 5) { lock.until = Date.now() + 30000; lock.n = 0; }
      localStorage.setItem(KL, JSON.stringify(lock));
      throw Error('Incorrect email or password.');
    }
    localStorage.removeItem(KL); start(u, remember);
  }

  function navChip() {
    const n = document.querySelector('.navbar'); if (!n) return;
    const s = document.createElement('style');
    s.textContent = '.auth-chip{padding:11px 20px;border-radius:50px;font-size:13px;font-weight:700;color:#FFD700;text-decoration:none;border:1px solid rgba(255,215,0,.35);background:rgba(218,165,32,.08);white-space:nowrap;transition:.3s}.auth-chip:hover{background:rgba(218,165,32,.2);box-shadow:0 0 22px rgba(218,165,32,.3)}@media(max-width:900px){.auth-chip{padding:9px 14px;font-size:12px}}';
    document.head.appendChild(s);
    const u = current(), a = document.createElement('a'); a.className = 'auth-chip';
    if (u) { a.textContent = u.name.split(' ')[0] + ' · Sign out'; a.href = '#'; a.onclick = e => { e.preventDefault(); logout(); location.reload(); }; }
    else { a.textContent = 'Sign in'; a.href = 'auth.html'; }
    n.insertBefore(a, n.querySelector('.join-btn') || n.querySelector('.menu-btn'));
  }
  function menu() {
    const b = document.querySelector('.menu-btn'), l = document.querySelector('.nav-links');
    b?.addEventListener('click', () => { b.classList.toggle('active'); l.classList.toggle('mobile-active'); });
  }

  /* ---- Sign in / sign up page ---- */
  function authPage() {
    const f1 = document.getElementById('signin'); if (!f1) return;
    const f2 = document.getElementById('signup'), q = new URLSearchParams(location.search).get('next') || 'media.html';
    const next = /^[\w\-./]+$/.test(q) && !q.startsWith('//') ? q : 'media.html';
    if (current()) return location.replace(next);

    const tabs = document.querySelectorAll('[data-tab]');
    const show = t => { tabs.forEach(b => b.classList.toggle('on', b.dataset.tab === t)); f1.hidden = t !== 'signin'; f2.hidden = t !== 'signup'; };
    tabs.forEach(b => b.onclick = () => show(b.dataset.tab)); show(location.hash === '#signup' ? 'signup' : 'signin');

    document.querySelectorAll('.eye').forEach(b => b.onclick = () => {
      const i = document.getElementById(b.dataset.for); i.type = i.type === 'password' ? 'text' : 'password';
      b.textContent = i.type === 'password' ? 'Show' : 'Hide';
    });
    const meter = document.getElementById('meter'), label = document.getElementById('meterLabel');
    document.getElementById('su-pass').addEventListener('input', e => {
      const p = e.target.value, s = [p.length >= 8, /[A-Z]/.test(p), /\d/.test(p), /[^A-Za-z0-9]/.test(p), p.length >= 12].filter(Boolean).length;
      meter.style.width = (p ? s * 20 : 0) + '%'; meter.dataset.s = s;
      label.textContent = p ? ['Very weak', 'Weak', 'Okay', 'Good', 'Strong', 'Excellent'][s] : '';
    });

    const run = (form, fn) => form.addEventListener('submit', async e => {
      e.preventDefault(); const msg = form.querySelector('.msg'), btn = form.querySelector('.submit');
      msg.className = 'msg'; msg.textContent = ''; btn.disabled = true; btn.classList.add('busy');
      try { await fn(new FormData(form)); msg.className = 'msg ok'; msg.textContent = 'Success! Redirecting…'; setTimeout(() => location.replace(next), 700); }
      catch (err) { msg.className = 'msg err'; msg.textContent = err.message; btn.disabled = false; btn.classList.remove('busy'); }
    });
    run(f1, d => EloraAuth.signIn(d.get('email'), d.get('password'), !!d.get('remember')));
    run(f2, async d => {
      const name = d.get('name').trim(), p = d.get('password');
      if (name.length < 2) throw Error('Please enter your full name.');
      if (p.length < 8) throw Error('Password must be at least 8 characters.');
      if (p !== d.get('confirm')) throw Error('Passwords do not match.');
      if (!d.get('terms')) throw Error('Please accept the terms to continue.');
      await EloraAuth.signUp(name, d.get('email'), p);
    });
  }

  document.addEventListener('DOMContentLoaded', () => { navChip(); authPage(); });
  return { current, logout, signIn, signUp, menu };
})();
