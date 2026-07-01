import { experiences, profile } from '../content/portfolio'

export default function About() {
  return (
    <>
      <section className="section about cinematic-about container" data-motion-section id="about">
        <div className="section-kicker">01 / ABOUT</div>
        <div className="about-grid">
          <div className="portrait-wrap" data-motion-image>
            <img src="/images/profile-life.jpg" alt="王晓聪生活照" loading="lazy" decoding="async" />
            <span className="portrait-caption">SINGAPORE · 2025</span>
          </div>
          <div className="about-copy" data-motion-item>
            <div className="formal-id formal-id-large">
              <img src="/images/profile-formal.jpg" alt="王晓聪证件照" loading="lazy" decoding="async" />
              <div>
                <strong>王晓聪</strong>
                <span>WANG XIAOCONG</span>
              </div>
            </div>
            <p className="lead" data-motion-title>
              我相信好的技术工作，不只在于找到答案，
              <em>更在于让答案被理解，并被真正采用。</em>
            </p>
            <p>{profile.statement}</p>
            <dl className="profile-facts">
              <div>
                <dt>当前身份</dt>
                <dd>南开大学硕士研究生</dd>
              </div>
              <div>
                <dt>关注方向</dt>
                <dd>半导体 / ToB / 产品</dd>
              </div>
              <div>
                <dt>求职目的地</dt>
                <dd>{profile.location}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section experience cinematic-education container" data-motion-section id="experience">
        <div className="section-heading">
          <div className="section-kicker">02 / EDUCATION</div>
          <h2 data-motion-title>学习路径，构成理解技术的底层坐标</h2>
        </div>
        <div className="timeline">
          {experiences.map((item) => (
            <article data-motion-item key={item.period + item.title}>
              <time>{item.period}</time>
              <div>
                <h3>{item.title}</h3>
                <p className="timeline-subtitle">{item.subtitle}</p>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
