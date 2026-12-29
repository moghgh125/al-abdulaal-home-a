/* Home A: the running line. It draws under the houses when the page opens, then scrolling takes it round the search card and the services. */
(() => {
  const box = document.querySelector('[data-run]'); if (!box) return;
  const $ = s => box.querySelector(s), from = $('[data-run-from]'), to = $('[data-run-to]'), path = $('.run path'), dot = $('.run__dot'), tip = $('.run__tip');
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), rtl = document.documentElement.dir === 'rtl';
  const clamp = v => Math.max(0, Math.min(1, v)), ease = p => p < .5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2;
  let total = 0, first, down, y2, now = 0, best = 0, raf = 0, last = 0;

  /* the two hidden bars give the start, the ends and the thickness, so the layout stays in the CSS */
  const measure = () => {
    const o = box.getBoundingClientRect(), a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), half = a.height / 2;
    const x0 = (rtl ? a.left : a.right) - o.left, x1 = (rtl ? a.right : a.left) - o.left, x2 = (rtl ? b.left : b.right) - o.left, s = rtl ? 1 : -1, y1 = a.top - o.top + half; y2 = b.top - o.top + half;
    const r = Math.min(60 * Math.max(.3, Math.min(1.3, o.width / 1440)), (y2 - y1) / 2), k = r / 3;
    path.setAttribute('d', `M${x0} ${y1}H${x1 - s * r}C${x1 - s * k} ${y1} ${x1} ${y1 + k} ${x1} ${y1 + r}V${y2 - r}C${x1} ${y2 - k} ${x1 - s * k} ${y2} ${x1 - s * r} ${y2}H${x2}`);
    dot.setAttribute('cx', x0); dot.setAttribute('cy', y1);
    const before = total; total = path.getTotalLength(); const flat = Math.abs(x1 - x0) - r, bend = (total - flat - (Math.abs(x1 - x2) - r) - (y2 - y1 - 2 * r)) / 2;
    first = Math.min(flat + bend + Math.max(0, innerHeight - y1 - r) + 60, total); down = flat + bend + (y2 - y1 - 2 * r); // first: just past the bottom of the first screen
    path.style.strokeDasharray = total + ' ' + total; if (before) now = now / before * total;
  };
  const opening = () => { const a = from.getAnimations?.()[0]; return a ? ease(a.effect.getComputedTiming().progress ?? 1) : 1; };
  /* while it goes down, the tip stays near the bottom of the screen; once the corner is in view it runs back under the services */
  const goal = () => { const vh = innerHeight, y = -box.getBoundingClientRect().top, p1 = clamp(y / Math.max(1, y2 - vh * .9)), p2 = clamp((y + vh * .9 - y2) / (vh * .26)); return p1 < 1 ? first + Math.max(0, down - first) * p1 : Math.max(first, down) + (total - Math.max(first, down)) * ease(p2); };
  const paint = () => { path.style.strokeDashoffset = total - now; const c = path.getPointAtLength(now); tip.setAttribute('cx', c.x); tip.setAttribute('cy', c.y); };
  const step = t => {
    raf = 0; const o = opening(), dt = Math.min(100, last ? t - last : 16); last = t; // same speed on every screen, fast or slow
    if (o < 1) now = Math.max(now, first * o); else { best = Math.max(best, goal() / total); const g = best * total; now += (g - now) * (1 - Math.exp(-dt / 95)); if (Math.abs(g - now) < .5) now = g; if (now === g) { last = 0; return paint(); } }
    paint(); raf = requestAnimationFrame(step);
  };
  const wake = () => { raf ||= requestAnimationFrame(step); };
  measure();
  if (calm.matches) { now = total; paint(); new ResizeObserver(() => { measure(); now = total; paint(); }).observe(box); return; }
  new ResizeObserver(() => { measure(); paint(); wake(); }).observe(box);
  addEventListener('scroll', wake, { passive: true }); addEventListener('resize', wake); wake();
})();
