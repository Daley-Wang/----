# Cinematic Scroll Motion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 使用 GSAP 与 ScrollTrigger 为首屏和六个内容模块建立单次播放、电影式的整站滚动动效。

**Architecture:** 新建集中式 `usePortfolioMotion` hook，通过组件上的 `data-motion-*` 标记创建首屏 timeline、模块 reveal timeline 和少量图片视差。Hero 通过回调通知视频停止，App 持有 opening 状态；所有 GSAP 实例由 `useGSAP` 自动清理。

**Tech Stack:** React 19、GSAP、ScrollTrigger、@gsap/react、Vitest、Testing Library、Vite

---

### Task 1: 定义动效 DOM 契约

**Files:**
- Modify: `src/App.test.jsx`
- Modify: `src/App.jsx`
- Modify: `src/components/Hero.jsx`
- Modify: `src/components/About.jsx`
- Modify: `src/components/Projects.jsx`
- Modify: `src/components/Strengths.jsx`
- Modify: `src/components/Hobbies.jsx`
- Modify: `src/components/Contact.jsx`

- [ ] **Step 1: 写失败测试**

新增断言：

```jsx
expect(container.querySelector('main')).toHaveAttribute('data-motion-root')
expect(container.querySelectorAll('[data-motion-section]')).toHaveLength(6)
expect(container.querySelectorAll('[data-motion-title]').length).toBeGreaterThanOrEqual(6)
expect(container.querySelectorAll('[data-motion-item]').length).toBeGreaterThanOrEqual(12)
expect(container.querySelectorAll('[data-motion-image]').length).toBeGreaterThanOrEqual(2)
```

- [ ] **Step 2: 运行测试确认失败**

Run:

```powershell
pnpm test -- --run src/App.test.jsx
```

Expected: FAIL，页面尚无 motion 标记。

- [ ] **Step 3: 添加稳定标记**

- `main`: `data-motion-root`
- Hero: `data-motion-hero`、`data-motion-name`、`data-motion-hero-title`、`data-motion-hero-meta`
- 六个模块：`data-motion-section`
- 模块大标题：`data-motion-title`
- 内容卡片或条目：`data-motion-item`
- 主图容器：`data-motion-image`

- [ ] **Step 4: 运行测试确认通过**

Run:

```powershell
pnpm test -- --run src/App.test.jsx
```

Expected: App tests PASS。

### Task 2: 建立 Hero opening 通知

**Files:**
- Create: `src/components/Hero.test.jsx`
- Modify: `src/components/Hero.jsx`
- Modify: `src/App.jsx`

- [ ] **Step 1: 写失败测试**

```jsx
it('notifies the motion system once when the intro reaches the face frame', () => {
  const onIntroComplete = vi.fn()
  const { container } = render(<Hero onIntroComplete={onIntroComplete} />)
  const video = container.querySelector('video')
  Object.defineProperty(video, 'currentTime', { configurable: true, value: 7.7 })
  fireEvent.timeUpdate(video)
  fireEvent.timeUpdate(video)
  expect(onIntroComplete).toHaveBeenCalledTimes(1)
})
```

- [ ] **Step 2: 运行测试确认失败**

Run:

```powershell
pnpm test -- --run src/components/Hero.test.jsx
```

Expected: FAIL，Hero 尚未触发回调。

- [ ] **Step 3: 实现单次通知**

Hero 增加可选 `onIntroComplete`，使用 ref 防止 `timeupdate` 和 `ended` 重复通知。App 保存 `heroReady` 并传给 motion hook。

- [ ] **Step 4: 运行测试确认通过**

Run:

```powershell
pnpm test -- --run src/components/Hero.test.jsx
```

Expected: Hero test PASS。

### Task 3: 安装并实现集中式 GSAP hook

**Files:**
- Modify: `package.json`
- Modify: `pnpm-lock.yaml`
- Create: `src/motion/usePortfolioMotion.js`
- Create: `src/motion/usePortfolioMotion.test.jsx`
- Modify: `src/App.jsx`

- [ ] **Step 1: 安装依赖**

Run:

```powershell
pnpm add gsap @gsap/react
```

Expected: package 与 lockfile 包含 `gsap`、`@gsap/react`。

- [ ] **Step 2: 写 hook 挂载失败测试**

Mock `usePortfolioMotion`，渲染 App 后断言 hook 收到 main ref 与布尔 opening 状态。

- [ ] **Step 3: 运行测试确认失败**

Run:

```powershell
pnpm test -- --run src/motion/usePortfolioMotion.test.jsx
```

Expected: FAIL，App 尚未调用 hook。

- [ ] **Step 4: 实现 motion hook**

`usePortfolioMotion(rootRef, heroReady)`：

- 注册 GSAP、ScrollTrigger、useGSAP。
- 添加 `.gsap-motion` 类。
- opening timeline：姓名、状态、主标题、求职信息，总时长约 2.8 秒。
- 每个 `[data-motion-section]` 创建 `once: true` timeline。
- 标题从 `y: 120`、`scale: 1.2`、`blur(10px)` 和裁切状态进入。
- 内容以 `y: 140`、`scaleY: .72` 和裁切状态 stagger 进入。
- 图片 reveal 后建立小幅 `scrub: 1.2` 视差。
- `matchMedia` 处理桌面、窄屏和 reduced-motion。

- [ ] **Step 5: 运行 hook 与 App 测试**

Run:

```powershell
pnpm test -- --run src/motion/usePortfolioMotion.test.jsx src/App.test.jsx
```

Expected: tests PASS。

### Task 4: 移除重复 CSS 动画并增加动效辅助样式

**Files:**
- Modify: `src/styles.css`

- [ ] **Step 1: 添加 GSAP 模式覆盖**

```css
.gsap-motion .hero-intro-complete .hero-copy-primary,
.gsap-motion .hero-intro-complete .hero-copy-meta {
  animation: none;
}

.gsap-motion [data-motion-title],
.gsap-motion [data-motion-item],
.gsap-motion [data-motion-image] {
  will-change: transform, clip-path, opacity;
}

.gsap-motion [data-motion-image] {
  overflow: hidden;
}

.gsap-motion .hero h1 span {
  display: inline-block;
}
```

- [ ] **Step 2: 添加 reduced-motion 清理规则**

确保 reduced-motion 下 `will-change: auto`，所有节点保持最终可见状态。

### Task 5: 完整验证与浏览器验收

**Files:**
- Verify: all changed files
- Verify: `http://127.0.0.1:4173/`

- [ ] **Step 1: 运行完整测试**

Run:

```powershell
pnpm test -- --run
```

Expected: all tests PASS。

- [ ] **Step 2: 运行生产构建**

Run:

```powershell
pnpm build
```

Expected: Vite build succeeds。

- [ ] **Step 3: 浏览器验证**

- 首屏视频停止后 opening 只播放一次。
- 模块首次滚入时标题先进入、卡片随后 stagger。
- 回滚不重播。
- 静止时没有循环动画。
- 项目弹窗、BorderGlow、导航锚点正常。
