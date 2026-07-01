# Hero Background Video Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Use the selected exploration video as the homepage background, looping only the 10–21 second distant-flight segment with a static poster fallback.

**Architecture:** Keep playback behavior isolated inside `Hero.jsx` using a video ref and two small event handlers. CSS treats the video as a non-interactive background layer, while the existing image remains on the Hero container as the poster and failure fallback.

**Tech Stack:** React 19, Vite 6, Vitest, Testing Library, CSS, HTML5 video

---

### Task 1: Add hero-video behavior tests

**Files:**
- Modify: `src/App.test.jsx`
- Test: `src/App.test.jsx`

- [ ] **Step 1: Write the failing test**

Add assertions for the video contract:

```jsx
it('uses the selected exploration video as a muted hero background', () => {
  const { container } = render(<App />)
  const video = container.querySelector('.hero-video')

  expect(video).toHaveAttribute('src', '/videos/hero-exploration.mp4')
  expect(video).toHaveAttribute('muted')
  expect(video).toHaveAttribute('playsinline')
  expect(video).toHaveAttribute('preload', 'metadata')
})
```

Add a focused component test that fires `loadedMetadata` and `timeUpdate`, then confirms `currentTime` is reset to 10 at the start and after reaching 21 seconds.

- [ ] **Step 2: Run tests and confirm RED**

Run `pnpm test -- --run`.

Expected: FAIL because `.hero-video` does not exist.

### Task 2: Add the selected video and segment loop

**Files:**
- Create: `public/videos/hero-exploration.mp4`
- Modify: `src/components/Hero.jsx`
- Modify: `src/styles.css`

- [ ] **Step 1: Copy the selected source asset**

Copy:

```text
D:/wechat缓存/xwechat_files/wxid_hy75dlolvw9a22_5381/msg/video/2026-06/6eec43e25297b13e703bcbb60e35525e.mp4
```

to:

```text
public/videos/hero-exploration.mp4
```

- [ ] **Step 2: Add the video element and playback handlers**

Use a ref in `Hero.jsx`. On `loadedMetadata`, set `currentTime = 10` and call `play()`, ignoring an autoplay rejection so the poster remains visible. On `timeUpdate`, reset `currentTime = 10` when the video reaches 21 seconds.

- [ ] **Step 3: Style the video as a background layer**

Add:

```css
.hero-video {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}
```

Keep the current image in `.hero` as the fallback background. Hide `.hero-video` under `prefers-reduced-motion: reduce`.

- [ ] **Step 4: Run tests and confirm GREEN**

Run `pnpm test -- --run`.

Expected: all existing tests plus the new hero-video tests pass.

### Task 3: Production and browser verification

**Files:**
- Verify: `src/components/Hero.jsx`
- Verify: `src/styles.css`
- Verify: `dist/`

- [ ] **Step 1: Run the production build**

Run `pnpm build`.

Expected: Vite exits with code 0.

- [ ] **Step 2: Verify the rendered homepage**

At `http://127.0.0.1:4173/`, verify:

- The video is muted and playing.
- Playback remains between approximately 10 and 21 seconds.
- The image poster remains configured.
- Text, navigation, and scrolling work normally.
- Page width has no horizontal overflow.
- Browser warnings and errors are empty.

- [ ] **Step 3: Record completion**

Git integration is unavailable in the current workspace. Preserve the tested files in place and report exact verification results.
