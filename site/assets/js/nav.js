/* Header drop-down menus (hover, click or keyboard) and the groups in the phone menu. */
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)], all = $$('[data-dd]'), closers = [];
  const type = new URLSearchParams(location.search).get('type') || 'estqdam';
  if (/\/workers?\.html$/.test(location.pathname)) $$('a[href^="workers.html?type="]').forEach(a => a.closest('.dd, .menu') && a.search === '?type=' + type && a.setAttribute('aria-current', 'page'));
  all.forEach(dd => {
    const b = dd.querySelector('button'), links = $$('a', dd); let pinned = false, t;
    const open = () => dd.classList.contains('is-open'), set = on => { clearTimeout(t); if (on) closers.forEach(c => c !== close && c()); else pinned = false; dd.classList.toggle('is-open', on); b.setAttribute('aria-expanded', on); }, close = () => { if (open()) set(false); };
    closers.push(close);
    dd.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') set(true); });
    dd.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !pinned) t = setTimeout(close, 220); });
    b.addEventListener('click', () => { b.focus(); /* Safari does not focus a clicked button */ if (open() && pinned) set(false); else { set(true); pinned = true; } });
    dd.addEventListener('focusout', e => { if (e.relatedTarget && !dd.contains(e.relatedTarget)) close(); });
    dd.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); set(true); pinned = true; const i = links.indexOf(document.activeElement), n = links.length; links[e.key === 'ArrowDown' ? (i + 1) % n : (i < 0 ? n - 1 : (i - 1 + n) % n)].focus(); }
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && open()) { const inside = dd.contains(document.activeElement); set(false); if (inside) b.focus(); } });
    links.forEach(a => a.addEventListener('click', close));
  });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('[data-dd]')) closers.forEach(c => c()); });
  let y = scrollY; addEventListener('scroll', () => { if (Math.abs(scrollY - y) > 120) { y = scrollY; closers.forEach(c => c()); } }, { passive: true });

  const groups = $$('[data-group]'), show = (g, on) => { g.classList.toggle('is-open', on); g.querySelector('button').setAttribute('aria-expanded', on); };
  groups.forEach(g => g.querySelector('button').addEventListener('click', () => { const on = !g.classList.contains('is-open'); groups.forEach(o => show(o, o === g && on)); }));
  /* the group with the current page is already open */
  const here = groups.find(g => g.querySelector('[aria-current]')); if (here) show(here, true);
})();
/* the language link keeps the same service, filters and CV */
document.addEventListener('click', e => { const a = e.target.closest('a[lang][data-page]'); if (a && location.search) a.search = location.search; }, true);
