# Project BorderGlow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 为四个精选项目的左侧视觉区增加跟随鼠标边缘位置变化的香槟金与冷银蓝追光，同时保留现有动画与布局。

**Architecture:** 新建独立的 `BorderGlow` 展示组件，组件仅负责指针位置、CSS 变量与光效图层；`Projects` 负责把原有视觉区内容作为 children 传入。布局尺寸继续由现有 `.project-visual` 规则控制，追光 CSS 只负责覆盖层、边缘遮罩与降级策略。

**Tech Stack:** React 19、CSS、Vitest、Testing Library、Vite

---

### Task 1: 用测试定义四个项目的追光结构

**Files:**
- Create: `src/components/Projects.test.jsx`
- Read: `src/components/Projects.jsx`
- Read: `src/content/portfolio.js`

- [ ] **Step 1: 写失败测试**

```jsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Projects from './Projects'

describe('Projects BorderGlow integration', () => {
  it('renders one border glow visual for every project card', () => {
    render(<Projects />)

    expect(screen.getAllByTestId('project-border-glow')).toHaveLength(4)
    expect(screen.getAllByTestId('project-card')).toHaveLength(4)
  })

  it('keeps every project metric inside its glow visual', () => {
    render(<Projects />)

    const glowVisuals = screen.getAllByTestId('project-border-glow')
    expect(glowVisuals[0]).toHaveTextContent('120%')
    expect(glowVisuals[1]).toHaveTextContent('98%+')
    expect(glowVisuals[2]).toHaveTextContent('3 个项目')
    expect(glowVisuals[3]).toHaveTextContent('300%+')
  })
})
```

- [ ] **Step 2: 运行测试并确认因追光容器尚不存在而失败**

Run:

```powershell
pnpm test -- --run src/components/Projects.test.jsx
```

Expected: FAIL，Testing Library 找不到 `project-border-glow`。

### Task 2: 添加独立 BorderGlow 组件

**Files:**
- Create: `src/components/BorderGlow.jsx`
- Create: `src/components/BorderGlow.css`

- [ ] **Step 1: 创建无依赖的指针追光组件**

实现 React Bits 提供的 `parseHSL`、光色变量、渐变变量和边缘接近度计算；组件输出以下稳定结构：

```jsx
<div
  ref={cardRef}
  onPointerMove={handlePointerMove}
  className={`border-glow-card ${className}`}
  data-testid={testId}
  style={variables}
>
  <span className="edge-light" />
  <div className="border-glow-inner">{children}</div>
</div>
```

组件 props 使用：

```jsx
{
  className = '',
  testId,
  edgeSensitivity = 42,
  glowColor = '39 56 68',
  backgroundColor = 'transparent',
  borderRadius = 0,
  glowRadius = 34,
  glowIntensity = 0.72,
  coneSpread = 22,
  animated = false,
  colors = ['#d9b77d', '#edf3ef', '#789bad'],
  fillOpacity = 0.22,
}
```

- [ ] **Step 2: 添加追光 CSS**

从用户提供的 React Bits CSS 保留 mesh-gradient border、edge-light 与指针方向遮罩，添加项目专用规则：

```css
.border-glow-card.project-border-glow {
  width: 100%;
  height: 100%;
  min-height: inherit;
  border: 0;
  background: transparent;
  box-shadow: none;
}

.project-border-glow .border-glow-inner {
  min-height: inherit;
  overflow: hidden;
}

.project-border-glow .project-visual {
  width: 100%;
  min-height: inherit;
}
```

并在 `prefers-reduced-motion: reduce` 下关闭 intro sweep 和光层过渡。

### Task 3: 将追光包裹到四个项目视觉区

**Files:**
- Modify: `src/components/Projects.jsx`

- [ ] **Step 1: 引入组件并包裹原视觉区**

```jsx
import BorderGlow from './BorderGlow'
```

将每个项目原有 `.project-visual` 包裹为：

```jsx
<BorderGlow
  className="project-border-glow"
  testId="project-border-glow"
  edgeSensitivity={42}
  glowColor="39 56 68"
  backgroundColor="transparent"
  borderRadius={0}
  glowRadius={34}
  glowIntensity={0.72}
  coneSpread={22}
  colors={['#d9b77d', '#edf3ef', '#789bad']}
  fillOpacity={0.22}
>
  <div className="project-visual" aria-hidden="true">
    {/* 保留现有 index、orbit、grid 和 metrics */}
  </div>
</BorderGlow>
```

- [ ] **Step 2: 运行目标测试并确认通过**

Run:

```powershell
pnpm test -- --run src/components/Projects.test.jsx
```

Expected: 2 tests PASS。

### Task 4: 兼容现有项目网格与悬停效果

**Files:**
- Modify: `src/styles.css`

- [ ] **Step 1: 更新网格选择器**

让左列追光容器继承原视觉区尺寸：

```css
.project-card > .project-border-glow {
  min-width: 0;
  min-height: 610px;
}
```

在现有响应式断点中同步原 `.project-visual` 高度规则到 `.project-border-glow`，并确保现有 `.project-card:hover .project-visual`、扫描线和轨道规则继续命中内部元素。

- [ ] **Step 2: 运行全部测试**

Run:

```powershell
pnpm test -- --run
```

Expected: 全部测试 PASS，无警告。

- [ ] **Step 3: 运行生产构建**

Run:

```powershell
pnpm build
```

Expected: Vite build 成功，生成 `dist`。

### Task 5: 浏览器视觉验证

**Files:**
- Verify: `http://127.0.0.1:4173/#projects`

- [ ] **Step 1: 验证四张视觉区**

在 PC 视口逐张悬停四个项目左侧视觉区，确认追光随鼠标靠近边缘出现，中央区域保持克制，四张卡片尺寸不变。

- [ ] **Step 2: 验证原有交互**

确认扫描线、网格漂移、圆环发光、数字抬升仍工作；点击四个“查看项目图片”按钮，确认弹窗正常打开和关闭。

- [ ] **Step 3: 验证响应式与减少动画**

确认窄屏布局没有横向溢出；模拟 `prefers-reduced-motion: reduce` 后追光仍可静态显示但不播放扫入动画。
