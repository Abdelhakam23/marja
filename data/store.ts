import type { Component } from './types'

export const store: Component[] = [
  {
    slug: 'store-mega',
    title: 'نافبار بقايمة أقسام',
    tag: 'نافبار',
    theme: 'd',
    padded: false,
    height: 330,
    desc: 'ناف بار بقايمة أقسام كبيرة بتتفتح لما تضغط على «الأقسام»: ثلاثة أعمدة روابط وكارت مميز، وقايمة موبايل بتتفتح بالبرجر.',
    swap: 'ضيف عمود جديد بنسخ أي <code>&lt;div&gt;</code> جوه اللوحة، أو بدّل الكارت المميز بصورة حقيقية.',
    html: String.raw`<header class="relative">
  <nav class="flex items-center justify-between gap-6 px-6 sm:px-8 py-4 border-b border-ln">
    <a class="text-xl font-medium">nodal.</a>
    <ul class="hidden sm:flex items-center gap-7 text-sm text-mu">
      <li class="hover:text-tx cursor-pointer">الجديد</li>
      <li><button data-trigger class="flex items-center gap-1 hover:text-tx data-[open]:text-tx">الأقسام <span class="text-[10px]">▾</span></button></li>
      <li class="hover:text-tx cursor-pointer">العروض</li>
      <li class="hover:text-tx cursor-pointer">المدونة</li>
    </ul>
    <div class="flex items-center gap-2">
      <button class="p-2 text-mu hover:text-tx"><svg class="size-5 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg></button>
      <button class="relative p-2 text-mu hover:text-tx"><svg class="size-5 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24"><path d="M3 4h2l2.4 11h10l2-8H6.5"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/></svg><span class="absolute -top-1.5 -end-2 grid place-items-center size-4 rounded-full bg-ac text-[10px] text-btt">٣</span></button>
      <button data-burger class="sm:hidden p-2"><svg class="size-5 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    </div>
  </nav>
  <div data-panel class="hidden data-[open]:grid absolute inset-x-0 top-full z-10 grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 p-6 sm:p-8 bg-bg border-b border-ln text-sm">
    <div class="space-y-3"><b class="block font-medium">سماعات</b><p class="text-mu">لاسلكية</p><p class="text-mu">سلكية</p><p class="text-mu">رياضية</p></div>
    <div class="space-y-3"><b class="block font-medium">شواحن</b><p class="text-mu">سريعة</p><p class="text-mu">لاسلكية</p><p class="text-mu">كابلات</p></div>
    <div class="space-y-3"><b class="block font-medium">إكسسوارات</b><p class="text-mu">حافظات</p><p class="text-mu">حوامل</p><p class="text-mu">شنط</p></div>
    <div class="col-span-2 sm:col-span-1 rounded-card bg-sk p-4"><p class="text-xs text-ac">جديد</p><p class="mt-1 font-medium">سماعة Aura</p><p class="mt-1 text-mu">بطارية ٣٠ ساعة</p></div>
  </div>
  <div data-menu class="hidden data-[open]:block sm:hidden px-6 py-4 border-b border-ln space-y-3 text-sm text-mu"><p>الجديد</p><p>الأقسام</p><p>العروض</p><p>المدونة</p></div>
</header>
<div class="p-8 space-y-3"><div class="h-2.5 w-1/2 rounded-full bg-sk"></div><div class="h-2.5 w-1/3 rounded-full bg-sk"></div></div>`,
    js: String.raw`const p=$('[data-panel]'),t=$('[data-trigger]'),m=$('[data-menu]');
t.onclick=e=>{e.stopPropagation();const o=!p.hasAttribute('data-open');p.toggleAttribute('data-open',o);t.toggleAttribute('data-open',o)};
$('[data-burger]').onclick=()=>m.toggleAttribute('data-open');
root.addEventListener('click',e=>{if(!p.contains(e.target)){p.removeAttribute('data-open');t.removeAttribute('data-open')}});`,
  },
  {
    slug: 'store-tabbar',
    title: 'تاب بار للموبايل',
    tag: 'نافبار',
    theme: 'd',
    padded: true,
    height: 620,
    desc: 'شريط تابات سفلي لتطبيق المتجر على الموبايل: أربع تابات بشارة عدد على السلة، والمحتوى بيتغير مع كل تاب.',
    swap: 'غيّر التابات من مصفوفة الأزرار تحت، وكل زر بيربط بالعرض اللي ليه عن طريق <code>data-tab</code>.',
    html: String.raw`<div class="mx-auto w-[300px] h-[540px] flex flex-col overflow-hidden rounded-[32px] border border-ln">
  <div class="px-5 pt-6 pb-3 text-center text-sm text-mu" data-title>الرئيسية</div>
  <div class="flex-1 overflow-auto px-5 space-y-3">
    <section data-view="home" class="space-y-3"><div class="h-32 rounded-card bg-sk"></div><p class="font-medium">وصل حديثًا</p><div class="grid grid-cols-2 gap-3"><div class="h-24 rounded-card bg-sk"></div><div class="h-24 rounded-card bg-sk"></div></div></section>
    <section data-view="search" hidden class="space-y-3"><div class="rounded-btn border border-ln px-4 py-2 text-sm text-mu">ابحث عن منتج</div><p class="text-sm text-mu">الأكتر بحثًا</p><div class="flex flex-wrap gap-2 text-xs"><span class="rounded-btn border border-ln px-3 py-1">سماعات</span><span class="rounded-btn border border-ln px-3 py-1">شاحن سريع</span><span class="rounded-btn border border-ln px-3 py-1">ساعة</span></div></section>
    <section data-view="cart" hidden class="space-y-3"><p class="font-medium">سلتك فيها <span data-n>٣</span> منتجات</p><div class="h-14 rounded-card bg-sk"></div><div class="h-14 rounded-card bg-sk"></div><a class="block rounded-btn bg-bt py-2 text-center text-sm text-btt">إتمام الشراء</a></section>
    <section data-view="me" hidden class="space-y-3 text-sm"><p class="font-medium">أهلًا يا مي</p><p class="text-mu">طلباتي</p><p class="text-mu">المفضلة</p><p class="text-mu">العناوين</p></section>
  </div>
  <nav class="grid grid-cols-4 border-t border-ln bg-bg">
    <button data-tab="home" data-on class="group flex flex-col items-center gap-1 py-3 text-[11px] text-mu data-[on]:text-ac"><svg class="size-5 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></svg>الرئيسية</button>
    <button data-tab="search" class="flex flex-col items-center gap-1 py-3 text-[11px] text-mu data-[on]:text-ac"><svg class="size-5 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>بحث</button>
    <button data-tab="cart" class="relative flex flex-col items-center gap-1 py-3 text-[11px] text-mu data-[on]:text-ac"><svg class="size-5 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24"><path d="M3 4h2l2.4 11h10l2-8H6.5"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/></svg>السلة<span class="absolute top-2 start-1/2 ms-1 grid size-4 place-items-center rounded-full bg-ac text-[10px] text-btt">٣</span></button>
    <button data-tab="me" class="flex flex-col items-center gap-1 py-3 text-[11px] text-mu data-[on]:text-ac"><svg class="size-5 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4.5 20c1-4 4-5.5 7.5-5.5s6.5 1.500 7.500 5.500"/></svg>حسابي</button>
  </nav>
</div>`,
    js: String.raw`const names={home:'الرئيسية',search:'بحث',cart:'السلة',me:'حسابي'};
$$('[data-tab]').forEach(b=>b.onclick=()=>{$$('[data-tab]').forEach(x=>x.toggleAttribute('data-on',x===b));$$('[data-view]').forEach(v=>v.hidden=v.dataset.view!==b.dataset.tab);$('[data-title]').textContent=names[b.dataset.tab]});`,
  },
  {
    slug: 'store-gallery',
    title: 'معرض المنتج بالألوان',
    tag: 'منتج',
    theme: 'd',
    padded: true,
    height: 520,
    desc: 'معرض منتج: صورة كبيرة وصور مصغّرة، واختيار اللون بيغيّر الصورة، وعدّاد كمية وزر إضافة بيأكد.',
    swap: 'بدّل الدرجات بصور حقيقية: حط <code>&lt;img&gt;</code> مكان <code>data-main</code> واربط كل لون بمسار صورة.',
    html: String.raw`<div class="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
  <div>
    <div data-main class="aspect-square rounded-card border border-ln"></div>
    <div class="mt-3 grid grid-cols-4 gap-2">
      <button data-th="0" data-on class="aspect-square rounded-xl border border-ln data-[on]:border-ac data-[on]:ring-1 data-[on]:ring-ac"></button>
      <button data-th="1" class="aspect-square rounded-xl border border-ln data-[on]:border-ac data-[on]:ring-1 data-[on]:ring-ac"></button>
      <button data-th="2" class="aspect-square rounded-xl border border-ln data-[on]:border-ac data-[on]:ring-1 data-[on]:ring-ac"></button>
      <button data-th="3" class="aspect-square rounded-xl border border-ln data-[on]:border-ac data-[on]:ring-1 data-[on]:ring-ac"></button>
    </div>
  </div>
  <div class="flex flex-col">
    <p class="text-xs text-ac">جديد</p>
    <h3 class="mt-1 text-2xl font-light">سماعة Aura اللاسلكية</h3>
    <p class="mt-1 text-sm text-mu">عزل ضوضاء · بطارية ٣٠ ساعة</p>
    <p class="mt-4 text-2xl" data-price>٢٬٨٠٠ ج</p>
    <p class="mt-5 text-sm text-mu">اللون: <b class="font-medium text-tx" data-cname>أزرق ليلي</b></p>
    <div class="mt-2 flex gap-3">
      <button data-c="0" data-on class="size-8 rounded-full ring-offset-2 ring-offset-[var(--bg)] data-[on]:ring-2 data-[on]:ring-tx" style="background:#4a6fa5"></button>
      <button data-c="1" class="size-8 rounded-full ring-offset-2 ring-offset-[var(--bg)] data-[on]:ring-2 data-[on]:ring-tx" style="background:#6bb39a"></button>
      <button data-c="2" class="size-8 rounded-full ring-offset-2 ring-offset-[var(--bg)] data-[on]:ring-2 data-[on]:ring-tx" style="background:#9b87d6"></button>
    </div>
    <div class="mt-auto pt-6 flex items-center gap-3">
      <div class="flex items-center rounded-btn border border-ln">
        <button data-minus class="px-4 py-2 text-mu">−</button><span data-q class="w-6 text-center">١</span><button data-plus class="px-4 py-2 text-mu">+</button>
      </div>
      <button data-add class="flex-1 rounded-btn bg-bt py-2.5 text-sm text-btt">أضف للسلة</button>
    </div>
  </div>
</div>`,
    js: String.raw`const cols=[['أزرق ليلي','#4a6fa5','#223653'],['أخضر نعناع','#6bb39a','#24473c'],['بنفسجي','#9b87d6','#3b3160']];
let c=0,q=1;const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const paint=()=>{const [n,a,b]=cols[c];$('[data-cname]').textContent=n;$('[data-main]').style.background='radial-gradient(circle at 65% 35%,'+a+',transparent 70%),'+b;
$$('[data-th]').forEach((t,i)=>{t.style.background='radial-gradient(circle at '+(30+i*15)+'% 40%,'+a+',transparent 75%),'+b;t.toggleAttribute('data-on',i==th)})};
let th=0;
$$('[data-c]').forEach(b=>b.onclick=()=>{c=+b.dataset.c;$$('[data-c]').forEach(x=>x.toggleAttribute('data-on',x===b));paint()});
$$('[data-th]').forEach(b=>b.onclick=()=>{th=+b.dataset.th;paint()});
$('[data-plus]').onclick=()=>{q=Math.min(9,q+1);$('[data-q]').textContent=ar(q);$('[data-price]').textContent=ar((2800*q).toLocaleString('en'))+' ج'};
$('[data-minus]').onclick=()=>{q=Math.max(1,q-1);$('[data-q]').textContent=ar(q);$('[data-price]').textContent=ar((2800*q).toLocaleString('en'))+' ج'};
$('[data-add]').onclick=e=>{const b=e.currentTarget;b.textContent='اتضافت ✓';setTimeout(()=>b.textContent='أضف للسلة',1400)};
paint();`,
  },
  {
    slug: 'store-size',
    title: 'اختيار المقاس',
    tag: 'منتج',
    theme: 'l',
    padded: true,
    height: 470,
    desc: 'اختيار مقاس بحالات واضحة: متاح ومحدد وغير متاح، وجدول مقاسات يتفتح، والزر مش بيشتغل غير بعد الاختيار.',
    swap: 'المقاسات الغير متاحة بتتحدد بخاصية <code>data-out</code>. غيّر الجدول بأرقام براندك.',
    html: String.raw`<div class="mx-auto max-w-sm">
  <div class="flex items-baseline justify-between"><h3 class="text-lg font-medium">تيشيرت قطن أساسي</h3><span>٤٥٠ ج</span></div>
  <div class="mt-5 flex items-center justify-between text-sm"><span class="text-mu">المقاس: <b data-sel class="font-medium text-tx">لسه ماخترتش</b></span><button data-guide class="text-ac underline underline-offset-4">دليل المقاسات</button></div>
  <div class="mt-3 grid grid-cols-5 gap-2">
    <button data-s="S" class="rounded-btn border border-ln py-2.5 text-sm data-[on]:border-tx data-[on]:bg-tx data-[on]:text-bg">S</button>
    <button data-s="M" class="rounded-btn border border-ln py-2.5 text-sm data-[on]:border-tx data-[on]:bg-tx data-[on]:text-bg">M</button>
    <button data-s="L" class="rounded-btn border border-ln py-2.5 text-sm data-[on]:border-tx data-[on]:bg-tx data-[on]:text-bg">L</button>
    <button data-s="XL" data-out class="rounded-btn border border-ln py-2.5 text-sm text-mu line-through opacity-50" disabled>XL</button>
    <button data-s="XXL" class="rounded-btn border border-ln py-2.5 text-sm data-[on]:border-tx data-[on]:bg-tx data-[on]:text-bg">XXL</button>
  </div>
  <div data-table class="mt-4 hidden data-[open]:block overflow-hidden rounded-card border border-ln text-sm">
    <div class="grid grid-cols-3 bg-sk px-4 py-2 text-mu"><span>المقاس</span><span>الصدر</span><span>الطول</span></div>
    <div class="grid grid-cols-3 px-4 py-2"><span>S</span><span>٩٦ سم</span><span>٦٨ سم</span></div>
    <div class="grid grid-cols-3 px-4 py-2"><span>M</span><span>١٠٢ سم</span><span>٧٠ سم</span></div>
    <div class="grid grid-cols-3 px-4 py-2"><span>L</span><span>١٠٨ سم</span><span>٧٢ سم</span></div>
  </div>
  <button data-add disabled class="mt-6 w-full rounded-btn bg-bt py-3 text-sm text-btt disabled:opacity-40">اختار مقاسك الأول</button>
  <p class="mt-3 text-center text-xs text-mu">XL خلصت من المخزن</p>
</div>`,
    js: String.raw`let sel=null;const btn=$('[data-add]');
$$('[data-s]').forEach(b=>b.onclick=()=>{if(b.disabled)return;sel=b.dataset.s;$$('[data-s]').forEach(x=>x.toggleAttribute('data-on',x===b));$('[data-sel]').textContent=sel;btn.disabled=false;btn.textContent='أضف للسلة · مقاس '+sel});
$('[data-guide]').onclick=()=>$('[data-table]').toggleAttribute('data-open');
btn.onclick=()=>{btn.textContent='اتضاف ✓';setTimeout(()=>btn.textContent='أضف للسلة · مقاس '+sel,1400)};`,
  },
  {
    slug: 'store-drawer',
    title: 'سلة جانبية',
    tag: 'سلة',
    theme: 'd',
    padded: false,
    height: 470,
    desc: 'سلة بتنزلق من الجنب: كمية لكل منتج وحذف، والإجمالي بيتحدّث، وشريط بيوريك فاضل كام على الشحن المجاني.',
    swap: 'المنتجات جاية من مصفوفة <code>items</code> في الكود. اربطها بسلتك الحقيقية وغيّر حد الشحن المجاني من <code>FREE</code>.',
    html: String.raw`<div class="relative h-[470px] overflow-hidden">
  <div class="p-6"><button data-open class="rounded-btn border border-ln px-5 py-2 text-sm">السلة (<span data-count>٣</span>)</button><div class="mt-6 space-y-3"><div class="h-2.5 w-1/2 rounded-full bg-sk"></div><div class="h-2.5 w-1/3 rounded-full bg-sk"></div></div></div>
  <div data-shade class="pointer-events-none absolute inset-0 bg-black/40 opacity-0 transition data-[open]:pointer-events-auto data-[open]:opacity-100"></div>
  <aside data-drawer class="absolute inset-y-0 left-0 flex w-[330px] max-w-full -translate-x-full flex-col border-e border-ln bg-bg transition-transform duration-300 data-[open]:translate-x-0">
    <div class="flex items-center justify-between border-b border-ln px-5 py-4"><b class="font-medium">سلتك</b><button data-close class="text-mu">إغلاق ✕</button></div>
    <div class="px-5 pt-4"><p data-ship class="text-xs text-mu"></p><div class="mt-2 h-1.5 overflow-hidden rounded-full bg-sk"><div data-bar class="h-full rounded-full bg-ac transition-all"></div></div></div>
    <div data-list class="flex-1 space-y-4 overflow-auto px-5 py-4"></div>
    <div class="border-t border-ln p-5"><div class="flex justify-between text-sm"><span class="text-mu">الإجمالي</span><b data-total class="font-medium"></b></div><button class="mt-3 w-full rounded-btn bg-bt py-2.5 text-sm text-btt">إتمام الشراء</button></div>
  </aside>
</div>`,
    js: String.raw`const FREE=3000,ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
let items=[{n:'سماعة Aura',p:2400,q:1},{n:'شاحن سريع ٦٥ واط',p:350,q:1},{n:'حافظة جلد',p:210,q:2}];
const d=$('[data-drawer]'),s=$('[data-shade]');
const tog=o=>{d.toggleAttribute('data-open',o);s.toggleAttribute('data-open',o)};
$('[data-open]').onclick=()=>tog(true);$('[data-close]').onclick=()=>tog(false);s.onclick=()=>tog(false);
const draw=()=>{const t=items.reduce((a,i)=>a+i.p*i.q,0);
$('[data-list]').innerHTML=items.map((i,k)=>'<div class="flex items-center gap-3"><div class="size-14 shrink-0 rounded-xl bg-sk"></div><div class="flex-1 text-sm"><p>'+i.n+'</p><p class="mt-0.5 text-mu">'+ar(i.p)+' ج</p><div class="mt-1.5 flex items-center gap-2 text-xs"><button data-m="'+k+'" class="size-6 rounded-full border border-ln">−</button><span>'+ar(i.q)+'</span><button data-p="'+k+'" class="size-6 rounded-full border border-ln">+</button></div></div><button data-x="'+k+'" class="text-xs text-mu">حذف</button></div>').join('')||'<p class="pt-10 text-center text-sm text-mu">السلة فاضية</p>';
$('[data-total]').textContent=ar(t.toLocaleString('en'))+' ج';$('[data-count]').textContent=ar(items.reduce((a,i)=>a+i.q,0));
$('[data-bar]').style.width=Math.min(100,t/FREE*100)+'%';
$('[data-ship]').textContent=t>=FREE?'الشحن عليك مجاني ✓':'فاضل '+ar((FREE-t).toLocaleString('en'))+' ج على الشحن المجاني';
$$('[data-m]').forEach(b=>b.onclick=()=>{const i=items[b.dataset.m];i.q=Math.max(1,i.q-1);draw()});
$$('[data-p]').forEach(b=>b.onclick=()=>{items[b.dataset.p].q++;draw()});
$$('[data-x]').forEach(b=>b.onclick=()=>{items.splice(b.dataset.x,1);draw()})};
draw();tog(true);`,
  },
  {
    slug: 'store-reviews',
    title: 'التقييمات',
    tag: 'منتج',
    theme: 'd',
    padded: true,
    height: 560,
    desc: 'بلوك تقييمات: متوسط وتوزيع النجوم، فلتر بعدد النجوم، وقايمة آراء فيها زر «مفيد» بيعدّ.',
    swap: 'الآراء من مصفوفة <code>reviews</code>. زوّد حقل الصور أو الرد من المتجر بنفس الشكل.',
    html: String.raw`<div class="mx-auto grid max-w-3xl gap-8 sm:grid-cols-[220px_1fr]">
  <div>
    <p class="text-5xl font-light">٤٫٦</p><p class="mt-1 text-ac">★★★★★</p><p class="text-sm text-mu">من ١٢٨ تقييم</p>
    <div data-bars class="mt-5 space-y-2 text-xs text-mu"></div>
  </div>
  <div>
    <div data-filters class="flex flex-wrap gap-2 text-sm"></div>
    <div data-list class="mt-4 divide-y divide-[var(--ln)]"></div>
  </div>
</div>`,
    js: String.raw`const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const dist={5:84,4:30,3:9,2:3,1:2};
const reviews=[{n:'أحمد',s:5,t:'الصوت نضيف جدًا والعزل ممتاز في المواصلات.',h:12},{n:'سارة',s:5,t:'مريحة في الاستخدام الطويل، والبطارية بتكمّل يومين.',h:8},{n:'محمود',s:4,t:'جودة ممتازة، بس الحافظة محتاجة تتحسن.',h:3},{n:'منى',s:3,t:'كويسة بس التوصيل اتأخر يومين.',h:1},{n:'كريم',s:2,t:'الاتصال بيقطع أحيانًا مع الموبايل القديم.',h:0}];
let f=0;
$('[data-bars]').innerHTML=[5,4,3,2,1].map(k=>'<div class="flex items-center gap-2"><span class="w-3">'+ar(k)+'</span><div class="h-1.5 flex-1 overflow-hidden rounded-full bg-sk"><div class="h-full rounded-full bg-ac" style="width:'+dist[k]/128*100+'%"></div></div><span class="w-6 text-end">'+ar(dist[k])+'</span></div>').join('');
const fl=$('[data-filters]');
fl.innerHTML=[0,5,4,3].map(k=>'<button data-f="'+k+'" class="rounded-btn border border-ln px-4 py-1.5 data-[on]:border-ac data-[on]:text-ac">'+(k?ar(k)+' ★':'الكل')+'</button>').join('');
const draw=()=>{$$('[data-f]').forEach(b=>b.toggleAttribute('data-on',+b.dataset.f===f));
$('[data-list]').innerHTML=reviews.filter(r=>!f||r.s===f).map((r,i)=>'<article class="py-4"><div class="flex items-center justify-between text-sm"><b class="font-medium">'+r.n+'</b><span class="text-ac">'+'★'.repeat(r.s)+'<span class="text-mu">'+'★'.repeat(5-r.s)+'</span></span></div><p class="mt-2 text-sm leading-7 text-mu">'+r.t+'</p><button data-h="'+reviews.indexOf(r)+'" class="mt-2 rounded-btn border border-ln px-3 py-1 text-xs text-mu data-[on]:border-ac data-[on]:text-ac">مفيد · '+ar(r.h)+'</button></article>').join('');
$$('[data-h]').forEach(b=>b.onclick=()=>{const r=reviews[b.dataset.h];r.on=!r.on;r.h+=r.on?1:-1;draw()});
$$('[data-h]').forEach(b=>b.toggleAttribute('data-on',!!reviews[b.dataset.h].on));
$$('[data-f]').forEach(b=>b.onclick=()=>{f=+b.dataset.f;draw()})};
draw();`,
  },
  {
    slug: 'store-checkout',
    title: 'خطوات الدفع',
    tag: 'دفع',
    theme: 'l',
    padded: true,
    height: 520,
    desc: 'دفع على تلات خطوات: الشحن ثم الدفع ثم التأكيد. شريط خطوات بيتقدم، وتحقق من الحقول قبل ما تكمل.',
    swap: 'كل خطوة <code>&lt;section data-step&gt;</code>. ضيف خطوة وزوّد دايرة في الشريط، وربط الدفع بمزوّدك داخل خطوة ٢.',
    html: String.raw`<div class="mx-auto max-w-md">
  <ol data-steps class="flex items-center text-xs text-mu">
    <li class="flex items-center gap-2 data-[on]:text-tx"><span class="grid size-7 place-items-center rounded-full border border-ln data-[on]:border-tx data-[on]:bg-tx data-[on]:text-bg">١</span>الشحن</li><li class="mx-2 h-px flex-1 bg-[var(--ln)]"></li>
    <li class="flex items-center gap-2 data-[on]:text-tx"><span class="grid size-7 place-items-center rounded-full border border-ln data-[on]:border-tx data-[on]:bg-tx data-[on]:text-bg">٢</span>الدفع</li><li class="mx-2 h-px flex-1 bg-[var(--ln)]"></li>
    <li class="flex items-center gap-2 data-[on]:text-tx"><span class="grid size-7 place-items-center rounded-full border border-ln data-[on]:border-tx data-[on]:bg-tx data-[on]:text-bg">٣</span>تأكيد</li>
  </ol>
  <section data-step class="mt-6 space-y-3">
    <input data-req class="w-full rounded-card border border-ln bg-sk px-4 py-3 text-sm outline-none placeholder:text-mu focus:border-ac data-[bad]:border-red-400" placeholder="الاسم بالكامل" />
    <input data-req class="w-full rounded-card border border-ln bg-sk px-4 py-3 text-sm outline-none placeholder:text-mu focus:border-ac data-[bad]:border-red-400" placeholder="رقم الموبايل" />
    <input data-req class="w-full rounded-card border border-ln bg-sk px-4 py-3 text-sm outline-none placeholder:text-mu focus:border-ac data-[bad]:border-red-400" placeholder="العنوان بالتفصيل" />
  </section>
  <section data-step hidden class="mt-6 space-y-3 text-sm">
    <button data-pay data-on class="flex w-full items-center justify-between rounded-card border border-ln px-4 py-3 data-[on]:border-ac">كارت بنكي<span class="size-3 rounded-full border border-ln data-[on]:border-ac data-[on]:bg-ac"></span></button>
    <button data-pay class="flex w-full items-center justify-between rounded-card border border-ln px-4 py-3 data-[on]:border-ac">فودافون كاش<span class="size-3 rounded-full border border-ln data-[on]:border-ac data-[on]:bg-ac"></span></button>
    <button data-pay class="flex w-full items-center justify-between rounded-card border border-ln px-4 py-3 data-[on]:border-ac">الدفع عند الاستلام<span class="size-3 rounded-full border border-ln data-[on]:border-ac data-[on]:bg-ac"></span></button>
  </section>
  <section data-step hidden class="mt-6 rounded-card border border-ln p-5 text-center"><p class="text-3xl text-ac">✓</p><p class="mt-2 font-medium">طلبك اتسجّل</p><p class="mt-1 text-sm text-mu">هيوصلك خلال ٣ أيام عمل</p></section>
  <div class="mt-6 flex gap-3"><button data-back class="rounded-btn border border-ln px-6 py-2.5 text-sm">رجوع</button><button data-next class="flex-1 rounded-btn bg-bt py-2.5 text-sm text-btt">كمّل</button></div>
</div>`,
    js: String.raw`let i=0;const st=$$('[data-step]'),dots=$$('[data-steps] li:not(.mx-2)');
const draw=()=>{st.forEach((s,k)=>s.hidden=k!==i);dots.forEach((d,k)=>d.toggleAttribute('data-on',k<=i));$('[data-back]').style.visibility=i&&i<2?'visible':'hidden';$('[data-next]').textContent=['كمّل للدفع','أكّد الطلب','طلب جديد'][i];$('[data-next]').style.display='';};
$('[data-next]').onclick=()=>{if(i===0){let ok=true;$$('[data-req]').forEach(x=>{const bad=!x.value.trim();x.toggleAttribute('data-bad',bad);if(bad)ok=false});if(!ok)return}
i=i===2?0:i+1;draw()};
$('[data-back]').onclick=()=>{i=Math.max(0,i-1);draw()};
$$('[data-pay]').forEach(b=>b.onclick=()=>$$('[data-pay]').forEach(x=>x.toggleAttribute('data-on',x===b)));
draw();`,
  },
  {
    slug: 'store-flash',
    title: 'عرض بعدّاد',
    tag: 'عرض',
    theme: 'd',
    padded: true,
    height: 300,
    desc: 'بانر عرض محدود: عدّاد تنازلي حي، وشريط بيوضح الكمية اللي لسه متاحة، وزر بيتحول لما العرض يخلص.',
    swap: 'غيّر وقت الانتهاء من <code>END</code>، والكمية المتاحة من <code>left</code>.',
    html: String.raw`<div class="mx-auto max-w-2xl rounded-card border border-ln p-6 sm:p-8">
  <div class="flex flex-wrap items-center justify-between gap-6">
    <div><p class="text-xs text-ac">عرض الجمعة</p><h3 class="mt-1 text-2xl font-light">خصم ٣٠٪ على السماعات</h3></div>
    <div class="flex gap-2 text-center" dir="ltr"><div class="w-14 rounded-xl bg-sk py-2"><b data-h class="block text-xl font-light">٠٠</b><span class="text-[10px] text-mu">ساعة</span></div><div class="w-14 rounded-xl bg-sk py-2"><b data-m class="block text-xl font-light">٠٠</b><span class="text-[10px] text-mu">دقيقة</span></div><div class="w-14 rounded-xl bg-sk py-2"><b data-s class="block text-xl font-light">٠٠</b><span class="text-[10px] text-mu">ثانية</span></div></div>
  </div>
  <div class="mt-6"><div class="flex justify-between text-xs text-mu"><span>اتباع <b data-sold class="font-medium text-tx"></b></span><span data-left></span></div><div class="mt-2 h-1.5 overflow-hidden rounded-full bg-sk"><div data-bar class="h-full rounded-full bg-ac"></div></div></div>
  <button data-go class="mt-6 w-full rounded-btn bg-bt py-2.5 text-sm text-btt">اشتري دلوقتي</button>
</div>`,
    js: String.raw`const END=Date.now()+3*3600*1000+25*60*1000+40*1000,TOTAL=120;let left=37;
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);const p=n=>String(n).padStart(2,'0');
const tick=()=>{const t=Math.max(0,END-Date.now());$('[data-h]').textContent=ar(p(Math.floor(t/3600000)));$('[data-m]').textContent=ar(p(Math.floor(t/60000)%60));$('[data-s]').textContent=ar(p(Math.floor(t/1000)%60));
$('[data-sold]').textContent=ar(TOTAL-left)+' من '+ar(TOTAL);$('[data-left]').textContent='متبقي '+ar(left);$('[data-bar]').style.width=(TOTAL-left)/TOTAL*100+'%';
if(!t){$('[data-go]').textContent='العرض خلص';$('[data-go]').disabled=true}};
$('[data-go]').onclick=()=>{if(left>0)left--;tick()};
tick();setInterval(tick,1000);`,
  },
]
