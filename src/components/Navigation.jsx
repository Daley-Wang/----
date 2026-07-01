const links = [
  ['自述', '#about'],
  ['教育', '#experience'],
  ['项目', '#projects'],
  ['优势', '#strengths'],
  ['兴趣', '#hobbies'],
]

export default function Navigation() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="返回首页">
        <span>WXC</span>
        <small>PORTFOLIO / 2026</small>
      </a>
      <nav aria-label="主导航">
        {links.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <a className="nav-contact" href="#contact">
        联系我 <span>↗</span>
      </a>
    </header>
  )
}
