(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;
  const pageContent = document.querySelector('main') || body;
  pageContent.classList.add('page-enter');

  const current = location.pathname.split('/').filter(Boolean).pop() || 'home';
  document.querySelectorAll('.navlinks a').forEach(link => {
    const href = link.getAttribute('href') || '';
    if ((href.split('#')[0].split('/').filter(Boolean).pop() || 'home') === current) link.classList.add('active');
  });

  if (reduceMotion) return;
  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.target === '_blank' || link.hasAttribute('download')) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname && url.hash) return;
    event.preventDefault();
    pageContent.classList.add('page-leave');
    window.setTimeout(() => { location.href = url.href; }, 100);
  });
})();
