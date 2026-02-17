/* =====================================================
   CivicPortal — Shared Navigation & UI Utilities
   ===================================================== */

// ─── ACTIVE NAV LINK ──────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const currentFile = window.location.pathname.split('/').pop() || 'citizen-dashboard.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === currentFile) {
      link.classList.add('active');
    }
  });

  // Sidebar active state
  document.querySelectorAll('.nav-item[data-page]').forEach(item => {
    if (item.dataset.page === currentFile) {
      item.classList.add('active');
    }
  });

  // Filter button toggle
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.filter-bar');
      group.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Tab toggle
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const group = tab.closest('.tabs');
      group.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
});