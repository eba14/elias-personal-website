// Light / dark theme switch
function applyTheme(theme) {
  if (theme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  try { localStorage.setItem('theme', theme); } catch (e) {}

  const toggle = document.getElementById('theme-switch');
  if (toggle) toggle.setAttribute('aria-checked', String(theme === 'light'));
}

function setupThemeToggle() {
  const toggle = document.getElementById('theme-switch');
  if (!toggle) return;

  // Reflect whatever theme is already applied (set early by the inline
  // no-flash script in <head>) onto the switch state.
  const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  toggle.setAttribute('aria-checked', String(current === 'light'));

  toggle.addEventListener('click', () => {
    const isLight = toggle.getAttribute('aria-checked') === 'true';
    applyTheme(isLight ? 'dark' : 'light');
  });
}
