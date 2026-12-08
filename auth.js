// =========================================================
// ExamPro – Authentication (Login, Register, Demo Roles)
// =========================================================

import { initStore, getData, setData, STORAGE_KEYS, showToast, applySavedTheme } from './app.js';

initStore();
applySavedTheme();

// Password visibility toggles
document.querySelectorAll('.password-toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-target');
    const input = document.getElementById(targetId);
    if (!input) return;
    const isPwd = input.type === 'password';
    input.type = isPwd ? 'text' : 'password';
    btn.innerHTML = `<i class="fa-solid ${isPwd ? 'fa-eye-slash' : 'fa-eye'}"></i>`;
  });
});

// Login Form
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  // Demo quick-fill buttons
  document.querySelectorAll('[data-demo-role]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const role = btn.getAttribute('data-demo-role');
      const users = getData(STORAGE_KEYS.USERS);
      const demo = users.find((u) => u.role === role);
      if (demo) {
        document.getElementById('loginEmail').value = demo.email;
        document.getElementById('loginPassword').value = demo.password;
        document.getElementById('loginRole').value = demo.role;
        showToast(`Filled ${role} demo credentials`, 'info');
      }
    });
  });

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    const role = document.getElementById('loginRole').value;
    const errEl = document.getElementById('loginError');

    const users = getData(STORAGE_KEYS.USERS);
    const user = users.find(
      (u) => u.email.toLowerCase() === email && u.password === password && u.role === role
    );

    if (!user) {
      if (errEl) errEl.textContent = 'Invalid email, password, or selected role.';
      showToast('Authentication failed. Check credentials and role.', 'danger');
      return;
    }

    if (errEl) errEl.textContent = '';
    setData(STORAGE_KEYS.SESSION, {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department,
      regNo: user.regNo || '',
      phone: user.phone || '',
      loggedInAt: new Date().toISOString(),
    });
    showToast(`Welcome back, ${user.name}!`, 'success');
    setTimeout(() => {
      window.location.href = 'pages/dashboard.html';
    }, 450);
  });
}

// Register Form
const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const role = document.getElementById('regRole').value;
    const department = document.getElementById('regDepartment').value;
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirmPassword').value;
    const errEl = document.getElementById('registerError');

    if (name.length < 3) {
      errEl.textContent = 'Full name must be at least 3 characters.';
      return;
    }
    if (password.length < 6) {
      errEl.textContent = 'Password must be at least 6 characters.';
      return;
    }
    if (password !== confirm) {
      errEl.textContent = 'Passwords do not match.';
      return;
    }

    const users = getData(STORAGE_KEYS.USERS);
    if (users.some((u) => u.email.toLowerCase() === email)) {
      errEl.textContent = 'An account with this email already exists.';
      return;
    }

    const newUser = {
      id: `USR-${Date.now()}`,
      name,
      email,
      password,
      role,
      department,
      phone: '+91 98400 00000',
    };
    users.push(newUser);
    setData(STORAGE_KEYS.USERS, users);
    errEl.textContent = '';
    showToast('Registration successful! Redirecting to login...', 'success');
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 800);
  });
}
