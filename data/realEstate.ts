import type { Component } from './types'

export const realEstate: Component[] = [
  {
    slug: 're-nav-search',
    title: 'نافبار البحث أولًا',
    tag: 'نافبار',
    theme: 'd',
    padded: false,
    height: 330,
    desc: 'ناف بار البحث هو الأساس فيه: تبويب بيع/إيجار/مشروعات بيغيّر نص البحث، وبحث بيقترح مناطق وإنت بتكتب.',
    swap: 'المناطق من مصفوفة <code>areas</code>. اربط الاقتراحات بواجهة بحث حقيقية.',
    html: String.raw`<header class="relative border-b border-ln">
  <div class="flex items-center gap-4 px-6 py-4">
    <a class="text-xl font-medium">مفتاح</a>
    <div class="relative mx-auto min-w-0 flex-1 max-w-xl">
      <div class="flex items-center gap-1 rounded-btn border border-ln bg-sk p-1 ps-2">
        <div class="flex shrink-0 text-xs max-sm:hidden"><button data-m="للبيع" data-on class="rounded-btn px-3 py-1.5 text-mu data-[on]:bg-tx data-[on]:text-bg">للبيع</button><button data-m="للإيجار" class="rounded-btn px-3 py-1.5 text-mu data-[on]:bg-tx data-[on]:text-bg">للإيجار</button><button data-m="مشروعات" class="hidden sm:block rounded-btn px-3 py-1.5 text-mu data-[on]:bg-tx data-[on]:text-bg">مشروعات</button></div>
        <input data-q class="min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-mu" placeholder="ابحث عن عقار للبيع بالمنطقة" />
        <button class="rounded-btn bg-bt px-4 py-1.5 text-sm text-btt">بحث</button>
      </div>
      <ul data-sug class="absolute inset-x-0 top-full z-10 mt-2 hidden overflow-hidden rounded-card border border-ln bg-bg text-sm data-[open]:block"></ul>
    </div>
    <a class="hidden sm:block text-sm text-mu">أضف عقارك</a>
  </div>
</header>
<div class="p-8 space-y-3"><div class="h-2.5 w-1/2 rounded-full bg-sk"></div><div class="h-2.5 w-1/3 rounded-full bg-sk"></div></div>`,
    js: String.raw`const areas=['التجمع الخامس','الشيخ زايد','المعادي','مدينة نصر','6 أكتوبر','الزمالك','العاصمة الإدارية'];
const q=$('[data-q]'),s=$('[data-sug]');let m='للبيع';
const draw=()=>{const v=q.value.trim();const r=areas.filter(a=>!v||a.includes(v));s.innerHTML=r.map(a=>'<li class="flex cursor-pointer items-center justify-between px-4 py-2.5 hover:bg-sk" data-a="'+a+'"><span>'+a+'</span><span class="text-xs text-mu">'+m+'</span></li>').join('');s.toggleAttribute('data-open',!!r.length);
$$('[data-a]').forEach(l=>l.onclick=()=>{q.value=l.dataset.a;s.removeAttribute('data-open')})};
$$('[data-m]').forEach(b=>b.onclick=()=>{m=b.dataset.m;$$('[data-m]').forEach(x=>x.toggleAttribute('data-on',x===b));q.placeholder='ابحث عن عقار '+(m==='مشروعات'?'ضمن مشروعات':m)+' بالمنطقة';if(s.hasAttribute('data-open'))draw()});
q.onfocus=draw;q.oninput=draw;root.addEventListener('click',e=>{if(!s.contains(e.target)&&e.target!==q)s.removeAttribute('data-open')});`,
  },
  {
    slug: 're-nav-city',
    title: 'نافبار باختيار المدينة',
    tag: 'نافبار',
    theme: 'l',
    padded: false,
    height: 330,
    desc: 'ناف بار بقايمة مدن منسدلة بتغيّر المدينة الحالية، وعدّاد مفضلة بيتحدّث، وروابط الأقسام.',
    swap: 'المدن من <code>cities</code> وكل واحدة ممكن تفتح صفحة مدينة. عدّاد المفضلة بيتخزن في localStorage بسهولة.',
    html: String.raw`<header class="relative border-b border-ln">
  <nav class="flex items-center justify-between gap-4 px-6 py-4">
    <div class="flex items-center gap-6">
      <a class="text-xl font-medium">مفتاح</a>
      <div class="relative"><button data-city class="flex items-center gap-2 rounded-btn border border-ln px-4 py-1.5 text-sm"><span data-cn>القاهرة</span><span class="text-[10px]">▾</span></button>
        <ul data-menu class="absolute start-0 top-full z-10 mt-2 hidden w-44 overflow-hidden rounded-card border border-ln bg-bg text-sm data-[open]:block"></ul></div>
    </div>
    <ul class="hidden sm:flex items-center gap-6 text-sm text-mu"><li class="hover:text-tx">شراء</li><li class="hover:text-tx">إيجار</li><li class="hover:text-tx">مشروعات</li><li class="hover:text-tx">دليل الأسعار</li></ul>
    <div class="flex items-center gap-3"><button data-fav class="flex items-center gap-1.5 text-sm text-mu">♡ <span data-fn class="text-tx">٣</span></button><a class="rounded-btn bg-bt px-5 py-2 text-sm text-btt">دخول</a></div>
  </nav>
</header>
<div class="p-8 text-sm text-mu" data-note>عقارات في القاهرة: ١٢٬٤٠٠ عقار</div>`,
    js: String.raw`const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const cities=[['القاهرة',12400],['الجيزة',8100],['الإسكندرية',5300],['الساحل الشمالي',2700],['العين السخنة',1900]];
const m=$('[data-menu]');m.innerHTML=cities.map(c=>'<li data-c="'+c[0]+'" class="flex cursor-pointer justify-between px-4 py-2.5 hover:bg-sk"><span>'+c[0]+'</span><span class="text-xs text-mu">'+ar(c[1].toLocaleString('en'))+'</span></li>').join('');
$('[data-city]').onclick=e=>{e.stopPropagation();m.toggleAttribute('data-open')};
$$('[data-c]').forEach(l=>l.onclick=()=>{const c=cities.find(x=>x[0]===l.dataset.c);$('[data-cn]').textContent=c[0];$('[data-note]').textContent='عقارات في '+c[0]+': '+ar(c[1].toLocaleString('en'))+' عقار';m.removeAttribute('data-open')});
let f=3;$('[data-fav]').onclick=()=>{f=f>=9?0:f+1;$('[data-fn]').textContent=ar(f)};
root.addEventListener('click',()=>m.removeAttribute('data-open'));`,
  },
  {
    slug: 're-filters',
    title: 'فلاتر بسعر منزلق',
    tag: 'بحث',
    theme: 'd',
    padded: true,
    height: 560,
    desc: 'فلاتر بحث بسلايدر للسعر الأقصى وعدد الغرف ونوع العقار، وعدّاد النتائج والقايمة بيتحدّثوا لحظيًا.',
    swap: 'البيانات من <code>homes</code>. السلايدر <code>type=range</code> عادي، وتقدر تضيف سلايدر مساحة بنفس الطريقة.',
    html: String.raw`<div class="mx-auto grid max-w-3xl gap-6 sm:grid-cols-[250px_1fr]">
  <div class="space-y-5 rounded-card border border-ln p-5 text-sm">
    <div><div class="flex justify-between"><span class="text-mu">أقصى سعر</span><b data-pv class="font-medium"></b></div><input data-price type="range" min="1" max="10" step="0.5" value="6" class="mt-3 w-full accent-[var(--ac)]" /></div>
    <div><p class="text-mu">عدد الغرف</p><div data-beds class="mt-2 flex gap-2"></div></div>
    <div><p class="text-mu">النوع</p><div data-type class="mt-2 flex flex-wrap gap-2"></div></div>
  </div>
  <div><p class="text-sm text-mu"><b data-count class="font-medium text-tx"></b> عقار مناسب</p><div data-list class="mt-3 space-y-3"></div></div>
</div>`,
    js: String.raw`const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const homes=[{n:'شقة التجمع الخامس',t:'شقة',b:3,p:4.8},{n:'فيلا الشيخ زايد',t:'فيلا',b:5,p:9.5},{n:'دوبلكس المعادي',t:'دوبلكس',b:4,p:7.2},{n:'شقة مدينة نصر',t:'شقة',b:2,p:2.9},{n:'استوديو الزمالك',t:'شقة',b:1,p:3.4},{n:'تاون هاوس العاصمة',t:'فيلا',b:3,p:5.6}];
let beds=0,type='الكل';const types=['الكل','شقة','فيلا','دوبلكس'];
$('[data-beds]').innerHTML=[0,1,2,3,4].map(b=>'<button data-b="'+b+'" class="size-9 rounded-full border border-ln data-[on]:border-ac data-[on]:bg-ac data-[on]:text-btt">'+(b?ar(b)+(b==4?'+':''):'أي')+'</button>').join('');
$('[data-type]').innerHTML=types.map(t=>'<button data-t="'+t+'" class="rounded-btn border border-ln px-3 py-1 data-[on]:border-ac data-[on]:text-ac">'+t+'</button>').join('');
const draw=()=>{const mx=+$('[data-price]').value;$('[data-pv]').textContent=ar(mx)+' مليون';
$$('[data-b]').forEach(b=>b.toggleAttribute('data-on',+b.dataset.b===beds));$$('[data-t]').forEach(b=>b.toggleAttribute('data-on',b.dataset.t===type));
const r=homes.filter(h=>h.p<=mx&&(!beds||(beds==4?h.b>=4:h.b===beds))&&(type==='الكل'||h.t===type));
$('[data-count]').textContent=ar(r.length);
$('[data-list]').innerHTML=r.map(h=>'<div class="flex items-center gap-4 rounded-card border border-ln p-3"><div class="size-16 shrink-0 rounded-xl bg-sk"></div><div class="flex-1 text-sm"><p class="font-medium">'+h.n+'</p><p class="text-mu">'+ar(h.b)+' غرف · '+h.t+'</p></div><b class="font-medium text-ac">'+ar(h.p)+' م</b></div>').join('')||'<p class="py-10 text-center text-sm text-mu">مفيش عقارات بالفلاتر دي، وسّع السعر</p>'};
$('[data-price]').oninput=draw;$$('[data-b]').forEach(b=>b.onclick=()=>{beds=+b.dataset.b;draw()});$$('[data-t]').forEach(b=>b.onclick=()=>{type=b.dataset.t;draw()});draw();`,
  },
  {
    slug: 're-gallery',
    title: 'معرض العقار والتفاصيل',
    tag: 'عقار',
    theme: 'l',
    padded: true,
    height: 620,
    desc: 'صفحة عقار: معرض بصور مصغّرة وأسهم تنقّل، مواصفات سريعة، وتابين للتفاصيل والمميزات.',
    swap: 'الصور من <code>shots</code>، بدّلها بروابط صور حقيقية. المواصفات في شبكة <code>grid-cols-4</code>.',
    html: String.raw`<div class="mx-auto max-w-2xl">
  <div class="relative"><div data-main class="aspect-[16/9] rounded-card border border-ln"></div>
    <button data-prev class="absolute start-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-bg/90 text-tx">→</button><button data-next class="absolute end-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-bg/90 text-tx">←</button>
    <span data-cnt class="absolute bottom-3 end-3 rounded-btn bg-bg/90 px-3 py-1 text-xs">١ / ٤</span></div>
  <div data-th class="mt-2 grid grid-cols-4 gap-2"></div>
  <div class="mt-5 flex items-start justify-between"><div><h3 class="text-xl font-medium">شقة ١٦٠م · التجمع الخامس</h3><p class="text-sm text-mu">كمبوند ليك فيو · الدور الثالث</p></div><b class="text-xl font-light">٤٫٨ م</b></div>
  <div class="mt-4 grid grid-cols-4 gap-2 text-center text-sm"><div class="rounded-card bg-sk py-3"><b class="block font-medium">٣</b><span class="text-xs text-mu">غرف</span></div><div class="rounded-card bg-sk py-3"><b class="block font-medium">٢</b><span class="text-xs text-mu">حمام</span></div><div class="rounded-card bg-sk py-3"><b class="block font-medium">١٦٠</b><span class="text-xs text-mu">متر</span></div><div class="rounded-card bg-sk py-3"><b class="block font-medium">كامل</b><span class="text-xs text-mu">تشطيب</span></div></div>
  <div class="mt-5 flex gap-1 border-b border-ln text-sm"><button data-k="d" data-on class="border-b-2 border-transparent px-4 py-2 text-mu data-[on]:border-tx data-[on]:text-tx">التفاصيل</button><button data-k="f" class="border-b-2 border-transparent px-4 py-2 text-mu data-[on]:border-tx data-[on]:text-tx">المميزات</button></div>
  <p data-p="d" class="mt-3 text-sm leading-7 text-mu">شقة بتطل على الحديقة المركزية، تشطيب سوبر لوكس، وقريبة من المدارس والنادي.</p>
  <ul data-p="f" hidden class="mt-3 grid grid-cols-2 gap-2 text-sm text-mu"><li>✓ جراج</li><li>✓ أمن ٢٤ ساعة</li><li>✓ جيم وحمام سباحة</li><li>✓ مصعد</li></ul>
</div>`,
    js: String.raw`const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const shots=[['#6a8cc7','#2a3a5c'],['#7fb6a5','#27453c'],['#b49be0','#3d3162'],['#d8b36a','#4a3b1c']];let i=0;
const paint=()=>{const [a,b]=shots[i];$('[data-main]').style.background='radial-gradient(circle at 70% 30%,'+a+',transparent 70%),'+b;$('[data-cnt]').textContent=ar(i+1)+' / '+ar(shots.length);
$('[data-th]').innerHTML=shots.map((s,k)=>'<button data-s="'+k+'" class="aspect-[4/3] rounded-xl border border-ln '+(k===i?'ring-2 ring-ac':'')+'" style="background:radial-gradient(circle at 60% 40%,'+s[0]+',transparent 75%),'+s[1]+'"></button>').join('');
$$('[data-s]').forEach(b=>b.onclick=()=>{i=+b.dataset.s;paint()})};
$('[data-next]').onclick=()=>{i=(i+1)%shots.length;paint()};$('[data-prev]').onclick=()=>{i=(i+shots.length-1)%shots.length;paint()};
$$('[data-k]').forEach(b=>b.onclick=()=>{$$('[data-k]').forEach(x=>x.toggleAttribute('data-on',x===b));$('[data-p="d"]').hidden=b.dataset.k!=='d';$('[data-p="f"]').hidden=b.dataset.k!=='f'});paint();`,
  },
  {
    slug: 're-mortgage',
    title: 'حاسبة القسط',
    tag: 'حاسبة',
    theme: 'd',
    padded: true,
    height: 540,
    desc: 'حاسبة قسط شهري بتلات سلايدرز: سعر العقار والمقدم والمدة، ونسبة الفايدة. النتيجة والدايرة بيتحدّثوا فورًا.',
    swap: 'الصيغة في <code>pay()</code> قسط ثابت. غيّر الفايدة الافتراضية أو ضيف مصاريف إدارية.',
    html: String.raw`<div class="mx-auto grid max-w-2xl gap-6 sm:grid-cols-[1fr_230px]">
  <div class="space-y-6 text-sm">
    <div><div class="flex justify-between"><span class="text-mu">سعر العقار</span><b data-v1 class="font-medium"></b></div><input data-a type="range" min="1" max="15" step="0.5" value="5" class="mt-3 w-full accent-[var(--ac)]" /></div>
    <div><div class="flex justify-between"><span class="text-mu">المقدم</span><b data-v2 class="font-medium"></b></div><input data-b type="range" min="10" max="60" step="5" value="20" class="mt-3 w-full accent-[var(--ac)]" /></div>
    <div><div class="flex justify-between"><span class="text-mu">المدة</span><b data-v3 class="font-medium"></b></div><input data-c type="range" min="3" max="20" value="10" class="mt-3 w-full accent-[var(--ac)]" /></div>
    <div><div class="flex justify-between"><span class="text-mu">الفايدة السنوية</span><b data-v4 class="font-medium"></b></div><input data-d type="range" min="5" max="25" step="0.5" value="15" class="mt-3 w-full accent-[var(--ac)]" /></div>
  </div>
  <div class="rounded-card border border-ln p-5 text-center"><p class="text-xs text-mu">القسط الشهري</p><p data-pay class="mt-1 text-3xl font-light text-ac"></p>
    <div class="mx-auto mt-4 grid size-28 place-items-center rounded-full" data-ring><div class="grid size-20 place-items-center rounded-full bg-bg text-xs text-mu">أصل / فايدة</div></div>
    <p class="mt-4 text-xs text-mu">إجمالي الفايدة</p><p data-int class="font-medium"></p></div>
</div>`,
    js: String.raw`const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const f=n=>ar(Math.round(n).toLocaleString('en'));
const draw=()=>{const P=+$('[data-a]').value*1e6,dp=+$('[data-b]').value/100,y=+$('[data-c]').value,r=+$('[data-d]').value/100/12;
const L=P*(1-dp),n=y*12;const pay=L*r/(1-Math.pow(1+r,-n));const tot=pay*n;const intr=tot-L;
$('[data-v1]').textContent=ar($('[data-a]').value)+' مليون';$('[data-v2]').textContent=ar($('[data-b]').value)+'٪ · '+f(P*dp)+' ج';$('[data-v3]').textContent=ar(y)+' سنة';$('[data-v4]').textContent=ar($('[data-d]').value)+'٪';
$('[data-pay]').textContent=f(pay)+' ج';$('[data-int]').textContent=f(intr)+' ج';
$('[data-ring]').style.background='conic-gradient(var(--ac) '+(L/tot*360)+'deg,var(--sk) 0)'};
['a','b','c','d'].forEach(k=>$('[data-'+k+']').oninput=draw);draw();`,
  },
  {
    slug: 're-agent',
    title: 'كارت السمسار',
    tag: 'تواصل',
    theme: 'l',
    padded: true,
    height: 480,
    desc: 'كارت سمسار: بيانات وتقييم، رقم بيظهر بضغطة، وفورم طلب معاينة بيتفتح ويتأكد بعد الإرسال.',
    swap: 'اربط الفورم بنقطة API عندك في معالج <code>submit</code>. الرقم يتكشف بس بعد الضغط لتقليل السبام.',
    html: String.raw`<div class="mx-auto max-w-sm rounded-card border border-ln p-5">
  <div class="flex items-center gap-4"><span class="grid size-14 place-items-center rounded-full bg-sk text-lg">ع</span><div><p class="font-medium">عمرو الصاوي</p><p class="text-xs text-mu">مفتاح العقارية · ٨ سنين خبرة</p><p class="mt-1 text-xs text-ac">★ ٤٫٨ · ٩٢ صفقة</p></div></div>
  <div class="mt-5 grid grid-cols-2 gap-2 text-sm"><button data-call class="rounded-btn bg-bt py-2.5 text-btt">اتصل</button><button data-view class="rounded-btn border border-ln py-2.5">اطلب معاينة</button></div>
  <form data-form class="mt-4 hidden space-y-2 data-[open]:block"><input data-nm class="w-full rounded-card border border-ln bg-sk px-4 py-2.5 text-sm outline-none placeholder:text-mu focus:border-ac" placeholder="اسمك" /><select class="w-full rounded-card border border-ln bg-sk px-4 py-2.5 text-sm outline-none"><option>أي وقت</option><option>الصبح</option><option>بعد الظهر</option><option>المسا</option></select><button class="w-full rounded-btn bg-bt py-2.5 text-sm text-btt">ابعت الطلب</button></form>
  <p data-ok class="mt-4 hidden rounded-card bg-sk p-3 text-center text-sm text-ac data-[open]:block"></p>
</div>`,
    js: String.raw`$('[data-call]').onclick=e=>{e.currentTarget.textContent='٠١٠٠ ٢٣٤ ٥٦٧٨'};
$('[data-view]').onclick=()=>$('[data-form]').toggleAttribute('data-open');
$('[data-form]').onsubmit=e=>{e.preventDefault();const n=$('[data-nm]').value.trim()||'حضرتك';$('[data-form]').removeAttribute('data-open');const o=$('[data-ok]');o.textContent='شكرًا يا '+n+'، هنكلمك في أقرب وقت ✓';o.setAttribute('data-open','')};`,
  },
  {
    slug: 're-compare',
    title: 'مقارنة عقارين',
    tag: 'بحث',
    theme: 'd',
    padded: true,
    height: 500,
    desc: 'جدول مقارنة بين عقارين، بيظلّل الأفضل في كل صف، وفيه زرار «الفروقات بس» بيخفي الصفوف المتشابهة.',
    swap: 'الصفوف من <code>rows</code>، والحقل <code>better</code> بيحدد الأفضل (أقل أو أعلى).',
    html: String.raw`<div class="mx-auto max-w-xl">
  <div class="flex items-center justify-between"><h3 class="text-lg font-medium">مقارنة</h3><label class="flex items-center gap-2 text-sm text-mu"><input data-diff type="checkbox" class="accent-[var(--ac)]" /> الفروقات بس</label></div>
  <div class="mt-4 overflow-hidden rounded-card border border-ln text-sm"><div class="grid grid-cols-[110px_1fr_1fr] bg-sk px-4 py-3"><span></span><b class="font-medium">التجمع الخامس</b><b class="font-medium">الشيخ زايد</b></div><div data-rows></div></div>
</div>`,
    js: String.raw`const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const rows=[['السعر (مليون)',4.8,5.2,'low'],['المساحة (م)',160,160,'high'],['الغرف',3,3,'high'],['سعر المتر (ألف)',30,32.5,'low'],['سنة التسليم',2025,2026,'low'],['الدور',3,5,null]];
const draw=()=>{const d=$('[data-diff]').checked;$('[data-rows]').innerHTML=rows.filter(r=>!d||r[1]!==r[2]).map(r=>{const w=r[3]&&r[1]!==r[2]?((r[3]==='low')===(r[1]<r[2])?0:1):-1;return '<div class="grid grid-cols-[110px_1fr_1fr] border-t border-ln px-4 py-3"><span class="text-mu">'+r[0]+'</span><span class="'+(w===0?'text-ac font-medium':'')+'">'+ar(r[1])+(w===0?' ✓':'')+'</span><span class="'+(w===1?'text-ac font-medium':'')+'">'+ar(r[2])+(w===1?' ✓':'')+'</span></div>'}).join('')};
$('[data-diff]').onchange=draw;draw();`,
  },
  {
    slug: 're-results',
    title: 'نتائج بعرض شبكة وقايمة',
    tag: 'بحث',
    theme: 'l',
    padded: true,
    height: 560,
    desc: 'نتائج البحث بزرار تبديل بين شبكة وقايمة، وقلب المفضلة بيتحفظ، وترتيب بالسعر أو الأحدث.',
    swap: 'الترتيب في دالة <code>sort</code>. عرض الشبكة/القايمة مجرد كلاس على الحاوية.',
    html: String.raw`<div class="mx-auto max-w-2xl">
  <div class="flex items-center justify-between gap-3 text-sm"><select data-sort class="rounded-btn border border-ln bg-bg px-4 py-1.5 outline-none"><option value="new">الأحدث</option><option value="lo">الأقل سعرًا</option><option value="hi">الأعلى سعرًا</option></select>
  <div class="flex rounded-btn border border-ln p-0.5"><button data-v="grid" data-on class="rounded-btn px-3 py-1 text-mu data-[on]:bg-tx data-[on]:text-bg">شبكة</button><button data-v="list" class="rounded-btn px-3 py-1 text-mu data-[on]:bg-tx data-[on]:text-bg">قايمة</button></div></div>
  <div data-grid class="mt-4 grid gap-3 sm:grid-cols-2 data-[list]:grid-cols-1"></div>
</div>`,
    js: String.raw`const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
let items=[{n:'شقة التجمع',p:4.8,a:1},{n:'فيلا زايد',p:9.5,a:2},{n:'دوبلكس المعادي',p:7.2,a:3},{n:'شقة نصر',p:2.9,a:4}].map(x=>Object.assign(x,{f:false}));
let view='grid',sort='new';
const draw=()=>{const g=$('[data-grid]');g.toggleAttribute('data-list',view==='list');
const r=[...items].sort((a,b)=>sort==='lo'?a.p-b.p:sort==='hi'?b.p-a.p:a.a-b.a);
g.innerHTML=r.map(x=>'<div class="relative flex '+(view==='list'?'items-center gap-4 p-3':'flex-col p-3')+' rounded-card border border-ln"><div class="'+(view==='list'?'size-20 shrink-0':'aspect-[16/10] w-full')+' rounded-xl bg-sk"></div><div class="flex-1 text-sm '+(view==='list'?'':'mt-3')+'"><p class="font-medium">'+x.n+'</p><p class="text-mu">'+ar(x.p)+' مليون</p></div><button data-f="'+x.a+'" class="'+(view==='list'?'':'absolute end-5 top-5 ')+'grid size-8 place-items-center rounded-full bg-bg/90 '+(x.f?'text-red-400':'text-mu')+'">'+(x.f?'♥':'♡')+'</button></div>').join('');
$$('[data-f]').forEach(b=>b.onclick=()=>{const it=items.find(i=>i.a==b.dataset.f);it.f=!it.f;draw()})};
$$('[data-v]').forEach(b=>b.onclick=()=>{view=b.dataset.v;$$('[data-v]').forEach(x=>x.toggleAttribute('data-on',x===b));draw()});
$('[data-sort]').onchange=e=>{sort=e.target.value;draw()};draw();`,
  },
]
