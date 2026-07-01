import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import App from './App'

const HERO_FACE_STOP_TIME = 7.6

describe('portfolio page', () => {
  it('exposes stable hooks for the cinematic motion system', () => {
    const { container } = render(<App />)

    expect(container.querySelector('main')).toHaveAttribute('data-motion-root')
    expect(container.querySelectorAll('[data-motion-section]')).toHaveLength(6)
    expect(container.querySelectorAll('[data-motion-title]').length).toBeGreaterThanOrEqual(6)
    expect(container.querySelectorAll('[data-motion-item]').length).toBeGreaterThanOrEqual(12)
  expect(container.querySelectorAll('[data-motion-image]').length).toBeGreaterThanOrEqual(2)
})

it('exposes the complete hero copy panel to the opening motion system', () => {
  const { container } = render(<App />)

  const panel = container.querySelector('[data-motion-hero-panel]')
  expect(panel).toBeInTheDocument()
  expect(panel).toContainElement(container.querySelector('[data-motion-hero-title]'))
})

it('keeps scroll entrance movement independent from hover transforms', () => {
  const css = readFileSync('src/styles.css', 'utf8')

  expect(css).toContain('translate: 0 var(--motion-y, 0px)')
  expect(css).toContain('scale: var(--motion-scale, 1)')
})

it('defers below-the-fold images and heavy section backgrounds', () => {
  const { container } = render(<App />)

  expect(container.querySelectorAll('img[loading="lazy"]').length).toBeGreaterThanOrEqual(5)
  expect(container.querySelectorAll('img[decoding="async"]').length).toBeGreaterThanOrEqual(5)
  expect(container.querySelectorAll('.section-backdrop[loading="lazy"]')).toHaveLength(2)
})

it('loads the GSAP motion controller after the initial React render', () => {
  const source = readFileSync('src/App.jsx', 'utf8')

  expect(source).toContain("lazy(() => import('./motion/MotionController'))")
  expect(source).not.toContain("import usePortfolioMotion from './motion/usePortfolioMotion'")
})

  it('presents the core positioning and four selected projects', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: '把复杂技术，变成清晰价值' }),
    ).toBeInTheDocument()
    expect(screen.getAllByTestId('project-card')).toHaveLength(4)
  })

  it('uses a cinematic identity and job availability in the hero', () => {
    render(<App />)

    expect(screen.getByText('WANG XIAOCONG——Daley Wang')).toBeInTheDocument()
    expect(screen.getByText('WANG XIAOCONG')).toBeInTheDocument()
    expect(screen.getByText('PORTFOLIO · 2026')).toBeInTheDocument()
    expect(screen.getByText('AVAILABLE FOR OPPORTUNITIES')).toBeInTheDocument()
  })

  it('provides direct recruiting contact and resume links', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: '发送邮件' }).getAttribute('href')).toContain(
      'mailto:xc_wang0623@163.com',
    )
    expect(screen.getByRole('link', { name: '下载简历' })).toHaveAttribute(
      'href',
      '/resume/wang-xiaocong-resume.pdf',
    )
    expect(existsSync('public/resume/wang-xiaocong-resume.pdf')).toBe(true)
  })

  it('states the nationwide job search with a southeast coast preference', () => {
    render(<App />)

    expect(screen.getByText('求职目的地')).toBeInTheDocument()
    expect(screen.getAllByText('全国机会 · 优先东南沿海')).toHaveLength(2)
  })

  it('keeps the education section focused on academic history', () => {
    render(<App />)

    expect(screen.getByText('02 / EDUCATION')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: '学习路径，构成理解技术的底层坐标' }),
    ).toBeInTheDocument()
    expect(screen.queryByText('校园领导与销售实践')).not.toBeInTheDocument()
  })

  it('presents student leadership as an organization operations project', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: '学生工作与组织运营' })).toBeInTheDocument()
    expect(screen.getByText('3 个项目')).toBeInTheDocument()
    expect(screen.getByText('组织实践')).toBeInTheDocument()
    expect(screen.getByText('1 套闭环')).toBeInTheDocument()
    expect(screen.getByText('运营方法')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: '校园照明优化提案' })).not.toBeInTheDocument()
  })

  it('applies the cinematic visual system to every portfolio section', () => {
    const { container } = render(<App />)

    expect(container.querySelector('.cinematic-about')).toBeInTheDocument()
    expect(container.querySelector('.cinematic-education')).toBeInTheDocument()
    expect(container.querySelector('.cinematic-projects')).toBeInTheDocument()
    expect(container.querySelector('.cinematic-strengths')).toBeInTheDocument()
    expect(container.querySelector('.cinematic-hobbies')).toBeInTheDocument()
    expect(container.querySelector('.cinematic-contact')).toBeInTheDocument()
  })

  it('uses the warm amber accent palette instead of fluorescent green', () => {
    const css = readFileSync('src/styles.css', 'utf8')

    expect(css).toContain('--amber: #d4a96a')
    expect(css).toContain('--amber-bright: #e1bd84')
    expect(css).not.toContain('#a9f59d')
    expect(css).not.toContain('169,245,157')
  })

  it('keeps the document root vertically scrollable', () => {
    const css = readFileSync('src/styles.css', 'utf8')

    expect(css).not.toMatch(/(?:html|body)\s*\{[^}]*overflow-x:/)
  })

  it('uses the original intro video as a muted one-shot hero background', () => {
    const { container } = render(<App />)
    const video = container.querySelector('.hero-video')

    expect(video).toHaveAttribute('src', '/videos/hero-intro-raw.mp4')
    expect(video).not.toHaveAttribute('poster')
    expect(video.muted).toBe(true)
    expect(video.autoplay).toBe(true)
    expect(video).not.toHaveAttribute('loop')
    expect(video).toHaveAttribute('playsinline')
    expect(video).toHaveAttribute('preload', 'auto')
  })

  it('does not flash the final landscape image before the hero video loads', () => {
    const css = readFileSync('src/styles.css', 'utf8')
    const heroBlocks = css.match(/\.hero\s*\{[\s\S]*?\n\}/g)

    expect(heroBlocks?.length).toBeGreaterThan(0)
    expect(heroBlocks?.join('\n')).not.toContain('hero-semiconductor-landscape-optimized.jpg')
    expect(css).toContain('radial-gradient(circle at 50% 38%')
  })

  it('pauses the intro video on the astronaut face frame before revealing text', () => {
    const { container } = render(<App />)
    const hero = container.querySelector('.hero')
    const video = container.querySelector('.hero-video')
    video.play = vi.fn().mockResolvedValue()
    video.pause = vi.fn()

    fireEvent.loadedMetadata(video)
    expect(video.currentTime).toBe(0)
    expect(video.play).toHaveBeenCalledOnce()
    expect(hero).toHaveAttribute('data-intro-complete', 'false')
    expect(video).toHaveAttribute('data-intro-complete', 'false')

    video.currentTime = HERO_FACE_STOP_TIME - 0.1
    fireEvent.timeUpdate(video)
    expect(video.pause).not.toHaveBeenCalled()

    video.currentTime = HERO_FACE_STOP_TIME
    fireEvent.timeUpdate(video)
    expect(hero).toHaveAttribute('data-intro-complete', 'true')
    expect(video).toHaveAttribute('data-intro-complete', 'true')
    expect(video.play).toHaveBeenCalledOnce()
    expect(video.pause).toHaveBeenCalledOnce()
  })

  it('moves the hero copy into one right-side information panel', () => {
    const { container } = render(<App />)
    const cluster = container.querySelector('.hero-copy-cluster')

    expect(cluster).toHaveTextContent('WANG XIAOCONG——Daley Wang')
    expect(cluster).toHaveTextContent('TECHNICAL THINKER')
    expect(cluster).toHaveTextContent('AVAILABLE FOR OPPORTUNITIES')
    expect(cluster).toHaveClass('hero-copy-right')
    expect(container.querySelector('.hero-lockup')).not.toBeInTheDocument()
    expect(container.querySelector('.hero-opportunity')).not.toBeInTheDocument()
  })

  it('keeps hero text in separated right-side blocks without overlapping', () => {
    const { container } = render(<App />)
    const panel = container.querySelector('.hero-copy-panel')

    expect(panel.querySelectorAll('.hero-copy-primary')).toHaveLength(1)
    expect(panel.querySelectorAll('.hero-copy-meta')).toHaveLength(1)
    expect(panel.querySelector('.hero-copy-divider')).toBeInTheDocument()
  })

  it('distributes hero text across the frame after the cinematic stop', () => {
    const { container } = render(<App />)

    expect(container.querySelector('.hero-copy-cluster')).toHaveClass('hero-copy-balanced')
    expect(container.querySelector('.hero-copy-primary')).toHaveClass('hero-copy-center')
    expect(container.querySelector('.hero-copy-meta')).toHaveClass('hero-copy-side')

    const css = readFileSync('src/styles.css', 'utf8')
    expect(css).toContain('.hero-intro-complete .hero-copy-primary')
    expect(css).toContain('.hero-intro-complete .hero-copy-meta')
    expect(css).toContain('animation: heroTitleReveal 1.8s')
    expect(css).toContain('animation: heroMetaReveal 1.6s')
  })

  it('keeps the hero clean without scroll prompts or artificial center motion', () => {
    const { container } = render(<App />)

    expect(container.querySelector('.scroll-hint')).not.toBeInTheDocument()

    const css = readFileSync('src/styles.css', 'utf8')
    expect(css).not.toContain('.hero-scrim::after')
    expect(css).toContain('.hero .ambient-canvas { display: none; }')
  })

  it('centers the hero message over a blurred cinematic background', () => {
    const css = readFileSync('src/styles.css', 'utf8')

    expect(css).toContain('backdrop-filter: blur(12px)')
    expect(css).toContain('grid-column: 1 / -1')
    expect(css).toContain('place-self: center')
    expect(css).toContain('margin: 0 auto')
    expect(css).toContain('text-align: center')
    expect(css).toContain('white-space: nowrap')
    expect(css).toContain('font-size: clamp(58px')
  })

  it('applies the requested punctuation and education wording changes', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: '把复杂技术，变成清晰价值' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '学习路径，构成理解技术的底层坐标' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '从洞察，到结果' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '理性做事，真诚与人协作' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '我们聊聊' })).toBeInTheDocument()
    expect(screen.getByText('专业排名 14 / 589，系统学习固体物理、半导体物理与电子器件基础。')).toBeInTheDocument()
  })

  it('keeps the project visuals in the earlier abstract orbit style', () => {
    const { container } = render(<App />)
    const css = readFileSync('src/styles.css', 'utf8')

    expect(container.querySelectorAll('.visual-illustration')).toHaveLength(0)
    expect(container.querySelectorAll('.visual-orbit')).toHaveLength(4)
    expect(container.querySelectorAll('.visual-grid')).toHaveLength(4)
    expect(css).not.toContain('.visual-transistor')
    expect(css).not.toContain('.visual-tools')
    expect(css).not.toContain('.visual-students')
    expect(css).not.toContain('.visual-sales')
  })

  it('removes the mountain image from the about background', () => {
    const css = readFileSync('src/styles.css', 'utf8')
    const aboutBackground = css.match(/\.cinematic-about::before\s*\{[\s\S]*?\n\}/)?.[0]

    expect(aboutBackground).toBeTruthy()
    expect(aboutBackground).not.toContain('hero-semiconductor-landscape-optimized.jpg')
    expect(aboutBackground).toContain('linear-gradient(135deg')
  })

  it('keeps the selected work heading single-line and removes its mountain backdrop', () => {
    const css = readFileSync('src/styles.css', 'utf8')
    const projectsBackground = css.match(/\.cinematic-projects::before\s*\{[\s\S]*?\n\}/)?.[0]

    expect(css).toContain('.projects-heading h2')
    expect(css).toContain('white-space: nowrap')
    expect(css).toContain('font-size: clamp(54px')
    expect(css).toContain('.project-copy li { padding: 9px 13px')
    expect(projectsBackground).toBeTruthy()
    expect(projectsBackground).not.toContain('hero-semiconductor-landscape-optimized.jpg')
    expect(projectsBackground).toContain('radial-gradient(circle at 65% 44%')
  })

  it('adds restrained tech hover motion to project cards', () => {
    const css = readFileSync('src/styles.css', 'utf8')

    expect(css).toContain('.cinematic-projects .project-card:hover')
    expect(css).toContain('animation: projectScan 1.55s linear infinite')
    expect(css).toContain('animation: gridDrift 2.8s linear infinite')
    expect(css).toContain('@keyframes projectScan')
    expect(css).toContain('@keyframes gridDrift')
  })

  it('centers the strengths headline and enlarges the about profile facts', () => {
    const css = readFileSync('src/styles.css', 'utf8')

    expect(css).toContain('.cinematic-strengths .section-heading')
    expect(css).toContain('justify-items: center')
    expect(css).toContain('white-space: nowrap')
    expect(css).toContain('.profile-facts div { padding: 22px 0')
    expect(css).toContain('.profile-facts dd { margin: 0; font-size: 15px')
    expect(css).toContain('.cinematic-about .section-kicker')
    expect(css).toContain('.cinematic-contact .section-kicker')
    expect(css).toContain('top: clamp(110px, 9vw, 170px)')
  })

  it('adds a restrained tech-style hobbies section between strengths and contact', () => {
    const { container } = render(<App />)
    const css = readFileSync('src/styles.css', 'utf8')
    const sections = [...container.querySelectorAll('main > section, main > footer')]

    expect(screen.getByText('05 / OUTSIDE WORK')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '在持续训练中，保持能量与协作感' })).toBeInTheDocument()
    expect(screen.getByText('健身')).toBeInTheDocument()
    expect(screen.getByText('篮球')).toBeInTheDocument()
    expect(sections.at(-2)).toHaveClass('cinematic-hobbies')
    expect(sections.at(-1)).toHaveClass('cinematic-contact')
    expect(css).not.toContain('.hobby-orbit')
    expect(css).not.toContain('.hobby-court')
    expect(css).toContain('.hobby-card')
  })

  it('keeps the hobbies section from overlapping by using normal grid flow', () => {
    const css = readFileSync('src/styles.css', 'utf8')
    const hobbiesLayout = css.match(/\.hobbies-layout\s*\{[\s\S]*?\n\}/)?.[0]
    const hobbyGrid = css.match(/\.hobby-grid\s*\{[\s\S]*?\n\}/)?.[0]
    const hobbiesHeading = css.match(/\.hobbies-heading h2\s*\{[\s\S]*?\n\}/)?.[0]

    expect(hobbiesLayout).toContain('grid-template-columns: .95fr 1.05fr')
    expect(hobbiesLayout).toContain('grid-template-areas:')
    expect(hobbyGrid).not.toContain('position: absolute')
    expect(hobbyGrid).toContain('grid-area: cards')
    expect(hobbiesHeading).toContain('font-size: clamp(42px')
  })

  it('opens a tech-style image gallery for the first selected project', () => {
    render(<App />)

    const openButton = screen.getByRole('button', { name: '查看 MoS₂ 光突触晶体管研发 项目图片' })
    fireEvent.click(openButton)

    expect(screen.getByRole('dialog', { name: 'MoS₂ 光突触晶体管研发 项目图片' })).toBeInTheDocument()
    expect(screen.getByAltText('MoS₂ 光突触晶体管研发 - 对比数据图')).toHaveAttribute(
      'src',
      '/images/project-gallery/moss-compare-1.png',
    )
    expect(screen.getByAltText('MoS₂ 光突触晶体管研发 - 光响应数据')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: '关闭项目图片' }))
    expect(screen.queryByRole('dialog', { name: 'MoS₂ 光突触晶体管研发 项目图片' })).not.toBeInTheDocument()
  })

  it('aligns the education kicker to the top-left like other section labels', () => {
    const css = readFileSync('src/styles.css', 'utf8')

    expect(css).toContain('.cinematic-education .section-kicker')
    expect(css).toContain('position: absolute')
    expect(css).toContain('top: clamp(46px, 4.8vw, 76px)')
  })

  it('keeps the personal identity and navigation readable at a slightly larger size', () => {
    const { container } = render(<App />)
    const css = readFileSync('src/styles.css', 'utf8')

    expect(container.querySelector('.formal-id')).toHaveClass('formal-id-large')
    expect(css).toContain('.brand small, .site-header nav a, .nav-contact { font-size: 13px')
    expect(css).toContain('.formal-id img { width: 68px')
  })
})
