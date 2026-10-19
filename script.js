// Theme toggle (persists between visits when browser storage is available)
function initTheme(){
  const toggle = document.getElementById('themeToggle');
  if(!toggle) return;
  const setThemeControl = () => {
    const dark = document.body.classList.contains('dark');
    toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    toggle.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    toggle.innerHTML = dark
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg><span class="sr-only">Light mode</span>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.5A8.5 8.5 0 0 1 8.5 3.8 8.5 8.5 0 1 0 20.2 15.5Z"/></svg><span class="sr-only">Dark mode</span>';
  };
  try { if(localStorage.getItem('portfolio-theme') === 'dark') document.body.classList.add('dark'); } catch (_) {}
  setThemeControl();
  toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    try { localStorage.setItem('portfolio-theme', document.body.classList.contains('dark') ? 'dark' : 'light'); } catch (_) {}
    setThemeControl();
  });
}

// Mobile sidebar toggle
function initMenu(){
  const menuBtn = document.getElementById('menuBtn');
  const sidebar = document.getElementById('sidebar');
  if(!menuBtn || !sidebar) return;
  menuBtn.addEventListener('click', () => {
    const open = sidebar.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  sidebar.querySelectorAll('.side-nav a').forEach(link => link.addEventListener('click', () => {
    sidebar.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open navigation');
  }));
}

// Build a ready-to-send email using the visitor's default mail app.
function initContactForm(){
  const form = document.getElementById('contactForm');
  if(!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = `Portfolio inquiry from ${data.get('name')}`;
    const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;
    window.location.href = `mailto:brayancheriot216@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMenu();
  initContactForm();
});
