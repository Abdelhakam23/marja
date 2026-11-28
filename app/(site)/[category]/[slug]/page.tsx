import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ComponentView from '@/components/ComponentView'
import { customizeGuide, specRows } from '@/lib/guide'
import { categories, findComponent, getComponents } from '@/data'
import { toArabic } from '@/lib/digits'

type Props = { params: { category: string; slug: string } }

export function generateStaticParams() {
  return categories.flatMap((cat) => getComponents(cat.key).map((c) => ({ category: cat.key, slug: c.slug })))
}

export function generateMetadata({ params }: Props) {
  const found = findComponent(params.slug)
  return { title: found ? `${found.component.title} · مرجع` : 'مرجع' }
}

export default function ComponentPage({ params }: Props) {
  const found = findComponent(params.slug)
  if (!found || found.category.key !== params.category) notFound()
  const { category, component: c, next } = found

  return (
    <>
      <div className="w">
        <Header />
        <div className="crumb">
          <Link href="/">مرجع</Link>
          <span>/</span>
          <Link href={`/${category.key}`}>{category.name}</Link>
          <span>/</span>
          <span>{c.title}</span>
        </div>
        <div className="cpg">
          <div className="side">
            <div className="eb">{toArabic(category.num)} · {category.name} · {c.tag}</div>
            <h1 style={{ fontSize: 50 }}>{c.title}</h1>
            <p>{c.desc}</p>
            <div className="spec">
              {specRows.map(([k, v]) => (
                <div key={k}>
                  <span>{k}</span>
                  <b style={{ fontWeight: 400 }}>{v}</b>
                </div>
              ))}
            </div>
          </div>
          <div>
            <ComponentView component={c} />
            <div className="gh">إزاي تخصّصه</div>
            <div className="gd">
              {customizeGuide(c.swap).map(([title, text]) => (
                <div key={title}>
                  <b>{title}</b>
                  <p dangerouslySetInnerHTML={{ __html: text }} />
                </div>
              ))}
            </div>
            <div className="pn">
              <Link href={`/${category.key}`}>
                <small>رجوع لـ</small>كل كومبوننتس {category.name}
              </Link>
              <Link href={`/${category.key}/${next.slug}`}>
                <small>التالي</small>
                {next.title} ←
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
