// ===== Helpers =====
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];

// ===== Mobile Menu =====
const hamburger = $('#hamburger');
const mobileMenu = $('#mobileMenu');
if (hamburger) hamburger.addEventListener('click',()=>mobileMenu.classList.toggle('open'));

// ===== Year =====
$('#year').textContent = new Date().getFullYear();

// ===== Scroll Reveal =====
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}
  })
},{threshold:.12});
$$('.reveal').forEach(el=>observer.observe(el));

// ===== Count Up =====
const countObserver = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(!e.isIntersecting) return;
    const el = e.target; const target = +el.dataset.count; let cur = 0; const step = Math.ceil(target/60);
    const int = setInterval(()=>{
      cur += step;
      if(cur>=target){cur=target; clearInterval(int)}
      el.textContent = cur.toLocaleString()
    }, 20);
    countObserver.unobserve(el);
  })
},{threshold:.4});
$$('.val[data-count]').forEach(el=>countObserver.observe(el));

// ===== Search Modal =====
const searchBtn = $('#searchBtn');
const searchModal = $('#searchModal');
const closeSearch = $('#closeSearch');
const searchInput = $('#searchInput');
const results = $('#results');

const index = [
  {label:'الخدمات',href:'#services',tags:'services'},
  {label:'تذاكر طيران',href:'#services',tags:'air tickets flights'},
  {label:'تذاكر بواخر',href:'#services',tags:'sea ferries cruise'},
  {label:'تأشيرات',href:'#services',tags:'visa'},
  {label:'حجوزات الفنادق',href:'#services',tags:'hotels booking'},
  {label:'الحج والعمرة',href:'#hajj',tags:'hajj umrah'},
  {label:'الزيارات العائلية',href:'#services',tags:'family visit'},
  {label:'إقامات العمل',href:'#services',tags:'work residence iqama'},
  {label:'بكجات سياحية',href:'#packages',tags:'packages tours'},
  {label:'خدمات أخرى',href:'#services',tags:'other extra'},
  {label:'تواصل معنا',href:'#contact',tags:'contact'},
];

function openSearch(){ if(!searchModal) return; searchModal.classList.add('open'); results.innerHTML=''; searchInput.value=''; searchInput.focus(); renderResults(index) }
function closeSearchModal(){ searchModal.classList.remove('open') }
function renderResults(list){
  results.innerHTML = list.map(i=>`<a class="result" href="${i.href}">${i.label}</a>`).join('') || `<div class="result">لا نتائج</div>`;
}

if (searchBtn) searchBtn.addEventListener('click', openSearch);
if (closeSearch) closeSearch.addEventListener('click', closeSearchModal);
if (searchModal) searchModal.addEventListener('click', (e)=>{ if(e.target===searchModal) closeSearchModal() })
document.addEventListener('keydown', (e)=>{
  if(e.key==='/' && !/input|textarea/i.test(document.activeElement.tagName)){ e.preventDefault(); openSearch() }
  if(e.key==='Escape') closeSearchModal()
});
if (searchInput) searchInput.addEventListener('input',()=>{
  const q = searchInput.value.trim().toLowerCase();
  if(!q) return renderResults(index);
  const list = index.filter(i=> (i.label+i.tags).toLowerCase().includes(q));
  renderResults(list);
});

// ===== i18n (AR/EN) =====
const dict = {
  ar:{
    brand:'MZ Travel',
    'nav.services':'الخدمات','nav.packages':'البكجات','nav.hajj':'الحج والعمرة','nav.contact':'تواصل معنا',
    'hero.eyebrow':'وكالة سفر وسياحة ملكية','hero.title':'رحلتك الملكية تبدأ من هنا','hero.sub':'نقدّم كل ما تحتاجه: تذاكر، تأشيرات، حجوزات فنادق، حملات حج وعمرة، وبكجات سياحية — بخدمة عملاء راقية وتجربة سلسة.',
    'actions.viewServices':'استكشف الخدمات','actions.getQuote':'اطلب عرض سعر','hero.badge1':'24/7 دعم','hero.badge2':'خبرة 10+ سنوات','hero.badge3':'آلاف العملاء السعداء','actions.search':'بحث','actions.bookNow':'احجز الآن →','actions.contactNow':'تواصل الآن','actions.send':'إرسال',

    'services.eyebrow':'الخدمات','services.title':'حلول سفر متكاملة بلمسة ملكية','services.sub':'كل خدمة مُصمَّمة لتسهيل رحلتك — من الحجز وحتى العودة. وثائق، حجوزات، متابعة لحظية، وضمان الجودة.',

    'svc.air.title':'تذاكر طيران','svc.air.desc':'أفضل العروض على جميع الخطوط مع دعم تغيير/إلغاء وإشعارات الرحلات.',
    'svc.sea.title':'تذاكر بواخر','svc.sea.desc':'حجوزات بواخر وكروزات مع خيارات كبائن متنوعة لمسارات متعددة.',
    'svc.visa.title':'تأشيرات','svc.visa.desc':'سياحية/عمل/دراسة مع تدقيق المستندات وحجوزات البصمة.',
    'svc.hotels.title':'حجوزات الفنادق','svc.hotels.desc':'فنادق مختارة وأسعار منافسة مع خيارات الإفطار والنقل.',
    'svc.hajj.title':'الحج والعمرة','svc.hajj.desc':'برامج معتمدة: سكن قريب، نقل مكيّف، وإرشاد كامل.',
    'svc.family.title':'الزيارات العائلية','svc.family.desc':'تنسيق الدعوات، المواعيد، والمتطلبات مع متابعة حتى الوصول.',
    'svc.work.title':'إقامات العمل','svc.work.desc':'إصدار/تجديد الإقامات والتأمينات وإدارة المستندات.',
    'svc.packages.title':'بكجات سياحية','svc.packages.desc':'جولات خاصة، مرشدون خبراء، وخيارات حسب الميزانية.',
    'svc.other.title':'خدمات أخرى','svc.other.desc':'تأمين سفر، تأجير سيارات، استقبال مطار، وخدمات خاصة.',

    'packages.title':'بكجات سياحية مُختارة','packages.sub':'وجهات فاخرة مع مرونة التخصيص — اختر التوقيت والمستوى والخدمات الإضافية.',
    'packages.p1':'4 ليالٍ فندق 5★ + جولات خاصة + تأشيرة.','packages.p2':'5 ليالٍ مع مرشد عربي وزيارة البوسفور.','packages.p3':'6 ليالٍ عائلية + ترفيه وحدائق.',

    'hajj.title':'برامج الحج والعمرة','hajj.sub':'حملات معتمدة تشمل سكنًا قريبًا من الحرم، نقلًا مريحًا، وجدولًا منظّمًا بإشراف خبراء.',
    'hajj.step1.title':'التسجيل والتحقق','hajj.step1.desc':'تأكيد البيانات وإصدار التصاريح والتطعيمات المطلوبة.',
    'hajj.step2.title':'السكن والنقل','hajj.step2.desc':'فنادق قريبة وحافلات حديثة مكيّفة مع خدمة استقبال.',
    'hajj.step3.title':'الإرشاد والبرنامج','hajj.step3.desc':'مشرفون مؤهلون وبرنامج زمني واضح للمناسك.',

    'stats.partners':'شريك عالمي','stats.clients':'عميل وأكثر','stats.followers':'متابع على المنصات','stats.support':'ساعة دعم',

    'testimonials.title':'قالوا عنّا','testimonials.sub':'آراء حقيقية من عملائنا بعد رحلات فاخرة وتجارب سلسة.','testimonials.q1':'“خدمة سريعة وتنظيم راقٍ، نعم الاختيار.”','testimonials.q2':'“حملة عمرة ممتازة، كل شيء كان ميسّرًا ومريحًا.”','testimonials.q3':'“حجوزات وفندق رائعين، المعاملة ممتازة.”','testimonials.note':'نؤمن أن التفاصيل الصغيرة تصنع الفرق الكبير.',

    'contact.title':'تواصل معنا','contact.sub':'راسلنا لأي استفسار أو لطلب عرض سعر مخصص — فريقنا يرد خلال دقائق.','contact.name':'الاسم الكامل','contact.email':'البريد الإلكتروني','contact.phone':'رقم الهاتف','contact.message':'اكتب رسالتك..','contact.info':'معلومات التواصل','contact.hours':'الدوام: يوميًا 9ص–9م','contact.address':'العنوان: الخرطوم — السودان (مثال)',
    'footer.mission':'نصنع تجارب سفر فاخرة وموثوقة تُحاكي أسلوب حياتك.','footer.company':'الشركة','footer.support':'الدعم','footer.contact':'اتصل بنا','footer.faq':'الأسئلة الشائعة','footer.follow':'تابعنا','footer.rights':'جميع الحقوق محفوظة.'
  },
  en:{
    brand:'MZ Travel',
    'nav.services':'Services','nav.packages':'Packages','nav.hajj':'Hajj & Umrah','nav.contact':'Contact',
    'hero.eyebrow':'Royal Travel Agency','hero.title':'Your Royal Journey Starts Here','hero.sub':'We handle flights, visas, hotels, Hajj & Umrah, and tour bundles — premium support and a seamless experience.',
    'actions.viewServices':'Explore Services','actions.getQuote':'Get a Quote','hero.badge1':'24/7 Support','hero.badge2':'10+ Years of Expertise','hero.badge3':'Thousands of Happy Clients','actions.search':'Search','actions.bookNow':'Book now →','actions.contactNow':'Contact now','actions.send':'Send',

    'services.eyebrow':'Services','services.title':'End-to-End Travel, Royal Touch','services.sub':'Each service is built to simplify your trip — bookings, documents, live follow-ups, and QA.',

    'svc.air.title':'Air Tickets','svc.air.desc':'Best fares on all airlines with change/cancel support and flight alerts.',
    'svc.sea.title':'Ferry & Cruise Tickets','svc.sea.desc':'Ferry and cruise bookings with diverse cabin options.',
    'svc.visa.title':'Visas','svc.visa.desc':'Tourist/Work/Study with document checks and biometrics scheduling.',
    'svc.hotels.title':'Hotel Bookings','svc.hotels.desc':'Curated hotels, competitive rates, breakfast & transfers.',
    'svc.hajj.title':'Hajj & Umrah','svc.hajj.desc':'Accredited programs: near-Haram hotels, A/C transport, full guidance.',
    'svc.family.title':'Family Visits','svc.family.desc':'Invitation coordination, appointments, and requirements.',
    'svc.work.title':'Work Residencies','svc.work.desc':'Issue/renew residencies, insurance, and paperwork.',
    'svc.packages.title':'Tour Packages','svc.packages.desc':'Private tours, expert guides, and budget-based options.',
    'svc.other.title':'Other Services','svc.other.desc':'Travel insurance, car rental, airport meet & greet, VIP support.',

    'packages.title':'Featured Tour Packages','packages.sub':'Luxury destinations with flexible customization.',
    'packages.p1':'4 nights 5★ hotel + private tours + visa.','packages.p2':'5 nights with Arabic guide and Bosphorus cruise.','packages.p3':'6 family nights + attractions and parks.',

    'hajj.title':'Hajj & Umrah Programs','hajj.sub':'Accredited campaigns: near-Haram hotels, comfy transport, expert supervisors.',
    'hajj.step1.title':'Registration & Checks','hajj.step1.desc':'Verify data, permits, vaccinations.','hajj.step2.title':'Stay & Transport','hajj.step2.desc':'Close hotels and modern A/C buses.','hajj.step3.title':'Guidance & Schedule','hajj.step3.desc':'Qualified supervisors and a clear timetable.',

    'stats.partners':'Global Partners','stats.clients':'Clients & Counting','stats.followers':'Followers','stats.support':'Hours Support',

    'testimonials.title':'What Clients Say','testimonials.sub':'Real feedback after luxury trips and smooth experiences.','testimonials.q1':'“Fast service and classy organization — the right choice.”','testimonials.q2':'“Excellent Umrah campaign; everything was easy and comfortable.”','testimonials.q3':'“Great hotel and bookings, superb service.”','testimonials.note':'Small details make a big difference.',

    'contact.title':'Contact Us','contact.sub':'Message us for inquiries or a custom quote — we reply in minutes.','contact.name':'Full name','contact.email':'Email address','contact.phone':'Phone number','contact.message':'Write your message..','contact.info':'Contact Info','contact.hours':'Hours: Daily 9am–9pm','contact.address':'Address: Khartoum — Sudan (sample)',
    'footer.mission':'We craft luxury, reliable travel experiences.','footer.company':'Company','footer.support':'Support','footer.contact':'Contact','footer.faq':'FAQ','footer.follow':'Follow us','footer.rights':'All rights reserved.'
  }
};

function setLang(lang){
  const isAr = lang==='ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = isAr ? 'rtl' : 'ltr';
  // Replace innerText
  $$('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(dict[lang][key]) el.textContent = dict[lang][key];
  });
  // Replace placeholders
  $$('[data-i18n-placeholder]').forEach(el=>{
    const key = el.getAttribute('data-i18n-placeholder');
    if(dict[lang][key]) el.placeholder = dict[lang][key];
  });
}

$('#langAr').addEventListener('click',()=>setLang('ar'));
$('#langEn').addEventListener('click',()=>setLang('en'));

// Default to Arabic on load
setLang('ar');

// ===== Form handling (front-end demo) =====
const form = $('#contactForm');
const formNote = $('#formNote');
form.addEventListener('submit',(e)=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const ok = data.name && data.email && data.phone && data.service && data.message;
  if(!ok){
    formNote.textContent = document.documentElement.lang==='ar' ? 'أكمل الحقول المطلوبة.' : 'Please fill all required fields.';
    formNote.style.color='var(--error)'; 
    return;
  }
  form.reset();
  formNote.textContent = document.documentElement.lang==='ar' ? 'تم الإرسال، سنعاود الاتصال قريبًا.' : 'Sent! We will get back to you shortly.';
  formNote.style.color='var(--success)';
});