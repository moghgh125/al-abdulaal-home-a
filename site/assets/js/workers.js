/* The CV list (filters, pages, address) and one CV with its booking steps.
   PROTOTYPE: nothing is sent or stored. Field names follow the office system. */
(() => {
  const D = window.CVS, $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement, ar = root.lang === 'ar', _ = (x, y) => ar ? x : y, img = document.body.dataset.root + 'site/assets/images/';
  const dg = n => ar ? String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : String(n), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const q = new URLSearchParams(location.search), LATER = `<span class="pending">${_('يُضاف لاحقًا', 'To be added')}</span>`, site = document.title.split(' | ').pop();
  const typeOf = () => D.types[q.get('type')] ? q.get('type') : 'estqdam';
  const CHEV = '<svg class="chev" viewBox="-10 -13 21 26" aria-hidden="true"><path d="M5-12 10-7 .5 0 10 7 5 12-9 0z"/></svg>';
  const MAN = '<svg class="man" viewBox="0 0 86 247" aria-hidden="true"><circle cx="43" cy="33" r="33"/><path transform="translate(0 76)" d="M0 171V42.93C0 19.22 19.22 0 42.93 0 66.64 0 85.86 19.22 85.86 42.93V152Z"/></svg>';
  const face = (w, alt = '') => w.pic ? `<img src="${img + w.pic[0]}" width="${w.pic[1]}" height="${w.pic[2]}" alt="${alt}" style="width:${w.pic[3]}%;left:${w.pic[4]}%;top:${w.pic[5]}%">` : `${MAN}<small>${_('الصورة تُضاف لاحقًا', 'Photo to be added')}</small>`;
  const flag = n => `<img class="fl" src="${img}flags/${D.nations[n][1]}.webp" width="1040" height="520" alt="">`;
  const age = w => _(`${dg(w.age)} ${w.age % 100 < 11 ? 'سنوات' : 'سنة'}`, `${w.age} years`), exp = w => w.exp ? w.job === 5 || w.job === 7 || w.job === 10 ? _('سبق له العمل', 'Has worked before') : _('سبق لها العمل', 'Has worked before') : _('بدون خبرة', 'No experience');
  const card = (w, t, i) => `<li class="wk" style="--i:${i % 3}"><span class="wk__r"></span><div class="wk__b"><div class="wk__w">${face(w)}</div><div class="wk__t"><h3><a href="worker.html?id=${w.id}&type=${t}" data-page>${w.name}</a></h3><p class="wk__n">${flag(w.nation)}<span>${D.nations[w.nation][0]}${_('، ', ', ')}${D.jobs[w.job]}</span></p>
<dl><div><dt>${_('العمر', 'Age')}</dt><dd>${age(w)}</dd></div><div><dt>${_('الخبرة', 'Experience')}</dt><dd>${exp(w)}</dd></div><div><dt>${_('الديانة', 'Religion')}</dt><dd>${w.faith}</dd></div><div><dt>${_('الراتب', 'Salary')}</dt><dd>${LATER}</dd></div><div><dt>${D.types[t].cost}</dt><dd>${LATER}</dd></div></dl><p class="wk__go" aria-hidden="true">${_('اعرض السيرة', 'View CV')}${CHEV}</p></div></div></li>`;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .08 }) : null;
  const watch = c => $$('.wk', c).forEach(e => io ? io.observe(e) : e.classList.add('is-in'));

  /* ---------- the list ---------- */
  const list = $('#list');
  if (list) {
    const form = $('#filters'), KEYS = ['job', 'nationality_id', 'experience_status', 'age'], PER = 6, F = form.elements, val = k => F[k].value || '';
    const setType = () => { const t = typeOf(); root.dataset.type = t; F.type.value = t; document.title = `${D.types[t].name} | ${site}`; $$('.head a[href^="workers.html?type="], .menu a[href^="workers.html?type="]').forEach(a => a.search === '?type=' + t ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); };
    const paint = () => {
      const t = typeOf(), [lo, hi] = (val('age') || '0_99').split('_').map(Number), e = val('experience_status');
      const all = D.workers.filter(w => w.types.includes(t) && w.age >= lo && w.age <= hi && (!e || w.exp === +(e === 'has_experience')) && (!val('job') || w.job == val('job')) && (!val('nationality_id') || w.nation == val('nationality_id')));
      const pages = Math.max(1, Math.ceil(all.length / PER)), page = Math.min(pages, Math.max(1, +q.get('page') || 1)), a = (page - 1) * PER;
      $('#count').textContent = all.length ? _(`عرض ${dg(a + 1)} إلى ${dg(Math.min(a + PER, all.length))} من ${dg(all.length)}`, `${a + 1} to ${Math.min(a + PER, all.length)} of ${all.length}`) : _('لا توجد نتائج', 'No results');
      const ask = `<li class="wk wk--ask" style="--i:${(all.length - a) % 3}"><span class="wk__r"></span><div class="wk__b"><h3>${all.length ? _('لم تجد من تبحث عنه؟', 'Not who you’re looking for?') : _('لا توجد سير بهذه المواصفات الآن', 'No CVs match this right now')}</h3><p>${all.length ? _('أخبرنا بالمواصفات، ونبحث معك.', 'Tell us what you need and we search with you.') : _('غيّر خيارات البحث، أو أخبرنا بما تحتاجه.', 'Change the filters, or tell us what you need.')}</p><a class="btn btn--teal" href="contact.html" data-page><span>${_('أخبرنا بما تحتاجه', 'Tell us what you need')}</span></a></div></li>`;
      list.innerHTML = all.slice(a, a + PER).map((w, i) => card(w, t, i)).join('') + (page === pages ? ask : ''); list.classList.toggle('is-none', !all.length);
      $('#pages').innerHTML = pages < 2 ? '' : Array.from({ length: pages }, (x, i) => { const u = new URLSearchParams(q); u.set('page', i + 1); return `<a href="?${u}" data-p="${i + 1}" aria-label="${_('الصفحة', 'Page')} ${dg(i + 1)}"${i + 1 === page ? ' aria-current="page"' : ''}>${dg(i + 1)}</a>`; }).join('');
      const used = KEYS.filter(val).length, tag = $('.wl__o b'); $('#clear').hidden = !used; tag.hidden = !used; tag.textContent = dg(used);
      $('[data-sheet-done] span').textContent = all.length ? _(`اعرض النتائج (${dg(all.length)})`, `Show results (${all.length})`) : _('لا توجد نتائج', 'No results');
      watch(list);
    };
    const save = push => { KEYS.forEach(k => val(k) ? q.set(k, val(k)) : q.delete(k)); q.set('type', typeOf()); history[push ? 'pushState' : 'replaceState'](null, '', '?' + q); };
    const fill = () => KEYS.forEach(k => { const v = q.get(k) || '', f = F[k]; if (f.tagName) { f.value = v; if (f.selectedIndex < 0) f.value = ''; } else { [...f].forEach(r => { r.checked = r.value === v; }); if (!f.value) f[0].checked = true; } });
    const toList = () => $('#results').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
    form.addEventListener('change', () => { q.delete('page'); save(); paint(); });
    form.addEventListener('submit', e => { e.preventDefault(); save(); paint(); });
    $('#clear').addEventListener('click', () => { KEYS.forEach(k => q.delete(k)); q.delete('page'); fill(); save(); paint(); F.job.focus(); });
    $('#pages').addEventListener('click', e => { const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); q.set('page', a.dataset.p); save(true); paint(); toList(); });
    addEventListener('popstate', () => { [...q.keys()].forEach(k => q.delete(k)); new URLSearchParams(location.search).forEach((v, k) => q.set(k, v)); fill(); setType(); paint(); });
    /* phones and tablets: the options come up from the bottom */
    const open = $('[data-sheet]'), done = $('[data-sheet-done]'), wide = matchMedia('(min-width:1001px)'), isOpen = () => form.classList.contains('is-open');
    const sheet = on => { form.classList.toggle('is-open', on); open.setAttribute('aria-expanded', on); document.body.classList.toggle('is-locked', on); if (on) { form.setAttribute('role', 'dialog'); form.setAttribute('aria-modal', 'true'); F.job.focus({ preventScroll: true }); } else { form.removeAttribute('role'); form.removeAttribute('aria-modal'); open.focus({ preventScroll: true }); } };
    open.addEventListener('click', () => sheet(true)); done.addEventListener('click', () => { sheet(false); toList(); });
    document.addEventListener('keydown', e => { if (!isOpen()) return; if (e.key === 'Escape') return sheet(false); if (e.key !== 'Tab') return; const all = $$('select,button,input:not([type=hidden])', form).filter(x => x.offsetParent && (x.type !== 'radio' || x.checked)), first = all[0], last = all.at(-1); if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } });
    document.addEventListener('click', e => { if (isOpen() && !form.contains(e.target) && !open.contains(e.target)) { e.preventDefault(); e.stopPropagation(); sheet(false); } }, true);
    wide.addEventListener('change', () => { if (isOpen()) { sheet(false); } });
    fill(); setType(); paint();
  }

  /* ---------- one CV ---------- */
  const prof = $('#profile'); if (!prof) return;
  const w = D.workers.find(x => x.id == q.get('id')) || D.workers[0], t = w.types.includes(q.get('type')) ? q.get('type') : w.types[0], T = D.types[t];
  const put = (k, h) => $$(`[data-f="${k}"]`).forEach(e => { e.innerHTML = h; });
  root.dataset.type = t; document.title = `${w.name}${_('، ', ', ')}${D.jobs[w.job]} | ${site}`;
  put('name', w.name); put('job', D.jobs[w.job]); put('cv', `<bdi>${w.cv}</bdi>`); put('type', T.name); put('act', T.act); put('cost', T.cost); put('nation', flag(w.nation) + D.nations[w.nation][0]); put('age', age(w)); put('exp', exp(w));
  $('#back').href = `workers.html?type=${t}`;
  $('#photo').innerHTML = `<div class="house${w.pic ? /people/.test(w.pic[0]) ? ' is-cut' : '' : ' is-cut'}" style="--w:440;--wall:330;--band:15;--rt:36;--gap:19"><div class="house__in"><span class="house__roof"></span><div class="house__body"><div class="house__win">${face(w, _('صورة ', 'Photo of ') + w.name).replace('width:', '--sw:').replace('left:', '--l:').replace('top:', '--t:')}</div></div></div></div>`;
  $('#facts').innerHTML = [[_('المهنة', 'Role'), D.jobs[w.job]], [_('الجنسية', 'Nationality'), D.nations[w.nation][0]], [_('العمر', 'Age'), age(w)], [_('الديانة', 'Religion'), w.faith], [_('الحالة الاجتماعية', 'Marital status'), w.status], [_('عدد الأطفال', 'Children'), w.kids ? dg(w.kids) : _('لا يوجد', 'None')], [_('التعليم', 'Education'), w.edu], [_('الطول', 'Height'), dg(w.tall) + _(' سم', ' cm')], [_('الوزن', 'Weight'), dg(w.kg) + _(' كجم', ' kg')]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  $('#skills').innerHTML = w.skills.map(s => `<li>${s}</li>`).join('');
  $('#past').innerHTML = w.past.length ? w.past.map(([c, j, d]) => `<li><b>${D.jobs[j]}</b>${c}${_('، ', ', ')}${d}</li>`).join('') : `<li class="no">${_('لا توجد خبرة سابقة مسجّلة في هذه السيرة.', 'No past experience is recorded in this CV.')}</li>`;
  if (t === 'egar') $$('.only-buy').forEach(e => e.remove());
  $('#more').innerHTML = D.workers.filter(x => x !== w && x.types.includes(t)).sort((a, b) => (b.job === w.job) - (a.job === w.job)).slice(0, 4).map((x, i) => card(x, t, i)).join(''); watch($('#more'));
  $('#share').addEventListener('click', async e => { const b = e.currentTarget, back = b.textContent, tell = m => { b.textContent = m; setTimeout(() => { b.textContent = back; }, 2200); }; try { if (navigator.share) await navigator.share({ title: document.title, url: location.href }); else { await navigator.clipboard.writeText(location.href); tell(_('نُسخ الرابط', 'Link copied')); } } catch (x) { if (x.name !== 'AbortError') tell(_('تعذّر النسخ', 'Could not copy')); } });

  /* ---------- booking. Rent: package, address, confirm. Others: account, then who follows the request ---------- */
  const dlg = $('#book'), rent = t === 'egar', form = $('form', dlg);
  $$('[data-flow]', dlg).forEach(s => { if ((s.dataset.flow === 'rent') !== rent) s.remove(); });
  const panes = $$('.pane', dlg), marks = $('.marks', dlg), next = $('.next', dlg), prev = $('.prev', dlg), F = form.elements; let at = 0;
  marks.innerHTML = panes.slice(0, -1).map(p => `<li>${p.dataset.title}</li>`).join(''); F.maid_id.value = w.id; F.service_type.value = t;
  const pick = (name, l) => l.map((p, i) => `<label class="pick"><input type="radio" name="${name}" value="${p.id}"${i ? '' : ' checked'}><span><b>${p.name}</b><small>${p.duration || _('اتصال أو واتساب', 'Call or WhatsApp')}</small></span>${p.duration ? LATER : ''}</label>`).join('');
  if (rent) $('.packs', dlg).innerHTML = pick('package_id', D.packages); else $('.agents', dlg).innerHTML = pick('customer', D.agents);
  const latin = s => s.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\s-]/g, '');
  const bad = f => { const v = f.value.trim(); if (!v) return _('اكتب هذا الحقل للمتابعة.', 'Fill this in to continue.'); if (f.type === 'tel') return /^(0?5\d{8}|(\+|00)?9665\d{8})$/.test(latin(v)) ? '' : _('اكتب الرقم بهذا الشكل: 05xxxxxxxx', 'Write it like this: 05xxxxxxxx'); if (f.name === 'password_confirmation') return v === F.password.value.trim() ? '' : _('كلمتا المرور غير متطابقتين.', 'The passwords do not match.'); return ''; };
  const check = f => { const m = bad(f), box = f.closest('.fld'); box.classList.toggle('is-bad', !!m); $('.err', box).textContent = m; m ? f.setAttribute('aria-invalid', 'true') : f.removeAttribute('aria-invalid'); return !m; };
  const live = p => $$('[data-req]', p).filter(f => !f.closest('[hidden]'));
  const go = n => {
    at = n; const last = n === panes.length - 1;
    panes.forEach((p, i) => { p.hidden = i !== n; }); $$('li', marks).forEach((m, i) => { m.className = i < n ? 'did' : i === n ? 'now' : ''; i === n ? m.setAttribute('aria-current', 'step') : m.removeAttribute('aria-current'); });
    prev.hidden = !n || last; next.textContent = last ? _('إغلاق', 'Close') : panes[n].dataset.next;
    if (rent && n === 2) {
      const p = D.packages.find(x => x.id == F.package_id.value), skip = F.address_mode.value === 'skip';
      $('.sum', dlg).innerHTML = [[_('العاملة', 'Housekeeper'), w.name], [_('الباقة', 'Package'), p.name], [_('المدة', 'Length'), p.duration], [_('العنوان', 'Address'), skip ? _('يُحدّد لاحقًا', 'Decided later') : ''], [_('الإجمالي شامل الضريبة', 'Total including VAT'), LATER]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
      if (!skip) { $$('.sum dd', dlg)[3].textContent = F['address[address]'].value; if (!F.name.value) { F.name.value = F['address[name]'].value; F.phone.value = F['address[phone]'].value; } }
    }
    const h = $('h3', panes[n]); h.tabIndex = -1; h.focus({ preventScroll: true }); $('.bk__b', dlg).scrollTop = 0;
  };
  form.addEventListener('submit', e => { e.preventDefault(); if (at === panes.length - 1) return dlg.close(); const wrong = live(panes[at]).filter(f => !check(f)); wrong.length ? wrong[0].focus() : go(at + 1); });
  prev.addEventListener('click', () => go(at - 1));
  form.addEventListener('input', e => { if (e.target.closest('.fld.is-bad')) check(e.target); });
  form.addEventListener('change', e => {
    if (e.target.name === 'address_mode') $('.addr', dlg).hidden = e.target.value === 'skip';
    if (e.target.name === 'account') { const reg = e.target.value === 'new'; $$('.reg', dlg).forEach(x => { x.hidden = !reg; }); panes[0].dataset.next = reg ? _('أنشئ الحساب وتابع', 'Create account and continue') : _('سجّل الدخول وتابع', 'Sign in and continue'); next.textContent = panes[0].dataset.next; F.password.autocomplete = reg ? 'new-password' : 'current-password'; }
  });
  $$('.pw button', dlg).forEach(b => b.addEventListener('click', () => { const i = $('input', b.parentNode), on = i.type === 'password'; i.type = on ? 'text' : 'password'; b.textContent = on ? _('إخفاء', 'Hide') : _('إظهار', 'Show'); b.setAttribute('aria-pressed', on); }));
  $$('[data-book]').forEach(b => b.addEventListener('click', () => { dlg.showModal(); document.body.classList.add('is-locked'); go(0); }));
  $('[data-x]', dlg).addEventListener('click', () => dlg.close()); dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { document.body.classList.remove('is-locked'); if (F.password) { F.password.value = ''; F.password_confirmation.value = ''; } });
})();
