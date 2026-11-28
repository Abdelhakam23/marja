import type { Component } from './types'

export const clinic: Component[] = [
  {
    slug: 'clinic-sidebar',
    title: 'ناف جانبي لبوابة المريض',
    tag: 'نافبار',
    theme: 'd',
    padded: false,
    height: 480,
    desc: 'قايمة جانبية لبوابة المريض: عناصر بأيقونات، العنصر النشط بيتحدد، وتقدر تطويها لأيقونات بس. المحتوى بيتغير مع كل عنصر.',
    swap: 'ضيف عنصر بنسخ أي <code>&lt;button data-nav&gt;</code> وسمّيه في <code>titles</code>. الإيقونات SVG تتبدّل بأي مجموعة.',
    html: String.raw`<div class="flex h-[460px]">
  <aside data-side class="flex w-56 shrink-0 flex-col border-e border-ln p-3 transition-all data-[min]:w-[68px]">
    <div class="flex items-center justify-between px-2 py-3"><b data-brand class="text-lg font-medium data-[min]:hidden">سكينة</b><button data-fold class="text-mu hover:text-tx">⇄</button></div>
    <nav class="mt-2 flex-1 space-y-1 text-sm">
      <button data-nav="مواعيدي" data-on class="flex w-full items-center gap-3 rounded-card px-3 py-2.5 text-mu hover:text-tx data-[on]:bg-sk data-[on]:text-tx"><svg class="size-5 shrink-0 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24"><path d="M5 5h14v15H5zM5 10h14M9 3v4M15 3v4"/></svg><span class="data-[min]:hidden">مواعيدي</span></button>
      <button data-nav="نتايج التحاليل" class="flex w-full items-center gap-3 rounded-card px-3 py-2.5 text-mu hover:text-tx data-[on]:bg-sk data-[on]:text-tx"><svg class="size-5 shrink-0 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24"><path d="M9 3h6v6l4 9a2 2 0 01-2 3H7a2 2 0 01-2-3l4-9z"/></svg><span>نتايج التحاليل</span></button>
      <button data-nav="الروشتات" class="flex w-full items-center gap-3 rounded-card px-3 py-2.5 text-mu hover:text-tx data-[on]:bg-sk data-[on]:text-tx"><svg class="size-5 shrink-0 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24"><path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/></svg><span>الروشتات</span></button>
      <button data-nav="الفواتير" class="flex w-full items-center gap-3 rounded-card px-3 py-2.5 text-mu hover:text-tx data-[on]:bg-sk data-[on]:text-tx"><svg class="size-5 shrink-0 fill-none stroke-current stroke-[1.5]" viewBox="0 0 24 24"><path d="M4 6h16v12H4zM4 10h16"/></svg><span>الفواتير</span></button>
    </nav>
    <div class="flex items-center gap-3 rounded-card border border-ln p-2.5 text-xs"><span class="grid size-8 shrink-0 place-items-center rounded-full bg-sk">م</span><span data-who>مي أحمد<br><span class="text-mu">ملف رقم ١٠٢٤</span></span></div>
  </aside>
  <main class="flex-1 p-6"><h3 data-title class="text-xl font-light">مواعيدي</h3><div class="mt-5 space-y-3"><div class="h-14 rounded-card bg-sk"></div><div class="h-14 rounded-card bg-sk"></div><div class="h-14 w-2/3 rounded-card bg-sk"></div></div></main>
</div>`,
    js: String.raw`const s=$('[data-side]');
$('[data-fold]').onclick=()=>{const m=!s.hasAttribute('data-min');s.toggleAttribute('data-min',m);$$('[data-side] nav span,[data-brand],[data-who]').forEach(e=>e.classList.toggle('hidden',m))};
$$('[data-nav]').forEach(b=>b.onclick=()=>{$$('[data-nav]').forEach(x=>x.toggleAttribute('data-on',x===b));$('[data-title]').textContent=b.dataset.nav});`,
  },
  {
    slug: 'clinic-emergency',
    title: 'نافبار بحالة العيادة',
    tag: 'نافبار',
    theme: 'l',
    padded: false,
    height: 320,
    desc: 'ناف بار بشريط طوارئ وحالة العيادة الحية (مفتوح أو مقفول حسب الساعة)، ورقم بيتنسخ بضغطة، وتبديل لغة.',
    swap: 'ساعات العمل من <code>open</code> و<code>close</code>. غيّر الرقم من <code>data-copy</code>.',
    html: String.raw`<header>
  <div class="flex flex-wrap items-center justify-between gap-2 bg-bt px-6 py-2 text-xs text-btt"><span>طوارئ ٢٤ ساعة · <button data-copy="19000" class="underline underline-offset-4">١٩٠٠٠ (انسخ)</button></span><button data-lang class="opacity-80">English</button></div>
  <nav class="flex items-center justify-between gap-4 px-6 py-4 border-b border-ln">
    <a class="text-xl font-medium">سكينة</a>
    <ul class="hidden sm:flex items-center gap-6 text-sm text-mu"><li class="hover:text-tx">التخصصات</li><li class="hover:text-tx">الأطباء</li><li class="hover:text-tx">التأمين</li><li class="hover:text-tx">اتصل بنا</li></ul>
    <div class="flex items-center gap-3"><span data-status class="flex items-center gap-2 text-xs text-mu"><i class="size-2 rounded-full bg-emerald-500 data-[off]:bg-red-400"></i><span data-stext>مفتوح دلوقتي</span></span><a class="rounded-btn bg-bt px-5 py-2 text-sm text-btt">احجز</a></div>
  </nav>
</header>
<div class="p-8 text-sm text-mu" data-note>مواعيد العمل: ٩ ص - ١٠ م</div>`,
    js: String.raw`const open=9,close=22,h=new Date().getHours();const on=h>=open&&h<close;
const st=$('[data-status] i');st.toggleAttribute('data-off',!on);$('[data-stext]').textContent=on?'مفتوح دلوقتي · لحد ١٠ م':'مقفول · بنفتح ٩ ص';
const c=$('[data-copy]');c.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(c.dataset.copy).catch(()=>{});const o=c.textContent;c.textContent='اتنسخ ✓';setTimeout(()=>c.textContent=o,1300)};
let en=false;$('[data-lang]').onclick=e=>{en=!en;e.currentTarget.textContent=en?'العربية':'English';$('[data-note]').textContent=en?'Opening hours: 9 AM - 10 PM':'مواعيد العمل: ٩ ص - ١٠ م'};`,
  },
  {
    slug: 'clinic-slots',
    title: 'اختيار معاد الكشف',
    tag: 'حجز',
    theme: 'd',
    padded: true,
    height: 560,
    desc: 'اختيار يوم من الأسبوع وبعده المواعيد المتاحة بالساعة. المواعيد المحجوزة متعطّلة، وملخص الحجز بيتحدّث ويتأكد.',
    swap: 'المواعيد من <code>slots</code> لكل يوم. اجلبها من نظام الحجز عندك وعطّل المحجوز بـ <code>booked</code>.',
    html: String.raw`<div class="mx-auto max-w-lg">
  <div class="flex items-center gap-3"><span class="grid size-12 place-items-center rounded-full bg-sk">م</span><div><p class="font-medium">د. منى الشريف</p><p class="text-xs text-mu">استشاري جلدية · كشف ٤٥٠ ج</p></div></div>
  <div data-days class="mt-6 grid grid-cols-5 gap-2 text-center"></div>
  <p class="mt-6 text-xs text-mu">المواعيد المتاحة</p>
  <div data-times class="mt-2 grid grid-cols-3 gap-2 text-sm"></div>
  <div class="mt-6 flex items-center justify-between rounded-card border border-ln p-4"><p data-sum class="text-sm text-mu">اختار يوم وساعة</p><button data-go disabled class="rounded-btn bg-bt px-6 py-2 text-sm text-btt disabled:opacity-40">أكّد الحجز</button></div>
</div>`,
    js: String.raw`const names=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس'];
const slots=[['٩:٠٠','٩:٣٠','١٠:٠٠','١١:٣٠','١٢:٠٠','١:٠٠'],['١٠:٠٠','١٠:٣٠','٢:٠٠','٣:٣٠'],['٩:٣٠','١١:٠٠','١٢:٣٠','٤:٠٠','٥:٠٠'],['٩:٠٠','١٠:٣٠','١:٣٠'],['١١:٠٠','١٢:٠٠','٣:٠٠','٤:٣٠']];
const booked=[['٩:٣٠','١٢:٠٠'],['١٠:٠٠'],['١١:٠٠'],[],['٣:٠٠']];
let d=-1,t=null;
$('[data-days]').innerHTML=names.map((n,i)=>'<button data-d="'+i+'" class="rounded-card border border-ln py-3 text-xs data-[on]:border-ac data-[on]:text-ac"><span class="block text-mu">'+n+'</span><b class="mt-1 block text-lg font-light text-tx">'+'٠١٢٣٤٥٦٧٨٩'[1+i]+'</b></button>').join('');
const draw=()=>{$$('[data-d]').forEach(b=>b.toggleAttribute('data-on',+b.dataset.d===d));
$('[data-times]').innerHTML=d<0?'<p class="col-span-3 text-mu">اختار يوم الأول</p>':slots[d].map(s=>'<button data-t="'+s+'" '+(booked[d].includes(s)?'disabled':'')+' class="rounded-btn border border-ln py-2 data-[on]:border-ac data-[on]:bg-ac data-[on]:text-btt disabled:line-through disabled:opacity-40">'+s+'</button>').join('');
$$('[data-t]').forEach(b=>{b.toggleAttribute('data-on',b.dataset.t===t);b.onclick=()=>{t=b.dataset.t;draw()}});
$('[data-sum]').textContent=(d>=0&&t)?names[d]+' · '+t+' ص/م':'اختار يوم وساعة';$('[data-go]').disabled=!(d>=0&&t);
$$('[data-d]').forEach(b=>b.onclick=()=>{d=+b.dataset.d;t=null;draw()})};
$('[data-go]').onclick=e=>{e.currentTarget.textContent='اتأكد الحجز ✓'};
draw();`,
  },
  {
    slug: 'clinic-doctor',
    title: 'بروفايل الدكتور',
    tag: 'دكتور',
    theme: 'l',
    padded: true,
    height: 540,
    desc: 'صفحة دكتور بتلات تابات: نبذة، جدول الأسبوع (اليوم الحالي متحدد)، وتقييمات المرضى.',
    swap: 'جدول الأسبوع من مصفوفة <code>week</code>. اليوم الحالي بيتحدد تلقائي من تاريخ الجهاز.',
    html: String.raw`<div class="mx-auto max-w-lg">
  <div class="flex items-center gap-4"><span class="grid size-16 place-items-center rounded-full bg-sk text-xl">م</span><div><h3 class="text-xl font-medium">د. منى الشريف</h3><p class="text-sm text-mu">استشاري جلدية وتجميل</p><p class="mt-1 text-sm text-ac">★ ٤٫٩ <span class="text-mu">(٣١٢ تقييم)</span></p></div></div>
  <div class="mt-6 flex gap-1 border-b border-ln text-sm" data-tabs><button data-k="about" data-on class="border-b-2 border-transparent px-4 py-2 text-mu data-[on]:border-tx data-[on]:text-tx">نبذة</button><button data-k="week" class="border-b-2 border-transparent px-4 py-2 text-mu data-[on]:border-tx data-[on]:text-tx">جدول الأسبوع</button><button data-k="rev" class="border-b-2 border-transparent px-4 py-2 text-mu data-[on]:border-tx data-[on]:text-tx">التقييمات</button></div>
  <section data-p="about" class="mt-4 space-y-2 text-sm leading-7 text-mu"><p>خبرة ١٢ سنة في علاج الأمراض الجلدية والتجميل. زمالة الكلية الملكية بلندن.</p><div class="flex flex-wrap gap-2 pt-1 text-xs"><span class="rounded-btn border border-ln px-3 py-1">حب الشباب</span><span class="rounded-btn border border-ln px-3 py-1">الليزر</span><span class="rounded-btn border border-ln px-3 py-1">الأكزيما</span></div></section>
  <section data-p="week" hidden class="mt-4 divide-y divide-[var(--ln)] text-sm" data-weekl></section>
  <section data-p="rev" hidden class="mt-4 space-y-3 text-sm"><div class="rounded-card bg-sk p-4"><p class="text-ac">★★★★★</p><p class="mt-1 text-mu">شرحت لي الحالة بالتفصيل وخطة العلاج واضحة.</p></div><div class="rounded-card bg-sk p-4"><p class="text-ac">★★★★★</p><p class="mt-1 text-mu">مواعيدها دقيقة وما استنيتش كتير.</p></div></section>
  <button class="mt-6 w-full rounded-btn bg-bt py-3 text-sm text-btt">احجز كشف · ٤٥٠ ج</button>
</div>`,
    js: String.raw`const week=[['الأحد','٩ ص - ٢ م'],['الاثنين','٤ م - ٩ م'],['الثلاثاء','٩ ص - ٢ م'],['الأربعاء','—'],['الخميس','٤ م - ٩ م'],['الجمعة','—'],['السبت','١٠ ص - ١ م']];
const today=new Date().getDay();
$('[data-weekl]').innerHTML=week.map((w,i)=>'<div class="flex justify-between py-3 '+(i===(today+0)%7?'text-ac font-medium':'text-mu')+'"><span>'+w[0]+(i===today?' · النهاردة':'')+'</span><span>'+w[1]+'</span></div>').join('');
$$('[data-k]').forEach(b=>b.onclick=()=>{$$('[data-k]').forEach(x=>x.toggleAttribute('data-on',x===b));$$('[data-p]').forEach(p=>p.hidden=p.dataset.p!==b.dataset.k)});`,
  },
  {
    slug: 'clinic-symptoms',
    title: 'استمارة الأعراض',
    tag: 'حجز',
    theme: 'd',
    padded: true,
    height: 540,
    desc: 'المريض بيحدد مكان الشكوى وأعراضه ودرجتها، والأداة بتقترح التخصص المناسب وبتفتح الحجز بيه.',
    swap: 'ربط الأعراض بالتخصصات من الكائن <code>map</code>. ده مساعد توجيه مش تشخيص، فسيب التنبيه ظاهر.',
    html: String.raw`<div class="mx-auto max-w-lg">
  <p class="text-xs text-mu">١. بتشتكي من إيه؟</p>
  <div data-area class="mt-2 flex flex-wrap gap-2 text-sm"></div>
  <p class="mt-6 text-xs text-mu">٢. الأعراض</p>
  <div data-sym class="mt-2 flex flex-wrap gap-2 text-sm"></div>
  <p class="mt-6 flex justify-between text-xs text-mu"><span>٣. شدة الألم</span><b data-lvl class="font-medium text-tx">متوسطة</b></p>
  <input data-range type="range" min="1" max="3" value="2" class="mt-2 w-full accent-[var(--ac)]" />
  <div data-res class="mt-6 rounded-card border border-ln p-4 text-sm"></div>
  <p class="mt-3 text-center text-xs text-mu">ده توجيه مبدئي وليس تشخيصًا طبيًا</p>
</div>`,
    js: String.raw`const map={'الجلد':['حكة','طفح','حب شباب'],'القلب':['ألم صدر','خفقان','ضيق نفس'],'العظام':['ألم ركبة','ألم ظهر','تورم'],'الأسنان':['ألم ضرس','لثة بتنزف','حساسية']};
const spec={'الجلد':'جلدية','القلب':'قلب وأوعية','العظام':'عظام','الأسنان':'أسنان'};
let area='الجلد',sel=new Set();
const lv=['خفيفة','متوسطة','شديدة'];
const draw=()=>{$('[data-area]').innerHTML=Object.keys(map).map(a=>'<button data-a="'+a+'" '+(a===area?'data-on':'')+' class="rounded-btn border border-ln px-4 py-1.5 data-[on]:border-ac data-[on]:text-ac">'+a+'</button>').join('');
$('[data-sym]').innerHTML=map[area].map(s=>'<button data-s="'+s+'" '+(sel.has(s)?'data-on':'')+' class="rounded-btn border border-ln px-4 py-1.5 data-[on]:bg-ac data-[on]:text-btt data-[on]:border-ac">'+s+'</button>').join('');
const l=+$('[data-range]').value;$('[data-lvl]').textContent=lv[l-1];
$('[data-res]').innerHTML=sel.size?'<p class="text-mu">التخصص المقترح</p><p class="mt-1 text-lg">'+spec[area]+'</p><a class="mt-3 block rounded-btn bg-bt py-2 text-center text-btt">'+(l===3?'احجز أقرب معاد النهاردة':'احجز كشف')+'</a>':'<p class="text-mu">اختار عرض واحد على الأقل</p>';
$$('[data-a]').forEach(b=>b.onclick=()=>{area=b.dataset.a;sel=new Set();draw()});
$$('[data-s]').forEach(b=>b.onclick=()=>{sel.has(b.dataset.s)?sel.delete(b.dataset.s):sel.add(b.dataset.s);draw()})};
$('[data-range]').oninput=draw;draw();`,
  },
  {
    slug: 'clinic-insurance',
    title: 'شركات التأمين',
    tag: 'تأمين',
    theme: 'l',
    padded: true,
    height: 470,
    desc: 'قايمة شركات التأمين المقبولة مع بحث فوري وفلتر «مغطّاة بالكامل»، ومؤشر نسبة التغطية لكل شركة.',
    swap: 'الشركات من مصفوفة <code>list</code> فيها نسبة التغطية <code>pct</code>. اربطها بقاعدة بياناتك.',
    html: String.raw`<div class="mx-auto max-w-md">
  <input data-q class="w-full rounded-btn border border-ln bg-sk px-5 py-2.5 text-sm outline-none placeholder:text-mu focus:border-ac" placeholder="ابحث عن شركة التأمين" />
  <label class="mt-3 flex items-center gap-2 text-sm text-mu"><input data-full type="checkbox" class="accent-[var(--ac)]" /> التغطية الكاملة بس</label>
  <ul data-list class="mt-3 divide-y divide-[var(--ln)]"></ul>
  <p data-empty class="hidden pt-6 text-center text-sm text-mu">مفيش نتيجة، اتصل بينا نتأكد لك</p>
</div>`,
    js: String.raw`const list=[{n:'مصر للتأمين',p:100},{n:'أليانز',p:100},{n:'ميدنت',p:80},{n:'جي آي جي',p:70},{n:'بوبا',p:90},{n:'المهندس للتأمين',p:60}];
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const draw=()=>{const q=$('[data-q]').value.trim(),f=$('[data-full]').checked;const r=list.filter(x=>x.n.includes(q)&&(!f||x.p===100));
$('[data-list]').innerHTML=r.map(x=>'<li class="flex items-center justify-between gap-4 py-3 text-sm"><span>'+x.n+'</span><span class="flex items-center gap-3 text-xs text-mu"><span class="h-1.5 w-20 overflow-hidden rounded-full bg-sk"><span class="block h-full rounded-full bg-ac" style="width:'+x.p+'%"></span></span>'+ar(x.p)+'٪</span></li>').join('');
$('[data-empty]').classList.toggle('hidden',r.length>0)};
$('[data-q]').oninput=draw;$('[data-full]').onchange=draw;draw();`,
  },
  {
    slug: 'clinic-queue',
    title: 'دورك في الطابور',
    tag: 'حجز',
    theme: 'd',
    padded: true,
    height: 420,
    desc: 'تتبّع الدور في العيادة: رقمك والرقم الحالي ومدة الانتظار المتوقعة، وشريط تقدّم بيتحرك، وزر للتنبيه قبل دورك.',
    swap: 'الرقم الحالي من <code>now</code> يتحدث من الخادم. المدة = الفرق × متوسط وقت الكشف.',
    html: String.raw`<div class="mx-auto max-w-sm text-center">
  <p class="text-xs text-mu">رقمك</p><p class="text-6xl font-light text-ac">١٤</p>
  <div class="mt-5 flex items-center justify-center gap-6 text-sm"><div><p class="text-mu">الحالي</p><p data-now class="text-2xl font-light">٩</p></div><div><p class="text-mu">قدامك</p><p data-ahead class="text-2xl font-light">٥</p></div><div><p class="text-mu">تقريبًا</p><p data-eta class="text-2xl font-light">٣٥ د</p></div></div>
  <div class="mt-6 h-1.5 overflow-hidden rounded-full bg-sk"><div data-bar class="h-full rounded-full bg-ac transition-all duration-700"></div></div>
  <button data-notify class="mt-6 w-full rounded-btn border border-ln py-2.5 text-sm data-[on]:border-ac data-[on]:text-ac">نبّهني قبل دوري بـ ٣ أرقام</button>
  <button data-next class="mt-3 text-xs text-mu underline underline-offset-4">محاكاة: الدور اللي بعده</button>
</div>`,
    js: String.raw`const me=14;let now=9;const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const draw=()=>{const a=me-now;$('[data-now]').textContent=ar(now);$('[data-ahead]').textContent=ar(Math.max(0,a));$('[data-eta]').textContent=a<=0?'دورك':ar(a*7)+' د';$('[data-bar]').style.width=Math.min(100,(now-4)/(me-4)*100)+'%'};
$('[data-next]').onclick=()=>{now=now>=me?9:now+1;draw()};
$('[data-notify]').onclick=e=>{const b=e.currentTarget;b.toggleAttribute('data-on');b.textContent=b.hasAttribute('data-on')?'هننبهك ✓':'نبّهني قبل دوري بـ ٣ أرقام'};
draw();`,
  },
  {
    slug: 'clinic-appointments',
    title: 'مواعيدي القادمة',
    tag: 'دكتور',
    theme: 'l',
    padded: true,
    height: 470,
    desc: 'قايمة مواعيد المريض بإجراءات: تأجيل بتفتح اختيار معاد جديد، وإلغاء بيطلب تأكيد، وحالة كل معاد.',
    swap: 'الحالات من <code>st</code>. بدّل التأجيل بنافذة اختيار تاريخ حقيقية من نظامك.',
    html: String.raw`<div class="mx-auto max-w-md"><h3 class="text-lg font-medium">مواعيدي</h3><ul data-list class="mt-4 space-y-3"></ul></div>`,
    js: String.raw`let ap=[{d:'د. منى الشريف',s:'جلدية',t:'الخميس · ٦:٠٠ م',st:'مؤكد'},{d:'د. هشام فتحي',s:'عظام',t:'الأحد القادم · ١١:٠٠ ص',st:'مؤكد'},{d:'د. ليلى سمير',s:'أسنان',t:'٢٠ ديسمبر · ١:٣٠ م',st:'بانتظار التأكيد'}];
let ask=-1;
const draw=()=>{$('[data-list]').innerHTML=ap.map((a,i)=>'<li class="rounded-card border border-ln p-4"><div class="flex items-start justify-between"><div><p class="font-medium">'+a.d+'</p><p class="text-xs text-mu">'+a.s+'</p></div><span class="rounded-btn border border-ln px-3 py-0.5 text-xs '+(a.st==='مؤكد'?'text-ac':'text-mu')+'">'+a.st+'</span></div><p class="mt-2 text-sm text-mu">'+a.t+'</p>'+(ask===i?'<div class="mt-3 flex items-center justify-between rounded-card bg-sk px-3 py-2 text-xs"><span>تلغي المعاد؟</span><span class="flex gap-3"><button data-y="'+i+'" class="text-red-400">أيوه، إلغاء</button><button data-n class="text-mu">لا</button></span></div>':'<div class="mt-3 flex gap-3 text-xs"><button data-r="'+i+'" class="rounded-btn border border-ln px-4 py-1.5">تأجيل</button><button data-c="'+i+'" class="rounded-btn border border-ln px-4 py-1.5 text-mu">إلغاء</button></div>')+'</li>').join('')||'<p class="py-10 text-center text-sm text-mu">مفيش مواعيد قادمة</p>';
$$('[data-c]').forEach(b=>b.onclick=()=>{ask=+b.dataset.c;draw()});
$$('[data-n]').forEach(b=>b.onclick=()=>{ask=-1;draw()});
$$('[data-y]').forEach(b=>b.onclick=()=>{ap.splice(+b.dataset.y,1);ask=-1;draw()});
$$('[data-r]').forEach(b=>b.onclick=()=>{const a=ap[+b.dataset.r];a.t='تم طلب معاد جديد';a.st='بانتظار التأكيد';draw()})};
draw();`,
  },
]
