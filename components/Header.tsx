import Link from 'next/link'

export default function Header() {
  return (
    <div className="top">
      <Link className="l" href="/">مرجع</Link>
      <div className="k">
        <Link href="/#idx">المجالات</Link>
        <Link href="/store">الكومبوننتس</Link>
        <Link href="/#how">إزاي بيشتغل</Link>
      </div>
    </div>
  )
}
