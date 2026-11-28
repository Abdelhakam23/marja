import type { Component } from './types'

export const restaurant: Component[] = [
  {
    slug: 'rest-nav-order',
    title: 'نافبار بنوع الطلب',
    tag: 'نافبار',
    theme: 'd',
    padded: false,
    height: 330,
    desc: 'ناف بار مركز على الطلب: تبديل توصيل/استلام/حجز بيغيّر رسالة الفرع، وزر السلة بعدّاد بيزيد لما تضيف طبق.',
    swap: 'أنواع الطلب من أزرار <code>data-mode</code>. اربط الرسالة بوقت التوصيل الفعلي من نظامك.',
    html: String.raw`<header class="border-b border-ln">
  <nav class="flex items-center justify-between gap-4 px-6 py-4">
    <a class="font-['Noto_Serif_Arabic'] text-2xl">مَقعد</a>
    <div class="flex rounded-btn border border-ln p-0.5 text-sm"><button data-mode="توصيل" data-on class="rounded-btn px-4 py-1.5 text-mu data-[on]:bg-tx data-[on]:text-bg">توصيل</button><button data-mode="استلام" class="rounded-btn px-4 py-1.5 text-mu data-[on]:bg-tx data-[on]:text-bg">استلام</button><button data-mode="حجز" class="rounded-btn px-4 py-1.5 text-mu data-[on]:bg-tx data-[on]:text-bg">حجز</button></div>
    <button data-cart class="relative whitespace-nowrap rounded-btn border border-ln px-4 py-2 text-sm">السلة <b data-n class="ms-1 font-medium text-ac">٠</b></button>
  </nav>
  <p data-msg class="border-t border-ln px-6 py-2 text-xs text-mu"></p>
</header>
<div class="flex items-center justify-between p-6 text-sm"><div><p class="font-medium">ستيك ريب آي</p><p class="text-mu">٤٩٠ ج</p></div><button data-add class="rounded-btn bg-bt px-5 py-2 text-btt">+ أضف</button></div>`,
    js: String.raw`const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const msg={'توصيل':'التوصيل خلال ٣٥ دقيقة · رسوم ٣٥ ج','استلام':'جاهز للاستلام بعد ١٥ دقيقة من فرع الزمالك','حجز':'احجز طاولتك، آخر حجز ١١ بالليل'};let n=0;
const set=m=>{$('[data-msg]').textContent=msg[m];$('[data-add]').style.display=m==='حجز'?'none':''};
$$('[data-mode]').forEach(b=>b.onclick=()=>{$$('[data-mode]').forEach(x=>x.toggleAttribute('data-on',x===b));set(b.dataset.mode)});
$('[data-add]').onclick=()=>{n++;$('[data-n]').textContent=ar(n)};set('توصيل');`,
  },
  {
    slug: 'rest-nav-float',
    title: 'نافبار عايم بيصغر',
    tag: 'نافبار',
    theme: 'l',
    padded: false,
    height: 360,
    desc: 'ناف بار عايم على شكل كبسولة بيصغر ويتحول لشفاف مع السكرول، بيرجع كبير لما ترجع فوق. جرّب السكرول في المعاينة.',
    swap: 'نقطة التحول من شرط <code>scrollTop &gt; 20</code>. غيّر الحجم من كلاسات <code>py-</code> و<code>max-w-</code>.',
    html: String.raw`<div data-scroll class="relative h-[340px] overflow-auto">
  <div class="sticky top-0 z-10 flex justify-center px-4 pt-4"><nav data-nav class="flex w-full max-w-3xl items-center justify-between gap-4 rounded-btn border border-ln bg-bg/90 px-6 py-4 shadow-sm backdrop-blur transition-all duration-300 data-[small]:max-w-md data-[small]:py-2">
    <a class="font-['Noto_Serif_Arabic'] text-xl">مَقعد</a>
    <ul class="hidden sm:flex gap-5 text-sm text-mu data-[small]:hidden"><li>المنيو</li><li>الفروع</li><li>الحجز</li></ul>
    <a class="rounded-btn bg-bt px-5 py-1.5 text-sm text-btt">احجز</a></nav></div>
  <div class="space-y-6 p-8"><div class="h-40 rounded-card bg-sk"></div><div class="h-40 rounded-card bg-sk"></div><div class="h-40 rounded-card bg-sk"></div></div>
</div>`,
    js: String.raw`const s=$('[data-scroll]'),n=$('[data-nav]');s.onscroll=()=>{const small=s.scrollTop>20;n.toggleAttribute('data-small',small);$$('[data-nav] ul').forEach(u=>u.classList.toggle('sm:flex',!small))};`,
  },
  {
    slug: 'rest-menu',
    title: 'المنيو بتابات الأقسام',
    tag: 'منيو',
    theme: 'd',
    padded: true,
    height: 600,
    desc: 'منيو بتابات أقسام بتفلتر الأطباق، وكل طبق ليه زرار إضافة وعدّاد كمية، وشريط طلب سفلي بالإجمالي.',
    swap: 'الأطباق من <code>dishes</code> لكل قسم <code>cat</code>. الإجمالي يتحسب من <code>qty × price</code>.',
    html: String.raw`<div class="mx-auto max-w-lg">
  <div data-tabs class="flex gap-2 overflow-x-auto pb-1 text-sm"></div>
  <ul data-list class="mt-3 divide-y divide-[var(--ln)]"></ul>
  <div data-bar class="mt-4 flex items-center justify-between rounded-card border border-ln bg-sk p-4 text-sm"><span data-sum class="text-mu"></span><button class="rounded-btn bg-bt px-5 py-2 text-btt">راجع الطلب</button></div>
</div>`,
    js: String.raw`const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const cats=['مقبلات','أطباق رئيسية','حلويات','مشروبات'];
const dishes=[{n:'حمص بالطحينة',c:0,p:90},{n:'سلطة موسمية',c:0,p:120},{n:'ستيك ريب آي',c:1,p:490},{n:'باستا ترافل',c:1,p:310},{n:'سمك مشوي',c:1,p:380},{n:'كنافة بالقشطة',c:2,p:140},{n:'تشيز كيك',c:2,p:160},{n:'ليمون بالنعناع',c:3,p:60},{n:'قهوة تركي',c:3,p:50}].map(d=>Object.assign(d,{q:0}));
let c=1;
const draw=()=>{$('[data-tabs]').innerHTML=cats.map((k,i)=>'<button data-c="'+i+'" '+(i===c?'data-on':'')+' class="shrink-0 rounded-btn border border-ln px-4 py-1.5 text-mu data-[on]:border-ac data-[on]:text-ac">'+k+'</button>').join('');
$('[data-list]').innerHTML=dishes.map((d,i)=>d.c!==c?'':'<li class="flex items-center justify-between gap-3 py-3.5 text-sm"><div><p>'+d.n+'</p><p class="mt-0.5 text-mu">'+ar(d.p)+' ج</p></div>'+(d.q?'<div class="flex items-center gap-3 rounded-btn border border-ln px-2 py-1"><button data-m="'+i+'" class="px-1.5">−</button><b class="font-medium">'+ar(d.q)+'</b><button data-p="'+i+'" class="px-1.5">+</button></div>':'<button data-p="'+i+'" class="rounded-btn border border-ln px-4 py-1.5">أضف</button>')+'</li>').join('');
const n=dishes.reduce((a,d)=>a+d.q,0),t=dishes.reduce((a,d)=>a+d.q*d.p,0);
$('[data-sum]').textContent=n?ar(n)+' أطباق · '+ar(t)+' ج':'لسه ماضفتش حاجة';
$$('[data-c]').forEach(b=>b.onclick=()=>{c=+b.dataset.c;draw()});
$$('[data-p]').forEach(b=>b.onclick=()=>{dishes[b.dataset.p].q++;draw()});
$$('[data-m]').forEach(b=>b.onclick=()=>{dishes[b.dataset.m].q--;draw()})};draw();`,
  },
  {
    slug: 'rest-reserve',
    title: 'حجز طاولة بخطوات',
    tag: 'حجز',
    theme: 'l',
    padded: true,
    height: 560,
    desc: 'حجز طاولة على أربع خطوات: التاريخ، الوقت، عدد الأفراد، ثم بياناتك وتأكيد. فيه رجوع، وملخص يتحدث، وحالة نجاح.',
    swap: 'الأوقات المتاحة من <code>times</code>. في الخطوة الأخيرة اربط الإرسال بنظام الحجز عندك.',
    html: String.raw`<div class="mx-auto max-w-md">
  <div class="flex items-center justify-between text-xs text-mu"><span data-st>الخطوة ١ من ٤</span><span data-sum></span></div>
  <div class="mt-2 h-1 overflow-hidden rounded-full bg-sk"><div data-bar class="h-full rounded-full bg-ac transition-all"></div></div>
  <div data-body class="mt-6 min-h-[230px]"></div>
  <div class="mt-4 flex gap-3"><button data-back class="rounded-btn border border-ln px-6 py-2.5 text-sm">رجوع</button><button data-next class="flex-1 rounded-btn bg-bt py-2.5 text-sm text-btt disabled:opacity-40">التالي</button></div>
</div>`,
    js: String.raw`const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const days=['الخميس','الجمعة','السبت','الأحد','الاثنين'],times=['٧:٠٠ م','٨:٠٠ م','٩:٠٠ م','١٠:٠٠ م'],g=[1,2,3,4,5,6];
let i=0,v={d:null,t:null,g:2,n:''};
const ok=()=>[v.d!==null,v.t!==null,true,v.n.trim().length>1][i];
const draw=()=>{$('[data-st]').textContent=i<4?'الخطوة '+ar(i+1)+' من ٤':'تم';$('[data-bar]').style.width=(i+1)*25+'%';
$('[data-sum]').textContent=[v.d!==null?days[v.d]:'',v.t||'',i>1?ar(v.g)+' أفراد':''].filter(Boolean).join(' · ');
const b=$('[data-body]');
if(i===0)b.innerHTML='<p class="mb-3 text-sm">اختار اليوم</p><div class="grid grid-cols-3 gap-2 text-sm">'+days.map((d,k)=>'<button data-d="'+k+'" '+(v.d===k?'data-on':'')+' class="rounded-card border border-ln py-3 data-[on]:border-ac data-[on]:text-ac">'+d+'</button>').join('')+'</div>';
if(i===1)b.innerHTML='<p class="mb-3 text-sm">اختار الوقت</p><div class="grid grid-cols-2 gap-2 text-sm">'+times.map(t=>'<button data-t="'+t+'" '+(v.t===t?'data-on':'')+' class="rounded-card border border-ln py-3 data-[on]:border-ac data-[on]:text-ac">'+t+'</button>').join('')+'</div>';
if(i===2)b.innerHTML='<p class="mb-3 text-sm">عدد الأفراد</p><div class="grid grid-cols-6 gap-2 text-sm">'+g.map(n=>'<button data-g="'+n+'" '+(v.g===n?'data-on':'')+' class="aspect-square rounded-full border border-ln data-[on]:border-ac data-[on]:bg-ac data-[on]:text-btt">'+ar(n)+'</button>').join('')+'</div>';
if(i===3)b.innerHTML='<p class="mb-3 text-sm">اسمك على الحجز</p><input data-nm value="'+v.n+'" class="w-full rounded-card border border-ln bg-sk px-4 py-3 text-sm outline-none placeholder:text-mu focus:border-ac" placeholder="الاسم" />';
if(i===4)b.innerHTML='<div class="grid min-h-[230px] place-items-center text-center"><div><p class="text-4xl text-ac">✓</p><p class="mt-2 font-medium">اتحجزت طاولتك يا '+v.n+'</p><p class="mt-1 text-sm text-mu">'+days[v.d]+' · '+v.t+' · '+ar(v.g)+' أفراد</p></div></div>';
$('[data-back]').style.visibility=i>0&&i<4?'visible':'hidden';$('[data-next]').textContent=i===3?'أكّد الحجز':i===4?'حجز جديد':'التالي';$('[data-next]').disabled=i<4&&!ok();
$$('[data-d]').forEach(x=>x.onclick=()=>{v.d=+x.dataset.d;draw()});$$('[data-t]').forEach(x=>x.onclick=()=>{v.t=x.dataset.t;draw()});$$('[data-g]').forEach(x=>x.onclick=()=>{v.g=+x.dataset.g;draw()});
const nm=$('[data-nm]');if(nm)nm.oninput=()=>{v.n=nm.value;$('[data-next]').disabled=!ok()}};
$('[data-next]').onclick=()=>{if(i===4){i=0;v={d:null,t:null,g:2,n:''}}else i++;draw()};$('[data-back]').onclick=()=>{i--;draw()};draw();`,
  },
  {
    slug: 'rest-hours',
    title: 'ساعات العمل',
    tag: 'معلومات',
    theme: 'd',
    padded: true,
    height: 430,
    desc: 'جدول ساعات العمل بيحدّد اليوم الحالي، وشارة «مفتوح الآن/مقفول» حسب الساعة الفعلية، وبيقولك هيفتح أو هيقفل امتى.',
    swap: 'الساعات من <code>week</code> لكل يوم. فيه دعم لأيام مقفولة بقيمة <code>null</code>.',
    html: String.raw`<div class="mx-auto max-w-sm rounded-card border border-ln p-5">
  <div class="flex items-center justify-between"><h3 class="font-medium">ساعات العمل</h3><span data-badge class="flex items-center gap-2 rounded-btn border border-ln px-3 py-1 text-xs"><i data-dot class="size-2 rounded-full bg-emerald-500 data-[off]:bg-red-400"></i><span data-bt></span></span></div>
  <p data-next class="mt-2 text-xs text-mu"></p>
  <ul data-list class="mt-4 divide-y divide-[var(--ln)] text-sm"></ul>
</div>`,
    js: String.raw`const week=[['الأحد',[12,24]],['الاثنين',[12,24]],['الثلاثاء',[12,24]],['الأربعاء',[12,24]],['الخميس',[12,26]],['الجمعة',[13,26]],['السبت',[13,24]]];
const fmt=h=>{h=h%24;const m=h>=12?'م':'ص';const x=h%12||12;return String(x).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])+' '+m};
const now=new Date(),d=now.getDay(),h=now.getHours()+now.getMinutes()/60;
const [o,c]=week[d][1];const open=h>=o&&h<c;
$('[data-dot]').toggleAttribute('data-off',!open);$('[data-bt]').textContent=open?'مفتوح الآن':'مقفول الآن';
$('[data-next]').textContent=open?'بنقفل الساعة '+fmt(c):'بنفتح الساعة '+fmt(o);
$('[data-list]').innerHTML=week.map((w,i)=>'<li class="flex justify-between py-2.5 '+(i===d?'font-medium text-ac':'text-mu')+'"><span>'+w[0]+(i===d?' · النهاردة':'')+'</span><span>'+fmt(w[1][0])+' - '+fmt(w[1][1])+'</span></li>').join('');`,
  },
  {
    slug: 'rest-dish',
    title: 'تفاصيل الطبق بالإضافات',
    tag: 'منيو',
    theme: 'l',
    padded: true,
    height: 560,
    desc: 'صفحة طبق: اختيار حجم (اختيار واحد) وإضافات (اختيارات متعددة) وكمية، والسعر بيتحدّث لحظيًا قبل الإضافة للطلب.',
    swap: 'الأحجام والإضافات من <code>sizes</code> و<code>extras</code> بسعر لكل واحد.',
    html: String.raw`<div class="mx-auto max-w-sm">
  <div class="aspect-[16/9] rounded-card" style="background:radial-gradient(circle at 65% 35%,#d8a56a,transparent 65%),#3b2a1a"></div>
  <h3 class="mt-4 text-xl font-medium">برجر مقعد</h3><p class="text-sm text-mu">لحم أنجوس، جبنة شيدر، صوص خاص</p>
  <p class="mt-4 text-xs text-mu">الحجم (اختار واحد)</p><div data-sizes class="mt-2 grid grid-cols-3 gap-2 text-sm"></div>
  <p class="mt-4 text-xs text-mu">إضافات</p><div data-extras class="mt-2 space-y-2 text-sm"></div>
  <div class="mt-5 flex items-center gap-3"><div class="flex items-center rounded-btn border border-ln"><button data-m class="px-4 py-2 text-mu">−</button><b data-q class="w-5 text-center font-medium">١</b><button data-p class="px-4 py-2 text-mu">+</button></div><button data-add class="flex-1 rounded-btn bg-bt py-2.5 text-sm text-btt"></button></div>
</div>`,
    js: String.raw`const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const sizes=[['صغير',0],['وسط',40],['كبير',80]],base=210,extras=[['جبنة زيادة',20],['بيض',15],['بيكون',35]];
let s=1,e=new Set(),q=1;
const draw=()=>{$('[data-sizes]').innerHTML=sizes.map((x,i)=>'<button data-s="'+i+'" '+(i===s?'data-on':'')+' class="rounded-card border border-ln py-2.5 data-[on]:border-ac data-[on]:text-ac">'+x[0]+'</button>').join('');
$('[data-extras]').innerHTML=extras.map((x,i)=>'<button data-e="'+i+'" '+(e.has(i)?'data-on':'')+' class="flex w-full items-center justify-between rounded-card border border-ln px-4 py-2.5 data-[on]:border-ac"><span>'+x[0]+'</span><span class="text-mu">+'+ar(x[1])+' ج</span></button>').join('');
const t=(base+sizes[s][1]+[...e].reduce((a,i)=>a+extras[i][1],0))*q;
$('[data-q]').textContent=ar(q);$('[data-add]').textContent='أضف للطلب · '+ar(t)+' ج';
$$('[data-s]').forEach(b=>b.onclick=()=>{s=+b.dataset.s;draw()});$$('[data-e]').forEach(b=>b.onclick=()=>{const i=+b.dataset.e;e.has(i)?e.delete(i):e.add(i);draw()})};
$('[data-p]').onclick=()=>{q=Math.min(9,q+1);draw()};$('[data-m]').onclick=()=>{q=Math.max(1,q-1);draw()};draw();`,
  },
  {
    slug: 'rest-specials',
    title: 'عرض أطباق الشيف',
    tag: 'معلومات',
    theme: 'd',
    padded: true,
    height: 460,
    desc: 'كاروسيل لأطباق الشيف المميزة: أسهم ونقاط تنقّل، وتبديل تلقائي بيقف لما تحط الماوس، ويدعم السحب.',
    swap: 'الشرايح من <code>slides</code>. غيّر مدة التبديل من <code>setInterval</code>.',
    html: String.raw`<div class="mx-auto max-w-lg" data-wrap>
  <div class="overflow-hidden rounded-card border border-ln"><div data-track class="flex transition-transform duration-500" dir="ltr"></div></div>
  <div class="mt-4 flex items-center justify-between"><div data-dots class="flex gap-2"></div><div class="flex gap-2 text-sm"><button data-prev class="grid size-9 place-items-center rounded-full border border-ln">→</button><button data-next class="grid size-9 place-items-center rounded-full border border-ln">←</button></div></div>
</div>`,
    js: String.raw`const slides=[['طبق الشيف','سمك دنيس بصوص الزبدة والليمون','٤٢٠ ج','#6aa6c7'],['موسمي','ريزوتو الفطر والترافل','٣٨٠ ج','#c79a6a'],['الأكتر طلبًا','ستيك ريب آي ٣٥٠ جم','٤٩٠ ج','#c76a7a'],['حلو الشيف','سوفليه الشوكولاتة الدافي','١٦٠ ج','#8a6ac7']];
let i=0,hov=false;
$('[data-track]').innerHTML=slides.map(s=>'<div dir="rtl" class="w-full shrink-0"><div class="aspect-[16/9]" style="background:radial-gradient(circle at 70% 30%,'+s[3]+',transparent 70%),#1d2230"></div><div class="p-5"><p class="text-xs text-ac">'+s[0]+'</p><p class="mt-1 text-lg">'+s[1]+'</p><p class="mt-1 text-mu">'+s[2]+'</p></div></div>').join('');
const go=n=>{i=(n+slides.length)%slides.length;$('[data-track]').style.transform='translateX(-'+i*100+'%)';$('[data-dots]').innerHTML=slides.map((s,k)=>'<button data-d="'+k+'" class="h-1.5 rounded-full transition-all '+(k===i?'w-6 bg-ac':'w-1.5 bg-sk')+'"></button>').join('');$$('[data-d]').forEach(b=>b.onclick=()=>go(+b.dataset.d))};
$('[data-next]').onclick=()=>go(i+1);$('[data-prev]').onclick=()=>go(i-1);
const w=$('[data-wrap]');w.onmouseenter=()=>hov=true;w.onmouseleave=()=>hov=false;setInterval(()=>{if(!hov)go(i+1)},4000);go(0);`,
  },
  {
    slug: 'rest-branches',
    title: 'اختيار الفرع',
    tag: 'معلومات',
    theme: 'l',
    padded: true,
    height: 480,
    desc: 'قايمة الفروع بتابات: العنوان والحالة الحية (مفتوح/مقفول) ورقم الفرع وزرار اتجاهات، مع خريطة مبسطة.',
    swap: 'الفروع من <code>branches</code>. اربط زر الاتجاهات برابط خرائط حقيقي.',
    html: String.raw`<div class="mx-auto grid max-w-2xl gap-4 sm:grid-cols-[200px_1fr]">
  <div data-tabs class="flex gap-2 sm:flex-col"></div>
  <div class="rounded-card border border-ln p-4"><div class="relative h-32 overflow-hidden rounded-xl bg-sk"><div class="absolute inset-0 opacity-60" style="background-image:linear-gradient(var(--ln) 1px,transparent 1px),linear-gradient(90deg,var(--ln) 1px,transparent 1px);background-size:26px 26px"></div><span data-pin class="absolute grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ac text-btt transition-all duration-500">●</span></div>
    <h3 data-name class="mt-4 font-medium"></h3><p data-addr class="mt-1 text-sm text-mu"></p><p data-hrs class="mt-2 text-sm"></p>
    <div class="mt-4 grid grid-cols-2 gap-2 text-sm"><button data-tel class="rounded-btn border border-ln py-2"></button><button data-dir class="rounded-btn bg-bt py-2 text-btt">اتجاهات</button></div></div>
</div>`,
    js: String.raw`const b=[{n:'الزمالك',a:'٢٢ شارع ٢٦ يوليو، الزمالك',h:'١٢ ظ - ١٢ ص',t:'٠١٠٠ ١١١ ٢٢٢٢',x:30,y:40,o:true},{n:'التجمع الخامس',a:'مول داون تاون، الدور الأرضي',h:'١ ظ - ١ ص',t:'٠١٠٠ ٣٣٣ ٤٤٤٤',x:70,y:30,o:true},{n:'الشيخ زايد',a:'بيفرلي هيلز، بلازا ٢',h:'٢ ظ - ١٢ ص',t:'٠١٠٠ ٥٥٥ ٦٦٦٦',x:45,y:75,o:false}];
let i=0;
const draw=()=>{const f=b[i];$('[data-tabs]').innerHTML=b.map((x,k)=>'<button data-k="'+k+'" '+(k===i?'data-on':'')+' class="flex flex-1 items-center justify-between gap-2 rounded-card border border-ln px-4 py-3 text-start text-sm data-[on]:border-ac"><span>'+x.n+'</span><i class="size-2 rounded-full '+(x.o?'bg-emerald-500':'bg-red-400')+'"></i></button>').join('');
$('[data-name]').textContent='فرع '+f.n;$('[data-addr]').textContent=f.a;$('[data-hrs]').textContent=(f.o?'مفتوح الآن · ':'مقفول دلوقتي · ')+f.h;$('[data-tel]').textContent=f.t;
const p=$('[data-pin]');p.style.left=f.x+'%';p.style.top=f.y+'%';
$$('[data-k]').forEach(x=>x.onclick=()=>{i=+x.dataset.k;draw()})};draw();`,
  },
]
