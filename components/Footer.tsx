import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ padding: '70px 0 40px' }}>
      <div className="w">
        <div className="fb" style={{ marginTop: 0, borderTop: 0, paddingTop: 0 }}>
          <div>مرجع · ٢٠٢٦</div>
          <div className="k">
            <Link href="/#idx">المجالات</Link>
            <Link href="/#how">إزاي بيشتغل</Link>
            <a href="#">تواصل</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
