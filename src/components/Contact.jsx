import { profile } from '../content/portfolio'

export default function Contact() {
  const mailLink = `mailto:${profile.email}?subject=${encodeURIComponent('校招机会沟通｜王晓聪个人作品集')}`

  return (
    <footer className="contact cinematic-contact" data-motion-section id="contact">
      <img
        className="section-backdrop contact-backdrop"
        src="/images/hero-semiconductor-landscape-optimized.jpg"
        alt=""
        loading="lazy"
        decoding="async"
        aria-hidden="true"
      />
      <div className="contact-orb" aria-hidden="true" />
      <div className="container contact-inner">
        <div className="section-kicker">06 / CONTACT</div>
        <p>如果你正在寻找一个既能理解技术，也愿意把事情推向结果的人</p>
        <h2 data-motion-title>我们聊聊</h2>
        <div className="contact-actions" data-motion-item>
          <a href={mailLink}>发送邮件</a>
          <a href="/resume/wang-xiaocong-resume.pdf" download>下载简历</a>
        </div>
        <div className="contact-meta">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`tel:${profile.phone}`}>{profile.phone}</a>
          <span>© 2026 WANG XIAOCONG</span>
        </div>
      </div>
    </footer>
  )
}
