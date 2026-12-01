(() => {
  const t = document.querySelector('.nav-toggle'), n = document.getElementById('nav');
  if (t && n) t.addEventListener('click', () => {
    const open = n.classList.toggle('open');
    t.setAttribute('aria-expanded', open); document.body.classList.toggle('menu-open', open);
  });
  // mobile: tap parent menu items to expand
  document.querySelectorAll('.has-menu > a').forEach(a => a.addEventListener('click', e => {
    if (window.matchMedia('(max-width:1080px)').matches) {
      const li = a.parentElement; if (!li.classList.contains('open')) { e.preventDefault(); li.classList.add('open'); }
    }
  }));
})();
