import { useState } from 'react'
import { createPortal } from 'react-dom'
import { projects } from '../content/portfolio'
import BorderGlow from './BorderGlow'

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null)

  const closeGallery = () => setActiveProject(null)

  return (
    <section className="section projects cinematic-projects container" data-motion-section id="projects">
      <div className="section-heading projects-heading">
        <div>
          <div className="section-kicker">03 / SELECTED WORK</div>
          <h2 data-motion-title>从洞察，到结果</h2>
        </div>
        <p>四个项目，连接科研、工具、公共价值与商业实践。</p>
      </div>
      <div className="project-list">
        {projects.map((project) => {
          const canOpenGallery = Boolean(project.gallery?.length)

          return (
            <article
              className={`project-card project-${project.tone}${canOpenGallery ? ' project-card-clickable' : ''}`}
              data-testid="project-card"
              data-motion-item
              key={project.index}
            >
              <BorderGlow
                className="project-border-glow"
                testId="project-border-glow"
                edgeSensitivity={42}
                glowColor="39 56 68"
                backgroundColor="transparent"
                borderRadius={0}
                glowRadius={24}
                glowIntensity={0.58}
                coneSpread={22}
                colors={['#d9b77d', '#edf3ef', '#789bad']}
                showFill={false}
              >
                <div className="project-visual" data-motion-image aria-hidden="true">
                  <span className="visual-index">{project.index}</span>
                  <div className="visual-orbit" />
                  <div className="visual-grid" />
                  <div className="metric-pair">
                    <div>
                      <strong>{project.metric}</strong>
                      <span>{project.metricLabel}</span>
                    </div>
                    <div>
                      <strong>{project.secondMetric}</strong>
                      <span>{project.secondLabel}</span>
                    </div>
                  </div>
                </div>
              </BorderGlow>
              <div className="project-copy">
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <ul aria-label={`${project.title}关键词`}>
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                {canOpenGallery && (
                  <button
                    className="project-gallery-trigger"
                    type="button"
                    aria-label={`查看 ${project.title} 项目图片`}
                    onClick={() => setActiveProject(project)}
                  >
                    查看项目图片
                    <span>↗</span>
                  </button>
                )}
              </div>
            </article>
          )
        })}
      </div>

      {activeProject && createPortal(
        <div className="project-modal-backdrop" role="presentation" onClick={closeGallery}>
          <div
            className={`project-modal project-modal-${activeProject.tone}`}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProject.title} 项目图片`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="project-modal-close"
              type="button"
              aria-label="关闭项目图片"
              onClick={closeGallery}
            >
              ×
            </button>
            <div className="section-kicker">PROJECT IMAGE SYSTEM</div>
            <div className="project-modal-head">
              <h3>{activeProject.title}</h3>
            </div>
            <div className="project-modal-grid">
              {activeProject.gallery.map((image) => (
                <figure key={image.src}>
                  <img
                    src={image.src}
                    alt={`${activeProject.title} - ${image.label}`}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>{image.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>,
        document.body,
      )}
    </section>
  )
}
