// ── GLOBAL JS ──

function getApiBaseUrl() {
  const base = window.APP_CONFIG?.API_BASE_URL || '';
  return base.replace(/\/$/, '');
}

function isApiEnabled() {
  return getApiBaseUrl().length > 0;
}

async function apiRequest(path, options = {}) {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    throw new Error('API base URL is not configured.');
  }

  const response = await fetch(`${baseUrl}${path}`, options);
  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json')
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const detail = typeof payload === 'object' && payload?.detail
      ? payload.detail
      : 'Request failed. Please try again.';
    throw new Error(detail);
  }

  return payload;
}

// Tab switching
function initTabs() {
  document.querySelectorAll('.tabs').forEach(tabGroup => {
    tabGroup.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        const parent = btn.closest('[data-tab-container]') || document;
        tabGroup.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        parent.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        const targetEl = parent.querySelector(`[data-tab-content="${target}"]`);
        if (targetEl) targetEl.classList.add('active');
      });
    });
  });
}

// Modal
function openModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.remove('open'); document.body.style.overflow = ''; }
}
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-backdrop')) {
    e.target.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// Sidebar nav item active
function initNavItems() {
  document.querySelectorAll('.nav-item[data-page]').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      const page = item.dataset.page;
      document.querySelectorAll('.dash-page').forEach(p => p.style.display = 'none');
      const target = document.getElementById('page-' + page);
      if (target) {
        target.style.display = 'block';
        // Update topbar title
        const titleEl = document.getElementById('page-title');
        if (titleEl) titleEl.textContent = item.querySelector('.nav-label')?.textContent || '';
        const breadEl = document.getElementById('page-breadcrumb');
        if (breadEl) breadEl.textContent = 'Dashboard / ' + (item.querySelector('.nav-label')?.textContent || '');
      }
    });
  });
}

// Notification toggle
function toggleNotifs() {
  const panel = document.getElementById('notif-panel');
  if (panel) panel.classList.toggle('open');
}

// Mini Calendar
function renderMiniCal(containerId, year, month) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const days = ['Su','Mo','Tu','We','Th','Fr','Sa'];
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  const events = [5, 12, 18, 22];
  const holidays = [15, 26];
  let html = `<div class="mini-cal">
    <div class="mini-cal-header">
      <button onclick="renderMiniCal('${containerId}',${month===0?year-1:year},${month===0?11:month-1})" style="background:none;border:none;cursor:pointer;font-size:16px;color:var(--muted);">‹</button>
      <span style="font-weight:600;">${months[month]} ${year}</span>
      <button onclick="renderMiniCal('${containerId}',${month===11?year+1:year},${month===11?0:month+1})" style="background:none;border:none;cursor:pointer;font-size:16px;color:var(--muted);">›</button>
    </div>
    <div class="mini-cal-grid">`;
  days.forEach(d => html += `<div class="day-name">${d}</div>`);
  for (let i = 0; i < firstDay; i++) html += `<div class="day empty">·</div>`;
  for (let d = 1; d <= daysInMonth; d++) {
    let cls = 'day';
    if (d === today.getDate() && month === today.getMonth() && year === today.getFullYear()) cls += ' today';
    else if (events.includes(d)) cls += ' event';
    else if (holidays.includes(d)) cls += ' holiday';
    html += `<div class="${cls}">${d}</div>`;
  }
  html += `</div></div>`;
  el.innerHTML = html;
}

// Circular progress
function renderCircProgress(id, value, color = '#c9a84c') {
  const el = document.getElementById(id);
  if (!el) return;
  const r = 34, cx = 40, cy = 40, circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  el.innerHTML = `
    <svg width="80" height="80" viewBox="0 0 80 80" style="transform:rotate(-90deg)">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#f0ead8" stroke-width="6"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="6"
        stroke-dasharray="${circ}" stroke-dashoffset="${offset}" stroke-linecap="round"
        style="transition:stroke-dashoffset 1s ease"/>
    </svg>
    <div class="circ-text">${value}%</div>`;
}

// Animate stat numbers
function animateNumbers() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const duration = 1200;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current).toLocaleString();
      if (current >= target) clearInterval(timer);
    }, 16);
  });
}

// Toast notification
function showToast(msg, type = 'success') {
  const colors = { success: '#22863a', error: '#dc2626', info: '#0ea5e9', warning: '#d97706' };
  const icons  = { success: '✓', error: '✕', info: 'ℹ', warning: '⚠' };
  const toast = document.createElement('div');
  toast.style.cssText = `
    position:fixed; bottom:24px; right:24px; z-index:9999;
    background:${colors[type]}; color:#fff;
    padding:14px 20px; border-radius:10px;
    font-size:14px; font-weight:500; font-family:'Outfit',sans-serif;
    display:flex; align-items:center; gap:10px;
    box-shadow:0 8px 30px rgba(0,0,0,0.2);
    animation:fadeInUp 0.3s ease;
  `;
  toast.innerHTML = `<span style="font-size:16px;">${icons[type]}</span>${msg}`;
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.opacity='0'; toast.style.transition='opacity 0.3s'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// Mobile sidebar toggle
function toggleSidebar() {
  document.querySelector('.sidebar')?.classList.toggle('open');
}

// Init on load
document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initNavItems();
  animateNumbers();

  const now = new Date();
  const calContainers = document.querySelectorAll('[id^="mini-cal"]');
  calContainers.forEach(el => renderMiniCal(el.id, now.getFullYear(), now.getMonth()));

  const circContainers = document.querySelectorAll('[data-circ]');
  circContainers.forEach(el => {
    renderCircProgress(el.id, parseInt(el.dataset.circ), el.dataset.color || '#c9a84c');
  });

  // Activate first nav item and page by default
  const firstNav = document.querySelector('.nav-item[data-page]');
  if (firstNav) {
    firstNav.click();
  }
});
