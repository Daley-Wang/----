# BorderGlow Edge-Only Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 移除四张项目视觉区从中心向外发射的光束，仅保留沿边缘移动的克制追光。

**Architecture:** 保留 `BorderGlow` 的边框渐变层和边缘阴影层，关闭项目实例的内部填充层。通过一个显式 `showFill` 属性控制内部层，避免破坏组件未来在其他场景中的复用。

**Tech Stack:** React 19、CSS、Vitest、Testing Library、Vite

---

### Task 1: 定义无中心填充的项目追光

**Files:**
- Modify: `src/components/Projects.test.jsx`
- Modify: `src/components/Projects.jsx`
- Modify: `src/components/BorderGlow.jsx`
- Modify: `src/components/BorderGlow.css`

- [ ] **Step 1: 写失败测试**

在项目追光测试中断言四个容器均带有 `border-glow-edge-only` 类：

```jsx
screen.getAllByTestId('project-border-glow').forEach((visual) => {
  expect(visual).toHaveClass('border-glow-edge-only')
})
```

- [ ] **Step 2: 运行测试确认失败**

Run:

```powershell
pnpm test -- --run src/components/Projects.test.jsx
```

Expected: FAIL，当前容器尚无 `border-glow-edge-only`。

- [ ] **Step 3: 实现仅边缘模式**

为 `BorderGlow` 增加：

```jsx
showFill = true
```

并将类名改为：

```jsx
className={`border-glow-card${showFill ? '' : ' border-glow-edge-only'} ${className}`}
```

项目实例传入：

```jsx
showFill={false}
glowRadius={24}
glowIntensity={0.58}
```

CSS 关闭填充层：

```css
.border-glow-card.border-glow-edge-only::after {
  display: none;
}
```

- [ ] **Step 4: 运行目标测试**

Run:

```powershell
pnpm test -- --run src/components/Projects.test.jsx
```

Expected: 项目追光测试 PASS。

### Task 2: 完整验证

**Files:**
- Verify: `src/components/BorderGlow.jsx`
- Verify: `src/components/BorderGlow.css`
- Verify: `src/components/Projects.jsx`

- [ ] **Step 1: 运行完整测试**

Run:

```powershell
pnpm test -- --run
```

Expected: 所有测试 PASS。

- [ ] **Step 2: 运行生产构建**

Run:

```powershell
pnpm build
```

Expected: Vite 成功生成 `dist`。
