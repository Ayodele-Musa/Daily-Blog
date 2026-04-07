/* ============================================================
   main.js — Inkforge Blog
   ============================================================ */

/* ---- Hamburger nav ---- */
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  document.addEventListener('click', e => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
    }
  });
}

/* ---- Toast notification ---- */
function showToast(msg, type = 'success') {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  const icon = type === 'success' ? '✔' : '✖';
  t.innerHTML = `<span class="toast-icon">${icon}</span>${msg}`;
  t.className = `toast ${type} show`;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3600);
}

/* ---- Category pills ---- */
document.querySelectorAll('.cat-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
  });
});

/* ---- Newsletter form ---- */
const nlForm = document.getElementById('nl-form');
if (nlForm) {
  nlForm.addEventListener('submit', e => {
    e.preventDefault();
    const val = nlForm.querySelector('input').value.trim();
    if (!val) return showToast('Please enter a valid email.', 'error');
    showToast('You\'re subscribed! 🎉 Check your inbox.', 'success');
    nlForm.reset();
  });
}

/* ---- Scroll reveal ---- */
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObs.observe(el));

/* ============================================================
   LOGIN FORM
   ============================================================ */
const loginForm = document.getElementById('login-form');
if (loginForm) {
  // Toggle password visibility
  loginForm.querySelector('[data-toggle-pwd]')?.addEventListener('click', function () {
    const inp = document.getElementById('pwd');
    inp.type = inp.type === 'password' ? 'text' : 'password';
    this.textContent = inp.type === 'password' ? '👁' : '🙈';
  });

  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    const email = loginForm.querySelector('#email').value.trim();
    const pwd   = loginForm.querySelector('#pwd').value;

    if (!email || !pwd) return showToast('Please fill in all fields.', 'error');

    const stored = JSON.parse(localStorage.getItem('inkforge_user') || 'null');
    if (stored && stored.email === email && stored.password === pwd) {
      showToast('Welcome back! Redirecting…', 'success');
      setTimeout(() => window.location.href = 'index.html', 1500);
    } else {
      showToast('Incorrect email or password.', 'error');
    }
  });
}

/* ============================================================
   SIGNUP FORM
   ============================================================ */
const signupForm = document.getElementById('signup-form');
if (signupForm) {
  // Password strength meter
  const pwdInput = signupForm.querySelector('#pwd');
  const bars     = signupForm.querySelectorAll('.pwd-bar');
  const label    = signupForm.querySelector('.pwd-label');

  pwdInput?.addEventListener('input', () => {
    const v = pwdInput.value;
    let s = 0;
    if (v.length >= 8) s++;
    if (/[A-Z]/.test(v)) s++;
    if (/[0-9]/.test(v)) s++;
    if (/[^A-Za-z0-9]/.test(v)) s++;
    bars.forEach((b, i) => {
      b.className = 'pwd-bar';
      if (i < s) b.classList.add(s <= 1 ? 'weak' : s <= 2 ? 'fair' : 'good');
    });
    if (label) {
      label.textContent = ['', 'Weak', 'Fair', 'Good', 'Strong'][s] || '';
    }
  });

  // Toggle password visibility
  signupForm.querySelectorAll('[data-toggle-pwd]').forEach(btn => {
    btn.addEventListener('click', function () {
      const targetId = this.dataset.togglePwd;
      const inp = document.getElementById(targetId);
      inp.type = inp.type === 'password' ? 'text' : 'password';
      this.textContent = inp.type === 'password' ? '👁' : '🙈';
    });
  });

  signupForm.addEventListener('submit', e => {
    e.preventDefault();
    const first   = signupForm.querySelector('#first').value.trim();
    const last    = signupForm.querySelector('#last').value.trim();
    const email   = signupForm.querySelector('#email').value.trim();
    const pwd     = signupForm.querySelector('#pwd').value;
    const confirm = signupForm.querySelector('#pwd-confirm').value;
    const terms   = signupForm.querySelector('#terms').checked;

    if (!first || !last || !email || !pwd || !confirm) return showToast('Please fill in all fields.', 'error');
    if (pwd !== confirm) return showToast('Passwords do not match.', 'error');
    if (pwd.length < 8) return showToast('Password must be at least 8 characters.', 'error');
    if (!terms) return showToast('Please accept the Terms of Service.', 'error');

    localStorage.setItem('inkforge_user', JSON.stringify({ first, last, email, password: pwd }));
    showToast('Account created! Redirecting to login…', 'success');
    setTimeout(() => window.location.href = 'login.html', 1700);
  });
}
