export function customizeGuide(swap: string) {
  return [
    ['الألوان', 'غيّر <code>--ac</code> للون التمييز و<code>--bt</code> للزرار و<code>--bg</code> للخلفية على الغلاف الخارجي. أو بدّل أسماء الألوان (<code>text-ac</code>، <code>bg-sk</code>) بأي لون Tailwind.'],
    ['المقاسات', 'غيّر حجم الخط بكلاسات زي <code>text-sm</code> و<code>text-2xl</code>، والعروض بـ <code>w-[330px]</code> و<code>max-w-3xl</code>. حجم الصفحة كلها بيتغير من حجم الخط الأساسي.'],
    ['المسافات', 'التنفيس من <code>p-6</code> و<code>px-8</code>، والفراغ بين العناصر من <code>gap-4</code> و<code>space-y-3</code>. الزوايا من <code>--r</code> للزراير و<code>--rc</code> للكروت.'],
    ['تبديل الأجزاء', swap],
  ]
}

export const specRows = [
  ['الخط', 'IBM Plex Sans Arabic'],
  ['الاتجاه', 'RTL'],
  ['المقاسات', 'ديسكتوب / موبايل'],
  ['الاعتمادات', 'Tailwind v3'],
  ['الصيغ', 'HTML · React · CSS'],
]

export const accents = ['#9dbbf0', '#7fd1b9', '#b79cf2', '#6cc3ee', '#b5d96b']
