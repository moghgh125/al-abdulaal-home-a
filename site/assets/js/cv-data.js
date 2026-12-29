/* SAMPLE DATA ONLY. The office system replaces this file; ids and field names follow it.
   These are not real people. Costs and salaries stay "to be added" until the office sends real figures.
   pic: [photo, its width, its height, width %, left %, top %] inside the window. No pic = the photo is still missing. */
window.CVS = (() => {
  const ar = document.documentElement.lang === 'ar', _ = (x, y) => ar ? x : y;
  const nations = { 174: [_('الفلبين', 'Philippines'), 'ph'], 302: [_('إندونيسيا', 'Indonesia'), 'id'], 300: [_('إثيوبيا', 'Ethiopia'), 'et'], 18: [_('بنغلاديش', 'Bangladesh'), 'bd'] };
  const jobs = { 1: _('عاملة منزلية', 'Housekeeper'), 2: _('مربية أطفال', 'Nanny'), 5: _('سائق خاص', 'Private driver'), 6: _('طباخة منزلية', 'Home cook'), 7: _('عامل منزلي', 'House worker'), 9: _('ممرضة منزلية', 'Home nurse'), 10: _('مزارع منزلي', 'Home gardener') };
  const types = {
    estqdam: { name: _('استقدام عمالة', 'Recruitment'), cost: _('التكلفة شاملة الضريبة', 'Cost including VAT'), act: _('اطلب الاستقدام', 'Request recruitment') },
    egar: { name: _('تأجير شهري', 'Monthly hire'), cost: _('تبدأ الباقة من', 'Packages from'), act: _('اطلب التأجير', 'Request monthly hire') },
    transfer: { name: _('نقل خدمات', 'Service transfer'), cost: _('تكلفة نقل الخدمات', 'Transfer cost'), act: _('اطلب نقل الخدمات', 'Request the transfer') } };
  const packages = [[1, _('باقة شهر', 'One month'), _('شهر واحد', '1 month')], [2, _('باقة ٣ أشهر', 'Three months'), _('ثلاثة أشهر', '3 months')], [3, _('باقة ٦ أشهر', 'Six months'), _('ستة أشهر', '6 months')]].map(([id, name, duration]) => ({ id, name, duration }));
  const agents = [1, 2, 3].map(id => ({ id, name: _('موظف خدمة العملاء ' + '٠١٢٣'[id], 'Customer service ' + id) }));
  const M = _('مسلمة', 'Muslim'), N = _('غير مسلمة', 'Not Muslim'), S = _('عازبة', 'Single'), W = _('متزوجة', 'Married'), HS = _('ثانوي', 'High school'), MS = _('متوسط', 'Middle school'), KSA = _('السعودية', 'Saudi Arabia');
  const clean = _('التنظيف', 'Cleaning'), iron = _('الكوي', 'Ironing'), wash = _('الغسيل', 'Laundry'), kids = _('رعاية الأطفال', 'Child care'), cook = _('الطبخ', 'Cooking'), old = _('رعاية كبار السن', 'Elderly care'), host = _('تجهيز الضيافة', 'Serving guests');
  const w = (id, name, nation, job, age, exp, faith, status, kidsN, tall, kg, edu, forTypes, skills, past, pic) => ({ id, cv: 'AA/' + id, name, nation, job, age, exp, faith, status, kids: kidsN, tall, kg, edu, types: forTypes, skills, past, pic });
  const workers = [
    w(101, _('ماريا', 'Maria'), 174, 1, 31, 1, N, S, 0, 158, 55, HS, ['estqdam', 'egar'], [clean, iron, wash, kids], [[KSA, 1, _('سنتان', '2 years')]], ['people/worker-ph-towels.webp', 408, 850, 74, 14, 15]),
    w(102, _('سيتي', 'Siti'), 302, 2, 29, 1, M, W, 1, 160, 57, HS, ['estqdam', 'egar', 'transfer'], [kids, clean, cook], [[_('إندونيسيا', 'Indonesia'), 2, _('ثلاث سنوات', '3 years')]], ['people/worker-id.webp', 471, 938, 100, -3, 15]),
    w(103, _('سلام', 'Selam'), 300, 1, 26, 0, M, S, 0, 165, 56, HS, ['estqdam', 'transfer'], [clean, wash, iron], [], ['people/worker-et.webp', 301, 877, 66, 17, 16]),
    w(104, _('كمال', 'Kamal'), 18, 5, 38, 1, _('مسلم', 'Muslim'), _('متزوج', 'Married'), 2, 172, 74, MS, ['estqdam', 'transfer'], [_('قيادة السيارات العائلية', 'Driving family cars'), _('توصيل المدارس', 'School runs'), _('العناية بالسيارة', 'Car care')], [[KSA, 5, _('خمس سنوات', '5 years')]], ['hero-driver.webp', 1152, 928, 330, -160, -18]),
    w(105, _('نسرين', 'Nasreen'), 18, 6, 34, 1, M, W, 2, 156, 60, MS, ['estqdam', 'egar', 'transfer'], [cook, host, _('ترتيب المطبخ', 'Kitchen care')], [[KSA, 6, _('أربع سنوات', '4 years')]], ['people/worker-bd.webp', 422, 954, 80, 9, 15]),
    w(106, _('جوي', 'Joy'), 174, 1, 24, 0, N, S, 0, 162, 52, HS, ['estqdam', 'egar'], [clean, wash, kids], [], ['people/worker-ph.webp', 503, 949, 106, 14, 15]),
    w(107, _('ديوي لستاري بنت سوكارنو', 'Dewi Lestari binti Soekarno'), 302, 9, 42, 1, M, W, 3, 159, 62, _('دبلوم تمريض', 'Nursing diploma'), ['estqdam', 'egar'], [old, _('متابعة الأدوية', 'Medicine reminders'), _('الإسعافات الأولية', 'First aid')], [[_('إندونيسيا', 'Indonesia'), 9, _('ست سنوات', '6 years')]]),
    w(108, _('هانا', 'Hana'), 300, 6, 33, 1, M, S, 0, 167, 61, HS, ['estqdam', 'transfer'], [cook, clean, host], [[KSA, 6, _('سنتان', '2 years')]]),
    w(109, _('روز', 'Rose'), 174, 2, 36, 1, N, W, 1, 157, 54, HS, ['estqdam'], [kids, old, clean], [[_('الفلبين', 'Philippines'), 2, _('أربع سنوات', '4 years')]])];
  return { nations, jobs, types, packages, agents, workers };
})();
