/* Request forms, contact, questions and account pages.
   PROTOTYPE: nothing is uploaded or stored. Field names follow the office system. */
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const ar = document.documentElement.lang === 'ar', _ = (x, y) => ar ? x : y, dg = n => ar ? String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : String(n), img = document.body.dataset.root + 'site/assets/images/';
  const latin = s => s.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\s-]/g, ''), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, MAX = 5 * 1024 * 1024;

  /* ---- one field, one message ---- */
  const fault = f => {
    const v = f.value.trim();
    if (!v) return !f.hasAttribute('data-req') ? '' : f.type === 'file' ? _('أرفق هذا الملف.', 'Attach this file.') : f.tagName === 'SELECT' ? _('اختر من القائمة.', 'Choose from the list.') : f.type === 'tel' ? _('اكتب رقم الجوال.', 'Enter the number.') : _('اكتب هذا الحقل للمتابعة.', 'Fill this in to continue.');
    if (f.type === 'tel') return f.hasAttribute('data-abroad') ? /^\+?\d{7,15}$/.test(latin(v)) ? '' : _('اكتب الرقم مع رمز الدولة.', 'Write the number with its country code.') : /^(0?5\d{8}|(\+|00)?9665\d{8})$/.test(latin(v)) ? '' : _('الرقم غير مكتمل. اكتبه بهذا الشكل: 05xxxxxxxx', 'This number is incomplete. Write it like this: 05xxxxxxxx');
    if (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(v)) return _('اكتب البريد بهذا الشكل: name@mail.com', 'Write it like this: name@mail.com');
    if (f.hasAttribute('data-num') && !/^\d+$/.test(latin(v))) return _('اكتب أرقامًا فقط.', 'Numbers only.');
    if (f.name === 'number_of_workers_required' && +latin(v) < 1) return _('اكتب عددًا أكبر من صفر.', 'Enter a number above zero.');
    if (f.name === 'password_confirmation' && v !== f.form.elements.password.value.trim()) return _('كلمتا المرور غير متطابقتين.', 'The passwords do not match.');
    return '';
  };
  const boxOf = f => f.closest('.fld,.up'), show = (f, m) => { const b = boxOf(f); b.classList.toggle('is-bad', !!m); $('.err', b).textContent = m; m ? f.setAttribute('aria-invalid', 'true') : f.removeAttribute('aria-invalid'); return !m; }, check = f => show(f, fault(f));
  const fields = c => $$('input,select,textarea', c).filter(boxOf), wrongIn = form => { const l = fields(form).filter(f => !check(f)); if (l.length) l[0].focus(); return l.length; };
  /* some devices send a file without its type; its ending tells us then */
  const kind = x => x.type || (/\.pdf$/i.test(x.name) ? 'application/pdf' : /\.(jpe?g|png|webp|gif|heic|heif)$/i.test(x.name) ? 'image/' : '');
  $$('form[data-form]').forEach(form => { form.addEventListener('input', e => { if (boxOf(e.target)?.matches('.is-bad')) check(e.target); }); form.addEventListener('focusout', e => { const f = e.target; if (boxOf(f) && f.type !== 'file' && f.value.trim()) check(f); }); });

  /* ---- request forms: the house fills up as the form is completed ---- */
  const form = $('form[data-form=service]');
  if (form) {
    const F = form.elements, secs = $$('.fs', form), sum = $('.form__sum', form), tk = $('.tk'), win = $('.tk__w'), files = $$('input[type=file]', form), crew = $('.tk__crew'), man = $('.man', win).outerHTML, FLAG = { 174: 'ph', 302: 'id', 300: 'et', 18: 'bd' };
    const put = (e, v, pic) => { e.classList.toggle('is-empty', !v); e.textContent = v || e.dataset.empty; if (v && pic) { const i = new Image(); i.src = `${img}flags/${pic}.webp`; i.alt = ''; i.className = 'fl'; e.prepend(i); } };
    const live = () => {
      $$('[data-live]', tk).forEach(e => { const k = e.dataset.live, f = F[k]; if (k === 'files') { e.textContent = _(`${dg(files.filter(x => x.files.length).length)} من ${dg(files.length)}`, `${files.filter(x => x.files.length).length} of ${files.length}`); return; } if (!f) return; const v = f.value.trim(); f.tagName === 'SELECT' ? put(e, v && f.selectedOptions[0].text, k === 'nationality_id' && FLAG[v]) : put(e, v && v + (e.dataset.unit || '')); });
      if (crew) { const n = Math.max(0, parseInt(latin(F.number_of_workers_required.value)) || 0), cap = Math.min(n, n > 10 ? 9 : 10); if (crew.dataset.n !== String(n)) { crew.dataset.n = n; crew.classList.toggle('is-few', n < 5); crew.innerHTML = n ? man.repeat(cap) + (n > cap ? `<b>+${dg(n - cap)}</b>` : '') : man.replace('class="man"', 'class="man is-off"').repeat(3); } }
      secs.forEach(s => { const need = fields(s).filter(f => f.hasAttribute('data-req')), all = need.length ? need : fields(s), done = all.filter(f => f.value.trim() && !fault(f)).length, a = $(`.tk__s a[href="#${s.id}"]`), full = done === all.length; a.classList.toggle('is-full', full); $('span', a).textContent = full ? _('مكتمل', 'Done') : need.length || done ? _(`${dg(done)} من ${dg(all.length)}`, `${done} of ${all.length}`) : _('اختياري', 'Optional'); });
      const must = fields(form).filter(f => f.hasAttribute('data-req')), ok = must.filter(f => f.value.trim() && !fault(f)).length; tk.style.setProperty('--p', ok / must.length); $('.tk__m').textContent = ok === must.length ? _('مكتمل', 'Complete') : _(`${dg(ok)} من ${dg(must.length)}`, `${ok} of ${must.length}`);
    };
    files.forEach(f => {
      const box = boxOf(f), hint = $('.up__s', box), idle = hint.textContent, isFace = f.name === 'worker_personal_photo'; let url;
      const paint = () => {
        const x = f.files[0]; box.classList.toggle('has', !!x); hint.textContent = x ? `${x.name}${_('، ', ', ')}${x.size < 1e6 ? Math.max(1, Math.round(x.size / 1024)) + ' KB' : (x.size / 1048576).toFixed(1) + ' MB'}` : idle; $('button', box)?.remove();
        if (x) { const b = document.createElement('button'); b.type = 'button'; b.textContent = _('أزل الملف', 'Remove file'); b.onclick = e => { e.preventDefault(); f.value = ''; paint(); live(); f.focus(); }; box.append(b); }
        if (isFace) { $('img', win)?.remove(); if (url) URL.revokeObjectURL(url); url = ''; if (x && kind(x).startsWith('image/')) { url = URL.createObjectURL(x); const i = new Image(); i.src = url; i.alt = _('الصورة المرفقة', 'Attached photo'); win.append(i); } }
      };
      f.addEventListener('change', () => { const x = f.files[0], m = !x ? '' : !/^(image\/|application\/pdf$)/.test(kind(x)) ? _('الملف يجب أن يكون PDF أو صورة.', 'The file must be a PDF or an image.') : x.size > MAX ? _('حجم الملف أكبر من 5MB.', 'The file is larger than 5 MB.') : ''; if (m) f.value = ''; paint(); show(f, m); live(); });
      ['dragenter', 'dragover'].forEach(n => box.addEventListener(n, () => box.classList.add('is-over'))); ['dragleave', 'drop'].forEach(n => box.addEventListener(n, () => box.classList.remove('is-over')));
    });
    form.addEventListener('input', () => { live(); if (!$('.is-bad', form)) sum.hidden = true; }); form.addEventListener('change', live); live();
    const done = $('.fdone');
    form.addEventListener('submit', e => {
      e.preventDefault(); const n = wrongIn(form); live(); sum.hidden = !n;
      sum.textContent = !n ? '' : ar ? n === 1 ? 'بقي حقل واحد يحتاج مراجعة.' : n === 2 ? 'بقي حقلان يحتاجان مراجعة.' : n < 11 ? `بقيت ${dg(n)} حقول تحتاج مراجعة.` : `بقي ${dg(n)} حقلًا يحتاج مراجعة.` : n === 1 ? 'One field needs your attention.' : `${n} fields need your attention.`;
      if (n) return; form.hidden = true; done.hidden = false; done.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); done.focus({ preventScroll: true });
    });
    $('[data-again]').addEventListener('click', () => { form.reset(); files.forEach(f => f.dispatchEvent(new Event('change', { bubbles: true }))); fields(form).forEach(f => show(f, '')); done.hidden = true; form.hidden = false; live(); $('input,select', form).focus(); });
  }

  /* ---- account pages ---- */
  $$('.pw button').forEach(b => b.addEventListener('click', () => { const i = $('input', b.parentNode), on = i.type === 'password'; i.type = on ? 'text' : 'password'; b.textContent = on ? _('إخفاء', 'Hide') : _('إظهار', 'Show'); b.setAttribute('aria-pressed', on); }));
  $$('form[data-form=account]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const n = $('.note', f); n.hidden = true; if (wrongIn(f)) return; n.textContent = f.dataset.done; n.hidden = false; $$('.pw input', f).forEach(i => { i.value = ''; }); }));

  /* ---- contact: opens the visitor's own email app with the message ready ---- */
  const mail = $('form[data-form=mail]');
  if (mail) {
    mail.addEventListener('submit', e => { e.preventDefault(); const n = $('.note', mail); n.hidden = true; if (wrongIn(mail)) return; const v = k => mail.elements[k].value.trim(); n.textContent = _('فتحنا رسالة جاهزة في تطبيق البريد لديك. راجعها ثم أرسلها.', 'We opened a ready message in your email app. Check it, then send it.'); n.hidden = false; location.href = `mailto:${mail.dataset.to}?subject=${encodeURIComponent(v('subject'))}&body=${encodeURIComponent(`${v('message')}\n\n${v('name')}\n${v('phone')}\n${v('email')}`)}`; });
    const c = $('#copy'), s = $('span', c), back = s.textContent; c.addEventListener('click', async () => { try { await navigator.clipboard.writeText(c.dataset.text); s.textContent = _('نُسخ العنوان', 'Address copied'); } catch (x) { s.textContent = _('تعذّر النسخ', 'Could not copy'); } setTimeout(() => { s.textContent = back; }, 2200); });
  }

  /* ---- questions: open and search ---- */
  const qs = $$('.qs .qa'); qs.forEach(q => $('.qa__q', q).addEventListener('click', () => { const on = q.classList.toggle('is-open'); $('.qa__q', q).setAttribute('aria-expanded', on); }));
  const find = $('#find');
  if (find) {
    const plain = s => s.replace(/[\u064B-\u0652]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').toLowerCase(), text = qs.map(q => plain(q.textContent));
    find.addEventListener('input', () => { const words = plain(find.value).split(/\s+/).filter(Boolean); let n = 0; qs.forEach((q, i) => { q.hidden = !words.every(w => text[i].includes(w)); if (!q.hidden) n++; }); $$('.qs__g').forEach(g => { g.hidden = !$('.qa:not([hidden])', g); $(`.toc a[href="#${g.id}"]`).hidden = g.hidden; }); $('.qs__no').hidden = n > 0; $('#found').textContent = !words.length ? '' : n ? _(`عدد النتائج: ${dg(n)}`, `Results: ${n}`) : _('لا توجد نتائج', 'No results'); });
    find.form.addEventListener('submit', e => { e.preventDefault(); $('.qs').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); });
  }
  /* the side list follows the scroll */
  const toc = $$('.toc a');
  if (toc.length) {
    const spots = toc.map(a => $(a.hash)), row = toc[0].parentNode; let now = -1, wait;
    const at = () => { wait = 0; let k = 0; spots.forEach((s, i) => { if (!s.hidden && s.getBoundingClientRect().top < innerHeight * .4) k = i; }); if ($('.qs').getBoundingClientRect().bottom < innerHeight + 40) k = spots.length - 1; if (k === now) return; now = k; toc.forEach((a, i) => { a.classList.toggle('is-at', i === k); i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); if (row.scrollWidth > row.clientWidth + 2) { const x = toc[k].getBoundingClientRect(), y = row.getBoundingClientRect(); row.scrollBy({ left: x.left + x.width / 2 - y.left - y.width / 2, behavior: calm ? 'auto' : 'smooth' }); } };
    addEventListener('scroll', () => { if (!wait) wait = requestAnimationFrame(at); }, { passive: true }); at();
  }
})();
