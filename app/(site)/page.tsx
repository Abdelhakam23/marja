import Link from 'next/link'
import Header from '@/components/Header'
import NavFrame from '@/components/NavFrame'
import HomeIndex from '@/components/HomeIndex'
import Reveal from '@/components/Reveal'
import { categories, getComponents } from '@/data'
import { homeNavs } from '@/data/home-navs'
import { toArabic } from '@/lib/digits'

const navOf = (html: string) => html.match(/<nav[\s\S]*<\/nav>/)?.[0] ?? html

export default function Home() {
  const rows = categories.map((c) => ({
    key: c.key,
    name: c.name,
    num: c.num,
    count: getComponents(c.key).length,
    nav: navOf(homeNavs[c.key][0].html),
  }))

  return (
    <>
      <div className="w">
        <Header />
        <section className="hero">
          <div className="eb">مكتبة كومبوننتس حسب نوع الموقع</div>
          <h1>
            كل موقع
            <br />
            <span>له شكله.</span>
          </h1>
          <div className="row">
            <p className="p">خمس مجالات، وكل مجال بكومبوننتسه الهادية. انسخ اللي محتاجه وكمّل.</p>
            <a className="a" href="#idx">تصفح المجالات</a>
          </div>
        </section>
      </div>

      <section className="idx" id="idx">
        <div className="w">
          <div className="hd">
            <span>المجالات</span>
            <span>٠٥</span>
          </div>
          <HomeIndex rows={rows} />
        </div>
      </section>

      {categories.map((c) => {
        const count = getComponents(c.key).length
        return (
          <Reveal className="ind" id={`s-${c.key}`} key={c.key}>
            <div className="w g">
              <div className="ih">
                <small>{c.num}</small>
                <h2>{c.name}</h2>
                <p>{c.desc}</p>
                <span className="ct">{toArabic(count)} كومبوننت</span>
                <Link className="mo" href={`/${c.key}`}>كل كومبوننتس {c.name} ←</Link>
              </div>
              <div className="frs">
                {homeNavs[c.key].map((n, i) => (
                  <NavFrame key={i} title={`${c.name} · ${toArabic(i + 1)} · ${n.label}`} theme={n.theme} html={n.html} />
                ))}
              </div>
            </div>
          </Reveal>
        )
      })}

      <Reveal className="how" id="how">
        <div className="w">
          <h2>
            ثلاث خطوات،
            <br />
            وخلصت.
          </h2>
          <div className="st">
            <div className="s">
              <small>01</small>
              <h3>اختار المجال</h3>
              <p>متجر، عيادة، عقارات، مطعم أو تعليم.</p>
              <div className="mini"><span className="on">متجر</span><span>عيادة</span><span>مطعم</span></div>
            </div>
            <div className="s">
              <small>02</small>
              <h3>شوف الكومبوننت</h3>
              <p>كل واحد معروض شغال، داكن وفاتح، زي ما هيظهر في موقعك.</p>
              <div className="mini"><span className="on">داكن</span><span>فاتح</span></div>
            </div>
            <div className="s">
              <small>03</small>
              <h3>انسخ الكود</h3>
              <p>ضغطة واحدة وتلزقه في مشروعك.</p>
              <div className="snip"><b>&lt;nav</b> class=&quot;nv&quot;<b>&gt;</b> <u></u></div>
            </div>
          </div>
        </div>
      </Reveal>

      <footer>
        <div className="w">
          <h2>
            ابدأ من
            <br />
            <span>أول مجال.</span>
          </h2>
          <div className="fb">
            <div>مرجع · ٢٠٢٦</div>
            <div className="k">
              <Link href="/#idx">المجالات</Link>
              <Link href="/#how">إزاي بيشتغل</Link>
              <a href="#">تواصل</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
