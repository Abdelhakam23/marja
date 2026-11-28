export const homeNavs: Record<string, { label: string; theme: 'd' | 'l'; html: string }[]> = {
  store: [
    { label: 'داكن', theme: 'd', html: String.raw`<nav class="nv"><a class="lg">nodal.</a><div class="ls"><a>الرئيسية</a><a>المنتجات</a><a>العروض</a><a>المدونة</a></div><div class="rt"><svg class="ic" viewBox="0 0 20 20"><circle cx="9" cy="9" r="5.5"/><path d="M13.5 13.5 17 17"/></svg><a class="pill">السلة · ٣</a><span class="bg"><i></i><i></i></span></div></nav>` },
    { label: 'فاتح', theme: 'l', html: String.raw`<div class="an">شحن مجاني على الطلبات فوق ٥٠٠ جنيه</div><nav class="nv c3"><div class="ls"><a>رجالي</a><a>حريمي</a><a>أطفال</a></div><a class="lg ctr">NODAL</a><div class="rt"><a>حسابي</a><a class="pill">السلة ٣</a><span class="bg"><i></i><i></i></span></div></nav>` },
  ],
  clinic: [
    { label: 'داكن', theme: 'd', html: String.raw`<nav class="nv"><a class="lg">سكينة</a><div class="ls"><a>التخصصات</a><a>الأطباء</a><a>المواعيد</a><a>الأسعار</a></div><div class="rt"><a class="tel">١٩٠٠٠</a><a class="pill">احجز كشف</a><span class="bg"><i></i><i></i></span></div></nav>` },
    { label: 'فاتح', theme: 'l', html: String.raw`<nav class="nv fl"><a class="lg">سكينة</a><div class="ls"><a>التخصصات</a><a>الأطباء</a><a>عن العيادة</a></div><div class="rt"><span class="dot">طوارئ ٢٤ ساعة</span><a class="pill">احجز</a><span class="bg"><i></i><i></i></span></div></nav>` },
  ],
  realestate: [
    { label: 'داكن', theme: 'd', html: String.raw`<nav class="nv"><a class="lg">مفتاح</a><div class="seg"><a class="on">للبيع</a><a>للإيجار</a><a>مشروعات</a></div><div class="rt"><a class="ghost">دخول</a><a class="pill">أضف عقارك</a><span class="bg"><i></i><i></i></span></div></nav>` },
    { label: 'فاتح', theme: 'l', html: String.raw`<nav class="nv"><a class="lg">مفتاح</a><div class="sf"><svg class="ic" viewBox="0 0 20 20"><circle cx="9" cy="9" r="5.5"/><path d="M13.5 13.5 17 17"/></svg><span>ابحث بالمنطقة أو الكمبوند</span><em>فلاتر</em></div><div class="rt"><a class="ghost">المفضلة</a><a class="pill">دخول</a><span class="bg"><i></i><i></i></span></div></nav>` },
  ],
  restaurant: [
    { label: 'داكن', theme: 'd', html: String.raw`<nav class="nv c3"><div class="ls"><a>المنيو</a><a>عنّا</a></div><a class="lg ctr serif">مَقعد</a><div class="rt"><a class="ghost">٠١٠٠ ٢٣٤ ٥٦٧٨</a><a class="pill out">احجز طاولة</a><span class="bg"><i></i><i></i></span></div></nav>` },
    { label: 'فاتح', theme: 'l', html: String.raw`<nav class="nv"><a class="lg">مَقعد</a><div class="ls"><a>المنيو</a><a>الفروع</a><a>الحجز</a></div><div class="rt"><span class="dot">مفتوح لحد ١٢ بالليل</span><a class="pill">اطلب دلوقتي</a><span class="bg"><i></i><i></i></span></div></nav>` },
  ],
  education: [
    { label: 'داكن', theme: 'd', html: String.raw`<nav class="nv"><a class="lg">دَرب</a><div class="ls"><a>الكورسات</a><a>المسارات</a><a>المدرّسين</a></div><div class="rt"><span class="chip">٣ كورسات شغالة</span><a class="pill">دخول</a><span class="bg"><i></i><i></i></span></div></nav>` },
    { label: 'فاتح', theme: 'l', html: String.raw`<nav class="nv"><a class="lg">دَرب</a><div class="sf sm"><svg class="ic" viewBox="0 0 20 20"><circle cx="9" cy="9" r="5.5"/><path d="M13.5 13.5 17 17"/></svg><span>ابحث عن كورس</span></div><div class="ls"><a>الكورسات</a><a>للمدرّسين</a></div><div class="rt"><a class="pill">ابدأ مجانًا</a><span class="bg"><i></i><i></i></span></div></nav>` },
  ],
}
