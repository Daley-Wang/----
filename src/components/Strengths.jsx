import { strengths } from '../content/portfolio'

export default function Strengths() {
  return (
    <section className="section strengths cinematic-strengths container" data-motion-section id="strengths">
      <img
        className="section-backdrop strengths-backdrop"
        src="/images/hero-semiconductor-landscape-optimized.jpg"
        alt=""
        loading="lazy"
        decoding="async"
        aria-hidden="true"
      />
      <div className="section-heading">
        <div className="section-kicker">04 / STRENGTHS</div>
        <h2 data-motion-title>理性做事，真诚与人协作</h2>
      </div>
      <div className="strength-grid">
        {strengths.map((item) => (
          <article data-motion-item key={item.number}>
            <span>{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
