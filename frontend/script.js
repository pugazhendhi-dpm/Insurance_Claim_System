// script.js - Shared utility functions for all pages
const API = 'http://localhost:5000/api';

// Token helpers
const getToken  = () => localStorage.getItem('token');
const getUser   = () => JSON.parse(localStorage.getItem('user') || '{}');
const setAuth   = (token, user) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};
const clearAuth = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};
const isLoggedIn = () => !!getToken();

// Redirect if not logged in
const requireAuth = () => {
  if (!isLoggedIn()) { window.location.href = 'index.html'; }
};

// Redirect if not admin
const requireAdmin = () => {
  requireAuth();
  if (getUser().role !== 'admin') { window.location.href = 'dashboard.html'; }
};

// Authenticated fetch wrapper
const authFetch = async (url, options = {}) => {
  options.headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${getToken()}`,
    ...(options.headers || {})
  };
  const res = await fetch(url, options);
  if (res.status === 401) { clearAuth(); window.location.href = 'index.html'; }
  return res;
};

// Show alert helper
const showAlert = (id, msg, type = 'error') => {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.className = `alert alert-${type} show`;
  setTimeout(() => el.classList.remove('show'), 4000);
};

// Format currency
const formatCurrency = (n) =>
  '₹' + parseFloat(n).toLocaleString('en-IN', { minimumFractionDigits: 2 });

// Format date
const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

// Status badge HTML
const statusBadge = (status) => {
  const cls = status === 'Approved' ? 'approved' : status === 'Rejected' ? 'rejected' : 'pending';
  return `<span class="badge badge-${cls}">${status}</span>`;
};

// Logout
const logout = () => { clearAuth(); window.location.href = 'index.html'; };

// Build nav dynamically
const buildNav = () => {
  const user = getUser();
  const navEl = document.querySelector('.nav-links');
  if (!navEl || !user.name) return;

  const links = [
    { href: 'dashboard.html', label: '🏠 Dashboard' },
    { href: 'policies.html',  label: '📋 Policies'  },
    { href: 'cart.html',      label: '🛒 Cart'       },
    { href: 'claims.html',    label: '📝 Claims'     },
  ];
  if (user.role === 'admin') links.push({ href: 'admin.html', label: '⚙️ Admin' });

  const current = window.location.pathname.split('/').pop();
  navEl.innerHTML = links.map(l =>
    `<a href="${l.href}" class="${current === l.href ? 'active' : ''}">${l.label}</a>`
  ).join('') + `<a href="#" onclick="logout()">👤 ${user.name} | Logout</a>`;
};