import type { Category, Component } from './types'
import { store } from './store'
import { clinic } from './clinic'
import { realEstate } from './realEstate'
import { restaurant } from './restaurant'
import { education } from './education'

export const categories: Category[] = [
  { key: 'store', name: 'متجر', num: '01', desc: 'نافبار بسلة، بحث وعروض. اللي بيحتاجه أي متجر في أول ثانية.' },
  { key: 'clinic', name: 'عيادة', num: '02', desc: 'حجز واضح ورقم قريب. الهدوء هنا جزء من الثقة.' },
  { key: 'realestate', name: 'عقارات', num: '03', desc: 'بحث بالمنطقة، تبويبات بيع وإيجار، وزر لإضافة عقار.' },
  { key: 'restaurant', name: 'مطعم', num: '04', desc: 'منيو وحجز وساعات العمل، من غير زحمة.' },
  { key: 'education', name: 'تعليم', num: '05', desc: 'كورسات ومسارات وتقدّم الطالب في مكان واحد.' },
]

const byCategory: Record<string, Component[]> = {
  store,
  clinic,
  realestate: realEstate,
  restaurant,
  education,
}

export function getCategory(key: string) {
  return categories.find((c) => c.key === key)
}

export function getComponents(key: string): Component[] {
  return byCategory[key] ?? []
}

export function findComponent(slug: string) {
  for (const cat of categories) {
    const list = getComponents(cat.key)
    const i = list.findIndex((c) => c.slug === slug)
    if (i >= 0) return { category: cat, component: list[i], next: list[(i + 1) % list.length], list }
  }
  return null
}
