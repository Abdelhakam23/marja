import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CategoryGrid from '@/components/CategoryGrid'
import { categories, getCategory, getComponents } from '@/data'
import { toArabic } from '@/lib/digits'

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.key }))
}

export function generateMetadata({ params }: { params: { category: string } }) {
  const cat = getCategory(params.category)
  return { title: cat ? `${cat.name} · مرجع` : 'مرجع' }
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const cat = getCategory(params.category)
  if (!cat) notFound()
  const list = getComponents(cat.key)

  return (
    <>
      <div className="w">
        <Header />
        <div className="crumb">
          <Link href="/">مرجع</Link>
          <span>/</span>
          <Link href="/#idx">المجالات</Link>
          <span>/</span>
          <span>{cat.name}</span>
        </div>
        <div className="ph">
          <div>
            <div className="eb">{toArabic(cat.num)} · مجال · {toArabic(list.length)} كومبوننت</div>
            <h1>{cat.name}</h1>
          </div>
          <p>{cat.desc}</p>
        </div>
        <CategoryGrid
          category={cat.key}
          items={list.map(({ slug, title, tag, theme }) => ({ slug, title, tag, theme }))}
        />
      </div>
      <Footer />
    </>
  )
}
