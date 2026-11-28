import type { Component } from './types'

export const education: Component[] = [
  {
    slug: 'edu-nav-search',
    title: 'نافبار ببحث كورسات',
    tag: 'نافبار',
    theme: 'd',
    padded: false,
    height: 360,
    desc: 'ناف بار ببحث بيقترح كورسات وإنت بتكتب مع تظليل الكلمة، وشارة سلسلة الأيام (streak) بتتحدّث.',
    swap: 'الكورسات من <code>courses</code>. اربط الاقتراحات بواجهة بحث، وشارة الأيام من حسابك.',
    html: String.raw`<header class="relative border-b border-ln">
  <nav class="flex items-center gap-4 px-6 py-4">
    <a class="text-xl font-medium">دَرب</a>
    <ul class="hidden sm:flex gap-5 text-sm text-mu"><li class="hover:text-tx">الكورسات</li><li class="hover:text-tx">المسارات</li></ul>
    <div class="relative mx-auto min-w-0 flex-1 max-w-md"><input data-q class="w-full rounded-btn border border-ln bg-sk px-5 py-2 text-sm outline-none placeholder:text-mu focus:border-ac" placeholder="ابحث عن كورس أو مهارة" />
      <ul data-sug class="absolute inset-x-0 top-full z-10 mt-2 hidden overflow-hidden rounded-card border border-ln bg-bg text-sm data-[open]:block"></ul></div>
    <button data-streak class="flex items-center gap-1.5 rounded-btn border border-ln px-3 py-1.5 text-sm"><span class="text-ac">●</span><b data-sn class="font-medium">٧</b> يوم</button>
  </nav>
</header>
<div class="p-8 space-y-3"><div class="h-2.5 w-1/2 rounded-full bg-sk"></div><div class="h-2.5 w-1/3 rounded-full bg-sk"></div></div>`,
    js: String.raw`const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const courses=['أساسيات التصميم','تصميم واجهات المستخدم','برمجة بايثون للمبتدئين','تحليل البيانات بإكسل','تسويق رقمي من الصفر','اللغة الإنجليزية للأعمال'];
const q=$('[data-q]'),s=$('[data-sug]');
const draw=()=>{const v=q.value.trim();const r=courses.filter(c=>!v||c.includes(v)).slice(0,5);
s.innerHTML=r.map(c=>'<li class="flex cursor-pointer items-center justify-between px-4 py-2.5 hover:bg-sk" data-c="'+c+'"><span>'+(v?c.replace(v,'<mark class="bg-transparent text-ac">'+v+'</mark>'):c)+'</span><span class="text-xs text-mu">كورس</span></li>').join('');
s.toggleAttribute('data-open',!!r.length);$$('[data-c]').forEach(l=>l.onclick=()=>{q.value=l.dataset.c;s.removeAttribute('data-open')})};
q.onfocus=draw;q.oninput=draw;root.addEventListener('click',e=>{if(e.target!==q)s.removeAttribute('data-open')});
let n=7;$('[data-streak]').onclick=()=>{n=n>=12?7:n+1;$('[data-sn]').textContent=ar(n)};`,
  },
  {
    slug: 'edu-nav-player',
    title: 'هيدر مشغّل الدرس',
    tag: 'نافبار',
    theme: 'l',
    padded: false,
    height: 360,
    desc: 'هيدر صفحة الدرس: اسم الكورس وشريط تقدّم، وزر «الدرس التالي» وزر إتمام بيحدّث النسبة، ومسار تنقّل للأقسام.',
    swap: 'عدد الدروس من <code>total</code>. اربط زر الإتمام بحفظ التقدّم على الخادم.',
    html: String.raw`<header class="border-b border-ln">
  <div class="flex items-center justify-between gap-4 px-6 py-3">
    <div class="flex min-w-0 items-center gap-3"><button class="whitespace-nowrap text-mu">→ الكورسات</button><span class="text-mu">/</span><b class="truncate font-medium max-sm:hidden">أساسيات التصميم</b></div>
    <div class="hidden sm:flex items-center gap-3 text-xs text-mu"><span data-pct>٣٠٪</span><div class="h-1.5 w-32 overflow-hidden rounded-full bg-sk"><div data-bar class="h-full rounded-full bg-ac transition-all"></div></div></div>
    <div class="flex items-center gap-2 text-sm"><button data-done class="whitespace-nowrap rounded-btn border border-ln px-3 py-1.5 sm:px-4 data-[on]:border-ac data-[on]:text-ac">إتمام الدرس</button><button data-next class="whitespace-nowrap rounded-btn bg-bt px-3 py-1.5 sm:px-4 text-btt">الدرس التالي ←</button></div>
  </div>
  <div class="h-0.5 bg-sk"><div data-bar2 class="h-full bg-ac transition-all"></div></div>
</header>
<div class="p-8"><p class="text-xs text-mu" data-lt></p><h3 class="mt-1 text-xl font-light" data-ln></h3><div class="mt-4 aspect-video rounded-card bg-sk"></div></div>`,
    js: String.raw`const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const lessons=['مقدمة في التصميم','اللون والتباين','التايبوغرافي','الشبكات والمسافات','المشروع النهائي'];let i=1;const done=new Set([0]);
const draw=()=>{const p=Math.round(done.size/lessons.length*100);$('[data-pct]').textContent=ar(p)+'٪';$('[data-bar]').style.width=p+'%';$('[data-bar2]').style.width=p+'%';
$('[data-lt]').textContent='الدرس '+ar(i+1)+' من '+ar(lessons.length);$('[data-ln]').textContent=lessons[i];$('[data-done]').toggleAttribute('data-on',done.has(i));$('[data-done]').textContent=done.has(i)?'اتممت ✓':'إتمام الدرس'};
$('[data-done]').onclick=()=>{done.has(i)?done.delete(i):done.add(i);draw()};$('[data-next]').onclick=()=>{i=(i+1)%lessons.length;draw()};draw();`,
  },
  {
    slug: 'edu-curriculum',
    title: 'منهج الكورس بأكورديون',
    tag: 'كورس',
    theme: 'd',
    padded: true,
    height: 560,
    desc: 'منهج الكورس مقسّم لوحدات بتتفتح وتتقفل، كل وحدة فيها دروسها ومدتها ونوعها، وزر «افتح الكل».',
    swap: 'الوحدات من <code>units</code>. ممكن تخلي واحدة بس تفتح في كل مرة بتغيير شرط <code>toggle</code>.',
    html: String.raw`<div class="mx-auto max-w-lg">
  <div class="flex items-center justify-between text-sm"><span class="text-mu"><b data-info class="font-medium text-tx"></b></span><button data-all class="text-ac underline underline-offset-4">افتح الكل</button></div>
  <div data-list class="mt-3 divide-y divide-[var(--ln)] rounded-card border border-ln"></div>
</div>`,
    js: String.raw`const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const units=[{t:'الأساسيات',l:[['ما هو التصميم','فيديو','٨ د'],['عناصر التصميم','فيديو','١٢ د'],['اختبار قصير','اختبار','٥ د']]},{t:'اللون والتايبوغرافي',l:[['نظرية اللون','فيديو','١٥ د'],['اختيار الخطوط','فيديو','١٠ د']]},{t:'التطبيق العملي',l:[['مشروع الهوية','مشروع','٣٠ د'],['مراجعة وتسليم','قراءة','٧ د']]}];
const open=new Set([0]);
const draw=()=>{const n=units.reduce((a,u)=>a+u.l.length,0);$('[data-info]').textContent=ar(units.length)+' وحدات · '+ar(n)+' درس';
$('[data-list]').innerHTML=units.map((u,i)=>'<div><button data-u="'+i+'" class="flex w-full items-center justify-between px-5 py-4 text-start text-sm"><span class="font-medium">'+ar(i+1)+'. '+u.t+'</span><span class="flex items-center gap-3 text-xs text-mu">'+ar(u.l.length)+' دروس<span class="transition-transform '+(open.has(i)?'rotate-180':'')+'">▾</span></span></button>'+(open.has(i)?'<ul class="space-y-1 px-5 pb-4">'+u.l.map(l=>'<li class="flex items-center justify-between rounded-xl bg-sk px-4 py-2.5 text-sm"><span>'+l[0]+'</span><span class="text-xs text-mu">'+l[1]+' · '+l[2]+'</span></li>').join('')+'</ul>':'')+'</div>').join('');
$('[data-all]').textContent=open.size===units.length?'اقفل الكل':'افتح الكل';
$$('[data-u]').forEach(b=>b.onclick=()=>{const i=+b.dataset.u;open.has(i)?open.delete(i):open.add(i);draw()})};
$('[data-all]').onclick=()=>{open.size===units.length?open.clear():units.forEach((u,i)=>open.add(i));draw()};draw();`,
  },
  {
    slug: 'edu-lessons',
    title: 'قايمة الدروس وتقدّمك',
    tag: 'كورس',
    theme: 'l',
    padded: true,
    height: 540,
    desc: 'شريط جانبي لدروس الكورس: دايرة تقدّم، علامة إتمام لكل درس، والدرس الحالي متحدد، والدروس المقفولة لحد ما تخلّص اللي قبلها.',
    swap: 'القفل من شرط <code>i &gt; done + 1</code>. غيّر الدايرة بشريط خطي بتبديل <code>conic-gradient</code>.',
    html: String.raw`<div class="mx-auto max-w-sm rounded-card border border-ln p-5">
  <div class="flex items-center gap-4"><div data-ring class="grid size-16 shrink-0 place-items-center rounded-full"><div data-pct class="grid size-12 place-items-center rounded-full bg-bg text-sm font-medium"></div></div><div><p class="font-medium">أساسيات التصميم</p><p data-sub class="text-xs text-mu"></p></div></div>
  <ul data-list class="mt-5 space-y-1.5 text-sm"></ul>
</div>`,
    js: String.raw`const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const ls=['مقدمة في التصميم','اللون والتباين','التايبوغرافي','الشبكات والمسافات','المشروع النهائي'];let done=2,cur=2;
const draw=()=>{const p=Math.round(done/ls.length*100);$('[data-ring]').style.background='conic-gradient(var(--ac) '+p*3.6+'deg,var(--sk) 0)';$('[data-pct]').textContent=ar(p)+'٪';$('[data-sub]').textContent=ar(done)+' من '+ar(ls.length)+' دروس';
$('[data-list]').innerHTML=ls.map((l,i)=>{const lock=i>done,dn=i<done;return '<li><button data-i="'+i+'" '+(lock?'disabled':'')+' class="flex w-full items-center gap-3 rounded-card px-3 py-2.5 text-start '+(i===cur?'bg-sk':'')+' disabled:opacity-40"><span class="grid size-6 shrink-0 place-items-center rounded-full border text-xs '+(dn?'border-ac bg-ac text-btt':'border-ln')+'">'+(dn?'✓':lock?'🔒':ar(i+1))+'</span><span class="flex-1">'+l+'</span></button></li>'}).join('');
$$('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;cur=i;if(i===done&&done<ls.length)done++;draw()})};draw();`,
  },
  {
    slug: 'edu-quiz',
    title: 'كارت اختبار',
    tag: 'اختبار',
    theme: 'd',
    padded: true,
    height: 520,
    desc: 'اختبار سريع: سؤال بأربع اختيارات، تغذية راجعة فورية صح أو غلط مع الشرح، وعدّاد نتيجة، وشاشة نتيجة نهائية بإعادة المحاولة.',
    swap: 'الأسئلة من <code>qs</code> بحقل <code>a</code> للإجابة الصح و<code>why</code> للشرح.',
    html: String.raw`<div class="mx-auto max-w-md rounded-card border border-ln p-5">
  <div class="flex items-center justify-between text-xs text-mu"><span data-prog></span><span data-score></span></div>
  <div class="mt-2 h-1 overflow-hidden rounded-full bg-sk"><div data-bar class="h-full rounded-full bg-ac transition-all"></div></div>
  <div data-body class="mt-5"></div>
</div>`,
    js: String.raw`const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const qs=[{q:'أي لون بيوصّل إحساس الهدوء والثقة؟',o:['الأحمر','الأزرق','البرتقالي','الأصفر'],a:1,why:'الأزرق مرتبط بالثقة والهدوء في أغلب الثقافات.'},{q:'إيه وظيفة التباين (Contrast) في النص؟',o:['زيادة الحجم','تسهيل القراءة','تقليل الألوان','تغيير الخط'],a:1,why:'التباين العالي بين النص والخلفية بيسهّل القراءة.'},{q:'المسافات البيضاء بتساعد على…',o:['الزحمة','التنظيم والتركيز','تكبير الصفحة','إخفاء العناصر'],a:1,why:'المسافات بتفصل العناصر وبتوجّه العين.'}];
let i=0,sc=0,pick=-1;
const draw=()=>{const b=$('[data-body]');$('[data-bar]').style.width=Math.min(100,(i+(pick>=0?1:0))/qs.length*100)+'%';
if(i>=qs.length){$('[data-prog]').textContent='خلصت';$('[data-score]').textContent='';b.innerHTML='<div class="py-6 text-center"><p class="text-5xl font-light text-ac">'+ar(sc)+'/'+ar(qs.length)+'</p><p class="mt-2 text-sm text-mu">'+(sc===qs.length?'ممتاز! إجابات كاملة':'كويس، جرّب تاني تحسّن نتيجتك')+'</p><button data-again class="mt-5 rounded-btn bg-bt px-6 py-2 text-sm text-btt">أعد المحاولة</button></div>';$('[data-again]').onclick=()=>{i=0;sc=0;pick=-1;draw()};return}
const Q=qs[i];$('[data-prog]').textContent='سؤال '+ar(i+1)+' من '+ar(qs.length);$('[data-score]').textContent='النتيجة '+ar(sc);
b.innerHTML='<p class="font-medium leading-7">'+Q.q+'</p><div class="mt-4 space-y-2 text-sm">'+Q.o.map((o,k)=>{let c='border-ln';if(pick>=0){if(k===Q.a)c='border-emerald-500 text-emerald-400';else if(k===pick)c='border-red-400 text-red-400'}return '<button data-o="'+k+'" '+(pick>=0?'disabled':'')+' class="w-full rounded-card border '+c+' px-4 py-3 text-start">'+o+'</button>'}).join('')+'</div>'+(pick>=0?'<p class="mt-3 rounded-card bg-sk p-3 text-xs leading-6 text-mu">'+Q.why+'</p><button data-n class="mt-3 w-full rounded-btn bg-bt py-2.5 text-sm text-btt">'+(i===qs.length-1?'شوف النتيجة':'السؤال التالي')+'</button>':'');
$$('[data-o]').forEach(x=>x.onclick=()=>{pick=+x.dataset.o;if(pick===Q.a)sc++;draw()});const n=$('[data-n]');if(n)n.onclick=()=>{i++;pick=-1;draw()}};draw();`,
  },
  {
    slug: 'edu-instructor',
    title: 'كارت المدرّس',
    tag: 'مدرّس',
    theme: 'l',
    padded: true,
    height: 470,
    desc: 'كارت مدرّس: إحصائيات، زر متابعة بيحدّث عدد المتابعين، وكورساته في تابات «الكل / الأعلى تقييمًا».',
    swap: 'الكورسات من <code>cs</code> وحقل <code>top</code> للأعلى تقييمًا.',
    html: String.raw`<div class="mx-auto max-w-sm rounded-card border border-ln p-5">
  <div class="flex items-center gap-4"><span class="grid size-16 place-items-center rounded-full bg-sk text-xl">ك</span><div class="flex-1"><p class="font-medium">م. كريم عادل</p><p class="text-xs text-mu">مصمم منتجات · ١٠ سنين خبرة</p></div><button data-f class="rounded-btn border border-ln px-4 py-1.5 text-sm data-[on]:border-ac data-[on]:text-ac">متابعة</button></div>
  <div class="mt-5 grid grid-cols-3 gap-2 text-center text-sm"><div class="rounded-card bg-sk py-3"><b data-fn class="block font-medium"></b><span class="text-xs text-mu">متابع</span></div><div class="rounded-card bg-sk py-3"><b class="block font-medium">١٢</b><span class="text-xs text-mu">كورس</span></div><div class="rounded-card bg-sk py-3"><b class="block font-medium">٤٫٨</b><span class="text-xs text-mu">تقييم</span></div></div>
  <div class="mt-5 flex gap-2 text-sm"><button data-t="all" data-on class="rounded-btn border border-ln px-4 py-1 data-[on]:border-ac data-[on]:text-ac">الكل</button><button data-t="top" class="rounded-btn border border-ln px-4 py-1 data-[on]:border-ac data-[on]:text-ac">الأعلى تقييمًا</button></div>
  <ul data-list class="mt-3 divide-y divide-[var(--ln)] text-sm"></ul>
</div>`,
    js: String.raw`const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const cs=[{n:'أساسيات التصميم',r:4.9,top:1},{n:'واجهات المستخدم',r:4.8,top:1},{n:'نظم التصميم',r:4.5,top:0},{n:'نماذج أولية بفيجما',r:4.4,top:0}];
let f=false,t='all';const base=2480;
const draw=()=>{$('[data-fn]').textContent=ar((base+(f?1:0)).toLocaleString('en'));$('[data-f]').toggleAttribute('data-on',f);$('[data-f]').textContent=f?'بتتابعه ✓':'متابعة';
$('[data-list]').innerHTML=cs.filter(c=>t==='all'||c.top).map(c=>'<li class="flex items-center justify-between py-3"><span>'+c.n+'</span><span class="text-xs text-ac">★ '+ar(c.r)+'</span></li>').join('');
$$('[data-t]').forEach(b=>b.toggleAttribute('data-on',b.dataset.t===t))};
$('[data-f]').onclick=()=>{f=!f;draw()};$$('[data-t]').forEach(b=>b.onclick=()=>{t=b.dataset.t;draw()});draw();`,
  },
  {
    slug: 'edu-filter',
    title: 'فلتر الكورسات',
    tag: 'كورس',
    theme: 'd',
    padded: true,
    height: 560,
    desc: 'قايمة كورسات بفلاتر المستوى والمجاني بس والترتيب، والنتائج بتتغير لحظيًا مع عدّاد، وحالة فاضية واضحة.',
    swap: 'الكورسات من <code>all</code> بحقول <code>lv</code> و<code>price</code> و<code>r</code>.',
    html: String.raw`<div class="mx-auto max-w-lg">
  <div class="flex flex-wrap items-center gap-2 text-sm"><div data-lv class="flex gap-2"></div><label class="ms-auto flex items-center gap-2 text-mu"><input data-free type="checkbox" class="accent-[var(--ac)]" /> مجاني</label><select data-sort class="rounded-btn border border-ln bg-bg px-3 py-1.5 outline-none"><option value="r">الأعلى تقييمًا</option><option value="p">الأقل سعرًا</option></select></div>
  <p class="mt-4 text-xs text-mu"><b data-n class="font-medium text-tx"></b> كورس</p>
  <ul data-list class="mt-2 space-y-3"></ul>
</div>`,
    js: String.raw`const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const all=[{n:'أساسيات التصميم',lv:'مبتدئ',p:0,r:4.9},{n:'بايثون من الصفر',lv:'مبتدئ',p:300,r:4.7},{n:'تحليل البيانات',lv:'متوسط',p:450,r:4.6},{n:'واجهات متقدمة',lv:'متقدم',p:600,r:4.8},{n:'إنجليزي أعمال',lv:'متوسط',p:0,r:4.4}];
let lv='الكل';
$('[data-lv]').innerHTML=['الكل','مبتدئ','متوسط','متقدم'].map(l=>'<button data-l="'+l+'" class="rounded-btn border border-ln px-3 py-1 data-[on]:border-ac data-[on]:text-ac">'+l+'</button>').join('');
const draw=()=>{$$('[data-l]').forEach(b=>b.toggleAttribute('data-on',b.dataset.l===lv));const fr=$('[data-free]').checked,so=$('[data-sort]').value;
const r=all.filter(c=>(lv==='الكل'||c.lv===lv)&&(!fr||c.p===0)).sort((a,b)=>so==='p'?a.p-b.p:b.r-a.r);$('[data-n]').textContent=ar(r.length);
$('[data-list]').innerHTML=r.map(c=>'<li class="flex items-center gap-4 rounded-card border border-ln p-3"><div class="size-14 shrink-0 rounded-xl bg-sk"></div><div class="flex-1 text-sm"><p class="font-medium">'+c.n+'</p><p class="text-xs text-mu">'+c.lv+' · ★ '+ar(c.r)+'</p></div><b class="text-sm font-medium '+(c.p?'':'text-ac')+'">'+(c.p?ar(c.p)+' ج':'مجاني')+'</b></li>').join('')||'<p class="py-10 text-center text-sm text-mu">مفيش كورسات بالفلاتر دي</p>'};
$$('[data-l]').forEach(b=>b.onclick=()=>{lv=b.dataset.l;draw()});$('[data-free]').onchange=draw;$('[data-sort]').onchange=draw;draw();`,
  },
  {
    slug: 'edu-dashboard',
    title: 'لوحة نشاط الأسبوع',
    tag: 'تقدّم',
    theme: 'l',
    padded: true,
    height: 470,
    desc: 'لوحة تقدّم الطالب: أعمدة نشاط الأسبوع (اليوم الحالي متحدد)، هدف يومي بتغيّره، وسلسلة الأيام المتتالية.',
    swap: 'الأرقام من <code>mins</code> بالدقائق لكل يوم. الهدف من <code>goal</code> وبيحدد لون العمود.',
    html: String.raw`<div class="mx-auto max-w-md rounded-card border border-ln p-5">
  <div class="flex items-start justify-between"><div><p class="text-xs text-mu">هذا الأسبوع</p><p class="text-3xl font-light"><span data-tot></span> <span class="text-sm text-mu">دقيقة</span></p></div><div class="rounded-card bg-sk px-4 py-2 text-center"><b data-streak class="block text-xl font-light text-ac"></b><span class="text-xs text-mu">يوم متتالي</span></div></div>
  <div data-bars class="mt-6 flex h-36 items-end gap-3"></div>
  <div class="mt-5 flex items-center justify-between text-sm"><span class="text-mu">الهدف اليومي: <b data-g class="font-medium text-tx"></b></span><div class="flex gap-2"><button data-gm class="size-8 rounded-full border border-ln">−</button><button data-gp class="size-8 rounded-full border border-ln">+</button></div></div>
</div>`,
    js: String.raw`const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const days=['س','ح','ن','ث','ر','خ','ج'],mins=[25,40,15,50,0,35,20];let goal=15;const idx=6;
const draw=()=>{const mx=Math.max(60,...mins);$('[data-tot]').textContent=ar(mins.reduce((a,b)=>a+b,0));$('[data-g]').textContent=ar(goal)+' د';
let st=0;for(let k=idx;k>=0&&mins[k]>=goal;k--)st++;$('[data-streak]').textContent=ar(st||0);
$('[data-bars]').innerHTML=mins.map((m,k)=>'<div class="flex flex-1 flex-col items-center gap-2"><span class="text-[10px] text-mu">'+ar(m)+'</span><div class="w-full rounded-t-lg '+(m>=goal?'bg-ac':'bg-sk')+' transition-all" style="height:'+Math.max(4,m/mx*100)+'px"></div><span class="text-xs '+(k===idx?'font-medium text-tx':'text-mu')+'">'+days[k]+'</span></div>').join('')};
$('[data-gp]').onclick=()=>{goal=Math.min(60,goal+5);draw()};$('[data-gm]').onclick=()=>{goal=Math.max(5,goal-5);draw()};draw();`,
  },
]
