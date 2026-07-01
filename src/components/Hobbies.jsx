const hobbies = [
  {
    code: 'FITNESS',
    title: '健身',
    metric: '长期训练',
    text: '用可持续的训练节奏管理精力，保持稳定输出和抗压状态。',
  },
  {
    code: 'BASKETBALL',
    title: '篮球',
    metric: '团队协作',
    text: '在对抗和配合中判断节奏、承担角色，把个人能力放进团队目标里。',
  },
]

export default function Hobbies() {
  return (
    <section className="section hobbies cinematic-hobbies container" data-motion-section id="hobbies">
      <div className="section-kicker">05 / OUTSIDE WORK</div>
      <div className="hobbies-layout">
        <div className="hobbies-heading">
          <h2 data-motion-title>在持续训练中，保持能量与协作感</h2>
          <p>
            工作之外，我把健身和篮球当作长期训练系统：一个负责稳定体能和意志，
            一个训练协作、判断和现场反应。
          </p>
        </div>
        <div className="hobby-visual" data-motion-image aria-hidden="true">
          <img src="/images/hobbies/athletic-training.jpg" alt="" loading="lazy" decoding="async" />
        </div>
        <div className="hobby-grid">
          {hobbies.map((item) => (
            <article className="hobby-card" data-motion-item key={item.code}>
              <span>{item.code}</span>
              <h3>{item.title}</h3>
              <strong>{item.metric}</strong>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
