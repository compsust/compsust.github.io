document.querySelectorAll('.nav-toggle').forEach(toggle => {
  const menu = document.getElementById(toggle.getAttribute('aria-controls'));
  const header = toggle.closest('header');
  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
    menu.classList.toggle('open', open);
  }
  toggle.hidden = false;
  header.classList.add('ready');
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', e => {
    if (!toggle.contains(e.target)) setOpen(false);
  });
  document.addEventListener('focusin', e => {
    if (!header.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia('(max-width: 64rem)').addEventListener('change', () => setOpen(false));
});
